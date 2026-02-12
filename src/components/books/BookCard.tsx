import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Heart, Star, BookOpen, Bookmark } from "lucide-react";
import { cn } from "@/lib/utils";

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

interface BookCardProps {
  book: Book;
  variant?: "default" | "compact" | "featured";
}

export function BookCard({ book, variant = "default" }: BookCardProps) {
  if (variant === "compact") {
    return (
      <Link to={`/book/${book.id}`} className="group">
        <div className="flex gap-3 p-3 rounded-lg bg-card hover:bg-accent/50 transition-all duration-200 border border-transparent hover:border-border">
          <img
            src={book.cover}
            alt={book.title}
            className="w-14 h-20 object-cover rounded-md shadow-sm"
          />
          <div className="flex-1 min-w-0">
            <h4 className="font-medium text-sm text-foreground truncate group-hover:text-primary transition-colors">
              {book.title}
            </h4>
            <p className="text-xs text-muted-foreground truncate">{book.author}</p>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center gap-0.5">
                <Star className="h-3 w-3 text-yellow-500 fill-yellow-500" />
                <span className="text-xs text-muted-foreground">{book.rating}</span>
              </div>
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0">
                {book.genre}
              </Badge>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link to={`/book/${book.id}`} className="group">
        <div className="relative overflow-hidden rounded-xl bg-card border border-border shadow-lg hover:shadow-xl transition-all duration-300 group-hover:scale-[1.02]">
          <div className="aspect-[3/4] relative overflow-hidden">
            <img
              src={book.cover}
              alt={book.title}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent" />
            <div className="absolute top-3 right-3 flex flex-col gap-2">
              <Button
                variant="glass"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <Heart className="h-4 w-4" />
              </Button>
              <Button
                variant="glass"
                size="icon"
                className="h-8 w-8"
                onClick={(e) => {
                  e.preventDefault();
                }}
              >
                <Bookmark className="h-4 w-4" />
              </Button>
            </div>
            <div className="absolute bottom-0 left-0 right-0 p-4">
              <Badge className="mb-2">{book.genre}</Badge>
              <h3 className="font-serif text-xl font-bold text-foreground mb-1 line-clamp-2">
                {book.title}
              </h3>
              <p className="text-sm text-muted-foreground">{book.author}</p>
              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  <span className="text-sm font-medium">{book.rating}</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <BookOpen className="h-4 w-4" />
                  <span className="text-sm">{book.chapters} chapters</span>
                </div>
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm">{book.likes}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link to={`/book/${book.id}`} className="group">
      <div className="overflow-hidden rounded-lg bg-card border border-border hover:border-primary/50 shadow-sm hover:shadow-lg transition-all duration-300">
        <div className="aspect-[2/3] relative overflow-hidden">
          <img
            src={book.cover}
            alt={book.title}
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="glass"
              size="icon"
              className="h-8 w-8"
              onClick={(e) => {
                e.preventDefault();
              }}
            >
              <Bookmark className="h-4 w-4" />
            </Button>
          </div>
          <div className="absolute bottom-2 left-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button variant="hero" size="sm" className="w-full gap-2">
              <BookOpen className="h-4 w-4" />
              Read Now
            </Button>
          </div>
        </div>
        <div className="p-3">
          <h3 className="font-medium text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {book.title}
          </h3>
          <p className="text-sm text-muted-foreground">{book.author}</p>
          <div className="flex items-center justify-between mt-2">
            <div className="flex items-center gap-1">
              <Star className="h-3.5 w-3.5 text-yellow-500 fill-yellow-500" />
              <span className="text-sm text-muted-foreground">{book.rating}</span>
            </div>
            <Badge variant="secondary" className="text-xs">
              {book.genre}
            </Badge>
          </div>
        </div>
      </div>
    </Link>
  );
}
