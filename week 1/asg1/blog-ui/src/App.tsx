
import { useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import BlogGrid from "./components/BlogGrid";
import BlogPost from "./components/BlogPost";
import type { Post } from "./types/post";

function App() {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  return (
    <main className="max-w-[1440px] mx-auto px-5 md:px-10">

      <Navbar />

      {selectedPost ? (
        <BlogPost post={selectedPost} onBack={() => setSelectedPost(null)} />
      ) : (
        <>
          <Hero />
          <BlogGrid onOpenPost={setSelectedPost} />
        </>
      )}

      <footer className="border-t border-line py-8 flex justify-between text-xs text-stone-500">
        <span>© 2026 THE MARGIN</span>
        <span>Made with curiosity.</span>
      </footer>

    </main>
  );
}

export default App;
