import { EXTERNAL, LINKS } from "@/lib/site";
import styles from "./site-header.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <nav className={`shell ${styles.nav}`} aria-label="주 메뉴">
        <a className={`brand ${styles.brand}`} href="#" aria-label="핀구 홈">
          핀구
        </a>
        <div className={styles.links}>
          <a className={styles.link} href="#services">
            서비스 소개
          </a>
          <a className={styles.link} href={LINKS.kakao} {...EXTERNAL}>
            고객센터
          </a>
          <a className={`game-button ${styles.download}`} href="#download">
            앱 다운로드
          </a>
        </div>
      </nav>
    </header>
  );
}
