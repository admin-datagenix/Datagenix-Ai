import LegalDocument from "@/Components/corporate/LegalDocument";

export const metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions governing the use of DatagenixAI LLP's website and services.",
};

const SECTIONS = [
  {
    id: 1,
    title: "Acceptance of Terms",
    tag: "Legal Basis",
    content:
      'By accessing or using the website and services of DatagenixAI LLP ("Company", "we", "our"), you confirm that you have read, understood, and agree to be bound by these Terms and all related policies, including our Privacy and Cookies Policies. Your continued use constitutes acceptance, even if you have not read every provision. If you do not agree, you must discontinue use immediately. Where required by applicable law (including the EU/UK GDPR), we will request your explicit consent for specific processing activities.',
  },
  {
    id: 2,
    title: "Scope and Nature of Services",
    tag: "Services",
    content:
      "DatagenixAI LLP provides AI-powered business solutions, consulting, training programs, and R&D services in AI, Data Science, IoT, and Embedded Systems. All services are delivered on a best-effort, advisory, and implementation-support basis. Outcomes depend on multiple external factors, including client implementation quality, data availability, operational constraints, and market conditions. Accordingly, uniform results cannot be assured across users.",
  },
  {
    id: 3,
    title: "No Guarantee of Results",
    tag: "Disclaimer",
    content:
      "You acknowledge that DatagenixAI LLP does not guarantee specific outcomes such as increased revenue, cost savings, job placement, career advancement, or ROI. Examples, case studies, and testimonials are illustrative only. Any reliance on our outputs, recommendations, or models is at your discretion and risk.",
  },
  {
    id: 4,
    title: "Intellectual Property",
    tag: "IP Rights",
    content:
      "All content, training materials, software, models, designs, frameworks, and documentation are the exclusive property of DatagenixAI LLP unless otherwise agreed in writing. Unauthorized copying, distribution, modification, reverse engineering, or commercial use is prohibited and may lead to termination of access and legal action.",
  },
  {
    id: 5,
    title: "Acceptable Use",
    tag: "Policy",
    content:
      "You agree not to misuse our services, attempt unauthorized access, introduce malware, reverse engineer systems, or violate applicable laws. You are responsible for the accuracy of the information you provide and for your use of outputs generated through our services.",
  },
  {
    id: 6,
    title: "Third-Party Services",
    tag: "Integrations",
    content:
      "We may integrate third-party providers (e.g., cloud services, APIs, and payment gateways such as Razorpay). We do not control their systems or policies and are not responsible for their performance, availability, or data handling practices. Your use of such services is subject to their respective terms.",
  },
  {
    id: 7,
    title: "Limitation of Liability",
    tag: "Legal",
    content:
      "To the maximum extent permitted by law, DatagenixAI LLP shall not be liable for any indirect, incidental, special, or consequential damages, including loss of profits, business interruption, data loss, or missed opportunities arising from use of our services. Any liability, if established, shall be limited to the amount actually paid by you for the specific service giving rise to the claim.",
  },
  {
    id: 8,
    title: "Suspension and Termination",
    tag: "Access",
    content:
      "We may suspend or terminate access without prior notice if we reasonably believe you have violated these Terms or engaged in conduct that may harm our systems, users, or reputation. Such termination will not entitle you to any refund unless explicitly stated otherwise.",
  },
  {
    id: 9,
    title: "Governing Law and Jurisdiction",
    tag: "Jurisdiction",
    content:
      "These Terms are governed by the laws of India. Subject to applicable consumer and data protection laws, disputes shall fall under the jurisdiction of courts in Sangli, Maharashtra, India.",
  },
];

export default function TermsPage() {
  return (
    <LegalDocument
      breadcrumb="Terms & Conditions"
      title="Terms & Conditions"
      description="The terms that govern your use of the DatagenixAI LLP website and services."
      effectiveDate="21 January 2026"
      parts={[{ id: "terms", title: "Terms & Conditions", sections: SECTIONS }]}
      note={
        <>
          These Terms were last updated on <strong className="font-semibold text-[#1e1b4b]">21 January 2026</strong>.
          DatagenixAI LLP reserves the right to modify these Terms at any time. Continued use of our services after
          changes constitutes your acceptance of the revised Terms. For queries, contact us at{" "}
          <a href="mailto:info@datagenix.in" className="font-semibold text-[#9333EA] hover:underline">
            info@datagenix.in
          </a>
          .
        </>
      }
    />
  );
}