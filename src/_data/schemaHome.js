import fs from "node:fs";
const read = (f) => JSON.parse(fs.readFileSync(new URL(f, import.meta.url)));

export default function () {
  const site = read("./site.json"), clips = read("./clips.json"), faqs = read("./faqs.json");
  const u = site.url, s = site.social, id = (k) => ({ "@id": `${u}/#${k}` });
  const today = new Date().toISOString().slice(0, 10);
  const graph = [
    { "@type": "WebSite", "@id": `${u}/#website`, url: `${u}/`, name: "Reggie James", inLanguage: "en-GB", publisher: id("person") },
    { "@type": "ProfilePage", "@id": `${u}/#webpage`, url: `${u}/`, name: site.title, description: site.description, isPartOf: id("website"), about: id("person"), mainEntity: id("person"), primaryImageOfPage: id("portrait"), inLanguage: "en-GB", dateModified: today },
    { "@type": "ImageObject", "@id": `${u}/#portrait`, url: `${u}/assets/img/hero.webp`, contentUrl: `${u}/assets/img/hero.webp`, width: 1122, height: 1402, caption: "Reggie James" },
    {
      "@type": "Person", "@id": `${u}/#person`, name: "Reggie James", url: `${u}/`, image: id("portrait"),
      jobTitle: "Adviser to B2B tech CEOs and founders; Founder, Digital Clarity; COO and Executive Director, DBMM Group Inc.",
      description: "UK adviser to B2B technology CEOs and founders, and the investors who back them, on one question: why should a customer choose you? 25 years in technology markets: founded Digital Clarity in 2002, built DC Storm through to its acquisition by Rakuten, led commercial operations for an internet business listed in Singapore, and since 2011 has served as COO, Senior Vice President and Executive Director of Digital Brand Media & Marketing Group, Inc. (OTC: DBMM). Earlier commercial roles at AltaVista, VNU and Ziff Davis.",
      worksFor: [id("digital-clarity"), id("dbmm")],
      knowsAbout: ["Commercial strategy", "Board and CEO advisory", "Growth strategy", "Commercial due diligence", "Portfolio value creation", "Go-to-market strategy", "B2B marketing", "Business development", "Proposition development", "Positioning", "Product commercialisation", "Market entry", "Brand strategy", "Applied AI", "AI search and the B2B buyer journey", "Sales and marketing alignment", "Partnerships", "Public-company governance"],
      homeLocation: { "@type": "Place", name: "Guildford, Surrey, United Kingdom" },
      workLocation: { "@type": "Place", name: "London, United Kingdom" },
      makesOffer: [
        ["Ask the question your buyers ask", "A free five-minute exercise for B2B tech CEOs: see what AI tells buyers about the company, answer why the best customers choose it, and send the answers for Reggie James's view."],
        ["The Second Opinion", "A free twenty-minute call on one commercial decision before money is committed: an agency, a CMO or CRO hire, a growth plan or an investment."],
        ["The Deciding Factor", "Research on the market, competitors and buyers done in advance, then half a day with Reggie James to decide why a customer should choose the company and what to change first. The answer is delivered in writing. Fixed fee."],
        ["Advisory", "Ongoing advisory that puts the answer to work across sales, marketing and product, with Digital Clarity's team where a programme needs one."]
      ].map(([name, description]) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name, description, provider: id("person"), areaServed: ["United Kingdom", "Europe", "United States"] } })),
      sameAs: [s.linkedin, s.instagram, s.x, s.substack, s.medium, s.podcast, s.youtube]
    },
    { "@type": "Organization", "@id": `${u}/#digital-clarity`, name: "Digital Clarity", legalName: "Stylar Limited", url: s.digitalClarity, foundingDate: "2002", founder: id("person"), parentOrganization: id("dbmm"), sameAs: [s.digitalClarityLinkedin], address: { "@type": "PostalAddress", streetAddress: "167-169 Great Portland Street", addressLocality: "London", postalCode: "W1W 5PF", addressCountry: "GB" } },
    { "@type": "Corporation", "@id": `${u}/#dbmm`, name: "Digital Brand Media & Marketing Group, Inc.", alternateName: "DBMM Group", tickerSymbol: "DBMM", subOrganization: id("digital-clarity") },
    { "@type": "PodcastSeries", "@id": `${u}/#podcast`, name: "Reggie James - Perspectives", url: s.podcast, webFeed: s.rss, author: id("person"), inLanguage: "en-GB", sameAs: [s.spotify, s.apple, s.castbox] },
    ...clips.map((c) => ({ "@type": "VideoObject", "@id": `${u}/#video-${c.slug}`, name: c.title, description: c.summary, thumbnailUrl: `${u}/assets/posters/${c.slug}.jpg`, contentUrl: `${u}/videos/${c.slug}.mp4`, uploadDate: `${site.launchDate}T09:00:00+00:00`, duration: c.iso, inLanguage: "en-GB", creator: id("person"), isPartOf: id("webpage") })),
    { "@type": "FAQPage", "@id": `${u}/#faq`, isPartOf: id("webpage"), mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }
  ];
  return { "@context": "https://schema.org", "@graph": graph };
}
