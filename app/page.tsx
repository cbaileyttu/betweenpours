import Link from "next/link";
import Image from "next/image";
import { getProjects, getWritings } from "@/lib/content";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default function Home() {
  const projects = getProjects();
  const writings = getWritings();

  return (
    <div className="min-h-screen bg-parchment">
      <main className="mx-auto max-w-2xl px-6 py-20">
        {/* Masthead */}
        <header className="mb-16">
          <h1 className="text-4xl font-bold tracking-tight text-ink mb-3">
            Between Pours
          </h1>
          <p className="text-lg text-muted italic">
            A builder&rsquo;s journal — AI-assisted projects and occasional writing.
          </p>
        </header>

        {/* Bio */}
        <section className="mb-16 border-t border-border pt-10">
          <div className="flex items-center gap-6">
            <Image
              src="/avatar.png"
              alt="Portrait"
              width={72}
              height={72}
              className="rounded-full shrink-0 object-cover"
            />
            <p className="text-base leading-7 text-ink">
              I&rsquo;m a commodity trader by day, wine obsessive by habit, and an AI
              builder by choice. This is where I document what I&rsquo;m making.
            </p>
          </div>
        </section>

        {/* Projects */}
        <section className="mb-16">
          <h2 className="text-xs uppercase tracking-widest text-muted mb-8 font-normal">
            Projects
          </h2>
          <ul className="space-y-8">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  className="group block"
                >
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <span className="text-base font-semibold text-ink group-hover:text-wine transition-colors">
                      {project.title}
                    </span>
                    <span className="text-xs text-muted whitespace-nowrap shrink-0">
                      {formatDate(project.date)}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-6 mb-2">
                    {project.description}
                  </p>
                  <div className="flex gap-2 flex-wrap">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs text-wine border border-wine/30 px-2 py-0.5 rounded-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Writing */}
        <section className="mb-20">
          <h2 className="text-xs uppercase tracking-widest text-muted mb-8 font-normal">
            Writing
          </h2>
          <ul className="space-y-8">
            {writings.map((post) => (
              <li key={post.slug}>
                <Link href={`/writing/${post.slug}`} className="group block">
                  <div className="flex items-baseline justify-between gap-4 mb-1">
                    <span className="text-base font-semibold text-ink group-hover:text-wine transition-colors">
                      {post.title}
                    </span>
                    <span className="text-xs text-muted whitespace-nowrap shrink-0">
                      {formatDate(post.date)}
                    </span>
                  </div>
                  <p className="text-sm text-muted leading-6">
                    {post.description}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>

        {/* Footer */}
        <footer className="border-t border-border pt-8">
          <p className="text-xs text-muted">betweenpours.co</p>
        </footer>
      </main>
    </div>
  );
}
