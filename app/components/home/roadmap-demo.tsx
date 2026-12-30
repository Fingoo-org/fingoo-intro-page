import styles from "./roadmap-demo.module.css";

/** 앱의 학습 지도 화면 예시 */
export function RoadmapDemo() {
  return (
    <div className={styles.roadmap} role="region" aria-label="핀구 학습 지도 예시">
      <div className={styles.stats} aria-hidden="true">
        <span className={styles.days}>
          <i className={styles.calendar}>
            <b />
            <b />
            <b />
            <b />
          </i>
          7
        </span>
        <span className={styles.coins}>
          <i className={styles.coinStack} />
          1,280
        </span>
        <span className={styles.hearts}>
          ♥ ♥ <span>♥</span>
        </span>
      </div>

      <div className={styles.chapter}>
        <i className={styles.gift} aria-hidden="true">
          <b />
        </i>
        <div className={styles.chapterTitle}>
          <small>챕터 1</small>
          <strong>투자 첫걸음</strong>
        </div>
        <span className={styles.chapterArrow} aria-hidden="true">
          ›
        </span>
      </div>

      <div
        className={styles.map}
        role="img"
        aria-label="완료된 첫 번째 학습, 두 번째 및 세 번째 학습, 다음 학습의 캔들로 구성된 학습 지도"
      >
        <div className={`${styles.node} ${styles.done}`}>
          <div className={styles.body}>
            <span>✓</span>
          </div>
        </div>
        <div className={`${styles.node} ${styles.lessonTwo}`}>
          <div className={styles.body}>
            <span>02</span>
          </div>
        </div>
        <div className={`${styles.node} ${styles.lessonThree}`}>
          <div className={styles.body}>
            <span>03</span>
          </div>
        </div>
        <div className={`${styles.node} ${styles.next}`}>
          <div className={styles.body}>
            <span className={styles.play} />
          </div>
        </div>
      </div>

      <div className={styles.panel}>
        <div className={styles.details}>
          <small>세션 1</small>
          <strong>투자 기초 다지기</strong>
        </div>
        <a
          className={`game-button ${styles.start}`}
          href="#services"
          aria-label="새로 학습하기, 학습 체험으로 이동"
        >
          새로 학습하기
          <span className={styles.cost} aria-hidden="true">
            <b>♥</b> -1
          </span>
        </a>
      </div>
    </div>
  );
}
