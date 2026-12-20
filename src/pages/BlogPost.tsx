import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Layout from "@/components/layout/Layout";
import SEO from "@/components/SEO";
import { Button } from "@/components/ui/button";
import { useData } from "@/context/DataContext";
import FacebookVideoEmbed from "@/components/blog/FacebookVideoEmbed";
import { ChristmasGarlandStrip } from "@/components/christmas/ChristmasGarlandStrip";
import { SnowDriftDivider } from "@/components/christmas/SnowDriftDivider";
import { SantaSleighIllustration } from "@/components/christmas/SantaSleighIllustration";

const parseBoldText = (text: string) => {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-bold text-gray-900">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
};

const renderArticleContent = (content: string) => {
  const lines = content.split("\n");
  const elements: JSX.Element[] = [];
  let currentList: { num?: string; title: string; text: string }[] = [];

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <div key={`list-${elements.length}`} className="my-6 space-y-3">
          {currentList.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-4 p-4 rounded-2xl bg-purple-50/40 border border-purple-100 shadow-xs hover:border-[#76248a]/40 transition-colors text-left"
            >
              <div className="flex-shrink-0 w-8 h-8 rounded-xl bg-[#76248a] text-white font-black flex items-center justify-center text-sm shadow-sm mt-0.5">
                {item.num ? item.num : <i className="fa-solid fa-check text-xs"></i>}
              </div>
              <div className="space-y-1 text-left flex-1">
                {item.title && (
                  <h4 className="font-bold text-gray-900 text-base text-left">
                    {item.title}
                  </h4>
                )}
                {item.text && (
                  <p className="text-gray-700 text-sm leading-relaxed text-left">
                    {item.text}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      );
      currentList = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmed = line.trim();
    if (!trimmed) {
      flushList();
      return;
    }

    const heading2Match = trimmed.match(/^##\s+(.*)$/);
    const heading3Match = trimmed.match(/^###\s+(.*)$/);
    const orderedMatch = trimmed.match(/^(\d+)\.\s+(\*\*(.*?)\*\*:?\s*)?(.*)$/);
    const unorderedMatch = trimmed.match(/^[-*•]\s+(\*\*(.*?)\*\*:?\s*)?(.*)$/);

    if (heading2Match) {
      flushList();
      elements.push(
        <h2 key={index} className="text-2xl font-black text-[#561868] mt-8 mb-4 text-left border-b border-purple-100 pb-2">
          {parseBoldText(heading2Match[1])}
        </h2>
      );
    } else if (heading3Match) {
      flushList();
      elements.push(
        <h3 key={index} className="text-xl font-bold text-[#76248a] mt-6 mb-3 text-left flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#40ddd3] inline-block"></span>
          {parseBoldText(heading3Match[1])}
        </h3>
      );
    } else if (orderedMatch) {
      const num = orderedMatch[1];
      const title = orderedMatch[3] || "";
      const text = orderedMatch[4] || "";
      currentList.push({ num, title, text });
    } else if (unorderedMatch) {
      const title = unorderedMatch[2] || "";
      const text = unorderedMatch[3] || "";
      currentList.push({ title, text });
    } else {
      flushList();
      elements.push(
        <p key={index} className="text-gray-700 leading-relaxed text-base mb-4 text-left">
          {parseBoldText(trimmed)}
        </p>
      );
    }
  });

  flushList();
  return elements;
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { blogPosts } = useData();
  const post = blogPosts.find(
    (p) =>
      p.slug === slug ||
      (slug === "home-care-healthcare-services-massachusetts-hands-on-america" &&
        p.id === "post-comprehensive-home-care-massachusetts")
  );
  const [views, setViews] = useState<number>(post?.initialViews || 350);

  useEffect(() => {
    if (!post) {
      navigate("/blog", { replace: true });
      return;
    }

    try {
      const storageKey = `akirapa_blog_views_${post.id}`;
      const stored = localStorage.getItem(storageKey);
      const currentCount = stored ? parseInt(stored, 10) : post.initialViews || 350;
      const updatedCount = currentCount + 1;
      localStorage.setItem(storageKey, updatedCount.toString());
      setViews(updatedCount);
    } catch {
      setViews((prev) => prev + 1);
    }
  }, [post, navigate]);

  if (!post) return null;

  const otherPosts = blogPosts.filter((p) => p.slug !== slug && p.status !== "draft").slice(0, 3);

  const videoSchema = post.videoEmbed ? [{
    "@context": "https://schema.org",
    "@type": "VideoObject",
    "name": post.title,
    "description": post.excerpt,
    "thumbnailUrl": [post.image.startsWith("http") ? post.image : `https://akirapahomecareus.com${encodeURI(post.image)}`],
    "uploadDate": new Date(post.date).toISOString().split("T")[0],
    "contentUrl": post.facebookUrl,
    "embedUrl": post.videoEmbed.match(/src=["'](.*?)["']/)?.[1] || post.facebookUrl,
    "publisher": {
      "@type": "Organization",
      "name": "Akirapa Home Care",
      "logo": {
        "@type": "ImageObject",
        "url": "https://akirapahomecareus.com/akirapa-logo.png"
      }
    }
  }] : undefined;

  return (
    <Layout>
      <SEO
        title={`${post.title} | Akirapa Home Care`}
        description={post.excerpt}
        image={post.image.startsWith("http") ? post.image : post.image}
        path={`/blog/${post.slug}`}
        type="article"
        article={{
          publishedTime: new Date(post.date).toISOString(),
          author: post.author,
          section: post.category,
        }}
        breadcrumbs={[
          { name: "Home", path: "/" },
          { name: "Our Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` }
        ]}
        schemaExtra={videoSchema}
      />

      {post.status === "draft" && (
        <div className="bg-amber-500 text-white font-bold text-xs py-2.5 px-4 text-center sticky top-20 z-40 shadow-md flex items-center justify-center gap-2">
          <span className="bg-white text-amber-900 text-[10px] uppercase font-black px-2 py-0.5 rounded-full">
            Draft Post Preview
          </span>
          <span>This post is in Draft review mode and is not visible to public visitors yet.</span>
        </div>
      )}

      {/* Hero */}
      <section className="relative pt-28 pb-20 md:pt-36 md:pb-28 xmas-bright-hero text-white overflow-hidden">
        <ChristmasGarlandStrip className="absolute top-0 left-0 right-0 z-20" />
        <div className="absolute inset-0 xmas-snow-dots opacity-40 pointer-events-none z-0" />
        <div className="hidden lg:block absolute top-14 right-8 w-52 opacity-90 pointer-events-none z-10">
          <SantaSleighIllustration className="w-full h-auto" />
        </div>
        <div className="absolute inset-0 z-0">
          <img
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover opacity-[0.22] mix-blend-luminosity scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#76248a]/70 via-[#561868]/65 to-[#76248a]/80" />
        </div>
        <div className="container-narrow mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-4">
          <div className="flex items-center gap-2 text-xs text-white/80 font-medium">
            <Link to="/blog" className="hover:text-white transition-colors">
              Blog
            </Link>
            <span>›</span>
            <span className="text-white/95">{post.category}</span>
          </div>
          {post.isBreaking && (
            <div className="inline-flex items-center gap-2 rounded-full bg-[#dc2626] px-3.5 py-1 text-[11px] font-black uppercase tracking-wider text-white shadow-md ring-2 ring-[#fde047]/80">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#fef08a] opacity-90" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#fef08a]" />
              </span>
              <span>Breaking News • Official State Approval</span>
            </div>
          )}
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white leading-tight max-w-3xl">
            {post.title}
          </h1>
          <div className="flex flex-wrap items-center gap-4 text-xs text-white/90 font-medium pt-1">
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-user text-[#40ddd3]"></i>
              {post.author}
            </span>
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-calendar-days text-[#40ddd3]"></i>
              {post.date}
            </span>
            <span className="flex items-center gap-1.5">
              <i className="fa-solid fa-clock text-[#40ddd3]"></i>
              {post.readTime}
            </span>
            <span className="bg-white/20 text-white text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wide border border-white/20">
              {post.category}
            </span>
            <span className="flex items-center gap-1.5 bg-[#40ddd3]/20 text-[#40ddd3] text-xs font-bold px-3 py-1 rounded-full border border-[#40ddd3]/40">
              <i className="fa-regular fa-eye text-[#40ddd3]"></i>
              <span>{views.toLocaleString()} views</span>
            </span>
          </div>
        </div>
        <SnowDriftDivider fillColor="#f0f9ff" className="z-10" />
      </section>

      {/* Article Body */}
      <section className="section-padding xmas-winter-sky">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 items-start">

            {/* Main Content */}
            <article className="lg:col-span-8">
              <div className="xmas-snow-card rounded-3xl p-5 sm:p-8 md:p-12 space-y-6">
                {/* Featured Image or Local Video */}
                {post.videoUrl ? (
                  <div className="rounded-2xl overflow-hidden bg-gradient-to-b from-[#230435] via-[#350a4e] to-[#0f3d47] w-full shadow-xl border-2 border-[#40ddd3]/50 flex items-center justify-center">
                    <video
                      src={post.videoUrl}
                      poster={post.image}
                      controls
                      playsInline
                      preload="metadata"
                      className="max-h-[620px] w-full object-contain"
                      aria-label={post.title}
                    >
                      Your browser does not support HTML5 video playback.
                    </video>
                  </div>
                ) : (
                  <div
                    className={`rounded-2xl overflow-hidden w-full shadow-md ${
                      post.isBreaking
                        ? "bg-[#2e0744] border-2 border-[#fde047]/60 flex items-center justify-center max-h-[680px]"
                        : "h-52 sm:h-80 md:h-96"
                    }`}
                  >
                    <img
                      src={post.image}
                      alt={post.title}
                      className={`w-full ${
                        post.isBreaking
                          ? "max-h-[680px] object-contain"
                          : "h-full object-cover"
                      }`}
                    />
                  </div>
                )}

                {/* Excerpt highlight */}
                <p className="font-semibold text-lg text-gray-900 text-left border-l-4 border-[#76248a] pl-4 py-1 bg-purple-50/70 rounded-r-xl">
                  {post.excerpt}
                </p>

                {/* Article Content */}
                <div className="prose prose-purple max-w-none text-gray-700 leading-relaxed text-base space-y-4 text-left">
                  {renderArticleContent(post.content)}
                </div>

                {/* Embedded Video Feature - comes LAST after article content */}
                {post.videoEmbed && (
                  <div className="my-8 pt-6 border-t border-purple-100 space-y-3">
                    <div className="flex items-center justify-between pb-1">
                      <span className="text-xs font-black uppercase tracking-wider text-[#76248a] flex items-center gap-2">
                        <i className="fa-brands fa-facebook text-[#1877f2] text-sm"></i>
                        Accompanying Video Feature
                      </span>
                      {post.facebookUrl && (
                        <a
                          href={post.facebookUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-[#1877f2] hover:underline flex items-center gap-1"
                        >
                          Watch on Facebook
                          <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                        </a>
                      )}
                    </div>
                    <FacebookVideoEmbed
                      embedHtml={post.videoEmbed}
                      url={post.facebookUrl}
                      title={post.title}
                      type={post.videoEmbed.includes("plugins/post.php") ? "post" : "video"}
                    />
                  </div>
                )}

                {/* CTA Box */}
                <div className="p-6 rounded-2xl bg-purple-50/70 border border-purple-200 mt-8 text-left space-y-2">
                  <h3 className="font-bold text-[#76248a] text-lg text-left">
                    Need Dedicated Care Support in Burlington, MA?
                  </h3>
                  <p className="text-gray-700 text-sm leading-relaxed text-left">
                    At Akirapa Home Care headquartered at 281 Cambridge Street, Burlington, MA 01803, our certified nursing assistants and care managers work closely with families across Greater Boston to implement these strategies seamlessly. Whether your family needs hourly support or continuous 24/7 care, we are here to support your journey.
                  </p>
                  <div className="pt-3 flex flex-col sm:flex-row gap-3">
                    <Button asChild className="bg-[#76248a] hover:bg-[#561868] text-white font-bold rounded-xl">
                      <Link to="/contact">Schedule Free Assessment</Link>
                    </Button>
                    <Button asChild variant="outline" className="border-[#76248a] text-[#76248a] hover:bg-purple-50 rounded-xl">
                      <Link to="/contact">View Burlington Office</Link>
                    </Button>
                    <Button asChild variant="outline" className="border-[#76248a] text-[#76248a] hover:bg-purple-50 rounded-xl">
                      <a href="tel:+17812269910">Call +1 781-226-9910</a>
                    </Button>
                  </div>
                </div>

                {/* Back Link */}
                <div className="pt-4 border-t border-purple-100">
                  <Button asChild variant="outline" className="border-[#76248a] text-[#76248a] hover:bg-purple-50">
                    <Link to="/blog">← Back to All Articles</Link>
                  </Button>
                </div>
              </div>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
              {/* More Articles */}
              <div className="xmas-snow-card rounded-3xl p-6 space-y-5">
                <h2 className="font-black text-gray-900 text-lg">More Articles</h2>
                <div className="space-y-4">
                  {otherPosts.map((p) => (
                    <Link
                      key={p.id}
                      to={`/blog/${p.slug}`}
                      className="flex items-start gap-3 group"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 border border-purple-100">
                        <img
                          src={p.image}
                          alt={p.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="space-y-1">
                        <p className="font-bold text-sm text-gray-900 group-hover:text-[#76248a] transition-colors leading-snug">
                          {p.title}
                        </p>
                        <span className="text-xs text-gray-500">{p.readTime}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Contact CTA */}
              <div className="xmas-red-panel text-white p-6 rounded-3xl shadow-lg space-y-4">
                <i className="fa-solid fa-phone-volume text-3xl text-[#40ddd3]"></i>
                <h3 className="font-black text-white text-lg leading-snug">
                  Ready for a Free Care Assessment?
                </h3>
                <p className="text-white/90 text-sm">
                  Our Burlington care team is available 24/7 to discuss your family's options.
                </p>
                <a
                  href="tel:+17812269910"
                  className="flex items-center gap-2 bg-[#40ddd3] hover:bg-[#34c4ba] text-[#561868] font-extrabold px-5 py-3 rounded-xl transition-all hover:scale-105 text-sm border border-[#fde047]"
                >
                  <i className="fa-solid fa-phone text-[#561868]"></i>
                  Call +1 781-226-9910
                </a>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </Layout>
  );
};

export default BlogPostPage;
