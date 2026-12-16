import {
  getListOfProjects,
  getProjectContent,
  getHomeContent,
} from "@/utils/contentHelper";
import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import SiteNavigation from "@/template/SiteNavigation/SiteNavigation";
import SiteFooter from "@/template/SiteFooter/SiteFooter";
import styles from "./projects.module.scss";

export const metadata: Metadata = {
  title: "Projects — Juan Villalobos",
  description:
    "A platform built with AI agents from day one, design systems 40+ engineers build on, and 12+ years of enterprise work in healthcare and beyond.",
};

const ProjectsPage = () => {
  const projects = getListOfProjects();
  const { featured, lab } = getHomeContent().data.work;
  const sortedProjects = projects.sort((a, b) => {
    const aDate = new Date(getProjectContent(a.replace(".md", "")).data.date);
    const bDate = new Date(getProjectContent(b.replace(".md", "")).data.date);

    return bDate.getTime() - aDate.getTime();
  });

  return (
    <div className={styles.page}>
      <SiteNavigation />

      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroLabel}>
            <span className={styles.labelNum}>01</span>
            <span className={styles.labelText}>Projects</span>
          </div>
          <h1 className={styles.heroTitle}>
            Selected
            <br />
            Work
            <span className={styles.accent}>.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            A platform built with AI agents from day one, design systems that
            40+ engineers build on, and the earlier work that led here.
          </p>
        </div>
      </section>

      {/* Flagship Case Study */}
      {featured && (
        <section className={styles.featured}>
          <Link href={featured.href} className={styles.featuredCard}>
            <div className={styles.featuredText}>
              <span className={styles.featuredLabel}>{featured.label}</span>
              <h2 className={styles.featuredTitle}>{featured.title}</h2>
              <p className={styles.featuredSummary}>{featured.summary}</p>
              <span className={styles.featuredLink}>
                Read the case study
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </div>
            <div className={styles.featuredResults}>
              {featured.results.map((result) => (
                <div key={result.label} className={styles.featuredResult}>
                  <span className={styles.featuredValue}>{result.value}</span>
                  <span className={styles.featuredResultLabel}>
                    {result.label}
                  </span>
                </div>
              ))}
            </div>
          </Link>
        </section>
      )}

      {/* Lab */}
      {lab && (
        <section className={styles.lab}>
          <a
            href={lab.href}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.labCard}
          >
            <div className={styles.labText}>
              <span className={styles.labLabel}>{lab.label}</span>
              <h2 className={styles.labTitle}>{lab.title}</h2>
              <p className={styles.labSummary}>{lab.summary}</p>
            </div>
            <div className={styles.labMeta}>
              <div className={styles.projectTags}>
                {lab.tags.map((tag) => (
                  <span key={tag} className={styles.projectTag}>
                    {tag}
                  </span>
                ))}
              </div>
              <span className={styles.labLink}>
                {lab.linkText}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </span>
            </div>
          </a>
        </section>
      )}

      {/* Projects Grid */}
      <section className={styles.projects}>
        <div className={styles.projectsHeader}>
          <span className={styles.projectsCount}>
            {projects.length} Projects
          </span>
        </div>

        {projects.length > 0 ? (
          <div className={styles.projectsGrid}>
            {sortedProjects.map((project, index) => {
              const slug = project.replace(".md", "");
              const { data } = getProjectContent(slug);

              return (
                <Link
                  href={`/projects/${slug}`}
                  key={slug}
                  className={styles.projectCard}
                >
                  <div className={styles.projectNum}>
                    {String(index + 1).padStart(2, "0")}
                  </div>

                  {data.banner && (
                    <div className={styles.projectImage}>
                      <Image
                        src={`/images/projects/${data.banner}`}
                        alt={data.title}
                        width={800}
                        height={500}
                        className={styles.projectImg}
                      />
                    </div>
                  )}

                  <div className={styles.projectContent}>
                    <div className={styles.projectMeta}>
                      <span className={styles.projectDate}>
                        {new Date(data.date).getFullYear()}
                      </span>
                    </div>

                    <h2 className={styles.projectTitle}>{data.title}</h2>
                    <p className={styles.projectSummary}>{data.summary}</p>

                    <div className={styles.projectFooter}>
                      <div className={styles.projectTags}>
                        {data.tags?.slice(0, 3).map((tag) => (
                          <span key={tag} className={styles.projectTag}>
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className={styles.projectLink}>
                        View Project
                        <svg
                          width="14"
                          height="14"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2"
                        >
                          <path d="M7 17L17 7M17 7H7M17 7V17" />
                        </svg>
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        ) : (
          <div className={styles.emptyState}>
            <p>Projects coming soon.</p>
          </div>
        )}
      </section>

      <SiteFooter />
    </div>
  );
};

export default ProjectsPage;
