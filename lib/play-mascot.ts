const RIVE_FILE = "/rive/fingoo.riv";
/** 파일에 들어 있는 다른 동작(만세, 박수 치기, 윙크 등)의 이름으로 바꾸면 그 동작이 재생된다. */
const ANIMATION_NAME = "손 흔들기";
const MAX_FRAME_SECONDS = 0.05;

interface PlayMascotOptions {
  signal: AbortSignal;
  onReady: () => void;
}

/**
 * 핀구 캐릭터 애니메이션을 캔버스에 반복 재생한다.
 * 런타임(약 2.4MB)과 캐릭터 파일(약 2.7MB)은 이 함수가 호출될 때만 내려받는다.
 * signal이 중단되면 재생을 멈추고 메모리를 정리한다.
 */
export async function playMascot(
  canvas: HTMLCanvasElement,
  { signal, onReady }: PlayMascotOptions
) {
  const wasmUrl = new URL(
    "@rive-app/canvas-advanced/rive.wasm",
    import.meta.url
  ).toString();

  const [rive, bytes] = await Promise.all([
    import("@rive-app/canvas-advanced").then(({ default: Rive }) =>
      Rive({ locateFile: () => wasmUrl })
    ),
    fetch(RIVE_FILE, { signal }).then((res) => {
      if (!res.ok) throw new Error(`${RIVE_FILE} 응답 오류: ${res.status}`);
      return res.arrayBuffer();
    }),
  ]);
  if (signal.aborted) return;

  const file = await rive.load(new Uint8Array(bytes), undefined, false);
  if (!file) throw new Error("핀구 캐릭터 파일을 읽을 수 없습니다.");
  if (signal.aborted) {
    file.unref();
    return;
  }

  const artboard = file.defaultArtboard();
  // duration(프레임 수)과 fps는 런타임에는 있지만 패키지 타입 정의(2.61.0)에서 빠져 있다.
  const animation = artboard.animationByName(ANIMATION_NAME) as
    | (ReturnType<typeof artboard.animationByName> & {
        duration: number;
        fps: number;
      })
    | null;
  if (!animation) {
    artboard.delete();
    file.unref();
    throw new Error(`'${ANIMATION_NAME}' 애니메이션을 찾을 수 없습니다.`);
  }

  const instance = new rive.LinearAnimationInstance(animation, artboard);
  const renderer = rive.makeRenderer(canvas);
  const length = animation.duration / animation.fps;

  let time = length * 0.25; // 손을 든 자세에서 시작
  let lastFrame = 0;
  let frameId = 0;

  const draw = () => {
    const rect = canvas.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;

    const dpr = Math.min(Math.max(window.devicePixelRatio || 1, 1.6), 3);
    const width = Math.round(rect.width * dpr);
    const height = Math.round(rect.height * dpr);
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
    }

    instance.time = time;
    instance.apply(1);
    artboard.advance(0);

    renderer.clear();
    renderer.save();
    renderer.align(
      rive.Fit.contain,
      rive.Alignment.center,
      { minX: 0, minY: 0, maxX: width, maxY: height },
      artboard.bounds
    );
    artboard.draw(renderer);
    renderer.restore();
    renderer.flush();
    rive.resolveAnimationFrame();
  };

  const tick = (now: number) => {
    if (lastFrame) {
      const elapsed = Math.min((now - lastFrame) / 1000, MAX_FRAME_SECONDS);
      time = (time + elapsed) % length;
    }
    lastFrame = now;
    draw();
    frameId = requestAnimationFrame(tick);
  };

  const stop = () => {
    cancelAnimationFrame(frameId);
    frameId = 0;
    lastFrame = 0;
  };

  draw();
  onReady();

  const resizeObserver = new ResizeObserver(draw);
  resizeObserver.observe(canvas);

  // 화면에 보일 때만 재생하고, '동작 줄이기' 설정이면 정지 화면으로 둔다.
  const visibilityObserver = new IntersectionObserver((entries) => {
    const visible = entries[entries.length - 1].isIntersecting;
    if (!visible) stop();
    else if (!frameId) frameId = requestAnimationFrame(tick);
  });
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    visibilityObserver.observe(canvas);
  }

  signal.addEventListener(
    "abort",
    () => {
      stop();
      resizeObserver.disconnect();
      visibilityObserver.disconnect();
      instance.delete();
      renderer.delete();
      artboard.delete();
      file.unref();
    },
    { once: true }
  );
}
