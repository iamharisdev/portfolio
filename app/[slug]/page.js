import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import content from "../../data/content";
import services from "../../data/services";

const siteUrl = "https://iamharisdev.vercel.app";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) return {};
  return {
    title: { absolute: s.title },
    description: s.description,
    alternates: { canonical: `/${s.slug}` },
    openGraph: { type: "profile", url: `${siteUrl}/${s.slug}`, title: s.title, description: s.description, images: ["/opengraph-image"] },
    twitter: { card: "summary_large_image", title: s.title, description: s.description, images: ["/opengraph-image"] },
  };
}

export default function ServicePage({ params }) {
  const s = services.find((x) => x.slug === params.slug);
  if (!s) notFound();

  const { profile, contact } = content;
  const projects = s.projects
    .map((name) => content.projects.find((p) => p.name.startsWith(name)))
    .filter(Boolean);
  const others = services.filter((x) => x.slug !== s.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/${s.slug}#page`,
        url: `${siteUrl}/${s.slug}`,
        name: s.title,
        description: s.description,
        mainEntity: { "@id": `${siteUrl}/#person` },
        isPartOf: { "@id": `${siteUrl}/#website` },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: profile.name, item: siteUrl },
          { "@type": "ListItem", position: 2, name: s.keyword, item: `${siteUrl}/${s.slug}` },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: s.faq.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <nav className="svc-nav">
        <div className="wrap svc-nav-inner">
          <Link href="/" className="svc-brand">
            {profile.name}
          </Link>
          <Link href="/#contact" className="btn btn-primary btn-sm">
            Hire me
          </Link>
        </div>
      </nav>

      <main className="svc">
        <header className="wrap svc-hero">
          <p className="svc-crumb">
            <Link href="/">Home</Link> / {s.keyword}
          </p>
          <div className="svc-hero-grid">
            <div>
              <h1 className="svc-title">{s.h1}</h1>
              <p className="svc-sub">
                {profile.name} · {profile.location}
              </p>
              <p className="svc-intro">{s.intro}</p>
              <div className="hero-cta">
                <a className="btn btn-primary" href={`mailto:${contact.email}`}>
                  Email me
                </a>
                <Link className="btn btn-ghost" href="/#projects">
                  See all projects
                </Link>
                <a className="btn btn-ghost" href={profile.resumeUrl} target="_blank" rel="noreferrer">
                  Download CV
                </a>
              </div>
            </div>
            <div className="svc-photo">
              <Image src={profile.photo} alt={`${profile.name}, ${s.keyword}`} fill sizes="240px" priority />
            </div>
          </div>
        </header>

        <section className="wrap svc-body">
          {s.sections.map((sec) => (
            <div key={sec.heading} className="svc-block">
              <h2>{sec.heading}</h2>
              <p>{sec.body}</p>
            </div>
          ))}

          <div className="svc-block">
            <h2>Skills and tools</h2>
            <ul className="svc-tags">
              {s.skills.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>
          </div>

          <div className="svc-block">
            <h2>Selected {s.keyword.toLowerCase()} projects</h2>
            <div className="svc-projects">
              {projects.map((p) => (
                <article key={p.name} className="svc-proj">
                  <div className="svc-proj-img">
                    <Image src={p.img} alt={`${p.name} screenshot`} fill sizes="(max-width: 760px) 100vw, 360px" />
                  </div>
                  <h3>{p.name}</h3>
                  <p>{p.desc}</p>
                  {p.links?.length > 0 && (
                    <p className="svc-links">
                      {p.links.map((l) => (
                        <a key={l.url} href={l.url} target="_blank" rel="noreferrer">
                          {l.label} ↗
                        </a>
                      ))}
                    </p>
                  )}
                </article>
              ))}
            </div>
          </div>

          <div className="svc-block">
            <h2>Frequently asked questions</h2>
            {s.faq.map((f) => (
              <div key={f.q} className="svc-faq">
                <h3>{f.q}</h3>
                <p>{f.a}</p>
              </div>
            ))}
          </div>

          <div className="svc-block svc-cta">
            <h2>Let&apos;s talk about your project</h2>
            <p>
              Email <a href={`mailto:${contact.email}`}>{contact.email}</a> or connect on{" "}
              {contact.socials.map((so, i) => (
                <span key={so.url}>
                  {i > 0 && (i === contact.socials.length - 1 ? " or " : ", ")}
                  <a href={so.url} target="_blank" rel="noreferrer">
                    {so.label}
                  </a>
                </span>
              ))}
              .
            </p>
          </div>

          <div className="svc-block">
            <h2>Also see</h2>
            <p className="svc-links">
              {others.map((o) => (
                <Link key={o.slug} href={`/${o.slug}`}>
                  {o.keyword}
                </Link>
              ))}
            </p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>
            © {new Date().getFullYear()} · {content.footerText}
          </span>
        </div>
      </footer>
    </>
  );
}
