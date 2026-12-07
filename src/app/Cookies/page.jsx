import LegalDocument from "@/Components/corporate/LegalDocument";

export const metadata = {
  title: "Cookies, Refund & Payment Policy",
  description: "DatagenixAI LLP's cookies policy, refund and payment policy, and final disclaimer.",
};

const COOKIE_SECTIONS = [
  {
    id: 1,
    title: "What Are Cookies",
    tag: "Overview",
    content:
      "DatagenixAI LLP uses cookies and similar technologies to improve functionality, analyze performance, and personalize user experience. Cookies are small text files placed on your device when you visit our website.",
  },
  {
    id: 2,
    title: "What We Collect via Cookies",
    tag: "Data Collection",
    content:
      "Cookies may collect information such as device identifiers, browsing behavior, and preferences. We use this information solely to enhance our services and do not sell or share it for advertising by third parties.",
  },
  {
    id: 3,
    title: "GDPR Consent & Cookie Banner",
    tag: "GDPR",
    content:
      "Where required by the General Data Protection Regulation, we will present a consent banner allowing you to accept or reject non-essential cookies. Essential cookies necessary for core functionality may be used without consent.",
  },
  {
    id: 4,
    title: "Managing Cookies",
    tag: "User Control",
    content:
      "You can manage or disable cookies through your browser settings at any time. Please note that disabling cookies may affect certain features of the website and your overall experience.",
  },
  {
    id: 5,
    title: "Security & Liability",
    tag: "Security",
    content:
      "While we take reasonable measures to protect data collected via cookies, external threats such as cyberattacks may occur. To the extent permitted by law, DatagenixAI LLP shall not be liable for such events beyond its reasonable control.",
  },
];

const REFUND_SECTIONS = [
  {
    id: 1,
    title: "Non-Refundable Payments",
    tag: "Refunds",
    content:
      "All payments made to DatagenixAI LLP, including advance payments, consulting fees, and service fees, are strictly non-refundable. By completing a transaction, you expressly agree to this policy without exception, except where a refund is mandated by applicable law.",
  },
  {
    id: 2,
    title: "Payment Processing",
    tag: "Gateway",
    content:
      "Payments are processed via secure third-party gateways such as Razorpay. You agree to their terms and acknowledge that DatagenixAI LLP is not responsible for gateway errors, delays, or outages. We do not store your full payment credentials.",
  },
  {
    id: 3,
    title: "Cancellations & Rescheduling",
    tag: "Cancellation",
    content:
      "Once a service is booked or commenced, it cannot be cancelled for a refund. At our sole discretion, we may allow rescheduling or substitution where feasible, but this does not create an entitlement. Delivery timelines are estimates and may vary due to project complexity or external dependencies.",
  },
  {
    id: 4,
    title: "Chargebacks & Disputes",
    tag: "Disputes",
    content:
      "You agree not to initiate chargebacks without first contacting us for resolution. Fraudulent or bad-faith chargebacks may lead to suspension of services and legal action. To the maximum extent permitted by law, our total liability, if any, shall be limited to the amount paid for the specific service.",
  },
];

const DISCLAIMER_SECTIONS = [
  {
    id: 1,
    title: "Scope of Services",
    tag: "Best-Effort",
    content:
      "DatagenixAI LLP provides AI solutions, consulting, and training on a best-effort basis and does not guarantee specific outcomes. Results may vary based on project complexity, client inputs, and market conditions.",
  },
  {
    id: 2,
    title: "Limitation of Liability",
    tag: "Liability",
    content:
      "To the extent permitted by applicable law, DatagenixAI LLP shall not be held liable for business results, career outcomes, or data incidents caused by factors beyond its reasonable control, including but not limited to market changes, cyberattacks, or third-party failures.",
  },
  {
    id: 3,
    title: "Dispute Resolution",
    tag: "Resolution",
    content:
      "You agree to attempt good-faith, amicable resolution of any concerns prior to initiating formal legal proceedings. We are committed to resolving disputes promptly and fairly through direct communication.",
  },
];

export default function PoliciesPage() {
  return (
    <LegalDocument
      breadcrumb="Cookie & Refund Policy"
      title="Cookies, Refund & Payment Policy"
      description="How we use cookies, how payments and refunds are handled, and our final disclaimer."
      effectiveDate="21 January 2026"
      parts={[
        { id: "cookies", title: "Cookies Policy", sections: COOKIE_SECTIONS },
        { id: "refunds", title: "Refund & Payment Policy", sections: REFUND_SECTIONS },
        { id: "disclaimer", title: "Final Disclaimer & Consent", sections: DISCLAIMER_SECTIONS },
      ]}
      note={
        <>
          <p className="font-semibold text-[#1e1b4b]">
            &ldquo;By continuing to use our services, you confirm that you have read, understood, and agreed to all
            policies of DatagenixAI LLP.&rdquo;
          </p>
          <p className="mt-2">
            For policy-related queries, contact us at{" "}
            <a href="mailto:info@datagenixai.in" className="font-semibold text-[#9333EA] hover:underline">
              info@datagenixai.in
            </a>
            . DatagenixAI LLP reserves the right to update any policy at any time. Continued use of our services after
            changes constitutes acceptance.
          </p>
        </>
      }
    />
  );
}