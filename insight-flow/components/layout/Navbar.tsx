import Link from "next/link";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/60 backdrop-blur-xl">
      <div className="container mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-black font-bold">
            N
          </div>
          <span className="text-lg font-semibold tracking-tight text-white">
            InsightFlow
          </span>
        </Link>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          {["Posts", "Categories", "Admin"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-sm font-medium text-zinc-400 transition-colors hover:text-white"
            >
              {item}
            </Link>
          ))}

          {/* Action Button */}
          <Link
            href="/admin/new"
            className="rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-black transition-transform hover:scale-105"
          >
            Write Post
          </Link>
        </nav>
      </div>
    </header>
  );
}
