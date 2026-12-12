(() => {
  const STAGE_WIDTH = 1920;
  const STAGE_HEIGHT = 1080;

  // 반복 주기: 등장(약 6초) + 머무는 시간 + 퇴장까지 한 바퀴에 걸리는 시간.
  const CYCLE_MS = 16000;
  // 퇴장 시간. styles.css 의 .is-leaving transition 중 가장 긴 것보다 길어야 한다.
  const OUTRO_MS = 1400;

  const stage = document.getElementById("stage");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let timer = 0;

  // 1920×1080 아트보드를 비율 유지한 채 화면 안에 꽉 차게 맞춘다.
  const fit = () => {
    const scale = Math.min(
      window.innerWidth / STAGE_WIDTH,
      window.innerHeight / STAGE_HEIGHT
    );
    stage.style.setProperty("--stage-scale", scale);
  };

  // 한 사이클의 끝: 내용을 사라지게 한 뒤 처음부터 다시 재생한다.
  const leave = () => {
    stage.classList.add("is-leaving");
    timer = window.setTimeout(play, OUTRO_MS);
  };

  const schedule = () => {
    window.clearTimeout(timer);
    // 움직임 줄이기 설정이거나 탭이 가려져 있으면 반복하지 않는다.
    if (reducedMotion.matches || document.hidden) return;
    timer = window.setTimeout(leave, CYCLE_MS - OUTRO_MS);
  };

  // 등장 애니메이션을 처음부터 재생하고 다음 반복을 예약한다.
  const play = () => {
    stage.classList.add("is-resetting");
    stage.classList.remove("is-leaving");
    void stage.offsetWidth; // 강제 reflow로 애니메이션 상태를 초기화
    stage.classList.remove("is-resetting");
    schedule();
  };

  fit();
  window.addEventListener("resize", fit);

  // 첫 재생은 CSS가 이미 시작했으므로 반복만 예약한다.
  schedule();

  // 탭으로 돌아오면 어중간한 지점이 아니라 처음부터 다시 보여 준다.
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) window.clearTimeout(timer);
    else play();
  });
  reducedMotion.addEventListener("change", play);

  // 클릭 / Space / R: 즉시 다시 재생
  stage.addEventListener("click", play);
  window.addEventListener("keydown", (event) => {
    if (event.key === " " || event.key === "r" || event.key === "R") {
      event.preventDefault();
      play();
    }
  });
})();
