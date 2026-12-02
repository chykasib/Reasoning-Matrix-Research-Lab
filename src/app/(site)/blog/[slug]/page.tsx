import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import Prose from "@/components/ui/Prose";
import { badgeCls, fmtDate } from "@/components/blog/categoryBadge";
import { getList } from "@/lib/content";

type Props = { params: { slug: string } };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = (await getList("posts")).find((p) => p.slug === params.slug);
  return post ? { title: post.title, description: post.excerpt } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const post = (await getList("posts")).find((p) => p.slug === params.slug);
  if (!post) return notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to Blog
      </Link>
      <p className="mt-8">
        <span className={`rounded-full px-3 py-1 text-xs font-semibold text-white ${badgeCls[post.category]}`}>{post.category}</span>
      </p>
      <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight md:text-5xl">{post.title}</h1>
      <p className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-muted">
        <span className="inline-flex items-center gap-1.5"><User className="h-4 w-4" aria-hidden="true" />{post.author}</span>
        <span className="inline-flex items-center gap-1.5"><Calendar className="h-4 w-4" aria-hidden="true" /><time dateTime={post.date}>{fmtDate(post.date)}</time></span>
      </p>
      {post.coverUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={post.coverUrl} alt="" className="mt-8 w-full rounded-xl border border-line object-cover" />
      )}
      <div className="mt-10"><Prose text={post.content} /></div>
    </article>
  );
}
