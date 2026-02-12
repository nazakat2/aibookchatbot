import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export interface PlatformStats {
  booksCount: number;
  readersCount: number;
  writersCount: number;
}

export function useStats() {
  return useQuery({
    queryKey: ["platform-stats"],
    queryFn: async (): Promise<PlatformStats> => {
      // Get total books count
      const { count: booksCount, error: booksError } = await supabase
        .from("books")
        .select("*", { count: "exact", head: true });

      if (booksError) {
        console.error("Error fetching books count:", booksError);
      }

      // Get total readers (unique users who have favorites or bookmarks)
      const { count: readersCount, error: readersError } = await supabase
        .from("profiles")
        .select("*", { count: "exact", head: true });

      if (readersError) {
        console.error("Error fetching readers count:", readersError);
      }

      // Get total writers (users who have created books)
      const { data: writersData, error: writersError } = await supabase
        .from("books")
        .select("created_by")
        .not("created_by", "is", null);

      if (writersError) {
        console.error("Error fetching writers count:", writersError);
      }

      // Count unique writers
      const uniqueWriters = new Set(writersData?.map((book) => book.created_by) || []);

      return {
        booksCount: booksCount || 0,
        readersCount: readersCount || 0,
        writersCount: uniqueWriters.size,
      };
    },
    staleTime: 1000 * 60 * 5, // Cache for 5 minutes
  });
}

// Helper function to format numbers (e.g., 1000 -> 1K, 1000000 -> 1M)
export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace(/\.0$/, "") + "M+";
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1).replace(/\.0$/, "") + "K+";
  }
  return num.toString() + "+";
}
