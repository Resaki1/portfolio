import type { Metadata } from "next";
import TextPage from "@/components/TextPage/TextPage";

export const metadata: Metadata = {
  title: "Contact – Chris Reski",
  description: "Send Chris Reski a message",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <TextPage title="Contact">
      <p>
        Send me a message and I’ll get back to you by email. You can also write
        to <a href="mailto:info@resaki.de">info@resaki.de</a> directly.
      </p>
      {/* Handled by worker/index.ts */}
      <form className="contact-form" action="/api/contact" method="post">
        <label>
          Name
          <input name="name" autoComplete="name" maxLength={100} required />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={200}
            required
          />
        </label>
        <label>
          Message
          <textarea name="message" rows={7} maxLength={5000} required />
        </label>
        <label className="contact-form-trap">
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <button type="submit">Send message</button>
        <p>
          Your details are only used to answer your message. More in the{" "}
          <a href="/datenschutz">privacy policy (German)</a>.
        </p>
      </form>
    </TextPage>
  );
}
