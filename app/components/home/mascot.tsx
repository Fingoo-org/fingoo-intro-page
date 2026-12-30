"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import poster from "@/public/images/home/fingoo-mascot.webp";
import { playMascot } from "@/lib/play-mascot";
import styles from "./mascot.module.css";

/** 핀구 캐릭터. 애니메이션이 준비되기 전이나 불러오지 못했을 때는 정지 이미지를 보여준다. */
export function Mascot() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const controller = new AbortController();
    playMascot(canvas, {
      signal: controller.signal,
      onReady: () => setReady(true),
    }).catch((error) => {
      if (controller.signal.aborted) return;
      console.warn("핀구 애니메이션 대신 이미지를 표시합니다.", error);
      setReady(false);
    });

    return () => controller.abort();
  }, []);

  return (
    <div className={styles.wrap} data-ready={ready}>
      <Image
        className={styles.poster}
        src={poster}
        alt="핀구 공식 캐릭터"
        priority
        unoptimized
      />
      <canvas ref={canvasRef} className={styles.canvas} aria-hidden="true" />
    </div>
  );
}
