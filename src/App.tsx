import { createSignal, For } from "solid-js";

const navigation = [
  { href: "#about", label: "소개" },
  { href: "#skills", label: "기술" },
  { href: "#projects", label: "프로젝트" },
  { href: "#contact", label: "연락" }
];

const principles = [
  { number: "01", title: "기본기부터 확인", description: "네트워크, Linux, 보안, 클라우드의 동작 원리를 먼저 이해합니다." },
  { number: "02", title: "직접 배포하고 검증", description: "문서로 끝내지 않고 실제 환경에서 실행 결과와 비용, 제약을 확인합니다." },
  { number: "03", title: "기록하고 개선", description: "아키텍처와 트러블슈팅을 기록해 다음 작업에서 재사용합니다." }
];

const skillGroups = [
  { title: "Cloud Platform", description: "클라우드 리소스 구성과 정적·서버리스 서비스 배포", tags: ["AWS", "EC2", "S3", "CloudFront", "Lambda", "SSM"] },
  { title: "DevOps & Delivery", description: "개발 결과물을 반복 가능하게 빌드하고 전달하는 흐름", tags: ["Git", "GitHub", "GitHub Actions", "CI/CD", "Docker"] },
  { title: "Infrastructure", description: "서비스가 실행되는 환경과 운영 기반에 대한 이해", tags: ["Linux", "Networking", "IAM", "VPC", "Monitoring"] },
  { title: "Backend", description: "인프라와 애플리케이션의 연결 지점을 이해하기 위한 개발", tags: ["Java", "Spring Boot", "REST API", "SQL"] },
  { title: "Automation & Config", description: "환경 설정과 배포 과정을 명확하고 안전하게 관리", tags: ["Environment Variables", "Parameter Store", "YAML", "Shell"] },
  { title: "Engineering Practice", description: "문제 해결 과정을 공유하고 지속적으로 개선하는 습관", tags: ["Documentation", "Mermaid", "TDD", "Troubleshooting"] }
];

const projects = [
  { type: "CLOUD ARCHITECTURE", title: "AWS 인프라 아키텍처 설계", description: "요청 흐름과 네트워크 경계를 기준으로 AWS 리소스를 배치하고, 가용성·확장성·비용 관점에서 구조를 비교하고 문서화합니다.", tags: ["AWS", "VPC", "ALB", "RDS", "Architecture"] },
  { type: "DEPLOYMENT & AUTOMATION", title: "정적 웹·서버리스 배포 실습", description: "S3와 CloudFront를 활용한 정적 웹 배포, Lambda 환경 설정과 Parameter Store 연동 등 배포부터 설정 관리까지 경험합니다.", tags: ["S3", "CloudFront", "Lambda", "SSM"] },
  { type: "BACKEND APPLICATION", title: "예약 관리 서비스 개발", description: "Spring 기반 애플리케이션을 설계하며 인증, 데이터 관리, 배포 환경과 운영 관점의 고려사항을 함께 학습합니다.", tags: ["Java", "Spring Boot", "MySQL", "Redis"] },
  { type: "DOCUMENTATION", title: "설계와 트러블슈팅 기록", description: "아키텍처 다이어그램, 의사결정 기록, 실행 절차와 문제 해결 과정을 문서로 남겨 재현 가능한 작업을 지향합니다.", tags: ["Markdown", "Mermaid", "GitHub"] }
];

const learningSteps = [
  { phase: "FOUNDATION", detail: "Linux, TCP/IP, DNS, HTTP, 권한과 보안의 기본기 다지기" },
  { phase: "AWS", detail: "IAM, VPC, EC2, S3, CloudFront, 서버리스 구성과 비용 이해" },
  { phase: "DELIVERY", detail: "컨테이너, CI/CD 파이프라인, 환경별 설정과 배포 자동화" },
  { phase: "OPERATIONS", detail: "로그·모니터링·장애 대응·백업·복구를 고려한 운영 연습" }
];

function TagList(props: { tags: string[]; primary?: boolean }) {
  return (
    <div class="tags">
      <For each={props.tags}>{(tag, index) =>
        <span class={props.primary && index() === 0 ? "tag primary" : "tag"}>{tag}</span>
      }</For>
    </div>
  );
}

