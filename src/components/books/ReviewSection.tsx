import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { useComments, useCreateComment, useLikeComment, useBookRating } from "@/hooks/useComments";
import { Star, ThumbsUp, MessageCircle, User, Loader2 } from "lucide-react";
import { Link } from "react-router-dom";

interface ReviewSectionProps {
  bookId: string;
}

export function ReviewSection({ bookId }: ReviewSectionProps) {
  const { user } = useAuth();
  const { data: comments, isLoading } = useComments(bookId);
  const { data: ratingData } = useBookRating(bookId);
  const createComment = useCreateComment();
  const likeComment = useLikeComment();

  const [newReview, setNewReview] = useState("");
  const [newRating, setNewRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);

  const handleSubmitReview = async () => {
    if (!newReview.trim() || newRating === 0) return;

    try {
      await createComment.mutateAsync({
        bookId,
        content: newReview,
        rating: newRating,
      });
      setNewReview("");
      setNewRating(0);
    } catch (error) {
      console.error("Failed to submit review:", error);
    }
  };

  const handleLike = async (commentId: string) => {
    try {
      await likeComment.mutateAsync(commentId);
    } catch (error) {
      console.error("Failed to like comment:", error);
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="space-y-6">
      {/* Rating Summary */}
      {ratingData && ratingData.count > 0 && (
        <div className="flex items-center gap-4 p-4 rounded-lg bg-card border border-border">
          <div className="text-center">
            <p className="text-3xl font-bold text-foreground">{ratingData.average}</p>
            <div className="flex gap-0.5 justify-center">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`h-4 w-4 ${
                    i < Math.round(ratingData.average)
                      ? "text-yellow-500 fill-yellow-500"
                      : "text-muted"
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground mt-1">
              {ratingData.count} {ratingData.count === 1 ? "review" : "reviews"}
            </p>
          </div>
        </div>
      )}

      {/* Write Review */}
      {user ? (
        <div className="p-4 rounded-lg bg-card border border-border">
          <h4 className="font-medium text-foreground mb-3">Write a Review</h4>
          
          {/* Star Rating */}
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-muted-foreground">Your rating:</span>
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setNewRating(i + 1)}
                  onMouseEnter={() => setHoverRating(i + 1)}
                  onMouseLeave={() => setHoverRating(0)}
                  className="focus:outline-none"
                >
                  <Star
                    className={`h-6 w-6 transition-colors ${
                      i < (hoverRating || newRating)
                        ? "text-yellow-500 fill-yellow-500"
                        : "text-muted hover:text-yellow-400"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          <Textarea
            placeholder="Share your thoughts about this book..."
            value={newReview}
            onChange={(e) => setNewReview(e.target.value)}
            className="mb-3"
            rows={3}
          />
          
          <Button
            onClick={handleSubmitReview}
            disabled={!newReview.trim() || newRating === 0 || createComment.isPending}
            className="gap-2"
          >
            {createComment.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
            Submit Review
          </Button>
        </div>
      ) : (
        <div className="p-4 rounded-lg bg-card border border-border text-center">
          <p className="text-muted-foreground mb-3">Sign in to write a review</p>
          <Link to="/auth">
            <Button variant="outline">Sign In</Button>
          </Link>
        </div>
      )}

      {/* Reviews List */}
      {isLoading ? (
        <div className="flex items-center justify-center py-8">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      ) : comments && comments.length > 0 ? (
        <div className="space-y-4">
          {comments.map((review) => (
            <div
              key={review.id}
              className="p-4 rounded-lg bg-card border border-border"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                  {review.profile?.avatar_url ? (
                    <img
                      src={review.profile.avatar_url}
                      alt=""
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <User className="h-5 w-5 text-secondary-foreground" />
                  )}
                </div>
                <div>
                  <p className="font-medium text-foreground">
                    {review.profile?.display_name || "Anonymous User"}
                  </p>
                  <div className="flex items-center gap-2">
                    {review.rating && (
                      <div className="flex">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <Star
                            key={i}
                            className={`h-3 w-3 ${
                              i < review.rating!
                                ? "text-yellow-500 fill-yellow-500"
                                : "text-muted"
                            }`}
                          />
                        ))}
                      </div>
                    )}
                    <span className="text-xs text-muted-foreground">
                      {formatDate(review.created_at)}
                    </span>
                  </div>
                </div>
              </div>
              <p className="text-foreground mb-3">{review.content}</p>
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-1 text-muted-foreground"
                  onClick={() => handleLike(review.id)}
                >
                  <ThumbsUp className="h-4 w-4" />
                  {review.likes_count || 0}
                </Button>
                <Button variant="ghost" size="sm" className="gap-1 text-muted-foreground">
                  <MessageCircle className="h-4 w-4" />
                  Reply
                </Button>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
        </div>
      )}
    </div>
  );
}
