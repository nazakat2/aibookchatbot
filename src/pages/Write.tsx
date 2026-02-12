import { useState } from "react";
import { useNavigate, Navigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/contexts/AuthContext";
import { useCreateBook, useUpdateBook } from "@/hooks/useBooks";
import { genres } from "@/data/mockBooks";
import { toast } from "sonner";
import {
  Save,
  Eye,
  Plus,
  Trash2,
  GripVertical,
  Sparkles,
  Bold,
  Italic,
  Underline,
  List,
  ListOrdered,
  Quote,
  Image,
  Link2,
  Undo,
  Redo,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Heading1,
  Heading2,
  FileText,
  Clock,
  Upload,
  Loader2,
  Send,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

interface Chapter {
  id: string;
  title: string;
  content: string;
  wordCount: number;
}

export default function Write() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();
  const createBook = useCreateBook();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [genre, setGenre] = useState("");
  const [coverUrl, setCoverUrl] = useState("");
  const [isPublished, setIsPublished] = useState(false);
  const [chapters, setChapters] = useState<Chapter[]>([
    {
      id: "1",
      title: "Chapter 1: The Beginning",
      content: "",
      wordCount: 0,
    },
  ]);
  const [activeChapter, setActiveChapter] = useState("1");
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  // Redirect to auth if not logged in
  if (!authLoading && !user) {
    return <Navigate to="/auth" replace />;
  }

  const currentChapter = chapters.find((c) => c.id === activeChapter);

  const updateChapterContent = (content: string) => {
    setChapters((prev) =>
      prev.map((c) =>
        c.id === activeChapter
          ? {
              ...c,
              content,
              wordCount: content.split(/\s+/).filter(Boolean).length,
            }
          : c
      )
    );
  };

  const updateChapterTitle = (chapterId: string, newTitle: string) => {
    setChapters((prev) =>
      prev.map((c) =>
        c.id === chapterId ? { ...c, title: newTitle } : c
      )
    );
  };

  const addChapter = () => {
    const newChapter: Chapter = {
      id: Date.now().toString(),
      title: `Chapter ${chapters.length + 1}: Untitled`,
      content: "",
      wordCount: 0,
    };
    setChapters((prev) => [...prev, newChapter]);
    setActiveChapter(newChapter.id);
  };

  const deleteChapter = (id: string) => {
    if (chapters.length === 1) return;
    setChapters((prev) => prev.filter((c) => c.id !== id));
    if (activeChapter === id) {
      setActiveChapter(chapters[0].id);
    }
  };

  const handleSave = async (publish: boolean = false) => {
    if (!title.trim()) {
      toast.error("Please enter a title for your book");
      return;
    }

    if (!genre) {
      toast.error("Please select a genre");
      return;
    }

    if (chapters.every(c => c.content.trim() === "")) {
      toast.error("Please write some content before saving");
      return;
    }

    setIsSaving(true);

    try {
      // Prepare chapter content as JSON
      const chaptersContent = chapters.map((c, index) => ({
        number: index + 1,
        title: c.title,
        content: c.content,
      }));

      await createBook.mutateAsync({
        title: title.trim(),
        author: user?.user_metadata?.full_name || user?.email || "Anonymous",
        description: description.trim() || null,
        genre,
        chapters: chapters.length,
        content: chaptersContent,
        cover_url: coverUrl || null,
        is_published: publish,
        created_by: user?.id,
      });

      setLastSaved(new Date());
      toast.success(publish ? "Book published successfully!" : "Book saved as draft!");

      if (publish) {
        navigate("/bookshelf");
      }
    } catch (error) {
      console.error("Failed to save book:", error);
      toast.error("Failed to save book. Please try again.");
    } finally {
      setIsSaving(false);
    }
  };

  const totalWords = chapters.reduce((sum, c) => sum + c.wordCount, 0);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Sidebar */}
          <aside className="lg:w-72 shrink-0">
            <div className="sticky top-24 space-y-6">
              {/* Book Info */}
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-4">Book Details</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">
                      Title *
                    </label>
                    <Input
                      placeholder="Enter your book title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">
                      Description
                    </label>
                    <Textarea
                      placeholder="Write a compelling description..."
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      rows={3}
                    />
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">
                      Genre *
                    </label>
                    <Select value={genre} onValueChange={setGenre}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select genre" />
                      </SelectTrigger>
                      <SelectContent>
                        {genres.slice(1).map((g) => (
                          <SelectItem key={g} value={g}>
                            {g}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="text-sm text-muted-foreground mb-1 block">
                      Cover Image URL
                    </label>
                    <Input
                      placeholder="https://example.com/cover.jpg"
                      value={coverUrl}
                      onChange={(e) => setCoverUrl(e.target.value)}
                    />
                    {coverUrl && (
                      <img
                        src={coverUrl}
                        alt="Cover preview"
                        className="mt-2 w-full aspect-[2/3] object-cover rounded-lg"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>

              {/* Chapters */}
              <div className="p-4 rounded-xl bg-card border border-border">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-foreground">Chapters</h3>
                  <Button variant="ghost" size="icon" onClick={addChapter}>
                    <Plus className="h-4 w-4" />
                  </Button>
                </div>
                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {chapters.map((chapter) => (
                    <div
                      key={chapter.id}
                      className={cn(
                        "flex items-center gap-2 p-2 rounded-lg cursor-pointer transition-colors group",
                        activeChapter === chapter.id
                          ? "bg-primary/10 border border-primary/30"
                          : "hover:bg-muted"
                      )}
                      onClick={() => setActiveChapter(chapter.id)}
                    >
                      <GripVertical className="h-4 w-4 text-muted-foreground" />
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">
                          {chapter.title}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {chapter.wordCount} words
                        </p>
                      </div>
                      {chapters.length > 1 && (
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6 opacity-0 group-hover:opacity-100"
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteChapter(chapter.id);
                          }}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div className="p-4 rounded-xl bg-card border border-border">
                <h3 className="font-semibold text-foreground mb-4">Statistics</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Total Words
                    </span>
                    <span className="font-medium">{totalWords.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Chapters
                    </span>
                    <span className="font-medium">{chapters.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm text-muted-foreground">
                      Est. Read Time
                    </span>
                    <span className="font-medium">
                      {Math.ceil(totalWords / 200)} min
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="space-y-2">
                <Button
                  className="w-full gap-2"
                  onClick={() => handleSave(false)}
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Save className="h-4 w-4" />
                  )}
                  Save Draft
                </Button>
                
                <AlertDialog>
                  <AlertDialogTrigger asChild>
                    <Button
                      variant="hero"
                      className="w-full gap-2"
                      disabled={isSaving}
                    >
                      <Send className="h-4 w-4" />
                      Publish Book
                    </Button>
                  </AlertDialogTrigger>
                  <AlertDialogContent>
                    <AlertDialogHeader>
                      <AlertDialogTitle>Publish your book?</AlertDialogTitle>
                      <AlertDialogDescription>
                        This will make your book visible to all readers. You can unpublish it later if needed.
                      </AlertDialogDescription>
                    </AlertDialogHeader>
                    <AlertDialogFooter>
                      <AlertDialogCancel>Cancel</AlertDialogCancel>
                      <AlertDialogAction onClick={() => handleSave(true)}>
                        Publish
                      </AlertDialogAction>
                    </AlertDialogFooter>
                  </AlertDialogContent>
                </AlertDialog>
              </div>
            </div>
          </aside>

          {/* Editor */}
          <main className="flex-1">
            {/* Toolbar */}
            <div className="sticky top-16 z-10 bg-background py-4">
              <div className="flex items-center justify-between gap-4 mb-4">
                <Input
                  value={currentChapter?.title || ""}
                  onChange={(e) =>
                    activeChapter && updateChapterTitle(activeChapter, e.target.value)
                  }
                  className="text-lg font-semibold border-none shadow-none px-0 focus-visible:ring-0"
                  placeholder="Chapter title..."
                />
                <div className="flex items-center gap-2">
                  {lastSaved && (
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Saved {lastSaved.toLocaleTimeString()}
                    </span>
                  )}
                  <Button variant="outline" size="sm" className="gap-2">
                    <Eye className="h-4 w-4" />
                    Preview
                  </Button>
                </div>
              </div>

              {/* Formatting Toolbar */}
              <div className="flex items-center gap-1 p-2 rounded-lg bg-card border border-border overflow-x-auto">
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Undo className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Redo className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Heading1 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Heading2 className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Bold className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Italic className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Underline className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="ghost" size="icon" className="shrink-0">
                  <AlignLeft className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <AlignCenter className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <AlignRight className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="ghost" size="icon" className="shrink-0">
                  <List className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <ListOrdered className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Quote className="h-4 w-4" />
                </Button>
                <div className="w-px h-6 bg-border mx-1" />
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Link2 className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="shrink-0">
                  <Image className="h-4 w-4" />
                </Button>
                <div className="flex-1" />
                <Button variant="outline" size="sm" className="gap-2 shrink-0">
                  <Sparkles className="h-4 w-4" />
                  AI Assist
                </Button>
              </div>
            </div>

            {/* Editor Area */}
            <div className="mt-4">
              <Textarea
                value={currentChapter?.content || ""}
                onChange={(e) => updateChapterContent(e.target.value)}
                placeholder="Start writing your story..."
                className="min-h-[600px] text-lg leading-relaxed font-serif resize-none border-none shadow-none focus-visible:ring-0 p-6"
              />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
