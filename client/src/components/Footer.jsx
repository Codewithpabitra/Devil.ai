import { Link } from "react-router-dom";
import { FaGithub } from "react-icons/fa";
import logo from "../../public/favicon.png";

const footerLinks = {
  Product: [
    { label: "Features", href: "#features" },
    { label: "How it works", href: "#how-it-works" },
    { label: "Security", href: "#security" },
  ],
  Resources: [
    { label: "Documentation", href: "/docs" },
    { label: "Contact", href: "mailto:hello@devil.ai" },
    { label: "GitHub", href: "https://github.com/Codewithpabitra/Devil.ai" },
  ],
  Legal: [
    { label: "Privacy policy", href: "/privacy" },
    { label: "Terms of service", href: "/terms" },
  ],
};

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-[#e5ebf5] bg-[#f7f9fd]">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Main footer */}
        <div className="grid grid-cols-2 gap-10 py-12 sm:grid-cols-2 md:grid-cols-12 md:gap-8 md:py-16">
          {/* Brand */}
          <div className="col-span-2 md:col-span-5">
            <Link to="/" className="inline-flex items-center gap-2">
              <img
                src={logo}
                alt="Devil.ai logo"
                className="h-7 w-7 rounded-lg object-contain"
              />

              <span className="text-base font-semibold tracking-tight text-[#102b59]">
                Devil.ai
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-slate-500">
              See through deception. Protect your digital world.
              A little more trust in everything you share.
            </p>

            <a
              href="https://github.com/Codewithpabitra/Devil.ai"
              target="_blank"
              rel="noreferrer"
              aria-label="Devil.ai on GitHub"
              className="mt-5 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-white text-slate-500 shadow-sm ring-1 ring-[#e5ebf5] transition hover:text-[#143e9c] hover:shadow-md"
            >
              <FaGithub size={16} />
            </a>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading} className="md:col-span-2">
              <h3 className="mb-4 text-xs font-semibold text-[#102b59]">
                {heading}
              </h3>

              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    {link.href.startsWith("mailto:") ||
                    link.href.startsWith("https://") ||
                    link.href.startsWith("#") ? (
                      <a
                        href={link.href}
                        target={
                          link.href.startsWith("https://")
                            ? "_blank"
                            : undefined
                        }
                        rel={
                          link.href.startsWith("https://")
                            ? "noreferrer"
                            : undefined
                        }
                        className="text-xs text-slate-500 transition hover:text-[#3978dc]"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        className="text-xs text-slate-500 transition hover:text-[#3978dc]"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-[#e5ebf5] py-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] text-slate-400">
            © {new Date().getFullYear()} Devil.ai. All rights reserved.
          </p>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-500" />
            Built for a more trustworthy internet.
          </div>
        </div>
      </div>
    </footer>
  );
}