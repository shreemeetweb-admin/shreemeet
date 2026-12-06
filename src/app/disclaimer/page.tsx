import Link from "next/link";

export default function DisclaimerPage() {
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
            Disclaimer Policy
          </h1>
          <p className="font-mono text-mono-sm text-on-surface-variant mt-2">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            1. Indicative Visuals, Shades &amp; Finishes
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Product photographs, showroom walkthrough scenes, shade cards, and
            surface finish previews displayed on this website are indicative for
            visual reference only. Actual colours, veining, gloss/matte sheen,
            and textures may vary due to screen calibration, ambient lighting,
            and natural batch or raw-material variations—particularly in natural
            stone, terracotta reliefs, ceramic/vitrified tiles, and tinted
            emulsions.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            2. Dimensions, Stock &amp; Pricing Verification
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Technical specifications, nominal dimensions, box coverage, and any
            indicative list figures shown in the catalog are compiled from
            manufacturer literature and are subject to change without prior
            notice. Physical sample inspection, current batch availability, and
            final commercial quotations must be confirmed directly with our
            showroom desk in Turbhe or Boisar before ordering or site execution.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            3. External Links
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Showroom map links and WhatsApp enquiry links direct you to
            third-party platforms governed by their respective terms and privacy
            policies.
          </p>
        </section>
      </main>
    </div>
  );
}
