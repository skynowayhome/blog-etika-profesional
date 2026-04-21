// src/app/posts/[slug]/page.tsx
export default function PostDetail({ params }: { params: { slug: string } }) {
  return (
    <article className="max-w-3xl mx-auto px-6 py-24">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-slate-900 capitalize mb-4">
          {params.slug.replace(/-/g, ' ')}
        </h1>
        <div className="h-1 w-24 bg-indigo-600 rounded" />
      </div>
      
      <div className="prose prose-indigo prose-lg text-slate-700">
        <p>
          Konten materi untuk {params.slug} akan dimasukkan di sini...
        </p>
      </div>
    </article>
  );
}