const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".site-nav");

const jobs = {
  backend: {
    title: "백엔드 개발자",
    description: "노을AI 백엔드 설계·개발, API 안정화, 데이터베이스 최적화를 담당합니다.",
    requirements: ["Python/Django 3년 이상", "AWS와 REST API 운영 경험", "대규모 트래픽 처리 경험 우대"],
  },
  ml: {
    title: "ML 엔지니어",
    description: "회계·세무·인사 데이터 자동 분류 모델을 개발하고 LLM 파이프라인을 고도화합니다.",
    requirements: ["PyTorch 또는 TensorFlow 경험", "NLP 실무 2년 이상", "MLOps와 LLM 운영 경험 우대"],
  },
  sales: {
    title: "엔터프라이즈 영업",
    description: "중견기업 신규 영업, 제안서 작성, 계약 클로징까지 B2B SaaS 매출 성장을 이끕니다.",
    requirements: ["B2B SaaS 영업 3년 이상", "회계·세무 업무 이해", "컨설팅 또는 영문 비즈니스 경험 우대"],
  },
  hrbp: {
    title: "HRBP",
    description: "채용, 온보딩, 평가, HRD 전반을 설계하며 70명 조직으로의 성장을 지원합니다.",
    requirements: ["HR 경력 3년 이상", "HRM/HRD 균형 감각", "IT·SaaS 조직 경험과 AI 도구 활용 역량 우대"],
  },
};

function syncHeader() {
  header.classList.toggle("scrolled", window.scrollY > 12);
}

function closeNav() {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}

function updateJob(key) {
  const job = jobs[key];
  if (!job) return;

  document.querySelector("#job-title").textContent = job.title;
  document.querySelector("#job-description").textContent = job.description;
  document.querySelector("#job-requirements").innerHTML = job.requirements.map((item) => `<li>${item}</li>`).join("");

  document.querySelectorAll(".job-tabs button").forEach((button) => {
    button.classList.toggle("active", button.dataset.job === key);
  });
}

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.addEventListener("click", (event) => {
  if (event.target.closest("a")) closeNav();
});

document.querySelector(".job-tabs").addEventListener("click", (event) => {
  const button = event.target.closest("button[data-job]");
  if (button) updateJob(button.dataset.job);
});

window.addEventListener("scroll", syncHeader, { passive: true });
syncHeader();
