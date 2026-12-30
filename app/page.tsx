import {
  DownloadSection,
  FeatureSection,
  HeroSection,
  LaunchBanner,
  QuizDemo,
  RecognitionSection,
  RoadmapDemo,
  SiteFooter,
  SiteHeader,
} from "./components/home";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <LaunchBanner />
        <div className="shell">
          <HeroSection />
          <FeatureSection
            id="services"
            title={
              <>
                눈높이에 맞게,
                <br />
                차근차근 배워요
              </>
            }
            description="어려운 투자 용어부터 시작하지 않아도 돼요. 쉬운 설명과 짧은 퀴즈로 하나씩 알아가다 보면 어느새 투자와 가까워져요."
          >
            <QuizDemo />
          </FeatureSection>
          <FeatureSection
            reverse
            title={
              <>
                매일 조금씩,
                <br />
                게임처럼 즐겁게
              </>
            }
            description="챕터를 하나씩 완성하고, 학습 기록과 성취를 쌓아보세요. 오늘의 5분이 내일의 자신감이 돼요."
          >
            <RoadmapDemo />
          </FeatureSection>
          <DownloadSection />
        </div>
        <RecognitionSection />
      </main>
      <SiteFooter />
    </>
  );
}
