import JsonLd from "@/components/JsonLD";
import { buildMetadata } from "@/lib/seo";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { SOCIAL_LINKS } from "@/lib/socials";

const CONTACT_DESCRIPTION =
  "Contact EvoTimes with a news tip, press release, correction request, or partnership inquiry, and follow us on social media.";

export const metadata = buildMetadata({
  title: "Contact Us",
  description: CONTACT_DESCRIPTION,
  path: "/contact",
});

const contacts = [
  {
    label: "General & Advertising Inquiries",
    email: "contact@evotimes.xyz",
  },
  {
    label: "Editorial & News Tips",
    email: "editorial@evotimes.xyz",
  },
];

const structuredData: Record<string, unknown> = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${SITE_URL}/contact#webpage`,
      url: `${SITE_URL}/contact`,
      name: `Contact ${SITE_NAME}`,
      description: CONTACT_DESCRIPTION,
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
    },
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
      sameAs: SOCIAL_LINKS.map((social) => social.href),
      contactPoint: contacts.map((item, index) => ({
        "@type": "ContactPoint",
        contactType: index === 0 ? "customer service" : "editorial",
        email: item.email,
        availableLanguage: "English",
      })),
    },
  ],
};

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-[1240px] px-4">
      <h1 className="sr-only">Contact {SITE_NAME}</h1>

      {/* Intro */}
      <section className="border-b border-gray-300 py-6">
        <p className="mb-3 text-xs font-bold uppercase tracking-widest text-red-700">
          Contact Us
        </p>

        <h2 className="font-serif text-3xl font-bold leading-tight sm:text-4xl">
          Contact {SITE_NAME}
        </h2>

        <p className="mt-4 max-w-2xl font-serif text-lg leading-8 text-gray-800">
          Have a news tip, press release, correction request, or partnership
          inquiry? We&rsquo;d love to hear from you.
        </p>
      </section>

      {/* Social + details */}
      <section className="grid grid-cols-1 gap-6 py-6 lg:grid-cols-12">
        <div className="lg:col-span-7 lg:border-r lg:border-gray-200 lg:pr-6">
          <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
            Follow Us on Social Media
          </h2>

          <ul className="divide-y divide-gray-200">
            {SOCIAL_LINKS.map((social) => (
              <li key={social.name}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer me"
                  className="group flex items-baseline justify-between gap-4 py-3"
                >
                  <span className="font-serif text-base font-bold leading-snug group-hover:text-red-700">
                    {social.name}
                  </span>
                  <span className="text-sm text-gray-500 group-hover:text-red-700">
                    {social.handle}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <aside className="lg:col-span-5">
          <h2 className="mb-4 border-b-2 border-gray-900 pb-2 font-serif text-xl font-bold">
            Get in Touch
          </h2>

          <ul className="divide-y divide-gray-200">
            {contacts.map((item) => (
              <li key={item.email} className="py-3">
                <p className="font-serif text-base font-bold leading-snug">
                  {item.label}
                </p>
                <a
                  href={`mailto:${item.email}`}
                  className="mt-1 inline-block text-sm font-semibold text-red-700 hover:underline"
                >
                  {item.email}
                </a>
              </li>
            ))}

            <li className="py-3">
              <p className="font-serif text-base font-bold leading-snug">
                Response Time
              </p>
              <p className="mt-1 text-sm leading-6 text-gray-600">
                We aim to respond to all messages within 24–48 business hours.
              </p>
            </li>
          </ul>
        </aside>
      </section>

      <JsonLd data={structuredData} />
    </main>
  );
}