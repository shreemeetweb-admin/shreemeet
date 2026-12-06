import Link from "next/link";

export default function CookiePolicyPage() {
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
            Cookie Policy
          </h1>
          <p className="font-mono text-mono-sm text-on-surface-variant mt-2">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            1. Zero Advertising or Tracking Cookies
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            This website does <strong>not</strong> use advertising cookies,
            cross-site tracking pixels, third-party behavioral analytics
            cookies, or browser <span className="font-mono">localStorage</span>/
            <span className="font-mono">sessionStorage</span> profiling.
            Visitors can browse the entire catalog and submit enquiries without
            any tracking cookies being placed.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            2. Strictly Necessary Security Cookie
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            We use only one strictly necessary, HTTP-only, same-site security
            session cookie (<span className="font-mono">sm_admin_session</span>,
            4-hour expiry, HTTPS-only in production), which is issued
            exclusively when authorized showroom staff sign in to manage
            enquiries. Regular catalog visitors never receive this cookie.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            3. Edge Security &amp; Embedded Maps
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Our network edge provider (Cloudflare) may set strictly necessary
            security tokens to mitigate automated DDoS or bot traffic. Embedded
            Google Maps frames in the Showroom section operate under Google&apos;s
            policies when loaded.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            4. Managing Cookies in Your Browser
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            You can view, block, or delete cookies at any time through your
            browser&apos;s privacy and security settings. Blocking all cookies
            will not affect public browsing of our product catalog.
          </p>
        </section>
      </main>
    </div>
  );
}
