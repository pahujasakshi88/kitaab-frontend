"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
//import { usePublicBooks } from "@/hooks/useGuest";
import { useFeaturedBooks } from "@/hooks/useGuest";
import { imageUrl } from "@/lib/image";
import SmartImg from "@/components/SmartImg";
import EmptyState from "./EmptyState";
interface Book {
  _id: string;
  title: string;
  author: string;
  description: string;
  category: { _id: string; name: string; slug: string } | string;
  price: number;
  stock: number;
  image?: string;
}


export default function TrendingBooks() {
  const { data: books = [], isLoading: loading } = useFeaturedBooks();
  const getImageUrl = (imagePath?: string) => imageUrl(imagePath, 500);

  const getCategoryName = (category: Book["category"]) =>
    typeof category === "object" && category !== null
      ? category.name
      : category;

  return (
    <section className="bg-[color:var(--c-white)] px-6 py-24 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[color:var(--c-c66a45)]">
              Trending Reads
            </p>

            <h2 className="mt-3 font-serif text-4xl font-semibold text-[color:var(--c-20201d)] md:text-5xl">
              Books Everyone Is Loving
            </h2>
          </div>

          <Link
            href="/books"
            className="flex items-center gap-2 text-sm font-semibold text-[color:var(--c-c66a45)] transition-all hover:gap-3"
          >
            View all
            <ArrowRight size={17} />
          </Link>
        </div>

        {loading && (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[1, 2, 3, 4].map((item) => (
              <div
                key={item}
                className="h-[520px] animate-pulse rounded-3xl bg-[color:var(--c-f7f3ec)]"
              />
            ))}
          </div>
        )}

        <EmptyState
          image="/images/book-stack.png"
          width={499}
          height={404}
          title="No books yet"
          text="Featured books will appear here as soon as they are added."
        />

        {!loading && books.length === 0 && (
          <div className="mt-12 rounded-3xl bg-[color:var(--c-f7f3ec)] px-6 py-12 text-center">
            <p className="text-[color:var(--c-77716a)]">
              No books available right now.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

