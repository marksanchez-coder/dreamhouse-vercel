import { Link } from 'react-router-dom';
import { FiMail, FiMapPin } from 'react-icons/fi';
import { FaDiscord, FaLinkedin, FaXTwitter } from 'react-icons/fa6';
import Logo from '../brand/Logo';

function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink-950">
      <div className="container py-14">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo size="sm" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-ink-400">
              Democratizing premium real estate with 3D tours, AI valuation, and Web3
              tokenization — fractional NFT ownership from $10.
            </p>
          </div>

          <div className="md:col-span-3">
            <h3 className="section-label mb-4">Navigate</h3>
            <ul className="space-y-2.5">
              {[
                { to: '/properties', label: 'Properties' },
                { to: '/about', label: 'About' },
                { to: '/intro', label: 'Intro video' },
                { to: '/faq', label: 'FAQ' },
                { to: '/privacy', label: 'Privacy' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-ink-400 transition-colors hover:text-cyan"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="section-label mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-ink-400">
              <li className="flex items-start gap-2">
                <FiMail className="mt-0.5 shrink-0 text-cyan" />
                <a
                  href="mailto:contact@dreaminghouse.org"
                  className="transition-colors hover:text-cyan"
                >
                  contact@dreaminghouse.org
                </a>
              </li>
              <li className="flex items-start gap-2">
                <FiMapPin className="mt-0.5 shrink-0 text-cyan" />
                <span>318 W Adams St, Chicago, IL 60606</span>
              </li>
            </ul>
            <div className="mt-6 flex gap-4">
              <a href="https://twitter.com" className="text-ink-400 hover:text-cyan" aria-label="X">
                <FaXTwitter size={18} />
              </a>
              <a
                href="https://linkedin.com"
                className="text-ink-400 hover:text-cyan"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={18} />
              </a>
              <a
                href="https://discord.gg/DreamHouse"
                className="text-ink-400 hover:text-cyan"
                aria-label="Discord"
              >
                <FaDiscord size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-ink-500 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {new Date().getFullYear()} DreamHouse. All rights reserved.</p>
          <p className="font-display tracking-wide text-ink-600">3D · AI · Blockchain</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
