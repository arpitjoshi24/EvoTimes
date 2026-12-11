import JsonLd from "@/components/JsonLD";
import { buildMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const TERMS_DESCRIPTION =
  "Read the EvoTimes Terms and Conditions covering intellectual property rights, the information accuracy disclaimer, and external links.";

export const metadata = buildMetadata({
  title: "Terms and Conditions",
  description: TERMS_DESCRIPTION,
  path: "/terms",
});

const structuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${SITE_URL}/terms#webpage`,
      url: `${SITE_URL}/terms`,
      name: `Terms and Conditions – ${SITE_NAME}`,
      description: TERMS_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
  ],
};

const sections = [
  { id: "intellectual-property", title: "Intellectual Property Rights" },
  { id: "accuracy-disclaimer", title: "Information Accuracy Disclaimer" },
  { id: "external-links", title: "External Links" },
];

const headingClass =
  "mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold";
const bodyClass = "max-w-3xl text-sm leading-7 text-gray-600";

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-[1240px] px-4">
      <h1 className="sr-only">Terms and Conditions – {SITE_NAME}</h1>

      {/* Intro */}
      <section className="border-b border-gray-300 py-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
          Legal
        </p>

        <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
          Terms and Conditions
        </h2>

        <p className="mt-3 text-xs text-gray-500">
          Last Updated: <time dateTime="2026-12">December 2026</time>
        </p>

        <p className="mt-4 max-w-2xl font-serif text-lg leading-8 text-gray-800">
          Welcome to {SITE_NAME}! These terms and conditions outline the rules
          and regulations for the use of {SITE_NAME}&rsquo;s Website, located
          at{" "}
          <a href={SITE_URL} className="text-red-700 hover:underline">
            evotimes.xyz
          </a>
          .
        </p>
      </section>

      {/* Body */}
      <section className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-8 lg:border-r lg:border-gray-200 lg:pr-6">
          <article id="intellectual-property" className="scroll-mt-6">
            <h2 className={headingClass}>Intellectual Property Rights</h2>
            <p className={bodyClass}>
              Unless otherwise stated, {SITE_NAME} and/or its licensors own
              the intellectual property rights for all original articles,
              graphics, and material on {SITE_NAME}. All intellectual
              property rights are reserved. You may access this from{" "}
              {SITE_NAME} for your own personal use subjected to restrictions
              set in these terms and conditions. You must not republish, sell,
              or redistribute material from {SITE_NAME} without proper
              attribution and permission.
            </p>
          </article>

          <article id="accuracy-disclaimer" className="scroll-mt-6">
            <h2 className={headingClass}>Information Accuracy Disclaimer</h2>
            <p className={bodyClass}>
              All content published on {SITE_NAME} is provided for
              informational and educational purposes only. While we strive for
              accuracy, technology announcements, product specifications, and
              market developments change rapidly. Nothing on this website
              constitutes professional financial, legal, or investment advice.
            </p>
          </article>

          <article id="external-links" className="scroll-mt-6">
            <h2 className={headingClass}>External Links</h2>
            <p className={bodyClass}>
              Our articles may contain links to external websites that are not
              provided or maintained by {SITE_NAME}. We do not guarantee the
              accuracy, relevance, or completeness of any information on
              external websites.
            </p>
          </article>
        </div>

        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-6">
            <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
              In These Terms
            </h2>

            <nav aria-label="Terms and conditions sections">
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