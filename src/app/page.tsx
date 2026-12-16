import { Metadata } from "next";
import {
  getListOfPosts,
  getPostContent,
  getListOfProjects,
  getProjectContent,
  getHomeContent,
} from "@/utils/contentHelper";
import HomeContent from "./HomeContent";

export const metadata: Metadata = {
  title: "Juan Villalobos — Agentic Engineer",
  description:
    "Staff-level engineering lead building AI-native, agentic development workflows. I take teams from zero to platform and turn what works into standards every engineer inherits. Full stack: React, Node, Terraform, cloud.",
};

const Home = () => {
  // Get latest posts and projects for featured section
  const postFiles = getListOfPosts().slice(0, 2);
  // Newest projects first; the flagship case study is featured separately
  const projectFiles = getListOfProjects()
    .map((file) => ({
      file,
      date: new Date(getProjectContent(file.replace(".md", "")).data.date),
    }))
    .sort((a, b) => b.date.getTime() - a.date.getTime())
    .slice(0, 2)
    .map(({ file }) => file);

  const posts = postFiles.map((post) => {
    const slug = post.replace(".md", "");
    const { data } = getPostContent(slug);
    return {
      slug,
      title: data.title,
      summary: data.summary,
      date: String(data.date),
    };
  });

  const projects = projectFiles.map((project) => {
    const slug = project.replace(".md", "");
    const { data } = getProjectContent(slug);
    return {
      slug,
      title: data.title,
      summary: data.summary,
      banner: data.banner,
      tags: data.tags,
    };
  });

  const { data: homeContent } = getHomeContent();

  return (
    <HomeContent projects={projects} posts={posts} content={homeContent} />
  );
};

export default Home;
