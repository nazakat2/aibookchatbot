import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookCard } from "@/components/books/BookCard";
import { ReviewSection } from "@/components/books/ReviewSection";
import { useBook, useBooks } from "@/hooks/useBooks";
import { useIsFavorite, useToggleFavorite } from "@/hooks/useFavorites";
import { useUserBookStatus, useAddToBookshelf } from "@/hooks/useUserBooks";
import { useAuth } from "@/contexts/AuthContext";
import { useBookRating } from "@/hooks/useComments";
import { mockBooks } from "@/data/mockBooks";
import { toast } from "sonner";
import {
  BookOpen,
  Heart,
  Bookmark,
  Share2,
  Star,
  Clock,
  User,
  Play,
  ChevronLeft,
  Volume2,
  Loader2,
} from "lucide-react";

export default function BookDetail() {
  const { id } = useParams();
  const { user } = useAuth();
  
  // Fetch book from database
  const { data: dbBook, isLoading: loadingBook } = useBook(id);
  const { data: relatedDbBooks } = useBooks({ limit: 4 });
  const { data: isFavorite } = useIsFavorite(id);
  const { data: userBookStatus } = useUserBookStatus(id);
  const { data: ratingData } = useBookRating(id);
  
  const toggleFavorite = useToggleFavorite();
  const addToBookshelf = useAddToBookshelf();

  // Fallback to mock data
  const mockBook = mockBooks.find((b) => b.id === id) || mockBooks[0];
  const book = dbBook || mockBook;
  
  const relatedBooks = relatedDbBooks && relatedDbBooks.length > 0
    ? relatedDbBooks.filter(b => b.id !== id).slice(0, 4)
    : mockBooks.filter((b) => b.genre === mockBook.genre && b.id !== mockBook.id).slice(0, 4);

  const [isBookmarked, setIsBookmarked] = useState(false);

  const chapters = [
    { number: 1, title: "The Beginning", readTime: "15 min" },
    { number: 2, title: "A New Discovery", readTime: "12 min" },
    { number: 3, title: "Into the Unknown", readTime: "18 min" },
    { number: 4, title: "Revelations", readTime: "14 min" },
    { number: 5, title: "The Journey Continues", readTime: "16 min" },
  ];

  const handleToggleFavorite = async () => {
    if (!user) {
      toast.error("Please sign in to add favorites");
      return;
    }
    try {
      await toggleFavorite.mutateAsync({ bookId: id!, isFavorite: !!isFavorite });
      toast.success(isFavorite ? "Removed from favorites" : "Added to favorites");
    } catch (error) {
      toast.error("Failed to update favorites");
    }
  };

  const handleAddToBookshelf = async () => {
    if (!user) {
      toast.error("Please sign in to save books");
      return;
    }
    try {
      await addToBookshelf.mutateAsync({ bookId: id!, status: "want_to_read" });
      toast.success("Added to your bookshelf");
    } catch (error) {
      toast.error("Failed to add to bookshelf");
    }
  };

  if (loadingBook) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  const displayRating = ratingData?.average || book.rating;
  const ratingCount = ratingData?.count || 0;

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Back Button */}
        <Link to="/browse">
          <Button variant="ghost" size="sm" className="mb-6 gap-2">
            <ChevronLeft className="h-4 w-4" />
            Back to Library
          </Button>
        </Link>

        {/* Book Header */}
        <div className="flex flex-col lg:flex-row gap-8 mb-12">
          {/* Cover */}
          <div className="lg:w-80 shrink-0">
            <div className="relative aspect-[2/3] rounded-xl overflow-hidden shadow-2xl">
              <img
                src={book.cover}
                alt={book.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1">
            <Badge className="mb-3">{book.genre}</Badge>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
              {book.title}
            </h1>
            <p className="text-lg text-muted-foreground mb-4">by {book.author}</p>

            {/* Stats */}
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
                <span className="font-semibold">{displayRating}</span>
                <span className="text-muted-foreground">
                  ({ratingCount > 0 ? `${ratingCount} reviews` : "No reviews yet"})
                </span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <BookOpen className="h-4 w-4" />
                <span>{book.chapters} chapters</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="h-4 w-4" />
                <span>~8 hours</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Heart className="h-4 w-4" />
                <span>{book.likes.toLocaleString()} likes</span>
              </div>
            </div>

            {/* Description */}
            <p className="text-foreground mb-6 leading-relaxed">
              {book.description ||
                "A captivating story that will transport you to another world. Follow the journey of unforgettable characters as they navigate love, loss, and the pursuit of their dreams. This masterfully crafted narrative weaves together themes of hope and resilience in a way that will stay with you long after the final page."}
            </p>

            {/* Actions */}
            <div className="flex flex-wrap gap-3 mb-8">
              <Link to={`/read/${book.id}`}>
                <Button variant="hero" size="lg" className="gap-2">
                  <BookOpen className="h-5 w-5" />
                  Start Reading
                </Button>
              </Link>
              <Button variant="heroOutline" size="lg" className="gap-2">
                <Play className="h-5 w-5" />
                <Volume2 className="h-5 w-5" />
                Listen
              </Button>
              <Button
                variant={isFavorite ? "default" : "outline"}
                size="lg"
                onClick={handleToggleFavorite}
                disabled={toggleFavorite.isPending}
              >
                <Heart
                  className={`h-5 w-5 ${isFavorite ? "fill-current" : ""}`}
                />
              </Button>
              <Button
                variant={userBookStatus ? "default" : "outline"}
                size="lg"
                onClick={handleAddToBookshelf}
                disabled={addToBookshelf.isPending}
              >
                <Bookmark
                  className={`h-5 w-5 ${userBookStatus ? "fill-current" : ""}`}
                />
              </Button>
              <Button variant="outline" size="lg">
                <Share2 className="h-5 w-5" />
              </Button>
            </div>

            {/* Author */}
            <div className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-medium text-foreground">{book.author}</p>
                <p className="text-sm text-muted-foreground">
                  23 books • 1.2M followers
                </p>
              </div>
              <Button variant="outline" size="sm" className="ml-auto">
                Follow
              </Button>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs defaultValue="chapters" className="mb-12">
          <TabsList className="mb-6">
            <TabsTrigger value="chapters">Chapters</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
            <TabsTrigger value="similar">Similar Books</TabsTrigger>
          </TabsList>

          <TabsContent value="chapters">
            <div className="space-y-2">
              {chapters.map((chapter) => (
                <Link
                  key={chapter.number}
                  to={`/read/${book.id}?chapter=${chapter.number}`}
                >
                  <div className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border hover:border-primary/50 hover:shadow-md transition-all group">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary font-medium group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      {chapter.number}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">
                        {chapter.title}
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        {chapter.readTime} read
                      </p>
                    </div>
                    <BookOpen className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                </Link>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="reviews">
            <ReviewSection bookId={id!} />
          </TabsContent>

          <TabsContent value="similar">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {relatedBooks.map((relatedBook) => (
                <BookCard key={relatedBook.id} book={relatedBook} />
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
