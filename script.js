(() => {
  const STAGE_WIDTH = 1920;
  const STAGE_HEIGHT = 1080;
  const stage = document.getElementById("stage");

  // 1920×1080 아트보드를 비율 유지한 채 화면 안에 꽉 차게 맞춘다.
  const fit = () => {
    const scale = Math.min(
      window.innerWidth / STAGE_WIDTH,
      window.innerHeight / STAGE_HEIGHT
    );
    stage.style.setProperty("--stage-scale", scale);
  };

  fit();
  window.addEventListener("resize", fit);
})();
