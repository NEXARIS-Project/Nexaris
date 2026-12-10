import type { Metadata } from "next";
import { ContactChannels } from "@/components/contact-channels";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Let's talk about your next project. Contact NEXARIS to build digital solutions, software, and automations.",
};

export default function ContactPage() {
  return (
    <section className="page-content contact-page">
      <div className="container">
        <div className="contact-intro">
          <span className="eyebrow">NEXARIS / LET'S TALK</span>
          <div>
            <h1>
              Every good idea
              <br />
              starts with a
              <em> conversation.</em>
            </h1>
            <p>
              Tell us what you want to improve, create, or transform. We want
              to understand your project before proposing a solution.
            </p>
          </div>
        </div>
        <ContactChannels />
        <div className="contact-layout contact-form-layout">
          <aside className="contact-aside">
            <span className="eyebrow">START WITH THE CHALLENGE</span>
            <h2>
              Tell us the essentials. We'll help organize the rest.
            </h2>
            <p>
              You don't need to have a solution figured out. Share what's
              happening, what you'd like to achieve, and any details that
              will help us understand the challenge.
            </p>
            <div className="contact-assurance">
              <span className="eyebrow">WHAT HAPPENS NEXT</span>
              <ol>
                <li>We review the information you share.</li>
                <li>We clarify the scope and priorities.</li>
                <li>We define the next step with you.</li>
              </ol>
            </div>
            <p className="contact-privacy-note">
              By submitting your enquiry, you agree to our{" "}
              <a href="/privacidad">privacy notice</a>.
            </p>
            <p className="contact-privacy-note">
              Enquiries are stored in the connected database. If Telegram notifications
              are configured, project details are also sent to the team’s private
              Telegram group. No automated email is sent.
            </p>
          </aside>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
