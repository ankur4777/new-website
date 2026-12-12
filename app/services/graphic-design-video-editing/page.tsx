import Link from "next/link";
import { ArrowUpRight, ArrowDown, Plus, ArrowLeft } from "lucide-react";
import { services } from "@/lib/studio-content";
import Reel from "./reel";
import Poster from "./poster";
import Gallery from "./gallery";
import styles from "./creative.module.css";

const service = services.find(s => s.slug === "graphic-design-video-editing")!;
export const metadata = { title: service.name, description: service.description };
const enquiry = "/contact?service=" + service.slug;
const stages = [
  ["The brief", "Tell us who you want to reach, where the work will appear and when it goes live. Share existing artwork or footage."],
  ["Art direction", "We pair type, colour and reference frames with a short storyboard so you can choose a look before production."],
  ["The first cut", "Review the layout or rough edit. Mark up a frame, flag a timestamp or tell us which headline to try next."],
  ["Delivery", "We check legibility, sound and crops, then organise the agreed print files, social sizes and video exports by channel."],
];

export default function CreativePage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.wrap}>
          <div className={styles.copy}>
            <Link href="/services" className={styles.kicker}><ArrowLeft size={15}/> All expertise &nbsp; / &nbsp; 06</Link>
            <h1>Graphic <svg viewBox="0 0 100 100" aria-hidden>
              {Array.from({length: 18}, (_, i) =>
                <path d="M50 2V38" key={i} transform={"rotate(" + i*20 + " 50 50)"} stroke="currentColor" strokeWidth="8"/>)}
            </svg> <br/>design &amp;<br/><em>video editing.</em></h1>
            <p>Give your launch a look and a sound. We create brand identities, campaign artwork and films cut to the beat.</p>
            <div className={styles.actions}>
              <Link href={enquiry} className={styles.cta}>Start a project <ArrowUpRight size={18}/></Link>
              <a href="#poster-studio">Make a poster <ArrowDown size={17}/></a>
            </div>
          </div>
          <Reel/>
        </div>
      </section>
      <Gallery services={service.capabilities} enquiry={enquiry}/>
      <Poster/>
      <section className={styles.process}>
        <div className={styles.wrap}>
          <span className={styles.kicker}>Working together</span>
          <h2>From brief to release<span>.</span></h2>
          <ol>
            {stages.map(([title, copy], i) => <li key={title}>
              <small>0{i + 1}</small><h3>{title}</h3><p>{copy}</p>
            </li>)}
          </ol>
        </div>
      </section>
      <section className={styles.questions}>
        <div className={styles.wrap}>
          <div>
            <span className={styles.kicker}>Project details</span>
            <h2>Before we roll<span>.</span></h2>
            <Link className={styles.cta} href={enquiry}>Share your brief <ArrowUpRight size={18}/></Link>
          </div>
          <div>{service.questions.map(({q,a}) =>
            <details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>
          )}</div>
        </div>
      </section>
    </div>
  );
}
