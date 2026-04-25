import { PostCard } from "@/components/ui/PostCard";

// Temporary static data for visualization
const posts = [
  {
    id: 1,
    title: "Building in Public",
    excerpt: "Why transparency matters in development.",
    date: "April 25, 2026",
  },
  {
    id: 2,
    title: "Next.js App Router",
    excerpt: "Mastering layouts and server components.",
    date: "April 24, 2026",
  },
];

export default function Home() {
  return (
    <div className="py-12">
      <h1 className="text-4xl font-extrabold mb-8">Latest Insights</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {posts.map((post) => (
          <PostCard key={post.id} {...post} />
        ))}
      </div>
    </div>
  );
}
