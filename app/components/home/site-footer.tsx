import { EXTERNAL, LINKS } from "@/lib/site";
import styles from "./site-footer.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="shell">
        <div className={styles.grid}>
          <div>
            <a href="#" className={`brand ${styles.brand}`}>
              핀구
            </a>
            <p>하루 5분 투자학습</p>
            <p>
              상호: 핀구 · 대표: 김도경
              <br />
              사업자등록번호: 218-44-01152
            </p>
          </div>
          <div>
            <h3>서비스</h3>
            <a href="#services">서비스 소개</a>
            <a href="#download">앱 다운로드</a>
          </div>
          <div>
            <h3>고객센터</h3>
            <a href={LINKS.kakao} {...EXTERNAL}>
              카카오톡 상담
            </a>
            <a href={LINKS.instagram} {...EXTERNAL}>
              인스타그램
            </a>
            <a href={LINKS.privacy} {...EXTERNAL}>
              개인정보처리방침
            </a>
            <a href={LINKS.terms} {...EXTERNAL}>
              이용약관
            </a>
          </div>
          <div>
            <h3>회사</h3>
            <a href={LINKS.ir} {...EXTERNAL}>
              IR 자료
            </a>
            <a href={LINKS.linkareer} {...EXTERNAL}>
              창업멤버 합류
            </a>
            <p>
              경기도 화성시 효행로 1068,
              <br />
              6층 603-D64호
              <br />
              (병점동, 리더스프라자)
            </p>
          </div>
        </div>
        <div className={styles.bottom}>
          <span>© 2026 핀구. All rights reserved.</span>
          <span>핀구는 투자학습을 위한 서비스입니다.</span>
        </div>
      </div>
    </footer>
  );
}
