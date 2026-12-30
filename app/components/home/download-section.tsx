import Image from "next/image";
import googlePlay from "@/public/images/home/google-play-ko.png";
import appStore from "@/public/images/home/app-store-ko.svg";
import { EXTERNAL, LAUNCH, LINKS } from "@/lib/site";
import styles from "./download-section.module.css";

export function DownloadSection() {
  return (
    <section id="download" className={styles.download}>
      <h2>오늘부터 핀구와 시작해요</h2>
      <p>하루 5분, 나에게 맞는 투자 공부.</p>
      <div className={styles.stores}>
        <a href={LINKS.googlePlay} {...EXTERNAL}>
          <Image src={googlePlay} alt="Google Play에서 핀구 다운로드" sizes="168px" />
        </a>
        <a href={LINKS.appStore} {...EXTERNAL}>
          <Image src={appStore} alt="App Store에서 핀구 다운로드" />
        </a>
      </div>
      <p className={styles.note}>
        새로운 핀구는 {LAUNCH.date}에 만날 수 있어요.
        <br />
        버전 4 출시 전에는 앱 다운로드 및 서비스 이용이 어려울 수 있어요.
      </p>
    </section>
  );
}
