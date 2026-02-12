import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type UserBook = Tables<"user_books">;
export type UserBookStatus = "want_to_read" | "reading" | "completed";

export function useUserBooks(status?: UserBookStatus) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user-books", user?.id, status],
    queryFn: async () => {
      if (!user) return [];
      
      let query = supabase
        .from("user_books")
        .select(`
          *,
          book:books(*)
        `)
        .eq("user_id", user.id)
        .order("updated_at", { ascending: false });

      if (status) {
        query = query.eq("status", status);
      }

      const { data, error } = await query;
      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });
}

export function useUserBookStatus(bookId: string | undefined) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["user-book-status", user?.id, bookId],
    queryFn: async () => {
      if (!user || !bookId) return null;
      
      const { data, error } = await supabase
        .from("user_books")
        .select("*")
        .eq("user_id", user.id)
        .eq("book_id", bookId)
        .maybeSingle();

      if (error) throw error;
      return data;
    },
    enabled: !!user && !!bookId,
  });
}

export function useAddToBookshelf() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ bookId, status = "want_to_read" }: { bookId: string; status?: UserBookStatus }) => {
      if (!user) throw new Error("Must be logged in");

      const { data, error } = await supabase
        .from("user_books")
        .upsert({
          user_id: user.id,
          book_id: bookId,
          status,
          started_at: status === "reading" ? new Date().toISOString() : null,
          completed_at: status === "completed" ? new Date().toISOString() : null,
        }, { onConflict: "user_id,book_id" })
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-books"] });
      queryClient.invalidateQueries({ queryKey: ["user-book-status"] });
    },
  });
}

export function useUpdateReadingProgress() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ 
      bookId, 
      currentChapter, 
      progressPercent 
    }: { 
      bookId: string; 
      currentChapter: number; 
      progressPercent: number;
    }) => {
      if (!user) throw new Error("Must be logged in");

      const { data, error } = await supabase
        .from("user_books")
        .update({
          current_chapter: currentChapter,
          progress_percent: progressPercent,
          status: progressPercent >= 100 ? "completed" : "reading",
          started_at: new Date().toISOString(),
          completed_at: progressPercent >= 100 ? new Date().toISOString() : null,
        })
        .eq("user_id", user.id)
        .eq("book_id", bookId)
        .select()
        .single();

      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-books"] });
      queryClient.invalidateQueries({ queryKey: ["user-book-status"] });
    },
  });
}

export function useRemoveFromBookshelf() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async (bookId: string) => {
      if (!user) throw new Error("Must be logged in");

      const { error } = await supabase
        .from("user_books")
        .delete()
        .eq("user_id", user.id)
        .eq("book_id", bookId);

      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["user-books"] });
      queryClient.invalidateQueries({ queryKey: ["user-book-status"] });
    },
  });
}
