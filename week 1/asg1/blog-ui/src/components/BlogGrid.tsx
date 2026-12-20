
import { useState } from "react";
import posts from "../data/posts.json";
import BlogCard from "./BlogCard";
import type { Post } from "../types/post";
import { Search } from "lucide-react";

interface BlogGridProps {
  onOpenPost: (post: Post) => void;
}

function BlogGrid({ onOpenPost }: BlogGridProps) {

  const blogPosts: Post[] = posts;

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");

  const categories = [
    "ALL",
    "ART",
    "DESIGN",
    "CULTURE",
    "LIFESTYLE"
  ];

  const filteredPosts = blogPosts.filter((post) => {

    const matchesCategory =
      activeCategory === "ALL" ||
      post.category === activeCategory;

    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase()) ||
      post.author.toLowerCase().includes(search.toLowerCase());

    return matchesCategory && matchesSearch;

  });

  return (
    <section id="stories" className="pb-20">

      {/* Section heading */}

      <div className="flex justify-between items-center mb-6">
        <h2 className="font-heading text-sm font-bold uppercase tracking-widest">
          Explore stories
        </h2>

        <p className="text-xs text-stone-500">
          {filteredPosts.length} articles found
        </p>
      </div>

      {/* Search bar */}

      <div className="relative mb-8 max-w-md">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400"
        />

        <input
          type="text"
          placeholder="Search stories, ideas, authors..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-transparent border border-line rounded-full py-3 pl-11 pr-5 text-sm outline-none focus:border-terracotta transition-colors"
        />

      </div>

      {/* Category filters */}

      <div className="flex flex-wrap gap-3 mb-8">

        {categories.map((category) => (

          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-5 py-2 rounded-full text-xs font-semibold border transition-all duration-200
              ${
                activeCategory === category
                  ? "bg-ink text-paper border-ink"
                  : "border-line hover:border-ink"
              }`}
          >
            {category}
          </button>

        ))}

      </div>

      {/* Blog cards */}

      {filteredPosts.length > 0 ? (

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-line">

          {filteredPosts.map((post) => (

            <div key={post.id} className="border-b border-r border-line">
              <BlogCard post={post} onOpen={onOpenPost} />
            </div>

          ))}

        </div>

      ) : (

        <div className="py-20 text-center border border-line">

          <h3 className="font-editorial text-2xl italic mb-3">
            Nothing on this page...
          </h3>

          <p className="text-sm text-stone-500 mb-5">
            We couldn't find any stories matching your search.
          </p>

          <button
            onClick={() => {
              setSearch("");
              setActiveCategory("ALL");
            }}
            className="text-sm font-semibold text-terracotta underline underline-offset-4"
          >
            Clear filters
          </button>

        </div>

      )}

    </section>
  );
}

export default BlogGrid;
