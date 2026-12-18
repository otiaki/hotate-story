// スクロール連動 Lottie（ホタテの成長）
const growthSection = document.getElementById('growth');
const growthText = document.getElementById('growth-text');
const progressBar = document.getElementById('progress-bar');

// 進行度ごとの見出し
const stages = [
  { at: 0.00, label: '小さな稚貝' },
  { at: 0.25, label: 'すくすく成長中' },
  { at: 0.55, label: 'だんだん大きく' },
  { at: 0.85, label: '大きなホタテ！' }
];

const anim = lottie.loadAnimation({
  container: document.getElementById('lottie-growth'),
  renderer: 'svg',
  loop: false,
  autoplay: false,            // 自動再生しない（スクロールで制御）
  path: 'growth.json'
});

let totalFrames = 0;
let targetFrame = 0;          // スクロール位置から決まる目標フレーム
let currentFrame = 0;         // 実際に表示しているフレーム（なめらかに追従）

anim.addEventListener('DOMLoaded', () => {
  totalFrames = anim.totalFrames - 1;
  update();
});

// セクション内のスクロール進行度（0〜1）
function getProgress() {
  const rect = growthSection.getBoundingClientRect();
  const scrollable = growthSection.offsetHeight - window.innerHeight;
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, -rect.top / scrollable));
}

function update() {
  const p = getProgress();
  targetFrame = p * totalFrames;

  // プログレスバー
  progressBar.style.width = (p * 100) + '%';

  // 見出し切り替え
  let label = stages[0].label;
  for (const s of stages) if (p >= s.at) label = s.label;
  if (growthText.textContent !== label) growthText.textContent = label;
}

// イージングでなめらかに追従
function tick() {
  currentFrame += (targetFrame - currentFrame) * 0.12;
  if (Math.abs(targetFrame - currentFrame) < 0.01) currentFrame = targetFrame;
  if (totalFrames) anim.goToAndStop(currentFrame, true);
  requestAnimationFrame(tick);
}

window.addEventListener('scroll', update, { passive: true });
window.addEventListener('resize', update);
update();
tick();