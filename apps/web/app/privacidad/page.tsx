import type { Metadata } from "next";
export const metadata: Metadata = {
  title: "Privacy notice",
  description: "Draft NEXARIS privacy notice for review.",
};
export default function PrivacyPage() {
  return (
    <>
      <section className="page-hero">
        <div className="container page-heading">
          <span className="eyebrow">INFORMATION & DATA</span>
          <div>
            <h1>
              Privacy
              <br />
              <span className="outline-word">notice.</span>
            </h1>
            <p>
              Working template pending legal review and company details
              before enabling public enquiry submissions.
            </p>
          </div>
        </div>
      </section>
      <section className="page-content">
        <div className="container privacy-layout">
          <div className="review-notice">
            <strong>Informational draft, not legal advice.</strong> The company's legal identity, jurisdiction, address, and official
            privacy contact are missing. The founders and legal counsel must
            review and complete this content before public enquiry submissions are enabled.
          </div>
          <h2>Information the form may collect</h2>
          <p>
            The form requests a name, email address, phone number or WhatsApp,
            optional company name, project type, optional budget range, and
            project description. It also records the creation date, an
            internal follow-up status, and acceptance of this notice.
          </p>
          <h2>Purpose and storage</h2>
          <p>
            Enquiries submitted through the website are stored in the connected
            project database so the team can review and respond. If the Telegram
            integration is configured, contact and project details are also sent
            to the team's private group and processed through that platform.
            No automated emails are sent. A documented data-retention process
            must be established before public enquiry submissions are enabled.
          </p>
          <h2>Outstanding decisions</h2>
          <p>
            Before enabling public enquiry submissions, define the responsible entity,
            applicable legal basis, jurisdiction, retention period, process for
            handling access or deletion requests, security measures and providers,
            privacy contact, and approved legal wording.
          </p>
          <h2>Privacy requests</h2>
          <p>
            A contact channel will be added once the founders provide and
            approve an official address. No contact details are invented or
            published here.
          </p>
        </div>
      </section>
    </>
  );
}
