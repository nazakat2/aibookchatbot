import { useState } from "react";
import { Link, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BookCard, Book } from "@/components/books/BookCard";
import { useAuth } from "@/contexts/AuthContext";
import { useUserBooks } from "@/hooks/useUserBooks";
import { useFavorites } from "@/hooks/useFavorites";
import { mockBooks } from "@/data/mockBooks";
import {
  BookOpen,
  Plus,
  Settings,
  BookMarked,
  Clock,
  CheckCircle,
  PenTool,
  Heart,
  Loader2,
} from "lucide-react";

export default function Bookshelf() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState("reading");

  // Fetch user data from database
  const { data: readingBooks, isLoading: loadingReading } = useUserBooks("reading");
  const { data: completedBooks, isLoading: loadingCompleted } = useUserBooks("completed");
  const { data: wantToReadBooks, isLoading: loadingWantToRead } = useUserBooks("want_to_read");
  const { data: favoriteBooks, isLoading: loadingFavorites } = useFavorites();

  // Redirect to auth if not logged in
  if (!authLoading && !user) {
    return <Navigate to="/auth" replace />;
  }

  // Transform user_books with book data to Book format
  const transformUserBook = (userBook: any): Book | null => {
    if (!userBook.book) return null;
    return {
      id: userBook.book.id,
      title: userBook.book.title,
      author: userBook.book.author,
      cover: userBook.book.cover_url || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      rating: 4.5,
      genre: userBook.book.genre || "Fiction",
      chapters: userBook.book.chapters || 1,
      likes: userBook.book.likes_count || 0,
      description: userBook.book.description,
    };
  };

  const transformFavorite = (fav: any): Book | null => {
    if (!fav.book) return null;
    return {
      id: fav.book.id,
      title: fav.book.title,
      author: fav.book.author,
      cover: fav.book.cover_url || "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
      rating: 4.5,
      genre: fav.book.genre || "Fiction",
      chapters: fav.book.chapters || 1,
      likes: fav.book.likes_count || 0,
      description: fav.book.description,
    };
  };

  // Use database data or fall back to mock
  const currentlyReading = readingBooks?.map(transformUserBook).filter(Boolean) as Book[] || [];
  const completed = completedBooks?.map(transformUserBook).filter(Boolean) as Book[] || [];
  const wantToRead = wantToReadBooks?.map(transformUserBook).filter(Boolean) as Book[] || [];
  const favorites = favoriteBooks?.map(transformFavorite).filter(Boolean) as Book[] || [];

  // Fall back to mock data if no database data
  const hasDbData = readingBooks && readingBooks.length > 0;
  
  interface ShelfSection {
    id: string;
    title: string;
    icon: React.ElementType;
    books: Book[];
    loading: boolean;
  }

  const shelfSections: ShelfSection[] = [
    {
      id: "reading",
      title: "Currently Reading",
      icon: BookOpen,
      books: hasDbData ? currentlyReading : mockBooks.slice(0, 3),
      loading: loadingReading,
    },
    {
      id: "completed",
      title: "Completed",
      icon: CheckCircle,
      books: hasDbData ? completed : mockBooks.slice(3, 8),
      loading: loadingCompleted,
    },
    {
      id: "want",
      title: "Want to Read",
      icon: BookMarked,
      books: hasDbData ? wantToRead : mockBooks.slice(5, 10),
      loading: loadingWantToRead,
    },
    {
      id: "favorites",
      title: "Favorites",
      icon: Heart,
      books: hasDbData ? favorites : mockBooks.slice(0, 4),
      loading: loadingFavorites,
    },
  ];

  const myBooks = mockBooks.slice(0, 2).map((book) => ({
    ...book,
    title: `My Story: ${book.title}`,
    author: "You",
  }));

  const currentSection = shelfSections.find((s) => s.id === activeTab);
  const isLoading = authLoading || currentSection?.loading;

  // Stats
  const stats = {
    reading: hasDbData ? currentlyReading.length : 3,
    completed: hasDbData ? completed.length : 24,
    hoursRead: 156, // Would need tracking
    written: myBooks.length,
  };

  return (
    <div className="min-h-screen py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
              My Bookshelf
            </h1>
            <p className="text-muted-foreground">
              Manage your reading collection and track your progress
            </p>
          </div>
          <div className="flex gap-3">
            <Link to="/browse">
              <Button variant="outline" className="gap-2">
                <Plus className="h-4 w-4" />
                Add Books
              </Button>
            </Link>
            <Button variant="ghost" size="icon">
              <Settings className="h-5 w-5" />
            </Button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <BookOpen className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.reading}</p>
                <p className="text-sm text-muted-foreground">Reading</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                <CheckCircle className="h-5 w-5 text-green-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.completed}</p>
                <p className="text-sm text-muted-foreground">Completed</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-500/20 flex items-center justify-center">
                <Clock className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.hoursRead}</p>
                <p className="text-sm text-muted-foreground">Hours Read</p>
              </div>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-card border border-border">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 flex items-center justify-center">
                <PenTool className="h-5 w-5 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stats.written}</p>
                <p className="text-sm text-muted-foreground">Written</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="mb-6 flex-wrap h-auto gap-1">
            {shelfSections.map((section) => (
              <TabsTrigger
                key={section.id}
                value={section.id}
                className="gap-2"
              >
                <section.icon className="h-4 w-4" />
                {section.title}
                <Badge variant="secondary" className="ml-1">
                  {section.books.length}
                </Badge>
              </TabsTrigger>
            ))}
            <TabsTrigger value="written" className="gap-2">
              <PenTool className="h-4 w-4" />
              My Stories
              <Badge variant="secondary" className="ml-1">
                {myBooks.length}
              </Badge>
            </TabsTrigger>
          </TabsList>

          {shelfSections.map((section) => (
            <TabsContent key={section.id} value={section.id}>
              {section.loading ? (
                <div className="flex items-center justify-center py-16">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              ) : section.books.length > 0 ? (
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                  {section.books.map((book) => (
                    <BookCard key={book.id} book={book} />
                  ))}
                </div>
              ) : (
                <EmptyState
                  icon={section.icon}
                  title={`No books in ${section.title}`}
                  description="Start adding books to your collection"
                />
              )}
            </TabsContent>
          ))}

          <TabsContent value="written">
            {myBooks.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6">
                {myBooks.map((book) => (
                  <div key={book.id} className="relative">
                    <BookCard book={book} />
                    <Badge className="absolute top-2 left-2 z-10">Draft</Badge>
                  </div>
                ))}
                <Link
                  to="/write"
                  className="aspect-[2/3] flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-border hover:border-primary/50 hover:bg-accent/50 transition-all group"
                >
                  <Plus className="h-8 w-8 text-muted-foreground group-hover:text-primary mb-2" />
                  <span className="text-sm text-muted-foreground group-hover:text-foreground">
                    Write New Story
                  </span>
                </Link>
              </div>
            ) : (
              <EmptyState
                icon={PenTool}
                title="No stories yet"
                description="Start writing your first story"
                action={
                  <Link to="/write">
                    <Button className="gap-2">
                      <Plus className="h-4 w-4" />
                      Start Writing
                    </Button>
                  </Link>
                }
              />
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

function EmptyState({
  icon: Icon,
  title,
  description,
  action,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  action?: React.ReactNode;
}) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-4">
        <Icon className="h-8 w-8 text-muted-foreground" />
      </div>
      <h3 className="text-lg font-medium text-foreground mb-2">{title}</h3>
      <p className="text-muted-foreground mb-4">{description}</p>
      {action || (
        <Link to="/browse">
          <Button variant="outline">Browse Library</Button>
        </Link>
      )}
    </div>
  );
}
