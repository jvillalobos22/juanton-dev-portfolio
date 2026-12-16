import styles from "./SiteFooter.module.scss";

const SiteFooter = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerContent}>
        <span className={styles.footerLogo}>JV</span>
        <span className={styles.footerCopy}>
          © {new Date().getFullYear()} Juan Villalobos
        </span>
        <span className={styles.footerBuilt}>
          Rebuilt with Claude Code + Orca ·{" "}
          <a
            href="https://github.com/jvillalobos22/juanton-dev-portfolio"
            target="_blank"
            rel="noopener noreferrer"
          >
            See the source
          </a>
        </span>
      </div>
    </footer>
  );
};

export default SiteFooter;
