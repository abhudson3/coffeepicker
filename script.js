(function () {
  const SHOPS = [
    "Punch Love",
    "June",
    "Cala",
    "Seeds",
    "Daily Edition",
  ];

  const pickBtn = document.getElementById("pickBtn");
  const resultEl = document.getElementById("result");

  let isRunning = false;

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function createConfettiBurst(count = 60, duration = 2200) {
    const colors = ["#FF6B6B", "#FFD166", "#06D6A0", "#4ECDC4", "#A78BFA", "#FCA5A5", "#F59E0B", "#22D3EE"];
    const frag = document.createDocumentFragment();
    const now = Date.now();

    for (let i = 0; i < count; i++) {
      const piece = document.createElement("div");
      piece.className = "confetti";
      const size = 6 + Math.random() * 10;
      piece.style.width = `${size}px`;
      piece.style.height = `${size * 1.2}px`;
      piece.style.background = colors[i % colors.length];
      piece.style.left = `${Math.random() * 100}vw`;
      piece.style.transform = `translateY(-120vh) rotate(${Math.random() * 360}deg)`;
      piece.style.animationDuration = `${1.8 + Math.random() * 1.2}s`;
      piece.style.animationDelay = `${Math.random() * 0.2}s`;
      piece.style.opacity = "0";
      frag.appendChild(piece);
    }

    document.body.appendChild(frag);

    // Cleanup after animation completes
    setTimeout(() => {
      document.querySelectorAll('.confetti').forEach(el => el.remove());
    }, duration + 500);
  }

  function deceleratingShuffle(finalText) {
    // Sequence of delays to simulate deceleration
    const steps = 24; // total flashes
    const minDelay = 50;
    const maxDelay = 220;

    let total = 0;
    for (let i = 0; i < steps; i++) {
      // Ease-out timing for the delay growth
      const t = i / (steps - 1);
      const ease = 1 - Math.pow(1 - t, 2);
      const delay = minDelay + ease * (maxDelay - minDelay);
      total += delay;
      setTimeout(() => {
        resultEl.textContent = randomItem(SHOPS);
      }, total);
    }

    // Finalize
    setTimeout(() => {
      resultEl.classList.remove('anim-shuffle');
      resultEl.textContent = finalText;
      resultEl.classList.add('anim-pop');
      createConfettiBurst();

      // Allow another run after the pop
      setTimeout(() => {
        resultEl.classList.remove('anim-pop');
        isRunning = false;
        pickBtn.disabled = false;
        pickBtn.textContent = 'Pick Again';
      }, 500);
    }, total + 80);
  }

  pickBtn.addEventListener("click", () => {
    if (isRunning) return;
    isRunning = true;
    pickBtn.disabled = true;
    pickBtn.textContent = 'Shuffling…';

    // Start shuffle animation
    resultEl.classList.add('anim-shuffle');

    // Decide final result now so the user can’t "time" it
    const final = randomItem(SHOPS);
    deceleratingShuffle(final);
  });

  // Accessibility: keyboard trigger with Enter/Space if focused
  pickBtn.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && !isRunning) {
      e.preventDefault();
      pickBtn.click();
    }
  });
})();

