import Link from "next/link";
import Image from "next/image";
import { site } from "../../lib/site-config";
import { Arrow } from "./primitives";
import s from "./footer.module.css";
import { InstagramLogo, TiktokLogo } from "@phosphor-icons/react/ssr";

export function Footer() {
  return <footer className={s.footer}>
    <div className={s.top}><Link href="/" className={s.brand} aria-label="MARDE Inc. home"><Image src="/brand/marde-logo-horizontal-light.png" alt="MARDE Inc." width={1002} height={227} unoptimized /></Link><p>Response starts<br />before arrival.</p></div>
    <div className={s.middle}><div><span className={s.label}>START A CONVERSATION</span><a className={s.mail} href={`mailto:${site.email}`}>{site.email}<Arrow diagonal /></a><p>New Jersey, USA<br />Developing the next layer of emergency response.</p></div>
      <nav aria-label="Footer navigation"><Link href="/technology/">Technology</Link><Link href="/mission/">Mission</Link><Link href="/team/">Team</Link><Link href="/contact/">Contact</Link><Link href="/support/">Support MARDE</Link><Link href="/faq/">FAQ</Link><Link href="/privacy/">Privacy</Link><Link href="/about/">About</Link><Link href="/ems-partners/">EMS conversations</Link><Link href="/research/">Research</Link><Link href="/updates/">Updates</Link><Link href="/drone-aed-delivery-new-jersey/">Drone AED delivery in New Jersey</Link><Link href="/aed-delivery-before-ems-arrival/">AED delivery before EMS arrival</Link></nav>
      <div className={s.social}><span className={s.label}>FOLLOW THE DEVELOPMENT</span><a data-social="instagram" href={site.instagram} target="_blank" rel="noreferrer"><InstagramLogo aria-hidden="true" />Instagram<Arrow diagonal /></a><a data-social="tiktok" href={site.tiktok} target="_blank" rel="noreferrer"><TiktokLogo aria-hidden="true" />TikTok<Arrow diagonal /></a></div>
    </div>
    <div className={s.preferred}>
      <p>Follow MARDE’s research and development in Google Search.</p>
      <a href="https://www.google.com/preferences/source?q=mardeinc.com" target="_blank" rel="noopener noreferrer">Add MARDE as a preferred source<Arrow diagonal /></a>
    </div>
    <div className={s.bottom}><span>© {new Date().getFullYear()} MARDE Inc. A Delaware C-Corporation.</span><span>Pre-seed. Pre-prototype. Building with purpose.</span><a href="#main-content">Back to top ↑</a></div>
  </footer>;
}
