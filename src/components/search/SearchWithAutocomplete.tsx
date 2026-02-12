import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useBooks } from "@/hooks/useBooks";
import { useSearchHistory, useSaveSearch, useDeleteSearchHistory } from "@/hooks/useSearchHistory";
import { useAuth } from "@/contexts/AuthContext";
import { Search, Clock, X, Loader2, BookOpen } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchWithAutocompleteProps {
  placeholder?: string;
  className?: string;
  onSearch?: (query: string) => void;
  variant?: "default" | "compact";
}

export function SearchWithAutocomplete({
  placeholder = "Search books, authors, genres...",
  className,
  onSearch,
  variant = "default",
}: SearchWithAutocompleteProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  // Database hooks
  const { data: searchResults, isLoading } = useBooks({
    search: query.length >= 2 ? query : undefined,
    limit: 5,
  });
  const { data: searchHistory } = useSearchHistory(5);
  const saveSearch = useSaveSearch();
  const deleteSearch = useDeleteSearchHistory();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node) &&
        !inputRef.current?.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSearch = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;
    
    // Save to history if logged in
    if (user) {
      await saveSearch.mutateAsync(searchQuery);
    }

    setIsOpen(false);
    
    if (onSearch) {
      onSearch(searchQuery);
    } else {
      navigate(`/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    const items = query.length >= 2 ? searchResults || [] : searchHistory || [];
    const maxIndex = items.length - 1;

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev < maxIndex ? prev + 1 : 0));
        break;
      case "ArrowUp":
        e.preventDefault();
        setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : maxIndex));
        break;
      case "Enter":
        e.preventDefault();
        if (highlightedIndex >= 0 && items[highlightedIndex]) {
          const item = items[highlightedIndex];
          if ("title" in item) {
            navigate(`/book/${item.id}`);
            setIsOpen(false);
          } else {
            handleSearch(item.query);
          }
        } else {
          handleSearch(query);
        }
        break;
      case "Escape":
        setIsOpen(false);
        break;
    }
  };

  const showDropdown = isOpen && (query.length >= 2 || (searchHistory && searchHistory.length > 0));

  return (
    <div className={cn("relative", className)}>
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          ref={inputRef}
          type="text"
          placeholder={placeholder}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
            setHighlightedIndex(-1);
          }}
          onFocus={() => setIsOpen(true)}
          onKeyDown={handleKeyDown}
          className={cn(
            "pl-10 pr-4",
            variant === "compact" ? "h-9" : "h-10"
          )}
        />
        {query && (
          <Button
            variant="ghost"
            size="icon"
            className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6"
            onClick={() => {
              setQuery("");
              inputRef.current?.focus();
            }}
          >
            <X className="h-3 w-3" />
          </Button>
        )}
      </div>

      {showDropdown && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-1 bg-popover border border-border rounded-lg shadow-lg z-50 overflow-hidden"
        >
          {/* Search Results */}
          {query.length >= 2 && (
            <>
              {isLoading ? (
                <div className="p-4 flex items-center justify-center">
                  <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                </div>
              ) : searchResults && searchResults.length > 0 ? (
                <div className="py-2">
                  <p className="px-3 py-1 text-xs text-muted-foreground font-medium">
                    Books
                  </p>
                  {searchResults.map((book, index) => (
                    <button
                      key={book.id}
                      className={cn(
                        "w-full px-3 py-2 flex items-center gap-3 hover:bg-accent transition-colors text-left",
                        highlightedIndex === index && "bg-accent"
                      )}
                      onClick={() => {
                        navigate(`/book/${book.id}`);
                        setIsOpen(false);
                        if (user) {
                          saveSearch.mutateAsync(book.title);
                        }
                      }}
                    >
                      <img
                        src={book.cover}
                        alt={book.title}
                        className="w-8 h-12 object-cover rounded"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-foreground truncate">
                          {book.title}
                        </p>
                        <p className="text-sm text-muted-foreground truncate">
                          by {book.author} • {book.genre}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-muted-foreground text-sm">
                  No books found for "{query}"
                </div>
              )}
            </>
          )}

          {/* Search History - Show when no query */}
          {query.length < 2 && searchHistory && searchHistory.length > 0 && (
            <div className="py-2">
              <p className="px-3 py-1 text-xs text-muted-foreground font-medium">
                Recent Searches
              </p>
              {searchHistory.map((item, index) => (
                <div
                  key={item.id}
                  className={cn(
                    "px-3 py-2 flex items-center gap-3 hover:bg-accent transition-colors group",
                    highlightedIndex === index && "bg-accent"
                  )}
                >
                  <Clock className="h-4 w-4 text-muted-foreground" />
                  <button
                    className="flex-1 text-left text-foreground"
                    onClick={() => handleSearch(item.query)}
                  >
                    {item.query}
                  </button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-6 w-6 opacity-0 group-hover:opacity-100 transition-opacity"
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteSearch.mutate(item.id);
                    }}
                  >
                    <X className="h-3 w-3" />
                  </Button>
                </div>
              ))}
            </div>
          )}

          {/* Search Button */}
          {query.length >= 2 && (
            <div className="border-t border-border p-2">
              <Button
                variant="ghost"
                className="w-full justify-start gap-2"
                onClick={() => handleSearch(query)}
              >
                <Search className="h-4 w-4" />
                Search for "{query}"
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
