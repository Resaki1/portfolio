import type { Metadata } from "next";
import TextPage from "@/components/TextPage/TextPage";

export const metadata: Metadata = {
  title: "Message sent – Chris Reski",
  robots: { index: false },
};

export default function ContactSent() {
  return (
    <TextPage title="Message sent">
      <p>
        Thank you! I’ll get back to you by email soon.
        <br />
        <a href="/">Back to the homepage</a>
      </p>
    </TextPage>
  );
}
