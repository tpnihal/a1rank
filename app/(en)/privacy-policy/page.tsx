import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How A1 Rank collects, uses and protects information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

/** Reviewed Nov 2026 for Google Ads readiness. Update if tools or providers change. */
export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="30 November 2026"
      intro="This page explains what information this website collects, why, and the choices you have."
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              {SITE.name} is a digital marketing agency based in {SITE.location}. This policy covers {SITE.domain}. For any privacy question, email {mail} or message us on WhatsApp at {SITE.whatsapp}.
            </p>
          ),
        },
        {
          heading: "Information we collect",
          body: (
            <ul>
              <li>Details you send through the enquiry form, such as your name, email address, company, website and message.</li>
              <li>The website address, email address and, if you add it, WhatsApp number you enter into the free Website Audit tool, together with the audit scores.</li>
              <li>Messages you send us on WhatsApp or email, if you contact us that way.</li>
              <li>Basic technical data that any website receives, such as browser type, device, approximate location and pages visited, collected through cookies and similar technologies (see below).</li>
            </ul>
          ),
        },
        {
          heading: "How we use it",
          body: (
            <ul>
              <li>To reply to your enquiry and prepare a proposal.</li>
              <li>To run the audit you asked for and show you the results.</li>
              <li>To know who ran an audit, so our team can contact you by email or WhatsApp about the results and our services. You can ask us to stop at any time.</li>
              <li>To keep the website secure and improve how it works.</li>
            </ul>
          ),
        },
        {
          heading: "Cookies, analytics and advertising",
          body: (
            <>
              <p>
                We use Google Analytics 4 to understand how visitors use this website, and we may use Google Ads conversion tracking and remarketing to measure our own advertising and to show our ads to people who have visited this website. These tools use cookies and similar identifiers. They record things like the pages you view and whether you click our WhatsApp, email or phone links or send an enquiry. They do not give us your name or email address.
              </p>
              <p>
                Google may use this data under its own policies. You can opt out of personalised advertising at <a href="https://adssettings.google.com" target="_blank" rel="noopener noreferrer">adssettings.google.com</a>, block or delete cookies in your browser settings, or install the <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">Google Analytics opt-out add-on</a>. Learn more at <a href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.
              </p>
            </>
          ),
        },
        {
          heading: "What we do not do",
          body: <p>This website has no user accounts and takes no payments. We do not sell your personal information.</p>,
        },
        {
          heading: "Service providers",
          body: (
            <p>
              We use trusted providers to host the website (Hostinger), deliver enquiry emails, store audit contact details (Google Sheets), measure website usage and advertising (Google Analytics and Google Ads) and measure page performance. The audit tool sends the address you enter to Google PageSpeed Insights to produce the report. Your email address is not sent to Google. These providers process data only to deliver their service.
            </p>
          ),
        },
        {
          heading: "Keeping and deleting your information",
          body: <p>We keep enquiry and audit contact details for as long as needed to respond and to manage our relationship with you. You can ask us to access, correct or delete your information, or to stop contacting you, at any time by emailing {mail} or messaging us on WhatsApp ({SITE.whatsapp}). We handle personal data in line with the UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal Data. Some providers, such as Google, may process data outside the UAE.</p>,
        },
        {
          heading: "Changes to this policy",
          body: <p>If we change this policy we will update this page and the date shown at the top.</p>,
        },
      ]}
    />
  );
}
