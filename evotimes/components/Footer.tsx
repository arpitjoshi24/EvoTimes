import Link from "next/link";
import { cacheLife } from "next/cache";
import { SOCIAL_LINKS } from "@/lib/socials";
import SocialIcon from "@/components/SocialIcon";

const categoryLinks = [
  { label: "Top Stories", href: "/" },
  { label: "AI & ML", href: "/category/ai-ml" },
  { label: "Cyber Security", href: "/category/cyber-security" },
  { label: "Future Tech", href: "/category/future-tech" },
  { label: "Gaming", href: "/category/gaming" },
  { label: "Innovation", href: "/category/innovation" },
  { label: "Careers", href: "/category/careers" },
  { label: "Networking", href: "/category/networking" },
];

const companyLinks = [
  { label: "About Us", href: "/about" },
  { label: "Contact Us", href: "/contact" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const headingClass =
  "mb-4 text-xs font-semibold uppercase tracking-widest text-gray-900";
const linkClass = "text-sm text-gray-600 transition-colors hover:text-red-700";

export default async function Footer() {
  "use cache";
  cacheLife("days");

  return (
    <footer className="mt-12 border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8 py-10 lg:grid-cols-12">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-4 lg:pr-8">
            <Link href="/" className="font-serif text-2xl font-bold">
              Evo<span className="text-red-700">Times</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-6 text-gray-600">
              Independent reporting on AI, cybersecurity, emerging hardware,
              and the global tech economy.
            </p>

            <ul className="mt-5 flex flex-wrap gap-2">
              {SOCIAL_LINKS.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer me"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-300 bg-white text-gray-700 transition-colors hover:border-red-700 hover:bg-red-700 hover:text-white"
                  >
                    <SocialIcon name={social.name} />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <nav aria-label="Categories" className="col-span-2 lg:col-span-4">
            <h2 className={headingClass}>Categories</h2>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5">
              {categoryLinks.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Company */}
          <nav aria-label="Company" className="lg:col-span-2">
            <h2 className={headingClass}>Company</h2>
            <ul className="space-y-2.5">
              {companyLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Legal */}
          <nav aria-label="Legal" className="lg:col-span-2">
            <h2 className={headingClass}>Legal</h2>
            <ul className="space-y-2.5">
              {legalLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={linkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>

      {/* Copyright strip */}
      <div className="border-t border-gray-200 bg-gray-100">
        <div className="mx-auto flex max-w-[1240px] flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-gray-500 sm:flex-row">
          <p>© {new Date().getFullYear()} EvoTimes. All rights reserved.</p>
          <p>Your daily dose of technology and innovation.</p>
        </div>
      </div>
    </footer>
  );
}