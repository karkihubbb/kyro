import { motion } from "framer-motion";
import { Navbar } from "./Navbar";

const rise = {
  hidden: { opacity: 0, y: 34, filter: "blur(9px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.15, ease: [0.22, 1, 0.36, 1] } },
};

export function Hero() {
  return (
    <section className="hero" id="top">
      <video className="hero-video" autoPlay muted loop playsInline preload="auto" poster="https://images.unsplash.com/photo-1519608487953-e999c86e7455?auto=format&fit=crop&w=2400&q=90">
        <source src="https://pub-1e5b4001b36b47e28e6a2fb775966a79.r2.dev/templates/glacier/hero.mp4" type="video/mp4" />
      </video>
      <div className="hero-vignette" />
      <div className="hero-grain" />
      <Navbar />
      <div className="hero-content">
        <motion.p className="hero-kicker" variants={rise} initial="hidden" animate="show" transition={{ delay: .4 }}>
          A CREATIVE PRACTICE
        </motion.p>
        <motion.h1 initial="hidden" animate="show" variants={rise} transition={{ delay: .58 }}>
          KYRO<span className="registered">®</span>
        </motion.h1>
        <motion.p className="hero-subtitle" initial="hidden" animate="show" variants={rise} transition={{ delay: .82 }}>
          <span>Ideas</span> made <em>visible.</em>
        </motion.p>
        <motion.a className="exhibit-cta" href="mailto:hello@kyro.studio" initial={{ opacity: 0, scale: .82 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .9, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}>
          <span>LET’S TALK</span><b>↗</b>
        </motion.a>
      </div>
      <motion.div className="hero-footer" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.35, duration: 1 }}>
        <div className="footer-left"><span className="footer-line" /> <span>INDEPENDENT BY DESIGN</span></div>
        <a href="#top" className="scroll-hint"><span>SCROLL TO NAVIGATE</span><span className="sound-bars"><i/><i/><i/><i/></span></a>
        <div className="footer-right"><span>© KYRO 2026</span><span>ALL RIGHTS RESERVED</span></div>
      </motion.div>
    </section>
  );
}