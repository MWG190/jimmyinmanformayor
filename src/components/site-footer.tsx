import { Link } from "@tanstack/react-router";
import { contact, election, social } from "@/lib/campaign";
import { UpdatesSignup } from "@/components/updates-signup";
import { FacebookLink } from "@/components/facebook-link";

const link = "font-semibold text-cream hover:text-gold";

export function SiteFooter() {
  const otherSocials = Object.entries(social).filter(([name, href]) => href && name !== "facebook");

  return (
    <footer className="border-t-4 border-gold bg-navy text-cream">
      <div className="mx-auto max-w-6xl px-5 pt-12 sm:px-8">
        <div id="updates" className="grid scroll-mt-24 gap-6 border-b border-gold/25 pb-10 md:grid-cols-[1fr_1.4fr] md:items-end">
          <div>
            <h2 className="text-3xl text-paper">Get campaign updates</h2>
            <p className="mt-2 text-cream/85">Events, block walks and the news, a few times a month.</p>
          </div>
          <UpdatesSignup tone="dark" id="footer-updates" />
        </div>

        <div className="grid gap-10 py-10 text-sm leading-relaxed sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <img src="/photos/logo.jpg" alt="Jimmy Inman for Mayor" width={1712} height={1152} className="w-40" />
          </div>
          <div>
            <h3 className="font-sans text-xs font-bold tracking-widest text-gold uppercase">Vote</h3>
            <p className="mt-3">Register by {election.registration.replace(", 2027", "")}</p>
            <p>Early voting {election.earlyVoting}</p>
            <p>Primary {election.primary}</p>
            <p>General, if needed, {election.general.replace("Saturday, ", "")}</p>
            <a
              href="https://voterportal.sos.la.gov/"
              className="mt-2 inline-block font-semibold text-gold underline underline-offset-4 hover:text-paper"
            >
              Check registration and polling place
            </a>
            <Link to="/vote" className="mt-1 block font-semibold text-gold underline underline-offset-4 hover:text-paper">
              Make your plan to vote
            </Link>
          </div>
          <div>
            <h3 className="font-sans text-xs font-bold tracking-widest text-gold uppercase">Campaign</h3>
            <ul className="mt-3 space-y-1.5">
              <li><Link to="/about" className={link}>About Jimmy</Link></li>
              <li><Link to="/record" className={link}>Jimmy’s Record</Link></li>
              <li><Link to="/priorities" className={link}>Priorities</Link></li>
              <li><Link to="/news" className={link}>News</Link></li>
              <li><Link to="/near-you" className={link}>Jimmy’s work near you</Link></li>
              <li><Link to="/yard-signs" className={link}>Get a yard sign</Link></li>
              <li><Link to="/supporters" className={link}>The I’m Inman wall</Link></li>
              <li><Link to="/support" className={link}>Volunteer</Link></li>
              <li><Link to="/donate" className={link}>Donate</Link></li>
              <li><Link to="/privacy" className={link}>Privacy</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-sans text-xs font-bold tracking-widest text-gold uppercase">Contact</h3>
            <address className="mt-3 not-italic">
              {contact.street}
              <br />
              {contact.cityStateZip}
              <br />
              <a href={contact.phoneHref} className={link}>{contact.phone}</a>
              <br />
              <a href={`mailto:${contact.email}`} className={link}>{contact.email}</a>
            </address>
            <FacebookLink className={`mt-3 ${link}`}>Jimmy Inman for Mayor on Facebook</FacebookLink>
            {otherSocials.length ? (
              <ul className="mt-3 flex gap-4">
                {otherSocials.map(([name, href]) => (
                  <li key={name}>
                    <a href={href} target="_blank" rel="noopener noreferrer" className={`${link} capitalize`}>{name}</a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        <div className="flex flex-col items-center gap-3 border-t border-gold/25 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
          <p className="border border-cream/70 px-4 py-2 text-sm text-cream">Paid for by Jimmy Inman for Mayor</p>
          <p className="text-xs text-cream/70">© 2026 Jimmy Inman for Mayor · Covington, Louisiana</p>
        </div>
      </div>
    </footer>
  );
}
