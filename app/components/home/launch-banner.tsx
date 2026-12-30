import { LAUNCH } from "@/lib/site";
import styles from "./launch-banner.module.css";

export function LaunchBanner() {
  return (
    <a
      className={styles.banner}
      href="#download"
      aria-label={`${LAUNCH.date} ${LAUNCH.title} 안내`}
    >
      <span className={styles.text}>
        <strong>{LAUNCH.date}</strong>
        <span className={styles.separator} aria-hidden="true" />
        {LAUNCH.title}
      </span>
      <span className={styles.chevron} aria-hidden="true">
        ›
      </span>
    </a>
  );
}
