import Image from "next/image";
import ajou from "@/public/images/home/ajou-startup.svg";
import u300 from "@/public/images/home/u300.png";
import { EXTERNAL } from "@/lib/site";
import styles from "./recognition-section.module.css";

export function RecognitionSection() {
  return (
    <section
      className={styles.recognition}
      aria-label="창업 지원 기관 및 프로그램"
    >
      <div className={`shell ${styles.inner}`}>
        <p className={styles.label}>창업 지원 기관 및 프로그램</p>
        <div className={styles.logos}>
          <a href="https://changup.ajou.ac.kr/" {...EXTERNAL}>
            <Image className={styles.ajou} src={ajou} alt="아주대학교 창업지원단" />
          </a>
          <span className={styles.divider} aria-hidden="true" />
          <a href="https://u300.kr/" {...EXTERNAL}>
            <Image
              className={styles.u300}
              src={u300}
              alt="올해의 K-스타트업 2026 학생리그 학생 창업유망팀 300+"
              unoptimized
            />
          </a>
        </div>
      </div>
    </section>
  );
}
