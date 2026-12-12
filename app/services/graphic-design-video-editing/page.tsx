import Link from "next/link";
import { ArrowUpRight, ArrowDown, PenTool, PanelsTopLeft, Film, Clapperboard, Plus } from "lucide-react";
import { services } from "@/lib/studio-content";
import Reel from "./reel";
import Poster from "./poster";
import styles from "./creative.module.css";

const service = services.find(s=>s.slug==="graphic-design-video-editing")!;
export const metadata = {title:service.name,description:service.description};
const enquiry = "/contact?service="+service.slug;
const icons=[PenTool,PanelsTopLeft,Film,Clapperboard];

export default function CreativePage() {
  return <div className={styles.page}>
    <section className={styles.hero}>
      <div className={styles.wrap}>
        <div className={styles.copy}>
          <Link href="/services" className={styles.tag}>All expertise <span>/</span> 06</Link>
          <h1>Graphic design<br/><em>&amp; video editing.</em></h1>
          <p>From the logo on your packaging to the first three seconds of a reel, we shape how people see your brand.</p>
          <div className={styles.actions}>
            <Link href={enquiry} className={styles.cta}>Start a project <ArrowUpRight size={19}/></Link>
            <a href="#poster-studio">Make a poster <ArrowDown size={18}/></a>
          </div>
        </div>
        <figure><Reel/><figcaption><span>Fizz! <span>/</span> Product animation concept</span><span>06 SEC</span></figcaption></figure>
      </div>
    </section>
    <section className={styles.services}>
      <div className={styles.wrap}>
        <span className={styles.tag}>What we create</span>
        <h2>From artwork to action.</h2>
        <div className={styles.list}>{service.capabilities.map(({title,description},i)=>{
          const Icon=icons[i];
          return <article key={title}><Icon size={26}/><div><h3>{title}</h3><p>{description}</p></div></article>;
        })}</div>
      </div>
    </section>
    <Poster/>
    <section className={styles.questions}>
      <div className={styles.wrap}>
        <div><span className={styles.tag}>Project details</span><h2>Before we roll.</h2><Link className={styles.cta} href={enquiry}>Share your brief <ArrowUpRight size={18}/></Link></div>
        <div>{service.questions.map(({q,a})=><details key={q}><summary>{q}<Plus size={20}/></summary><p>{a}</p></details>)}</div>
      </div>
    </section>
  </div>;
}
