import Link from "next/link";
import { notFound } from "next/navigation";
import { projects, services } from "@/lib/studio-content";
import {
  Arrow,
  Button,
  Eyebrow,
  Icon,
  Accordion,
  ProjectVisual,
} from "@/components/studio/ui";
import ServiceDemo from "@/components/studio/service-demo";
import type { Metadata } from "next";
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const s = services.find((s) => s.slug === slug);
  return { title: s?.name || "Service", description: s?.description };
}
export default async function ServiceDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  if (slug === "digital-marketing") return <MarketingPage questions={s.questions} />;
  const concept = projects.find((project) => project.disciplines.includes(slug));
  const next = services[(services.indexOf(s) + 1) % services.length];
  return (
    <div style={{ "--page-accent": s.accent } as React.CSSProperties}>
      <section className="section-wrap detail-hero">
        <Link href="/services" className="back-link">
          ← ALL EXPERTISE
        </Link>
        <div className="detail-hero-top">
          <Eyebrow>OUR EXPERTISE</Eyebrow>
          <span className="detail-service-icon"><Icon name={s.icon} size={34} /></span>
        </div>
        <h1 className="discipline-title">{s.name}</h1>
        <div className="detail-hero-bottom">
          <p>{s.description}</p>
          <Button href={`/contact?service=${s.slug}`}>
            Let’s talk{" "}
            {s.name === "Digital marketing" ? "growth" : "possibilities"}
          </Button>
        </div>
        <div className="detail-tags">
          {s.tags.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
      </section>
      <section className="section-wrap">
        <ServiceDemo slug={slug} />
      </section>
      <section className="section-wrap section-space">
        <div className="section-heading reveal">
          <h2>What we can help with</h2>
        </div>
        <div className="capabilities-grid">
          {s.capabilities.map((c, i) => (
            <article className="capability reveal" key={c.title}>
              <span className="capability-num">0{i + 1} /</span>
              <h3>{c.title}</h3>
              <p>{c.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="section-wrap section-space service-journey">
        <div>
          <Eyebrow>HOW WE GET THERE</Eyebrow>
          <h2>
            From your first thought.
            <br />
            <span className="serif-word">To your next chapter.</span>
          </h2>
          <p>
            A collaborative process with clear stages and room for the questions
            that move a project forward.
          </p>
          <Link href="/process" className="text-link">
            Our approach
            <Arrow />
          </Link>
        </div>
        <div className="journey-steps">
          {s.workflow.map((w, i) => (
            <div className="reveal" key={w}>
              <span>0{i + 1}</span>
              <h3>{w}</h3>
              <Arrow />
            </div>
          ))}
        </div>
      </section>
      {concept && (
        <section className="section-wrap expertise-case">
          <div className="expertise-case-art"><ProjectVisual theme={concept.theme} /></div>
          <div className="expertise-case-copy">
            <Eyebrow>{concept.type}</Eyebrow>
            <h2>{concept.name}</h2>
            <p>{concept.summary}</p>
            <Link href={`/work/${concept.slug}`} className="text-link">Explore the concept <Arrow /></Link>
          </div>
        </section>
      )}
      <section className="section-wrap section-space faq-home">
        <div>
          <Eyebrow>A LITTLE MORE CLARITY</Eyebrow>
          <h2>
            Before we
            <br />
            <span className="muted">get started.</span>
          </h2>
        </div>
        <Accordion items={s.questions} />
      </section>
      <section className="section-wrap next-service">
        <span>KEEP EXPLORING</span>
        <Link href={`/services/${next.slug}`}>
          <span style={{ color: next.accent }}>
            <Icon name={next.icon} size={30} />
          </span>
          <h2>{next.name}</h2>
          <Arrow />
        </Link>
      </section>
    </div>
  );
}

const channels = [
  ["Google Ads","googleads","4285F4","Search advertising","Reach people searching for your services with keyword campaigns, focused ad copy and landing pages."],
  ["Meta Ads","meta","0866FF","Paid social campaigns","Launch Facebook and Instagram ads with audience targeting, creative testing and lead forms."],
  ["Instagram","instagram","C13584","Content and Reels","Give people a reason to follow with a content calendar, short videos and carousel posts."],
  ["Facebook","facebook","1877F2","Community management","Keep your page active with scheduled posts, comment moderation and community engagement."],
  ["Google Search Console","googlesearchconsole","387547","Search optimisation","Improve page content and identify search visibility and indexing issues."],
  ["Google Analytics","googleanalytics","DA7612","Conversion tracking","Measure enquiries and see which campaigns bring visitors who take action."]
];
function MarketingPage({questions}: {questions: (typeof services)[number]["questions"]}) {
  return <main className="dm-page">
    <style>{`
      .dm-page{background:#121426;color:#fff}.dm-inner{max-width:1160px;margin:auto;padding:clamp(40px,7vw,96px) 6%}.dm-hero{display:grid;grid-template-columns:1.1fr 1fr;gap:3rem;align-items:center}.dm-page h1,.dm-page h2,.dm-page h3{color:inherit}.dm-page h1{font-size:clamp(3rem,6vw,6rem);line-height:1;letter-spacing:-.055em;margin:1rem 0}.dm-page h2{font-size:clamp(2rem,4vw,4rem);line-height:1.06}.dm-page p{line-height:1.6}.dm-board{background:#22253e;border:1px solid #545775;border-radius:24px;padding:2rem}.dm-track{display:flex;align-items:center;gap:12px;padding:12px 0}.dm-track i{flex:1;height:8px;background:linear-gradient(90deg,#8ce4d2,#ac9afb);border-radius:1rem;transform-origin:left;animation:dmGrow 1.5s ease-out both}.dm-track:nth-child(3) i{animation-delay:.35s}.dm-track:nth-child(4) i{animation-delay:.7s}@keyframes dmGrow{from{transform:scaleX(0)}to{transform:scaleX(1)}}.dm-light{background:#f6f3ec;color:#202136}.dm-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,245px),1fr));gap:14px;margin-top:2rem}.dm-grid details{background:white;border:1px solid #d9d7d1;border-radius:16px;padding:20px;align-self:start}.dm-grid summary{cursor:pointer}.dm-grid img{vertical-align:middle;margin:0 8px}.dm-grid strong{display:block;margin-top:14px;font-size:1.25rem}.dm-page a:focus-visible,.dm-page summary:focus-visible{outline:3px solid #7471fd;outline-offset:4px}@media(max-width:760px){.dm-hero{grid-template-columns:1fr}}@media(prefers-reduced-motion:reduce){.dm-track i{animation:none}}
    `}</style>
    <section className="dm-inner dm-hero"><div><Link href="/services">← All services</Link><h1>Digital marketing</h1><p>Get found on Google, reach customers on social media and track which campaigns turn clicks into enquiries.</p><Button href="/contact?service=digital-marketing">Plan my campaign</Button></div>
    <div className="dm-board"><h3>From discovery to enquiry</h3>{["Discover · Search and social","Visit · Campaign landing page","Enquire · Call or form"].map(label=><div className="dm-track" key={label}><span>{label}</span><i aria-hidden="true"/></div>)}</div></section>
    <section className="dm-light"><div className="dm-inner"><h2>Digital marketing services</h2><p>Select a service to see what we provide.</p><div className="dm-grid">{channels.map(([platform,icon,color,title,description])=><details key={platform}><summary><img alt="" width="26" height="26" src={`https://cdn.simpleicons.org/${icon}/${color}`}/>{platform}<strong>{title}</strong></summary><p>{description}</p></details>)}</div></div></section>
    <section className="dm-inner"><h2>Explore a campaign</h2><ServiceDemo slug="digital-marketing"/></section>
    <section className="dm-inner"><h2>Campaign questions</h2><Accordion items={questions}/><Button href="/contact?service=digital-marketing">Discuss your marketing goals</Button></section>
  </main>;
}
