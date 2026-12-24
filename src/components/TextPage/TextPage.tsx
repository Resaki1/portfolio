import type { ReactNode } from "react";
import "./TextPage.scss";

type TextPageProps = {
  title: string;
  lang?: "de" | "en";
  children: ReactNode;
};

export default function TextPage({
  title,
  lang = "en",
  children,
}: TextPageProps) {
  return (
    <main className="text-page" lang={lang}>
      <h1>{title}</h1>
      {children}
    </main>
  );
}
