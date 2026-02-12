import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Tables, TablesInsert } from "@/integrations/supabase/types";

export type DbBook = Tables<"books">;

export interface Book {
  id: string;
  title: string;
  author: string;
  cover: string;
  rating: number;
  genre: string;
  chapters: number;
  likes: number;
  description?: string;
}

// Transform database book to UI book format
function transformBook(dbBook: DbBook): Book {
  return {
    id: dbBook.id,
    title: dbBook.title,
    author: dbBook.author,
    cover: dbBook.cover_url || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.5, // Will be calculated from comments later
    genre: dbBook.genre || "Fiction",
    chapters: dbBook.chapters || 1,
    likes: dbBook.likes_count || 0,
    description: dbBook.description || undefined,
  };
}

export function useBooks(options?: { genre?: string; search?: string; limit?: number }) {
  return useQuery({
    queryKey: ["books", options],
    queryFn: async () => {
      let query = supabase
        .from("books")
        .select("*")
        .eq("is_published", true)
        .order("created_at", { ascending: false });

      if (options?.genre && options.genre !== "All") {
        query = query.eq("genre", options.genre);
      }

      if (options?.search) {
        query = query.or(`title.ilike.%${options.search}%,author.ilike.%${options.search}%`);
      }

      if (options?.limit) {
        query = query.limit(options.limit);
      }

      const { data, error } = await query;
      if (error) throw error;
      return (data || []).map(transformBook);
    },
  });
}

export function useBook(id: string | undefined) {
  return useQuery({
    queryKey: ["book", id],
    queryFn: async () => {
      if (!id) return null;
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("id", id)
        .single();
      if (error) throw error;
      return transformBook(data);
    },
    enabled: !!id,
  });
}

export function useFeaturedBooks() {
  return useQuery({
    queryKey: ["books", "featured"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("is_published", true)
        .order("likes_count", { ascending: false })
        .limit(3);
      if (error) throw error;
      return (data || []).map(transformBook);
    },
  });
}

export function useTrendingBooks() {
  return useQuery({
    queryKey: ["books", "trending"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("books")
        .select("*")
        .eq("is_published", true)
        .order("views_count", { ascending: false })
        .limit(6);
      if (error) throw error;
      return (data || []).map(transformBook);
    },
  });
}

export function useCreateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (book: TablesInsert<"books">) => {
      const { data, error } = await supabase
        .from("books")
        .insert(book)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
    },
  });
}

export function useUpdateBook() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, ...updates }: { id: string } & Partial<TablesInsert<"books">>) => {
      const { data, error } = await supabase
        .from("books")
        .update(updates)
        .eq("id", id)
        .select()
        .single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ["books"] });
      queryClient.invalidateQueries({ queryKey: ["book", variables.id] });
    },
  });
}
