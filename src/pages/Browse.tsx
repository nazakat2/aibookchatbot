import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookCard } from "@/components/books/BookCard";
import { useBooks } from "@/hooks/useBooks";
import { SearchWithAutocomplete } from "@/components/search/SearchWithAutocomplete";
import { mockBooks, genres } from "@/data/mockBooks";
import {
  Grid3X3,
  List,
  TrendingUp,
  Clock,
  Star,
  Loader2,
  Search,
} from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

type ViewMode = "grid" | "list";
type SortOption = "trending" | "newest" | "rating" | "popular";

export default function Browse() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSearch = searchParams.get("search") || "";
  const [searchQuery, setSearchQuery] = useState(initialSearch);
  const [activeGenre, setActiveGenre] = useState("All");

  // Update search query when URL changes
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    if (urlSearch !== searchQuery) {
      setSearchQuery(urlSearch);
    }
  }, [searchParams]);
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [sortBy, setSortBy] = useState<SortOption>("trending");

  // Fetch from database
  const { data: dbBooks, isLoading } = useBooks({ 
    genre: activeGenre,
    search: searchQuery || undefined,
  });

  // Use database books if available, fallback to mock data
  const books = dbBooks && dbBooks.length > 0 ? dbBooks : mockBooks;

  const filteredBooks = books.filter((book) => {
    const matchesSearch =
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesGenre = activeGenre === "All" || book.genre === activeGenre;
    return matchesSearch && matchesGenre;
  });

  const sortedBooks = [...filteredBooks].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "popular":
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

  const getSortIcon = (sort: SortOption) => {
    switch (sort) {
      case "trending":
        return TrendingUp;
      case "newest":
        return Clock;
      case "rating":
        return Star;
      default:
        return TrendingUp;
    }
  };

  const SortIcon = getSortIcon(sortBy);

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Browse Library
          </h1>
          <p className="text-muted-foreground">
            Discover your next favorite book from our collection
          </p>
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col lg:flex-row gap-4 mb-8">
          {/* Search with Autocomplete */}
          <div className="flex-1">
            <SearchWithAutocomplete
              placeholder="Search by title, author, or keyword..."
              onSearch={(query) => {
                setSearchQuery(query);
                setSearchParams({ search: query });
              }}
              className="h-12"
            />
          </div>

          {/* Sort */}
          <Select value={sortBy} onValueChange={(v) => setSortBy(v as SortOption)}>
            <SelectTrigger className="w-full lg:w-48 h-12">
              <div className="flex items-center gap-2">
                <SortIcon className="h-4 w-4" />
                <SelectValue placeholder="Sort by" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="trending">Trending</SelectItem>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="rating">Top Rated</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
            </SelectContent>
          </Select>

          {/* View Toggle */}
          <div className="flex border border-border rounded-lg overflow-hidden">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="icon"
              className="rounded-none h-12 w-12"
              onClick={() => setViewMode("grid")}
            >
              <Grid3X3 className="h-5 w-5" />
            </Button>
            <Button
              variant={viewMode === "list" ? "default" : "ghost"}
              size="icon"
              className="rounded-none h-12 w-12"
              onClick={() => setViewMode("list")}
            >
              <List className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Genre Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
          {genres.map((genre) => (
            <Button
              key={genre}
              variant={activeGenre === genre ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveGenre(genre)}
              className="shrink-0"
            >
              {genre}
            </Button>
          ))}
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-muted-foreground">
            Showing <span className="font-medium text-foreground">{sortedBooks.length}</span> books
          </p>
          {activeGenre !== "All" && (
            <Badge variant="secondary" className="gap-1">
              {activeGenre}
              <button
                onClick={() => setActiveGenre("All")}
                className="ml-1 hover:text-destructive"
              >
                ×
              </button>
            </Badge>
          )}
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        )}

        {/* Books Grid/List */}
        {!isLoading && sortedBooks.length > 0 ? (
          viewMode === "grid" ? (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 md:gap-6">
              {sortedBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          ) : (
            <div className="space-y-3">
              {sortedBooks.map((book) => (
                <BookCard key={book.id} book={book} variant="compact" />
              ))}
            </div>
          )
        ) : !isLoading ? (
          <div className="text-center py-16">
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
              <Search className="h-8 w-8 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">
              No books found
            </h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filters
            </p>
            <Button variant="outline" onClick={() => {
              setSearchQuery("");
              setActiveGenre("All");
            }}>
              Clear Filters
            </Button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
