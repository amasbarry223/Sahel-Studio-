import type { Metadata } from "next";
import Contact from "@/components/sahel/Contact";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contactez Sahel Studio pour votre projet de production audiovisuelle ou de communication. Hamdallaye ACI 2000, Bamako, Mali.",
};

export default function ContactPage() {
  return <Contact />;
}
