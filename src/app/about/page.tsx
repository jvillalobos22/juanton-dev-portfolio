import { Metadata } from "next";
import { getAboutContent } from "@/utils/contentHelper";
import AboutContent from "./AboutContent";

export const metadata: Metadata = {
  title: "About — Juan Villalobos",
  description:
    "Agentic Engineer and engineering lead with 12+ years building enterprise systems. I lead full-stack teams that build with AI agents and turn what works into standards every engineer inherits.",
};

const AboutPage = () => {
  const { data: aboutContent, content: markdownContent } = getAboutContent();

  return <AboutContent content={aboutContent} markdownContent={markdownContent} />;
};

export default AboutPage;
