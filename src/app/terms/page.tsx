import Link from "next/link";

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-surface text-on-surface">
      <header className="border-b border-outline-variant bg-surface-container-low">
        <div className="max-w-3xl mx-auto px-gutter-md py-gutter-md flex items-center justify-between gap-gutter-md">
          <span className="font-mono text-mono-sm uppercase text-primary">
            Shreemeet Enterprises &amp; Mahi Meet NX
          </span>
          <Link
            href="/storefront"
            className="text-body-sm font-label underline underline-offset-4 hover:text-primary"
          >
            Back to Catalog
          </Link>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-gutter-md py-section flex flex-col gap-gutter-lg">
        <div>
          <h1 className="font-headline text-headline-lg text-on-surface">
            Terms &amp; Conditions
          </h1>
          <p className="font-mono text-mono-sm text-on-surface-variant mt-2">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            1. Nature of Platform (Catalog &amp; Enquiries Only)
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            This website is an architectural product catalog and enquiry portal
            operated by <strong>Shreemeet Enterprises</strong> (Turbhe, Navi
            Mumbai) and <strong>Mahi Meet NX</strong> (Boisar, Maharashtra). It
            does not process online payments or checkout orders. Submitting a
            quote request or showroom appointment constitutes an enquiry only
            and does not create a binding sale contract until a formal invoice
            or written quotation is confirmed by our showroom team.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            2. User Responsibilities &amp; Acceptable Use
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            When submitting quote requests or showroom bookings, you agree to
            provide accurate contact information. Automated scraping, bulk
            automated submissions, attempting to bypass rate limits, or
            attempting unauthorized access to non-public systems is strictly
            prohibited.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            3. Product Specifications &amp; Disclaimer
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Product dimensions, finishes, packing quantities, and visual
            previews are provided for general reference. All specifications,
            batch shades, stock availability, and commercial terms are subject to
            physical verification at our showroom. Please review our{" "}
            <Link
              href="/disclaimer"
              className="underline underline-offset-4 hover:text-primary"
            >
              Disclaimer Policy
            </Link>{" "}
            for details.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            4. Intellectual Property Notice
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            All proprietary website design, software code, layout, showroom
            photography, and original catalog descriptions are the intellectual
            property of Shreemeet Enterprises &amp; Mahi Meet NX and may not be
            copied, scraped, or redistributed for commercial use without prior
            written consent. All third-party brand names, logos, and product
            trademarks displayed in this catalog (including Kajaria, Basil
            Paints, BEJ Ceramic, Avon Touch, Wekarigar, and partner brands)
            remain the property of their respective owners and are used solely
            to identify genuine products supplied through our showrooms.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            5. Limitation of Liability
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            To the fullest extent permitted under Indian law, Shreemeet
            Enterprises &amp; Mahi Meet NX shall not be liable for any indirect,
            incidental, or consequential damages arising from reliance on
            indicative online specifications, temporary service interruptions,
            or unconfirmed stock estimates prior to formal showroom quotation.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            6. Governing Law &amp; Jurisdiction
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            These Terms &amp; Conditions are governed by the laws of India,
            including the Information Technology Act, 2000 and the Consumer
            Protection Act, 2019 where applicable. Any dispute arising out of
            the use of this website shall be subject to the exclusive
            jurisdiction of the competent courts in{" "}
            <strong>Maharashtra, India</strong> (Navi Mumbai / Thane / Palghar).
          </p>
        </section>
      </main>
    </div>
  );
}
