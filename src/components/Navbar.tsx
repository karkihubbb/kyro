import { motion } from "framer-motion";

const links = [
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "Behance", href: "https://behance.net/" },
  { label: "Contact", href: "mailto:hello@kyro.studio" },
];

export function Navbar() {
  return (
    <>
      <motion.header
        className="site-nav"
        initial={{ opacity: 0, y: -18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
      >
        <a className="wordmark" href="#top" aria-label="KYRO home">KYRO<span>®</span></a>
        <div className="nav-center"><span className="nav-dot" /> INDEPENDENT CREATIVE PRACTICE</div>
        <a className="nav-contact" href="mailto:hello@kyro.studio">LET’S TALK <span>↗</span></a>
      </motion.header>
      <motion.nav
        className="glass-dock"
        aria-label="Social links"
        initial={{ opacity: 0, y: 22, scale: .94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: .85, delay: 1.05, ease: [0.22, 1, 0.36, 1] }}
      >
        {links.map((link, index) => (
          <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" aria-label={link.label}>
            {index === 0 ? <InstagramIcon /> : index === 1 ? <BehanceIcon /> : <MailIcon />}
            <span>{link.label}</span>
          </a>
        ))}
      </motion.nav>
    </>
  );
}

function InstagramIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" /><circle cx="12" cy="12" r="4" /><circle cx="17.6" cy="6.7" r="1" className="fill-icon" /></svg>;
}
function BehanceIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 6.5h8a3 3 0 0 1 0 6h-8zm0 6h8.8a3.5 3.5 0 0 1 0 7H3.5zM15 7h5M14.5 15.5h7a3.5 3.5 0 0 0-7 0Zm0 0c0 2.1 1.4 4 3.8 4 1.4 0 2.4-.5 3-1.4" /></svg>;
}
function MailIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
}