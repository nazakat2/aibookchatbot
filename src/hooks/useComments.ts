import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type { Tables } from "@/integrations/supabase/types";

export type Comment = Tables<"comments"> & {
  profile?: {
    display_name: string | null;
    avatar_url: string | null;
  };
};

export function useComments(bookId: string | undefined) {
  return useQuery({
    queryKey: ["comments", bookId],
    queryFn: async () => {
      if (!bookId) return [];
      
      // Fetch comments
      const { data: comments, error } = await supabase
        .from("comments")
        .select("*")
        .eq("book_id", bookId)
        .order("created_at", { ascending: false });

      if (error) throw error;
      
      // Fetch profiles for all users
      const userIds = [...new Set((comments || []).map(c => c.user_id))];
      
      let profiles: Record<string, { display_name: string | null; avatar_url: string | null }> = {};
      
      if (userIds.length > 0) {
        const { data: profilesData } = await supabase
          .from("profiles")
          .select("user_id, display_name, avatar_url")
          .in("user_id", userIds);
        
        profiles = (profilesData || []).reduce((acc, p) => {
          acc[p.user_id] = { display_name: p.display_name, avatar_url: p.avatar_url };
          return acc;
        }, {} as Record<string, { display_name: string | null; avatar_url: string | null }>);
      }

      return (comments || []).map(c => ({
        ...c,
        profile: profiles[c.user_id] || null,
      })) as Comment[];
    },
    enabled: !!bookId,
  });
}

export function useBookRating(bookId: string | undefined) {
  return useQuery({
    queryKey: ["book-rating", bookId],
    queryFn: async () => {
      if (!bookId) return { average: 0, count: 0 };
      
      const { data, error } = await supabase
        .from("comments")
        .select("rating")
        .eq("book_id", bookId)
        .not("rating", "is", null);

      if (error) throw error;
      
      const ratings = (data || []).map(c => c.rating).filter(r => r !== null) as number[];
      const average = ratings.length > 0 
        ? ratings.reduce((a, b) => a + b, 0) / ratings.length 
        : 0;

      return { 
        average: Math.round(average * 10) / 10, 
        count: ratings.length 
      };
    },
    enabled: !!bookId,
  });
}

export function useCreateComment() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ 
      bookId, 
      content,
      rating,
      chapter
    }: { 
      bookId: string; 
      content: string;
      rating?: number;
      chapter?: number;
    }) => {
      if (!user) throw new Error("Must be logged in");

      const { data, error } = await supabase
        .from("comments")
        .insert({
          user_id: user.id,
          book_id: bookId,
          content,
          rating: rating || null,
          chapter: chapter || null,
        })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["comments", variables.bookId] });
      queryClient.invalidateQueries({ queryKey: ["book-rating", variables.bookId] });
    },
  });
}

export function useUpdateComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ 
      id,
      content,
      rating
    }: { 
      id: string;
      content?: string;
      rating?: number;
    }) => {
      const updates: Record<string, unknown> = {};
      if (content !== undefined) updates.content = content;
      if (rating !== undefined) updates.rating = rating;

      const { data, error } = await supabase
        .from("comments")
        .update(updates)
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      queryClient.invalidateQueries({ queryKey: ["book-rating"] });
    },
  });
}

export function useDeleteComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await supabase
        .from("comments")
        .delete()
        .eq("id", id);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
      queryClient.invalidateQueries({ queryKey: ["book-rating"] });
    },
  });
}

export function useLikeComment() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      // Get current likes count first
      const { data: current, error: fetchError } = await supabase
        .from("comments")
        .select("likes_count")
        .eq("id", id)
        .single();

      if (fetchError) throw fetchError;

      const { data, error } = await supabase
        .from("comments")
        .update({ likes_count: (current.likes_count || 0) + 1 })
        .eq("id", id)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments"] });
    },
  });
}
