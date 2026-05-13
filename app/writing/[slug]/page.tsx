import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getWritingContent, getAllWritingSlugs } from "@/lib/content";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return getAllWritingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  try {
    const { meta } = getWritingContent(slug);
    return { title: `${meta.title} — Between Pours` };
  } catch {
    return {};
  }
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function WritingPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  let meta, content;
  try {
    ({ meta, content } = getWritingContent(slug));
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen bg-parchment">
      <main className="mx-auto max-w-2xl px-6 py-20">
        <nav className="mb-12">
          <Link
            href="/"
            className="text-sm text-muted hover:text-wine transition-colors"
          >
            ← Between Pours
          </Link>
        </nav>

        <header className="mb-10">
          <h1 className="text-3xl font-bold text-ink mb-3 leading-tight">
            {meta!.title}
          </h1>
          <p className="text-base text-muted italic mb-2">{meta!.description}</p>
          <p className="text-xs text-muted">{formatDate(meta!.date)}</p>
        </header>

        <div className="border-t border-border pt-10">
          <article className="prose prose-base max-w-none">
            <MDXRemote source={content!} />
          </article>
        </div>

        <footer className="border-t border-border mt-16 pt-8">
          <p className="text-xs text-muted">betweenpours.co</p>
        </footer>
      </main>
    </div>
  );
}
