import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="text-xl font-bold">
          InsightFlow
        </Link>
        <div className="flex gap-4">
          <Link href="/posts" className="text-sm font-medium">
            Posts
          </Link>
          <Link href="/admin" className="text-sm font-medium">
            Admin
          </Link>
        </div>
      </div>
    </nav>
  );
}
