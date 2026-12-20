import type { Post } from "../types/post";

interface BlogCardProps {
    post: Post;
    onOpen: (post: Post) => void;
}

function BlogCard({ post, onOpen }: BlogCardProps) {
    return (
        <article className="border border-line group hover:bg-white/40 transition-colors duration-300">
            <a
                href={`#post-${post.id}`}
                onClick={(event) => {
                    event.preventDefault();
                    onOpen(post);
                }}
                className="block p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-terracotta"
            >
                <div className="flex justify-between items-center mb-4">
                    <span className="text-[10px] text-stone-500">{post.date}</span>

                    <span className="text-[10px] border border-line rounded-full px-3 py-1">
                        {post.category}
                    </span>
                </div>

                <div className="overflow-hidden aspect-[4/3] mb-4">
                    <img
                        src={post.image}
                        alt={post.title}
                        className="h-full w-full object-cover"
                    />
                </div>

                <h2 className="font-heading text-xl font-bold leading-tight mb-2 group-hover:text-terracotta transition-colors">
                    {post.title}
                </h2>

                <p className="text-sm text-stone-600 leading-relaxed mb-5">
                    {post.excerpt}
                </p>

                <div className="border-t border-line pt-3 flex justify-between text-[10px] text-stone-500">
                    <span>
                        <strong className="text-ink">By</strong> {post.author}
                    </span>

                    <span>
                        <strong className="text-ink">Read</strong> {post.readTime}
                    </span>
                </div>
            </a>
        </article>
    );
}

export default BlogCard;
