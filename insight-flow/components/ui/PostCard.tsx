"use client";
import { motion } from "framer-motion";
import Link from "next/link";

interface PostCardProps {
  title: string;
  excerpt: string;
  date: string;
}

export const PostCard = ({ title, excerpt, date }: PostCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      className="group relative flex flex-col p-6 border rounded-xl bg-card hover:shadow-lg transition-all"
    >
      <span className="text-xs text-muted-foreground mb-2">{date}</span>
      <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
        {title}
      </h3>
      <p className="text-muted-foreground text-sm grow">{excerpt}</p>
      <Link href="#" className="mt-4 text-sm font-medium text-primary">
        Read more →
      </Link>
    </motion.div>
  );
};
