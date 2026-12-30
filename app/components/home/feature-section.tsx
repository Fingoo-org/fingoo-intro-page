import type { ReactNode } from "react";
import styles from "./feature-section.module.css";

interface FeatureSectionProps {
  id?: string;
  title: ReactNode;
  description: string;
  /** true면 예시 화면을 왼쪽에 둔다 (모바일에서는 항상 문구가 먼저) */
  reverse?: boolean;
  children: ReactNode;
}

/** 문구와 앱 예시 화면을 나란히 보여주는 섹션 */
export function FeatureSection({
  id,
  title,
  description,
  reverse = false,
  children,
}: FeatureSectionProps) {
  return (
    <section
      id={id}
      className={`${styles.section} ${reverse ? styles.reverse : ""}`}
    >
      <div className={styles.copy}>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className={styles.demo}>{children}</div>
    </section>
  );
}
