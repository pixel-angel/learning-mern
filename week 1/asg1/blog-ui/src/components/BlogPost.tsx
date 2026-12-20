import { ArrowLeft } from "lucide-react";
import type { Post } from "../types/post";

interface BlogPostProps {
  post: Post;
  onBack: () => void;
}

function BlogPost({ post, onBack }: BlogPostProps) {
  return (
    <section className="pb-20">
      <button
        type="button"
        onClick={onBack}
        className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-terracotta hover:text-ink transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-terracotta"
      >
        <ArrowLeft size={17} aria-hidden="true" />
        Back to stories
      </button>

      <article>
        <header className="max-w-4xl mx-auto mb-8">
          <div className="flex flex-wrap items-center gap-3 mb-5 text-xs text-stone-500">
            <span>{post.date}</span>
            <span aria-hidden="true">·</span>
            <span className="uppercase tracking-widest">{post.category}</span>
            <span aria-hidden="true">·</span>
            <span>{post.readTime} read</span>
          </div>

          <h1 className="font-heading text-4xl md:text-6xl font-extrabold leading-tight tracking-tight mb-5">
            {post.title}
          </h1>

          <p className="font-editorial text-xl md:text-2xl italic text-stone-600">
            {post.excerpt}
          </p>
        </header>

        <div className="max-w-2xl mx-auto overflow-hidden aspect-[16/9] mb-8 bg-line">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover object-center"
          />
        </div>

        <div className="max-w-2xl mx-auto">
          <p className="border-b border-line pb-4 mb-8 text-sm text-stone-500">
            By <span className="font-semibold text-ink">{post.author}</span>
          </p>

          <div className="space-y-6 text-base md:text-lg leading-relaxed text-stone-700">
            {post.content.map((paragraph, index) => (
              <p key={`${post.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </div>
      </article>
    </section>
  );
}

export default BlogPost;
