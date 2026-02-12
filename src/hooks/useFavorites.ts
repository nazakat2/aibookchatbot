import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";

export function useFavorites() {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["favorites", user?.id],
    queryFn: async () => {
      if (!user) return [];
      
      const { data, error } = await supabase
        .from("favorites")
        .select(`
          *,
          book:books(*)
        `)
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });

      if (error) throw error;
      return data || [];
    },
    enabled: !!user,
  });
}

export function useIsFavorite(bookId: string | undefined) {
  const { user } = useAuth();

  return useQuery({
    queryKey: ["is-favorite", user?.id, bookId],
    queryFn: async () => {
      if (!user || !bookId) return false;
      
      const { data, error } = await supabase
        .from("favorites")
        .select("id")
        .eq("user_id", user.id)
        .eq("book_id", bookId)
        .maybeSingle();

      if (error) throw error;
      return !!data;
    },
    enabled: !!user && !!bookId,
  });
}

export function useToggleFavorite() {
  const queryClient = useQueryClient();
  const { user } = useAuth();

  return useMutation({
    mutationFn: async ({ bookId, isFavorite }: { bookId: string; isFavorite: boolean }) => {
      if (!user) throw new Error("Must be logged in");

      if (isFavorite) {
        // Remove from favorites
        const { error } = await supabase
          .from("favorites")
          .delete()
          .eq("user_id", user.id)
          .eq("book_id", bookId);

        if (error) throw error;
        return { removed: true };
      } else {
        // Add to favorites
        const { data, error } = await supabase
          .from("favorites")
          .insert({
            user_id: user.id,
            book_id: bookId,
          })
          .select()
          .single();

        if (error) throw error;
        return { added: true, data };
      }
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["favorites"] });
      queryClient.invalidateQueries({ queryKey: ["is-favorite", user?.id, variables.bookId] });
    },
  });
}
