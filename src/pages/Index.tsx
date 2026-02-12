import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { BookCard } from "@/components/books/BookCard";
import { useFeaturedBooks, useTrendingBooks } from "@/hooks/useBooks";
import { useStats, formatNumber } from "@/hooks/useStats";
import { getFeaturedBooks, getTrendingBooks, genres } from "@/data/mockBooks";
import heroImage from "@/assets/hero-library.jpg";
import Footer from "@/components/layout/Footer";
import {
  BookOpen,
  Sparkles,
  Mic,
  TrendingUp,
  Star,
  Users,
  PenTool,
  ChevronRight,
  Play,
  Loader2,
} from "lucide-react";

export default function Index() {
  const [activeGenre, setActiveGenre] = useState("All");
  
  // Fetch from database
  const { data: dbFeaturedBooks, isLoading: loadingFeatured } = useFeaturedBooks();
  const { data: dbTrendingBooks, isLoading: loadingTrending } = useTrendingBooks();
  const { data: stats } = useStats();
  
  // Use database books if available, fallback to mock data
  const featuredBooks = dbFeaturedBooks && dbFeaturedBooks.length > 0 
    ? dbFeaturedBooks 
    : getFeaturedBooks();
  const trendingBooks = dbTrendingBooks && dbTrendingBooks.length > 0 
    ? dbTrendingBooks 
    : getTrendingBooks();

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src={heroImage}
            alt="Digital library"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/50" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        {/* Content */}
        <div className="relative container mx-auto px-4 py-20 md:py-32">
          <div className="max-w-2xl">
            <Badge className="mb-4 gap-2" variant="secondary">
              <Sparkles className="h-3 w-3" />
              AI-Powered Library
            </Badge>
            <h1 className="font-serif text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Gateway to
              <span className="text-primary block">Infinite Stories</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-xl">
              Discover, read, and write amazing stories. Our AI assistant helps you
              find the perfect book, provides summaries, and even assists with your
              creative writing Sarim Dev.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/browse">
                <Button variant="hero" size="xl" className="gap-2">
                  <BookOpen className="h-5 w-5" />
                  Explore Library
                </Button>
              </Link>
              <Link to="/write">
                <Button variant="heroOutline" size="xl" className="gap-2">
                  <PenTool className="h-5 w-5" />
                  Start Writing
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-12 pt-8 border-t border-border/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <BookOpen className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {formatNumber(stats?.booksCount || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Books</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {formatNumber(stats?.readersCount || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Readers</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                  <PenTool className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">
                    {formatNumber(stats?.writersCount || 0)}
                  </p>
                  <p className="text-sm text-muted-foreground">Writers</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <Badge className="mb-4">Features</Badge>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
              Experience Reading Like Never Before
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our platform combines the joy of reading with cutting-edge AI technology
              to create a unique and personalized experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* AI Chatbot */}
            <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Sparkles className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-2">
                AI Assistant
              </h3>
              <p className="text-muted-foreground mb-4">
                Get book recommendations, summaries, and writing help from our
                Cohere-powered AI chatbot available 24/7.
              </p>
              <Button variant="link" className="p-0 gap-1">
                Try it now <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Voice Control */}
            <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mic className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-2">
                Voice Assistant
              </h3>
              <p className="text-muted-foreground mb-4">
                Use voice commands to search books, navigate, and even have books
                read aloud with natural text-to-speech.
              </p>
              <Button variant="link" className="p-0 gap-1">
                Learn more <ChevronRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Reading Experience */}
            <div className="group p-6 rounded-xl bg-card border border-border hover:border-primary/50 hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 rounded-xl bg-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BookOpen className="h-7 w-7 text-primary" />
              </div>
              <h3 className="font-semibold text-xl text-foreground mb-2">
                Immersive Reader
              </h3>
              <p className="text-muted-foreground mb-4">
                Enjoy a distraction-free reading experience with customizable
                themes, fonts, and text-to-speech support.
              </p>
              <Button variant="link" className="p-0 gap-1">
                Explore <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Books */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge className="mb-2 gap-1">
                <Star className="h-3 w-3" />
                Featured
              </Badge>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                Editor's Picks
              </h2>
            </div>
            <Link to="/browse">
              <Button variant="outline" className="gap-2">
                View All <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>

          {loadingFeatured ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid md:grid-cols-3 gap-6">
              {featuredBooks.map((book) => (
                <BookCard key={book.id} book={book} variant="featured" />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Trending Section */}
      <section className="py-16 bg-card/50">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <div>
              <Badge variant="secondary" className="mb-2 gap-1">
                <TrendingUp className="h-3 w-3" />
                Trending
              </Badge>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-foreground">
                Popular Right Now
              </h2>
            </div>
          </div>

          {/* Genre Filter */}
          <div className="flex gap-2 overflow-x-auto pb-4 mb-6 scrollbar-hide">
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

          {loadingTrending ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {trendingBooks.map((book) => (
                <BookCard key={book.id} book={book} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-primary/20 via-primary/10 to-accent/20 p-8 md:p-16">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,hsl(var(--primary)/0.3),transparent_50%)]" />
            <div className="relative flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="text-center md:text-left">
                <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
                  Ready to Start Your Journey?
                </h2>
                <p className="text-muted-foreground max-w-lg">
                  Join millions of readers and writers. Create your free account
                  today and unlock the full power of our AI-enhanced library.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/auth">
                  <Button variant="hero" size="xl">
                    Get Started Free
                  </Button>
                </Link>
                <Button variant="heroOutline" size="xl" className="gap-2">
                  <Play className="h-5 w-5" />
                  Watch Demo
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
