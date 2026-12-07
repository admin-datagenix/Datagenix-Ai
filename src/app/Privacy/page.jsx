import LegalDocument from "@/Components/corporate/LegalDocument";

export const metadata = {
  title: "Privacy Policy",
  description: "How DatagenixAI LLP collects, uses and protects your personal data.",
};

const SECTIONS = [
  {
    id: 1,
    title: "Overview and Commitment",
    tag: "Policy Basis",
    content:
      "DatagenixAI LLP is committed to protecting your personal data and respecting your privacy. We process personal data in accordance with applicable laws, including the principles of the General Data Protection Regulation where relevant.",
  },
  {
    id: 2,
    title: "Data We Collect",
    tag: "Data Collection",
    content:
      "We may collect personal data such as your name, email, phone number, organisation details, service preferences, and transaction-related information. We may also collect technical data such as IP address, device type, and usage patterns for analytics and security.",
  },
  {
    id: 3,
    title: "Lawful Basis for Processing",
    tag: "GDPR",
    content:
      "Where GDPR applies, we rely on one or more of the following legal bases: your consent (e.g., form submissions, cookies), performance of a contract (service delivery), legitimate interests (service improvement, security), and compliance with legal obligations.",
  },
  {
    id: 4,
    title: "How We Use Your Data",
    tag: "Data Usage",
    content:
      "We use your data to provide and improve services, respond to inquiries, personalize experiences, deliver training, process payments, and enhance our AI systems. We do not sell or rent your personal data. We do not share personal data for third-party marketing.",
  },
  {
    id: 5,
    title: "Data Sharing and Processors",
    tag: "Third Parties",
    content:
      "We may share data with trusted service providers (e.g., hosting, analytics, payment processing via Razorpay) strictly for service delivery. Such providers are bound by their own privacy policies and, where applicable, data processing agreements. We do not control their independent practices.",
  },
  {
    id: 6,
    title: "Data Retention",
    tag: "Retention",
    content:
      "We retain personal data only for as long as necessary to fulfill the purposes for which it was collected, including legal, accounting, or reporting requirements. When data is no longer required, we take reasonable steps to delete or anonymize it.",
  },
  {
    id: 7,
    title: "Data Security",
    tag: "Security",
    content:
      "We implement reasonable administrative, technical, and organizational measures to protect personal data. However, no system is completely secure. In the event of a breach caused by external factors such as hacking, malware, or unauthorized access beyond our control, DatagenixAI LLP shall not be held liable to the extent permitted by law. Where legally required, we will notify affected users and authorities.",
  },
  {
    id: 8,
    title: "International Transfers",
    tag: "Global",
    content:
      "If you access our services from outside India, your data may be processed in India or other jurisdictions where our providers operate. By using our services, you consent to such transfers, subject to appropriate safeguards where applicable.",
  },
  {
    id: 9,
    title: "Your Rights",
    tag: "User Rights",
    content:
      "Where GDPR applies, you have rights to access, rectify, erase, restrict processing, object to processing, and request data portability. You may withdraw consent at any time without affecting the lawfulness of prior processing. To exercise your rights, contact us at info@datagenixai.in. We may verify your identity before fulfilling requests.",
  },
  {
    id: 10,
    title: "Children's Data",
    tag: "Minor Protection",
    content:
      "Our services are not directed to children under 16 (or the applicable age in your jurisdiction). We do not knowingly collect personal data from children. If we become aware of such collection, we will take steps to delete it.",
  },
  {
    id: 11,
    title: "Consent",
    tag: "Agreement",
    content:
      "By using our website and services, you consent to the collection and use of your data as described. Where required, we will obtain explicit consent (e.g., for cookies or marketing communications).",
  },
];

export default function PrivacyPage() {
  return (
    <LegalDocument
      breadcrumb="Privacy Policy"
      title="Privacy Policy"
      description="How DatagenixAI LLP collects, uses and protects your personal data."
      effectiveDate="21 January 2026"
      parts={[{ id: "privacy", title: "Privacy Policy", sections: SECTIONS }]}
      note={
        <>
          This Privacy Policy was last updated on <strong className="font-semibold text-[#1e1b4b]">21 January 2026</strong>.
          DatagenixAI LLP reserves the right to update this policy at any time. Continued use of our services after
          changes constitutes acceptance. For privacy-related queries, contact us at{" "}
          <a href="mailto:info@datagenixai.in" className="font-semibold text-[#9333EA] hover:underline">
            info@datagenixai.in
          </a>
          .
        </>
      }
    />
  );
}