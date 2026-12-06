import Link from "next/link";

export default function PrivacyPolicyPage() {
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
            Privacy Policy
          </h1>
          <p className="font-mono text-mono-sm text-on-surface-variant mt-2">
            Last updated: December 6, 2026
          </p>
        </div>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            1. Scope &amp; Legal Compliance
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            This Privacy Policy is published in compliance with the Information
            Technology Act, 2000, the Information Technology (Reasonable
            Security Practices and Procedures and Sensitive Personal Data or
            Information) Rules, 2011, and the Digital Personal Data Protection
            Act, 2023 (DPDP Act) of India. It applies to the digital catalog
            operated by <strong>Shreemeet Enterprises</strong> (Turbhe, Navi
            Mumbai) and <strong>Mahi Meet NX</strong> (Boisar, Maharashtra).
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            2. Personal Data We Collect
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Browsing our product catalog requires no account, registration, or
            login. We collect only the minimum personal data you voluntarily
            provide or that is strictly necessary to protect the service:
          </p>
          <ul className="list-disc pl-5 font-body text-body-md text-on-surface-variant flex flex-col gap-1">
            <li>
              <strong>Quote &amp; Sample Enquiries:</strong> Your name, optional
              phone number or contact details, project type (Retail, Wholesale /
              B2B, or Architect / Interior Designer), selected catalog items and
              quantities, and optional project notes.
            </li>
            <li>
              <strong>Showroom Visit Bookings:</strong> Your name, phone or
              WhatsApp number, preferred showroom location (Turbhe or Boisar),
              preferred visit date, and optional notes.
            </li>
            <li>
              <strong>Technical &amp; Security Logs:</strong> IP address and
              request timestamps processed temporarily for rate-limiting,
              bot/spam prevention, and service reliability.
            </li>
          </ul>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            3. Purpose of Processing
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Your information is used strictly to prepare product quotations,
            confirm stock and physical samples, coordinate showroom
            appointments, and protect the website against automated abuse. We do
            not sell, rent, or trade your personal data to third parties for
            marketing.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            4. Data Storage &amp; Security Practices
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            All traffic is encrypted in transit over HTTPS/TLS. Submitted
            enquiry and booking records are stored in access-controlled cloud
            databases with role-restricted server access, input validation, and
            automatic redaction of sensitive fields in operational logs.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            5. Third-Party Service Providers
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            We rely on the following infrastructure providers solely to deliver
            this website: <strong>Supabase</strong> (managed database and media
            storage), <strong>Cloudflare</strong> (edge security and content
            delivery), <strong>Google Maps</strong> (showroom location maps),
            and <strong>Google Fonts</strong> (typography). If you choose to
            continue an enquiry via <strong>WhatsApp</strong>, your pre-filled
            message is transmitted only when you explicitly send it inside
            WhatsApp.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            6. Cookies &amp; Tracking
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            We do not use advertising cookies or third-party behavioral tracking
            cookies. Please see our{" "}
            <Link
              href="/cookie-policy"
              className="underline underline-offset-4 hover:text-primary"
            >
              Cookie Policy
            </Link>{" "}
            for full details.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            7. Retention &amp; Your Rights (DPDP Act, 2023)
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            Enquiry and appointment records are retained only as long as
            necessary to respond to your request or comply with applicable
            Indian law. You have the right to request access to, correction of,
            or erasure of your submitted personal data, or to withdraw consent
            for further follow-up at any time.
          </p>
        </section>

        <section className="flex flex-col gap-2">
          <h2 className="font-title text-title-lg text-on-surface">
            8. Grievance Officer &amp; Contact
          </h2>
          <p className="font-body text-body-md text-on-surface-variant">
            For any privacy concern, correction, or data erasure request under
            the IT Act, 2000 or DPDP Act, 2023, please contact our showroom
            grievance desk:
          </p>
          <div className="border border-outline-variant bg-surface-container-low p-gutter-md font-body text-body-sm text-on-surface-variant flex flex-col gap-1">
            <span>
              <strong>Business Entities:</strong> Shreemeet Enterprises &amp;
              Mahi Meet NX
            </span>
            <span>
              <strong>Turbhe Showroom:</strong> A1-90/3 &amp; 4, Bank of India
              Road, Sector 21, Turbhe, Navi Mumbai – 400705, Maharashtra
            </span>
            <span>
              <strong>Boisar Showroom:</strong> Boisar, Saravali, Maharashtra –
              401501
            </span>
            <span>
              <strong>Phone / WhatsApp:</strong>{" "}
              <span className="font-mono">+91 87798 74674</span>
            </span>
          </div>
        </section>
      </main>
    </div>
  );
}
