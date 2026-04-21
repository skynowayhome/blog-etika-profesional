// src/app/page.tsx
'use client'
import { DAFTAR_MATERI } from '@/data/posts';
import BlogCard from '@/app/_components/BlogCard';
import { motion } from 'framer-motion';

export default function Home() {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_left,_var(--tw-gradient-stops))] from-slate-50 via-white to-indigo-50/30">
      <header className="pt-24 pb-16 px-6 text-center">
        <motion.span 
          initial={{ opacity: 0 }} animate={{ opacity: 1 }}
          className="px-4 py-1.5 rounded-full bg-indigo-100 text-indigo-700 text-sm font-bold tracking-wide uppercase"
        >
          E-Learning Portal
        </motion.span>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="mt-6 text-5xl md:text-7xl font-black text-slate-900 tracking-tight"
        >
          Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">Ethics</span>
        </motion.h1>
      </header>

      <main className="max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {DAFTAR_MATERI.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </main>
    </div>
  );
}