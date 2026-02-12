import type { Book } from "@/components/books/BookCard";

export const mockBooks: Book[] = [
  {
    id: "1",
    title: "The Midnight Library",
    author: "Matt Haig",
    cover: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=400&h=600&fit=crop",
    rating: 4.8,
    genre: "Fiction",
    chapters: 24,
    likes: 12500,
    description: "Between life and death there is a library, and within that library, the shelves go on forever."
  },
  {
    id: "2",
    title: "Project Hail Mary",
    author: "Andy Weir",
    cover: "https://images.unsplash.com/photo-1614544048536-0d28caf77f41?w=400&h=600&fit=crop",
    rating: 4.9,
    genre: "Sci-Fi",
    chapters: 32,
    likes: 18200,
    description: "A lone astronaut must save the earth from disaster in this incredible new science-based thriller."
  },
  {
    id: "3",
    title: "The House in the Cerulean Sea",
    author: "TJ Klune",
    cover: "https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=600&fit=crop",
    rating: 4.7,
    genre: "Fantasy",
    chapters: 18,
    likes: 9800,
    description: "A magical story about creating your own family and finding your place in the world."
  },
  {
    id: "4",
    title: "Atomic Habits",
    author: "James Clear",
    cover: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=400&h=600&fit=crop",
    rating: 4.8,
    genre: "Self-Help",
    chapters: 20,
    likes: 25000,
    description: "Transform your life with tiny changes that deliver remarkable results."
  },
  {
    id: "5",
    title: "The Song of Achilles",
    author: "Madeline Miller",
    cover: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=600&fit=crop",
    rating: 4.6,
    genre: "Historical",
    chapters: 28,
    likes: 15600,
    description: "A tale of gods, kings, immortal fame, and the human heart."
  },
  {
    id: "6",
    title: "The Silent Patient",
    author: "Alex Michaelides",
    cover: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=600&fit=crop",
    rating: 4.5,
    genre: "Thriller",
    chapters: 22,
    likes: 14200,
    description: "A woman's act of violence against her husband—and the therapist obsessed with uncovering why."
  },
  {
    id: "7",
    title: "Where the Crawdads Sing",
    author: "Delia Owens",
    cover: "https://images.unsplash.com/photo-1495446815901-a7297e633e8d?w=400&h=600&fit=crop",
    rating: 4.7,
    genre: "Mystery",
    chapters: 26,
    likes: 22000,
    description: "A murder mystery, a coming-of-age narrative, and a celebration of nature."
  },
  {
    id: "8",
    title: "Educated",
    author: "Tara Westover",
    cover: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=600&fit=crop",
    rating: 4.8,
    genre: "Memoir",
    chapters: 30,
    likes: 19500,
    description: "A memoir about the transformative power of education."
  },
  {
    id: "9",
    title: "The Alchemist",
    author: "Paulo Coelho",
    cover: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=600&fit=crop",
    rating: 4.6,
    genre: "Fiction",
    chapters: 16,
    likes: 32000,
    description: "A magical story about following your dreams and listening to your heart."
  },
  {
    id: "10",
    title: "The Name of the Wind",
    author: "Patrick Rothfuss",
    cover: "https://images.unsplash.com/photo-1519682337058-a94d519337bc?w=400&h=600&fit=crop",
    rating: 4.9,
    genre: "Fantasy",
    chapters: 42,
    likes: 28000,
    description: "The tale of Kvothe, the magically gifted young man who grows to be the most notorious wizard his world has ever seen."
  },
  {
    id: "11",
    title: "Becoming",
    author: "Michelle Obama",
    cover: "https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=600&fit=crop",
    rating: 4.7,
    genre: "Memoir",
    chapters: 24,
    likes: 35000,
    description: "An intimate and powerful memoir by the former First Lady of the United States."
  },
  {
    id: "12",
    title: "The Seven Husbands of Evelyn Hugo",
    author: "Taylor Jenkins Reid",
    cover: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=600&fit=crop",
    rating: 4.6,
    genre: "Romance",
    chapters: 20,
    likes: 17800,
    description: "A reclusive Hollywood icon tells the story of her glamorous and scandalous life."
  },
];

export const genres = [
  "All",
  "Fiction",
  "Fantasy",
  "Sci-Fi",
  "Mystery",
  "Thriller",
  "Romance",
  "Historical",
  "Memoir",
  "Self-Help",
];

export const getFeaturedBooks = () => mockBooks.slice(0, 3);
export const getTrendingBooks = () => mockBooks.slice(3, 9);
export const getRecentBooks = () => mockBooks.slice(6, 12);
