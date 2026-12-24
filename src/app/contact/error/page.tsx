import type { Metadata } from "next";
import TextPage from "@/components/TextPage/TextPage";

export const metadata: Metadata = {
  title: "Message not sent – Chris Reski",
  robots: { index: false },
};

export default function ContactError() {
  return (
    <TextPage title="Message not sent">
      <p>
        Something went wrong and your message was not sent. Please go back and
        try again in a minute, or write to{" "}
        <a href="mailto:info@resaki.de">info@resaki.de</a>.
        <br />
        <a href="/contact">Back to the contact form</a>
      </p>
    </TextPage>
  );
}
