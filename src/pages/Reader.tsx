import { useState, useEffect, useRef, useCallback } from "react";
import { useParams, Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Input } from "@/components/ui/input";
import { mockBooks } from "@/data/mockBooks";
import { useBook } from "@/hooks/useBooks";
import { useAuth } from "@/contexts/AuthContext";
import { useUserBookStatus, useAddToBookshelf, useUpdateReadingProgress } from "@/hooks/useUserBooks";
import { useBookmarks, useCreateBookmark, useDeleteBookmark } from "@/hooks/useBookmarks";
import {
  ChevronLeft,
  ChevronRight,
  Settings,
  Bookmark,
  BookmarkPlus,
  Moon,
  Sun,
  Volume2,
  VolumeX,
  Play,
  Pause,
  SkipBack,
  SkipForward,
  Type,
  AlignLeft,
  AlignCenter,
  AlignJustify,
  Home,
  Trash2,
  Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";

type Theme = "light" | "dark" | "sepia";
type TextAlign = "left" | "center" | "justify";

export default function Reader() {
  const { id } = useParams();
  const { user } = useAuth();
  const [showControls, setShowControls] = useState(true);
  const [currentChapter, setCurrentChapter] = useState(1);
  const [fontSize, setFontSize] = useState(18);
  const [theme, setTheme] = useState<Theme>("light");
  const [textAlign, setTextAlign] = useState<TextAlign>("left");
  const [isPlaying, setIsPlaying] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState(1);
  const [progress, setProgress] = useState(0);
  const [ttsSupported, setTtsSupported] = useState(false);
  const [currentSentence, setCurrentSentence] = useState(-1);
  const [bookmarkNote, setBookmarkNote] = useState("");
  const [showBookmarkDialog, setShowBookmarkDialog] = useState(false);
  
  const { toast } = useToast();
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Database hooks
  const { data: dbBook } = useBook(id);
  const { data: userBookStatus } = useUserBookStatus(id);
  const { data: bookmarks } = useBookmarks(id);
  const addToBookshelf = useAddToBookshelf();
  const updateProgress = useUpdateReadingProgress();
  const createBookmark = useCreateBookmark();
  const deleteBookmark = useDeleteBookmark();

  const mockBook = mockBooks.find((b) => b.id === id) || mockBooks[0];
  const book = dbBook || mockBook;

  // Initialize from saved progress
  useEffect(() => {
    if (userBookStatus) {
      if (userBookStatus.current_chapter) {
        setCurrentChapter(userBookStatus.current_chapter);
      }
      if (userBookStatus.progress_percent) {
        setProgress(userBookStatus.progress_percent);
      }
    }
  }, [userBookStatus]);

  // Check if current chapter is bookmarked
  const currentBookmark = bookmarks?.find(b => b.chapter === currentChapter);

  // Save reading progress when chapter changes
  useEffect(() => {
    if (user && id && currentChapter > 0) {
      const totalChapters = book.chapters || 10;
      const progressPercent = Math.round((currentChapter / totalChapters) * 100);
      
      // Debounce the save
      const saveTimeout = setTimeout(async () => {
        try {
          // First ensure book is in reading list
          if (!userBookStatus) {
            await addToBookshelf.mutateAsync({ bookId: id, status: "reading" });
          }
          // Then update progress
          await updateProgress.mutateAsync({
            bookId: id,
            currentChapter,
            progressPercent,
          });
        } catch (error) {
          // Silently fail - progress saving should not interrupt reading
          console.error("Failed to save progress:", error);
        }
      }, 1000);
      
      return () => clearTimeout(saveTimeout);
    }
  }, [currentChapter, user, id, book.chapters]);

  // Bookmark handlers
  const handleCreateBookmark = async () => {
    if (!user || !id) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save bookmarks",
        variant: "destructive",
      });
      return;
    }

    try {
      await createBookmark.mutateAsync({
        bookId: id,
        chapter: currentChapter,
        position: currentSentence >= 0 ? currentSentence : 0,
        note: bookmarkNote || undefined,
      });
      setBookmarkNote("");
      setShowBookmarkDialog(false);
      toast({
        title: "Bookmark saved",
        description: `Bookmarked Chapter ${currentChapter}`,
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to save bookmark",
        variant: "destructive",
      });
    }
  };

  const handleDeleteBookmark = async (bookmarkId: string) => {
    try {
      await deleteBookmark.mutateAsync(bookmarkId);
      toast({
        title: "Bookmark removed",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to remove bookmark",
        variant: "destructive",
      });
    }
  };

  const paragraphs = [
    "The morning sun cast long shadows across the dusty road as Elena made her way through the village. She had walked this path countless times before, yet today something felt different. The air seemed to hum with an unseen energy, and the familiar faces of neighbors passed her by without their usual greetings.",
    "She clutched the worn leather satchel closer to her chest, feeling the weight of the ancient book within. Her grandmother had entrusted it to her with a warning: \"Only open it when the time is right. You'll know when that moment comes.\"",
    "But how would she know? How could anyone prepare for something they couldn't understand?",
    "The village square was already bustling with activity when she arrived. Merchants called out their wares, children darted between the stalls, and the old fountain at the center splashed its eternal melody. Elena found herself drawn to the shade of the great oak tree—the one that had stood there for centuries, witnessing the rise and fall of kingdoms.",
    "It was there that she saw him. A stranger with eyes the color of storm clouds and a presence that seemed to bend the very light around him. He smiled, and in that moment, Elena knew her life was about to change forever.",
    "\"You have something that belongs to me,\" he said, his voice as smooth as silk yet carrying an edge of danger.",
    "Elena's hand tightened on the satchel. The book within seemed to grow warm, as if awakening from a long slumber. She had promised her grandmother she would protect it with her life. And as she looked into those storm-gray eyes, she realized that promise might soon be tested.",
    "The stranger took a step closer. Around them, the village continued its daily rhythm, oblivious to the cosmic drama unfolding beneath the ancient oak. But Elena could feel it—the shift in reality, the thin veil between worlds growing thinner.",
    "\"I don't know what you're talking about,\" she said, her voice steadier than she felt.",
    "His smile widened. \"Oh, but you do. The Book of Endless Chapters. It has been searching for a worthy keeper for a thousand years. And somehow, it found its way to you.\"",
  ];

  const themeStyles = {
    light: "bg-card text-foreground",
    dark: "bg-[#1a1a2e] text-gray-200",
    sepia: "bg-[#f4ecd8] text-[#5c4b37]",
  };

  // Check TTS support
  useEffect(() => {
    if ('speechSynthesis' in window) {
      setTtsSupported(true);
    }
  }, []);

  // Handle controls visibility
  useEffect(() => {
    let hideTimeout: NodeJS.Timeout;
    if (showControls && !isPlaying) {
      hideTimeout = setTimeout(() => setShowControls(false), 3000);
    }
    return () => clearTimeout(hideTimeout);
  }, [showControls, isPlaying]);

  // Cleanup TTS on unmount
  useEffect(() => {
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleMouseMove = () => {
    setShowControls(true);
  };

  const speak = useCallback((text: string, sentenceIndex: number) => {
    if (!ttsSupported) return;

    window.speechSynthesis.cancel();
    
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = playbackSpeed;
    utterance.pitch = 1;
    
    // Try to get a good voice
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find(v => v.lang.startsWith('en') && v.name.includes('Google')) 
      || voices.find(v => v.lang.startsWith('en'));
    if (englishVoice) {
      utterance.voice = englishVoice;
    }

    utterance.onstart = () => {
      setCurrentSentence(sentenceIndex);
    };

    utterance.onend = () => {
      // Move to next paragraph
      if (sentenceIndex < paragraphs.length - 1 && isPlaying) {
        speak(paragraphs[sentenceIndex + 1], sentenceIndex + 1);
        setProgress(((sentenceIndex + 1) / paragraphs.length) * 100);
      } else {
        setIsPlaying(false);
        setCurrentSentence(-1);
        setProgress(100);
      }
    };

    utterance.onerror = () => {
      setIsPlaying(false);
      setCurrentSentence(-1);
    };

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [ttsSupported, playbackSpeed, paragraphs, isPlaying]);

  const handlePlayPause = useCallback(() => {
    if (!ttsSupported) {
      toast({
        title: "Not supported",
        description: "Text-to-speech is not supported in your browser",
        variant: "destructive",
      });
      return;
    }

    if (isPlaying) {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setCurrentSentence(-1);
    } else {
      setIsPlaying(true);
      const startIndex = currentSentence >= 0 ? currentSentence : 0;
      speak(paragraphs[startIndex], startIndex);
    }
  }, [isPlaying, ttsSupported, currentSentence, speak, paragraphs, toast]);

  const handleSkipBack = () => {
    const newIndex = Math.max(0, currentSentence - 1);
    setCurrentSentence(newIndex);
    if (isPlaying) {
      window.speechSynthesis.cancel();
      speak(paragraphs[newIndex], newIndex);
    }
    setProgress((newIndex / paragraphs.length) * 100);
  };

  const handleSkipForward = () => {
    const newIndex = Math.min(paragraphs.length - 1, currentSentence + 1);
    setCurrentSentence(newIndex);
    if (isPlaying) {
      window.speechSynthesis.cancel();
      speak(paragraphs[newIndex], newIndex);
    }
    setProgress((newIndex / paragraphs.length) * 100);
  };

  const handleSpeedChange = () => {
    const speeds = [0.5, 0.75, 1, 1.25, 1.5, 2];
    const currentIndex = speeds.indexOf(playbackSpeed);
    const nextIndex = (currentIndex + 1) % speeds.length;
    setPlaybackSpeed(speeds[nextIndex]);
    
    // If currently playing, restart with new speed
    if (isPlaying && currentSentence >= 0) {
      window.speechSynthesis.cancel();
      setTimeout(() => {
        speak(paragraphs[currentSentence], currentSentence);
      }, 100);
    }
  };

  return (
    <div
      className={cn(
        "min-h-screen transition-colors duration-300",
        themeStyles[theme]
      )}
      onMouseMove={handleMouseMove}
      onClick={() => setShowControls(true)}
    >
      {/* Top Bar */}
      <div
        className={cn(
          "fixed top-0 left-0 right-0 z-50 bg-card/95 backdrop-blur border-b border-border transition-transform duration-300",
          showControls ? "translate-y-0" : "-translate-y-full"
        )}
      >
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link to={`/book/${book.id}`}>
              <Button variant="ghost" size="icon">
                <ChevronLeft className="h-5 w-5" />
              </Button>
            </Link>
            <div>
              <h1 className="font-medium text-foreground line-clamp-1">{book.title}</h1>
              <p className="text-sm text-muted-foreground">
                Chapter {currentChapter}: The Beginning
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Bookmark Button */}
            <Dialog open={showBookmarkDialog} onOpenChange={setShowBookmarkDialog}>
              <DialogTrigger asChild>
                <Button
                  variant={currentBookmark ? "default" : "ghost"}
                  size="icon"
                  onClick={(e) => {
                    if (currentBookmark) {
                      e.preventDefault();
                      handleDeleteBookmark(currentBookmark.id);
                    }
                  }}
                >
                  {currentBookmark ? (
                    <Bookmark className="h-5 w-5 fill-current" />
                  ) : (
                    <BookmarkPlus className="h-5 w-5" />
                  )}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Add Bookmark</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Note (optional)</label>
                    <Input
                      placeholder="Add a note about this section..."
                      value={bookmarkNote}
                      onChange={(e) => setBookmarkNote(e.target.value)}
                    />
                  </div>
                  <div className="flex gap-2">
                    <Button
                      onClick={handleCreateBookmark}
                      disabled={createBookmark.isPending}
                      className="flex-1"
                    >
                      {createBookmark.isPending && <Loader2 className="h-4 w-4 animate-spin mr-2" />}
                      Save Bookmark
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>

            {/* Settings Sheet */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon">
                  <Settings className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent>
                <SheetHeader>
                  <SheetTitle>Reading Settings</SheetTitle>
                </SheetHeader>
                <div className="space-y-6 mt-6">
                  {/* Font Size */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Font Size
                    </label>
                    <div className="flex items-center gap-4">
                      <Type className="h-4 w-4" />
                      <Slider
                        value={[fontSize]}
                        onValueChange={([v]) => setFontSize(v)}
                        min={14}
                        max={28}
                        step={2}
                        className="flex-1"
                      />
                      <span className="text-sm w-8">{fontSize}</span>
                    </div>
                  </div>

                  {/* Theme */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Theme
                    </label>
                    <div className="flex gap-2">
                      <Button
                        variant={theme === "light" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("light")}
                        className="flex-1"
                      >
                        <Sun className="h-4 w-4 mr-2" />
                        Light
                      </Button>
                      <Button
                        variant={theme === "dark" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("dark")}
                        className="flex-1"
                      >
                        <Moon className="h-4 w-4 mr-2" />
                        Dark
                      </Button>
                      <Button
                        variant={theme === "sepia" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setTheme("sepia")}
                        className="flex-1"
                      >
                        Sepia
                      </Button>
                    </div>
                  </div>

                  {/* Text Align */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Text Alignment
                    </label>
                    <div className="flex gap-2">
                      <Button
                        variant={textAlign === "left" ? "default" : "outline"}
                        size="icon"
                        onClick={() => setTextAlign("left")}
                      >
                        <AlignLeft className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={textAlign === "center" ? "default" : "outline"}
                        size="icon"
                        onClick={() => setTextAlign("center")}
                      >
                        <AlignCenter className="h-4 w-4" />
                      </Button>
                      <Button
                        variant={textAlign === "justify" ? "default" : "outline"}
                        size="icon"
                        onClick={() => setTextAlign("justify")}
                      >
                        <AlignJustify className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>

                  {/* TTS Settings */}
                  <div>
                    <label className="text-sm font-medium mb-3 block">
                      Text-to-Speech
                    </label>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-sm">Playback Speed</span>
                        <Button variant="outline" size="sm" onClick={handleSpeedChange}>
                          {playbackSpeed}x
                        </Button>
                      </div>
                      <p className="text-xs text-muted-foreground">
                        {ttsSupported 
                          ? "TTS is available in your browser"
                          : "TTS is not supported in your browser"
                        }
                      </p>
                    </div>
                  </div>
                </div>
              </SheetContent>
            </Sheet>

            <Link to="/">
              <Button variant="ghost" size="icon">
                <Home className="h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-4 py-24" ref={contentRef}>
        <article
          className="max-w-2xl mx-auto font-serif leading-relaxed"
          style={{
            fontSize: `${fontSize}px`,
            textAlign,
          }}
        >
          <h2 className="text-2xl font-bold mb-8 text-center">
            Chapter {currentChapter}: The Beginning
          </h2>
          {paragraphs.map((paragraph, index) => (
            <p 
              key={index} 
              className={cn(
                "mb-6 indent-8 transition-all duration-300 rounded-lg px-2 py-1 -mx-2",
                currentSentence === index && isPlaying && "bg-primary/20 scale-[1.01]"
              )}
            >
              {paragraph}
            </p>
          ))}
        </article>
      </div>

      {/* Bottom Controls */}
      <div
        className={cn(
          "fixed bottom-0 left-0 right-0 z-50 bg-card/95 backdrop-blur border-t border-border transition-transform duration-300",
          showControls ? "translate-y-0" : "translate-y-full"
        )}
      >
        <div className="container mx-auto px-4 py-4">
          {/* Progress Bar */}
          <div className="mb-4">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div
                className="h-full bg-primary transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="flex justify-between text-xs text-muted-foreground mt-1">
              <span>{Math.round(progress)}% complete</span>
              <span>Chapter {currentChapter} of {book.chapters}</span>
            </div>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-between">
            {/* Prev Chapter */}
            <Button
              variant="outline"
              onClick={() =>
                setCurrentChapter((c) => Math.max(1, c - 1))
              }
              disabled={currentChapter === 1}
              className="gap-2"
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            {/* TTS Controls */}
            <div className="flex items-center gap-1 sm:gap-2">
              <Button
                variant="ghost"
                size="icon"
                onClick={handleSkipBack}
                disabled={!ttsSupported || currentSentence <= 0}
                aria-label="Previous paragraph"
              >
                <SkipBack className="h-4 w-4" />
              </Button>
              
              <Button
                variant={isPlaying ? "default" : "outline"}
                size="icon"
                onClick={handlePlayPause}
                disabled={!ttsSupported}
                className="h-12 w-12"
                aria-label={isPlaying ? "Pause" : "Play"}
              >
                {isPlaying ? (
                  <Pause className="h-5 w-5" />
                ) : (
                  <Play className="h-5 w-5" />
                )}
              </Button>

              <Button
                variant="ghost"
                size="icon"
                onClick={handleSkipForward}
                disabled={!ttsSupported || currentSentence >= paragraphs.length - 1}
                aria-label="Next paragraph"
              >
                <SkipForward className="h-4 w-4" />
              </Button>

              <Button
                variant="outline"
                size="sm"
                onClick={handleSpeedChange}
                className="hidden sm:flex min-w-[3rem]"
              >
                {playbackSpeed}x
              </Button>

              <Button 
                variant="ghost" 
                size="icon"
                className={cn(ttsSupported && isPlaying && "text-primary")}
              >
                {ttsSupported ? (
                  <Volume2 className="h-5 w-5" />
                ) : (
                  <VolumeX className="h-5 w-5" />
                )}
              </Button>
            </div>

            {/* Next Chapter */}
            <Button
              variant="outline"
              onClick={() =>
                setCurrentChapter((c) => Math.min(book.chapters, c + 1))
              }
              disabled={currentChapter === book.chapters}
              className="gap-2"
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
