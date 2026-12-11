import Link from "next/link";
import JsonLd from "@/components/JsonLD";
import { buildMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const ABOUT_DESCRIPTION =
  "EvoTimes is an independent digital technology publication delivering clear, analytical reporting on artificial intelligence, cybersecurity, emerging hardware, and the global tech economy.";

export const metadata = buildMetadata({
  title: "About Us",
  description: ABOUT_DESCRIPTION,
  path: "/about",
});

const structuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AboutPage",
      "@id": `${SITE_URL}/about#webpage`,
      url: `${SITE_URL}/about`,
      name: `About ${SITE_NAME}`,
      description: ABOUT_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      description: ABOUT_DESCRIPTION,
    },
  ],
};

const coverage = [
  "Artificial Intelligence",
  "Cybersecurity",
  "Emerging Hardware",
  "Global Tech Economy",
];

const audiences = ["Developers", "Founders", "Students", "Everyday tech readers"];

const sources = [
  "Primary announcements",
  "Regulatory filings",
  "Official developer documentation",
];

const contentTypes = [
  {
    label: "News Report",
    text: "Confirmed events and announcements, verified against primary sources.",
  },
  {
    label: "Analysis",
    text: "Context and interpretation of what the news means in practice.",
  },
  {
    label: "Opinion",
    text: "Commentary that is always labelled as opinion.",
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-[1240px] px-4">
      <h1 className="sr-only">About {SITE_NAME}</h1>

      {/* Intro */}
      <section className="grid grid-cols-1 gap-6 border-b border-gray-300 py-6 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:border-r lg:border-gray-200 lg:pr-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
            About Us
          </p>

          <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
            About {SITE_NAME}
          </h2>

          <p className="mt-4 max-w-2xl font-serif text-lg leading-8 text-gray-800">
            {SITE_NAME} (
            <a
              href={SITE_URL}
              className="text-red-700 hover:underline"
            >
              evotimes.xyz
            </a>
            ) is an independent digital technology publication dedicated to
            delivering clear, analytical reporting on artificial intelligence,
            cybersecurity, emerging hardware, and the global tech economy.
          </p>

          <Link
            href="/"
            className="mt-4 inline-block text-sm font-semibold text-red-700 hover:underline"
          >
            Read the latest news →
          </Link>
        </div>

        <aside className="lg:col-span-5">
          <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
            What We Cover
          </h2>

          <ul className="divide-y divide-gray-200">
            {coverage.map((topic) => (
              <li
                key={topic}
                className="py-3 font-serif text-base font-bold leading-snug"
              >
                {topic}
              </li>
            ))}
          </ul>
        </aside>
      </section>

      {/* Mission */}
      <section className="grid grid-cols-1 gap-6 border-b border-gray-300 py-6 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:border-r lg:border-gray-200 lg:pr-6">
          <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
            Our Mission
          </h2>

          <p className="max-w-2xl text-sm leading-7 text-gray-600">
            Technology moves fast, and headlines often focus on hype rather
            than real-world impact. At {SITE_NAME}, our goal is to break down
            major product launches, policy shifts, and enterprise
            breakthroughs into practical insights for developers, founders,
            students, and everyday tech readers.
          </p>
        </div>

        <div className="lg:col-span-5">
          <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
            Who We Write For
          </h2>

          <ul className="space-y-3">
            {audiences.map((audience) => (
              <li
                key={audience}
                className="border-l-2 border-red-700 pl-3 text-sm font-semibold text-gray-800"
              >
                {audience}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Editorial standards */}
      <section className="py-6">
        <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
          Editorial Standards
        </h2>

        <p className="max-w-3xl text-sm leading-7 text-gray-600">
          Every article published on {SITE_NAME} goes through editorial
          verification against primary announcements, regulatory filings, and
          official developer documentation. We clearly distinguish between
          confirmed news reports, industry analysis, and opinion commentary.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:border-r lg:border-gray-200 lg:pr-6">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
              We Verify Against
            </h3>

            <ul className="divide-y divide-gray-200">
              {sources.map((source) => (
                <li
                  key={source}
                  className="py-3 font-serif text-base font-bold leading-snug"
                >
                  {source}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
              How We Label Our Work
            </h3>

            <div className="divide-y divide-gray-200">
              {contentTypes.map((type) => (
                <div key={type.label} className="py-3">
                  <p className="font-serif text-base font-bold">
                    {type.label}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-gray-600">
                    {type.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <JsonLd data={structuredData} />
    </main>
  );
}