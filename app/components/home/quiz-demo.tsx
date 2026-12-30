"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./quiz-demo.module.css";

type Side = "left" | "right";
type Selection = Record<Side, string | null>;

/** 같은 id끼리 짝이 정답 */
const CHOICES: Record<Side, { id: string; label: string }[]> = {
  left: [
    { id: "sales", label: "상품 판매" },
    { id: "loan", label: "은행 대출" },
    { id: "stock", label: "주식 발행" },
  ],
  right: [
    { id: "loan", label: "빌린 돈" },
    { id: "sales", label: "판매로 받은 돈" },
    { id: "stock", label: "주식을 팔고 받은 돈" },
  ],
};
const TOTAL = CHOICES.left.length;
const EMPTY: Selection = { left: null, right: null };
const WRONG_DELAY_MS = 650;

export function QuizDemo() {
  const [selected, setSelected] = useState<Selection>(EMPTY);
  const [matched, setMatched] = useState<string[]>([]);
  const [wrong, setWrong] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [message, setMessage] = useState("");
  const timer = useRef<ReturnType<typeof setTimeout>>();

  useEffect(() => () => clearTimeout(timer.current), []);

  const allMatched = matched.length === TOTAL;

  const handleSelect = (side: Side, id: string) => {
    if (wrong) return;

    const next = { ...selected, [side]: id };
    setSelected(next);
    setMessage("");
    if (!next.left || !next.right) return;

    if (next.left === next.right) {
      const nextMatched = [...matched, id];
      setMatched(nextMatched);
      setSelected(EMPTY);
      setMessage(
        nextMatched.length === TOTAL
          ? "모두 정답이에요! 잘했어요."
          : "정답이에요!"
      );
      return;
    }

    setWrong(true);
    setMessage("다시 한 번 연결해 볼까요?");
    timer.current = setTimeout(() => {
      setSelected(EMPTY);
      setWrong(false);
    }, WRONG_DELAY_MS);
  };

  const handleFinish = () => {
    if (!completed) {
      setCompleted(true);
      setMessage("오늘의 학습 완료!");
      return;
    }
    setCompleted(false);
    setMatched([]);
    setMessage("");
  };

  const choiceState = (side: Side, id: string) => {
    if (matched.includes(id)) return "correct";
    if (selected[side] !== id) return "idle";
    return wrong ? "wrong" : "selected";
  };

  return (
    <div className={styles.quiz} role="group" aria-label="투자 학습 체험">
      <div className={styles.top}>
        <div
          className={styles.progress}
          role="progressbar"
          aria-label="정답 진행률"
          aria-valuemin={0}
          aria-valuemax={TOTAL}
          aria-valuenow={matched.length}
        >
          <span style={{ width: `${(matched.length / TOTAL) * 100}%` }} />
        </div>
        <span className={styles.hearts} role="img" aria-label="하트 3개">
          ♥♥♥
        </span>
      </div>

      <span className={styles.eyebrow}>투자, 제대로 알아보기</span>
      <h3>기업의 돈은 어디서 마련될까요?</h3>
      <p>왼쪽의 자금 마련 방법을 오른쪽 설명과 연결해 보세요.</p>

      <div className={styles.match}>
        {(["left", "right"] as const).map((side) => (
          <div key={side} className={styles.column}>
            {CHOICES[side].map(({ id, label }) => {
              const state = choiceState(side, id);
              return (
                <button
                  key={id}
                  type="button"
                  data-state={state}
                  aria-pressed={state === "selected" || state === "wrong"}
                  disabled={state === "correct"}
                  onClick={() => handleSelect(side, id)}
                >
                  {label}
                </button>
              );
            })}
          </div>
        ))}
      </div>

      <div className={styles.message} role="status" aria-live="polite">
        {message}
      </div>
      <button
        type="button"
        className={`game-button ${styles.finish}`}
        disabled={!allMatched}
        onClick={handleFinish}
      >
        {completed ? "다시 풀기" : "계속하기"}
      </button>
    </div>
  );
}
