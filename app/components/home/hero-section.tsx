import { Mascot } from "./mascot";
import styles from "./hero-section.module.css";

export function HeroSection() {
  return (
    <section className={styles.hero} aria-labelledby="main-heading">
      <div className={styles.art}>
        <div className={styles.disc} />
        <div className={styles.ring} />
        <div className={`${styles.float} ${styles.chart}`} aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <div className={`${styles.float} ${styles.coin}`} aria-hidden="true">
          ₩
        </div>
        <div className={`${styles.float} ${styles.spark}`} aria-hidden="true">
          ✦
        </div>
        <div className={`${styles.float} ${styles.dot}`} />
        <Mascot />
      </div>

      <div className={styles.copy}>
        <h1 id="main-heading">
          하루 5분
          <br />
          <span>투자학습</span>
        </h1>
        <p>
          투자가 처음이어도 괜찮아요.
          <br />
          핀구와 함께 게임처럼 재미있게 시작해요.
        </p>
      </div>

      <div className={styles.actions}>
        <a className={`game-button ${styles.action}`} href="#services">
          학습 체험하기
        </a>
        <a
          className={`game-button game-button-outline ${styles.action}`}
          href="#download"
        >
          앱 다운로드
        </a>
      </div>
    </section>
  );
}
