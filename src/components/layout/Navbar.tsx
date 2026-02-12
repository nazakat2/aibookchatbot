import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { SearchWithAutocomplete } from "@/components/search/SearchWithAutocomplete";
import { useAuth } from "@/contexts/AuthContext";
import {
  BookOpen,
  Search,
  Menu,
  X,
  Mic,
  MessageCircle,
  User,
  Library,
  PenTool,
  LogOut,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

interface NavbarProps {
  onChatOpen: () => void;
}

export function Navbar({ onChatOpen }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { user, signOut } = useAuth();

  const navLinks = [
    { href: "/", label: "Home", icon: BookOpen },
    { href: "/browse", label: "Browse", icon: Library },
    { href: "/write", label: "Write", icon: PenTool },
    { href: "/bookshelf", label: "My Shelf", icon: BookOpen },
  ];

  const isActive = (path: string) => location.pathname === path;

  const handleSignOut = async () => {
    await signOut();
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border/50 bg-card/80 backdrop-blur-lg">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="relative">
              <BookOpen className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <div className="absolute -inset-1 bg-primary/20 blur-lg rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <span className="font-serif text-xl font-bold text-foreground">
              Libraria
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link key={link.href} to={link.href}>
                <Button
                  variant={isActive(link.href) ? "default" : "ghost"}
                  size="sm"
                  className={cn(
                    "gap-2",
                    isActive(link.href) && "shadow-md"
                  )}
                >
                  <link.icon className="h-4 w-4" />
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>

          {/* Search & Actions */}
          <div className="flex items-center gap-2">
            {/* Search */}
            <div
              className={cn(
                "hidden md:flex items-center transition-all duration-300",
                isSearchOpen ? "w-72" : "w-10"
              )}
            >
              {isSearchOpen ? (
                <div className="relative w-full">
                  <SearchWithAutocomplete
                    placeholder="Search books, authors..."
                    variant="compact"
                  />
                  <Button
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 z-10"
                    onClick={() => setIsSearchOpen(false)}
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => setIsSearchOpen(true)}
                >
                  <Search className="h-5 w-5" />
                </Button>
              )}
            </div>

            {/* Voice Assistant */}
            <Button
              variant="glass"
              size="icon"
              className="hidden md:flex"
              aria-label="Voice assistant"
            >
              <Mic className="h-5 w-5" />
            </Button>

            {/* AI Chat */}
            <Button
              variant="default"
              size="icon"
              onClick={onChatOpen}
              className="relative"
              aria-label="Open AI assistant"
            >
              <MessageCircle className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-accent-foreground rounded-full animate-pulse" />
            </Button>

            {/* User Menu */}
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon" className="hidden md:flex">
                    <User className="h-5 w-5" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <div className="px-2 py-1.5">
                    <p className="text-sm font-medium">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link to="/bookshelf" className="cursor-pointer">
                      <Library className="h-4 w-4 mr-2" />
                      My Bookshelf
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link to="/write" className="cursor-pointer">
                      <PenTool className="h-4 w-4 mr-2" />
                      My Stories
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer text-destructive">
                    <LogOut className="h-4 w-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <Link to="/auth">
                <Button variant="outline" size="sm" className="hidden md:flex gap-2">
                  <User className="h-4 w-4" />
                  Sign In
                </Button>
              </Link>
            )}

            {/* Mobile Menu Toggle */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-border/50 animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              {/* Mobile Search */}
              <div className="mb-2">
                <SearchWithAutocomplete
                  placeholder="Search books, authors..."
                />
              </div>

              {navLinks.map((link) => (
                <Link key={link.href} to={link.href}>
                  <Button
                    variant={isActive(link.href) ? "default" : "ghost"}
                    className="w-full justify-start gap-2"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <link.icon className="h-4 w-4" />
                    {link.label}
                  </Button>
                </Link>
              ))}

              <div className="flex gap-2 mt-2">
                <Button variant="glass" className="flex-1 gap-2">
                  <Mic className="h-4 w-4" />
                  Voice
                </Button>
                {user ? (
                  <Button
                    variant="outline"
                    className="flex-1 gap-2"
                    onClick={handleSignOut}
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </Button>
                ) : (
                  <Link to="/auth" className="flex-1">
                    <Button variant="outline" className="w-full gap-2">
                      <User className="h-4 w-4" />
                      Sign In
                    </Button>
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
