// src/app/_components/BlogCard.tsx
'use client'
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function BlogCard({ post }: { post: any }) {
  return (
    <motion.div 
      whileHover={{ scale: 1.03, y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group relative overflow-hidden rounded-3xl bg-white p-8 shadow-lg border border-slate-100"
    >
      <div className={`absolute top-0 left-0 h-2 w-full bg-gradient-to-r ${post.color}`} />
      <h3 className="text-2xl font-bold text-slate-800 mb-3 group-hover:text-indigo-600 transition-colors">
        {post.title}
      </h3>
      <p className="text-slate-600 mb-6 leading-relaxed">
        {post.desc}
      </p>
      {/* Mengarah ke folder posts/[slug] bawaan templatemu */}
      <Link href={`/posts/${post.slug}`} className="flex items-center font-bold text-indigo-600">
        Pelajari Materi →
      </Link>
    </motion.div>
  );
}