export default function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a class="skip-link" href="#main">본문 바로가기</a>
      <header class="site-header">
        <nav class="nav wrap" aria-label="주요 메뉴">
          <a class="brand" href="#top" aria-label="포트폴리오 홈" onClick={closeMenu}>
            <span class="brand-mark" aria-hidden="true">N</span>
            <span>Cloud / DevOps</span>
          </a>
          <button
            class="menu-toggle"
            type="button"
            aria-label={menuOpen() ? "메뉴 닫기" : "메뉴 열기"}
            aria-expanded={menuOpen() ? "true" : "false"}
            aria-controls="primary-navigation"
            onClick={() => { setMenuOpen(!menuOpen()); }}
          >
            <span></span><span></span><span></span>
          </button>
          <div id="primary-navigation" class={menuOpen() ? "nav-links is-open" : "nav-links"}>
            <For each={navigation}>{(item) =>
              <a href={item.href} onClick={closeMenu}>{item.label}</a>
            }</For>
          </div>
        </nav>
      </header>

      <main id="main">
        <section class="hero wrap" id="top" aria-labelledby="hero-title">
          <p class="eyebrow">Cloud · DevOps · Infrastructure</p>
          <h1 id="hero-title">클라우드를 이해하고<br /><span class="accent">운영을 자동화하는</span><br />엔지니어를 꿈꿉니다.</h1>
          <p class="hero-copy">안녕하세요. AWS 클라우드 엔지니어와 DevOps·인프라 엔지니어를 목표로 성장하고 있는 주니어 개발자입니다. 아직 배울 것이 많은 초기 단계이지만, 직접 만들고 배포하고 문제를 해결하며 서비스가 운영되는 전체 흐름을 익히고 있습니다.</p>
          <div class="hero-actions">
            <a class="button" href="https://github.com/notlikelion" target="_blank" rel="noopener noreferrer">GitHub 살펴보기 <span aria-hidden="true">↗</span></a>
            <a class="button secondary" href="#projects">학습과 프로젝트 보기 <span aria-hidden="true">↓</span></a>
          </div>
          <div class="hero-note" aria-label="관심 분야">
            <span>AWS Cloud</span><span>Infrastructure as Code</span><span>CI/CD</span><span>Reliable Systems</span>
          </div>
        </section>

        <section class="section" id="about" aria-labelledby="about-title">
          <div class="wrap">
            <div class="section-head">
              <p class="section-kicker">01 / ABOUT</p>
              <h2 id="about-title">작동하는 서비스를 넘어,<br />잘 운영되는 서비스를 고민합니다.</h2>
              <p class="section-intro">개발과 인프라를 따로 보지 않고, 코드가 사용자에게 전달되고 안정적으로 운영되는 과정 전체를 배우고 있습니다.</p>
            </div>
            <div class="about-grid">
              <article class="z-card about-card">
                <p>현재는 개발 경력 3개월~1년차에 해당하는 주니어 단계입니다. 기술을 많이 아는 것보다 기본 원리를 정확히 이해하고, 작은 실습이라도 끝까지 배포해 보는 것을 중요하게 생각합니다. 구성 요소 간 연결과 장애 지점을 문서와 다이어그램으로 정리하고, 반복 가능한 작업은 자동화하는 습관을 만들어 가고 있습니다.</p>
              </article>
              <div class="principles" aria-label="일하는 방식">
                <For each={principles}>{(item) =>
                  <article class="z-card about-card principle">
                    <span class="principle-mark" aria-hidden="true">{item.number}</span>
                    <div><strong>{item.title}</strong><p>{item.description}</p></div>
                  </article>
                }</For>
              </div>
            </div>
          </div>
        </section>

        <section class="section" id="skills" aria-labelledby="skills-title">
          <div class="wrap">
            <div class="section-head">
              <p class="section-kicker">02 / TOOLBOX</p>
              <h2 id="skills-title">관심 기술과 학습 영역</h2>
              <p class="section-intro">아래 항목은 현재 학습하거나 실습에 활용하는 기술입니다. 숙련도를 과장하지 않고, 경험을 쌓으며 하나씩 확장하고 있습니다.</p>
            </div>
            <div class="skill-grid">
              <For each={skillGroups}>{(group) =>
                <article class="z-card skill-card">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <TagList tags={group.tags} primary />
                </article>
              }</For>
            </div>
          </div>
        </section>

        <section class="section" id="projects" aria-labelledby="projects-title">
          <div class="wrap">
            <div class="section-head">
              <p class="section-kicker">03 / PRACTICE</p>
              <h2 id="projects-title">작게 만들고, 끝까지 확인합니다.</h2>
              <p class="section-intro">학습 과정에서 다루는 대표적인 실습 주제입니다. 실제 구현 내용과 결과는 GitHub 저장소에 지속적으로 정리합니다.</p>
            </div>
            <div class="project-grid">
              <For each={projects}>{(project) =>
                <article class="z-card project-card">
                  <p class="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <TagList tags={project.tags} />
                </article>
              }</For>
            </div>
          </div>
        </section>

        <section class="section" id="growth" aria-labelledby="growth-title">
          <div class="wrap">
            <div class="section-head">
              <p class="section-kicker">04 / NEXT STEP</p>
              <h2 id="growth-title">꾸준히 쌓아 가는 엔지니어링 역량</h2>
            </div>
            <div class="learning">
              <div class="learning-callout">
                <p><strong>지금의 목표</strong><br />클라우드 리소스를 단순히 생성하는 수준을 넘어, 보안과 비용을 고려해 설계하고 자동화된 방식으로 배포·운영할 수 있는 기반을 갖추는 것입니다.</p>
              </div>
              <ul class="learning-list">
                <For each={learningSteps}>{(step) =>
                  <li><strong>{step.phase}</strong><span>{step.detail}</span></li>
                }</For>
              </ul>
            </div>
          </div>
        </section>

        <section class="contact" id="contact" aria-labelledby="contact-title">
          <div class="wrap">
            <p class="section-kicker">05 / CONTACT</p>
            <h2 id="contact-title">함께 배우고, 더 나은 운영을 고민하고 싶습니다.</h2>
            <p>학습 기록과 프로젝트 진행 상황은 GitHub에 정리하고 있습니다. 관심 있게 봐주셔서 감사합니다.</p>
            <a class="button" href="https://github.com/notlikelion" target="_blank" rel="noopener noreferrer">GitHub 프로필 방문 <span aria-hidden="true">↗</span></a>
          </div>
        </section>
      </main>

      <footer>
        <div class="wrap">
          <span>© {new Date().getFullYear()} Cloud & DevOps Portfolio</span>
          <span>Built with SolidJS, TypeScript and Vite.</span>
        </div>
      </footer>
    </>
  );
}
