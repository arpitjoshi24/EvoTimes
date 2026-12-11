import JsonLd from "@/components/JsonLD";
import { buildMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const PRIVACY_DESCRIPTION =
  "Read the EvoTimes Privacy Policy: how we collect and use log files, cookies, web beacons and third-party advertising technologies.";

const CONTACT_EMAIL = "contact@evotimes.xyz";

export const metadata = buildMetadata({
  title: "Privacy Policy",
  description: PRIVACY_DESCRIPTION,
  path: "/privacy-policy",
});

const structuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/privacy-policy#webpage`,
      url: `${SITE_URL}/privacy-policy`,
      name: `Privacy Policy – ${SITE_NAME}`,
      description: PRIVACY_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

const sections = [
  { id: "log-files", title: "Log Files" },
  { id: "cookies", title: "Cookies and Web Beacons" },
  { id: "dart-cookie", title: "Google DoubleClick DART Cookie" },
  { id: "advertising-partners", title: "Our Advertising Partners" },
  { id: "consent-contact", title: "Consent & Contact" },
];

const headingClass =
  "mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold";
const bodyClass = "max-w-3xl text-sm leading-7 text-gray-600";

export default function PrivacyPolicyPage() {
  return (
    <main className="mx-auto max-w-[1240px] px-4">
      <h1 className="sr-only">Privacy Policy – {SITE_NAME}</h1>

      {/* Intro */}
      <section className="border-b border-gray-300 py-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
          Legal
        </p>

        <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
          Privacy Policy for {SITE_NAME}
        </h2>

        <p className="mt-3 text-xs text-gray-500">
          Last Updated: <time dateTime="2026-12">December 2026</time>
        </p>

        <p className="mt-4 max-w-2xl font-serif text-lg leading-8 text-gray-800">
          At {SITE_NAME} (accessible from{" "}
          <a href={SITE_URL} className="text-red-700 hover:underline">
            evotimes.xyz
          </a>
          ), one of our main priorities is the privacy of our visitors. This
          Privacy Policy document contains types of information that is
          collected and recorded by {SITE_NAME} and how we use it.
        </p>
      </section>

      {/* Body */}
      <section className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8 lg:border-r lg:border-gray-200 lg:pr-6">
          <article id="log-files" className="scroll-mt-6">
            <h2 className={headingClass}>Log Files</h2>
            <p className={bodyClass}>
              {SITE_NAME} follows a standard procedure of using log files.
              These files log visitors when they visit websites. The
              information collected by log files includes internet protocol
              (IP) addresses, browser type, Internet Service Provider (ISP),
              date and time stamp, referring/exit pages, and possibly the
              number of clicks. These are not linked to any information that
              is personally identifiable.
            </p>
          </article>

          <article id="cookies" className="scroll-mt-6">
            <h2 className={headingClass}>Cookies and Web Beacons</h2>
            <p className={bodyClass}>
              Like any other website, {SITE_NAME} uses &ldquo;cookies&rdquo;.
              These cookies are used to store information including
              visitors&rsquo; preferences, and the pages on the website that
              the visitor accessed or visited. The information is used to
              optimize the users&rsquo; experience by customizing our web page
              content based on visitors&rsquo; browser type and/or other
              information.
            </p>
          </article>

          <article id="dart-cookie" className="scroll-mt-6">
            <h2 className={headingClass}>Google DoubleClick DART Cookie</h2>
            <p className={bodyClass}>
              Google is one of a third-party vendor on our site. It also uses
              cookies, known as DART cookies, to serve ads to our site
              visitors based upon their visit to{" "}
              <a
                href="https://www.evotimes.xyz"
                className="text-red-700 hover:underline"
              >
                www.evotimes.xyz
              </a>{" "}
              and other sites on the internet. However, visitors may choose to
              decline the use of DART cookies by visiting the Google ad and
              content network Privacy Policy at the following URL:{" "}
              <a
                href="https://google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-700 hover:underline"
              >
                https://google.com
              </a>
            </p>
          </article>

          <article id="advertising-partners" className="scroll-mt-6">
            <h2 className={headingClass}>Our Advertising Partners</h2>
            <p className={bodyClass}>
              Third-party ad servers or ad networks (including Google
              AdSense) use technologies like cookies, JavaScript, or Web
              Beacons that are used in their respective advertisements and
              links that appear on {SITE_NAME}, which are sent directly to
              users&rsquo; browsers. They automatically receive your IP
              address when this occurs. These technologies are used to measure
              the effectiveness of their advertising campaigns and/or to
              personalize the advertising content that you see on websites
              that you visit. Note that {SITE_NAME} has no access to or
              control over these cookies that are used by third-party
              advertisers.
            </p>
          </article>

          <article id="consent-contact" className="scroll-mt-6">
            <h2 className={headingClass}>Consent &amp; Contact</h2>
            <p className={bodyClass}>
              By using our website, you hereby consent to our Privacy Policy
              and agree to its Terms and Conditions. If you have additional
              questions or require more information about our Privacy Policy,
              contact us at{" "}
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="font-semibold text-red-700 hover:underline"
              >
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </article>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-6">
            <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
              In This Policy
            </h2>

            <nav aria-label="Privacy policy sections">
              <ul className="divide-y divide-gray-200">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block py-3 font-serif text-base font-bold leading-snug hover:text-red-700"
                    >
                      {section.title}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </aside>
      </section>

      <JsonLd data={structuredData} />
    </main>
  );
}