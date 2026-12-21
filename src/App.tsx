import { createMemo, createSignal, For, onCleanup, onMount } from "solid-js";
import * as THREE from "three";

const navigation = [
  { href: "#about", label: "About" },
  { href: "#stack", label: "Stack" },
  { href: "#projects", label: "Projects" },
  { href: "#journey", label: "Journey" }
];

const skills = [
  { name: "AWS Cloud", category: "CLOUD", level: "LEARNING", detail: "VPC · EC2 · S3 · CloudFront · Lambda", icon: "☁" },
  { name: "Linux & Network", category: "INFRA", level: "BUILDING", detail: "Linux · TCP/IP · DNS · HTTP · IAM", icon: "⌘" },
  { name: "DevOps", category: "DELIVERY", level: "BUILDING", detail: "GitHub Actions · CI/CD · Docker", icon: "↗" },
  { name: "Java & Spring", category: "BACKEND", level: "LEARNING", detail: "Java · Spring Boot · REST API · SQL", icon: "{ }" },
  { name: "Automation", category: "DELIVERY", level: "EXPLORING", detail: "Shell · YAML · Parameter Store", icon: "⚙" },
  { name: "Observability", category: "OPS", level: "EXPLORING", detail: "Logs · Metrics · Monitoring · Recovery", icon: "◉" }
];

const projects = [
  { id: "01", category: "CLOUD", type: "CLOUD ARCHITECTURE", title: "AWS Infrastructure Blueprint", description: "네트워크 경계와 트래픽 흐름을 기준으로 AWS 아키텍처를 설계하고, 가용성·확장성·비용의 trade-off를 비교합니다.", tags: ["AWS", "VPC", "ALB", "RDS"], image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=85", link: "https://github.com/qus0in/261207_arch" },
  { id: "02", category: "DELIVERY", type: "DEPLOYMENT / SERVERLESS", title: "Static & Serverless Delivery", description: "S3와 CloudFront 정적 배포, Lambda와 Systems Manager Parameter Store를 연결해 배포와 설정 관리의 흐름을 익힙니다.", tags: ["S3", "CloudFront", "Lambda", "SSM"], image: "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1200&q=85", link: "https://github.com/notlikelion" },
  { id: "03", category: "BACKEND", type: "BACKEND APPLICATION", title: "Resource Reservation Platform", description: "회의실과 공용 장비 예약 도메인을 설계하고 인증, 데이터 일관성, 캐시와 배포 환경을 함께 고민합니다.", tags: ["Java", "Spring Boot", "MySQL", "Redis"], image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=85", link: "https://github.com/LIKELION-CLD09" },
  { id: "04", category: "OPS", type: "ENGINEERING JOURNAL", title: "Architecture & Field Notes", description: "설계 결정과 트러블슈팅을 다이어그램과 문서로 남겨, 재현 가능하고 공유할 수 있는 엔지니어링 자산으로 만듭니다.", tags: ["Markdown", "Mermaid", "GitHub"], image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=1200&q=85", link: "https://github.com/notlikelion" }
];

const journey = [
  { number: "01", title: "Understand the fundamentals", text: "Linux, TCP/IP, DNS, HTTP, 권한과 보안의 동작 원리를 학습합니다.", code: "FOUNDATION" },
  { number: "02", title: "Build on the cloud", text: "AWS 네트워크와 컴퓨팅, 스토리지, 서버리스 서비스를 직접 구성합니다.", code: "CLOUD" },
  { number: "03", title: "Automate the delivery", text: "컨테이너와 CI/CD로 반복 가능한 빌드·테스트·배포 흐름을 만듭니다.", code: "AUTOMATION" },
  { number: "04", title: "Operate with confidence", text: "모니터링, 백업, 장애 대응과 비용까지 고려하는 운영 역량을 키웁니다.", code: "OPERATIONS" }
];

function ThreeScene() {
  let canvas!: HTMLCanvasElement;
  onMount(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    } catch {
      canvas.dataset.fallback = "true";
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.7));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setClearColor(0x000000, 0);
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, canvas.clientWidth / canvas.clientHeight, 0.1, 100);
    camera.position.z = 7.4;
    const group = new THREE.Group();
    scene.add(group);

    const coreGeometry = new THREE.IcosahedronGeometry(1.55, 2);
    const coreMaterial = new THREE.MeshPhysicalMaterial({
      color: 0x1c8a68, metalness: 0.58, roughness: 0.2, transmission: 0.12,
      transparent: true, opacity: 0.92, clearcoat: 1, clearcoatRoughness: 0.15
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    group.add(core);
    const wire = new THREE.Mesh(
      new THREE.IcosahedronGeometry(1.78, 2),
      new THREE.MeshBasicMaterial({ color: 0x9af5c8, wireframe: true, transparent: true, opacity: 0.2 })
    );
    group.add(wire);
    const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xe58b57, transparent: true, opacity: 0.78 });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(2.22, 0.012, 8, 180), ringMaterial);
    ring.rotation.x = 1.08;
    ring.rotation.y = 0.28;
    group.add(ring);
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(2.48, 0.008, 8, 180),
      new THREE.MeshBasicMaterial({ color: 0x73d6a8, transparent: true, opacity: 0.42 })
    );
    ring2.rotation.x = 0.4;
    ring2.rotation.y = 1.1;
    group.add(ring2);

    const count = 850;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      const radius = 2.7 + Math.random() * 2.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = radius * Math.cos(phi);
    }
    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(particleGeometry, new THREE.PointsMaterial({
      color: 0x9bd9b9, size: 0.018, transparent: true, opacity: 0.68, sizeAttenuation: true
    }));
    scene.add(particles);
    scene.add(new THREE.AmbientLight(0xffffff, 1.8));
    const light = new THREE.PointLight(0xb8ffdb, 32, 18);
    light.position.set(3, 3, 5);
    scene.add(light);
    const orangeLight = new THREE.PointLight(0xe58b57, 18, 14);
    orangeLight.position.set(-3, -2, 2);
    scene.add(orangeLight);

    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;
    let targetX = 0;
    let targetY = 0;
    let active = true;
    const onPointer = (event: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.55;
      pointerY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.4;
    };
    const resize = new ResizeObserver(() => {
      const width = canvas.clientWidth || 1;
      const height = canvas.clientHeight || 1;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resize.observe(canvas);
    canvas.addEventListener("pointermove", onPointer);
    const render = () => {
      if (!active) return;
      frame += 1;
      targetX += (pointerY - targetX) * 0.035;
      targetY += (pointerX - targetY) * 0.035;
      if (!reduced) {
        group.rotation.y = frame * 0.0025 + targetY;
        group.rotation.x = Math.sin(frame * 0.0014) * 0.12 + targetX;
        ring.rotation.z = frame * 0.0018;
        ring2.rotation.z = -frame * 0.0011;
        particles.rotation.y = frame * 0.00022;
      }
      renderer.render(scene, camera);
      if (!reduced) requestAnimationFrame(render);
    };
    render();
    onCleanup(() => {
      active = false;
      resize.disconnect();
      canvas.removeEventListener("pointermove", onPointer);
      coreGeometry.dispose();
      coreMaterial.dispose();
      particleGeometry.dispose();
      renderer.dispose();
    });
  });
  return <canvas class="hero-canvas" ref={canvas} aria-label="회전하는 3D 클라우드 오브젝트" role="img" />;
}

function Reveal(props: { children: any; class?: string }) {
  return <div class={"reveal " + (props.class || "")} data-reveal>{props.children}</div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = createSignal(false);
  const [filter, setFilter] = createSignal("ALL");
  const [activeSection, setActiveSection] = createSignal("top");
  const [copied, setCopied] = createSignal(false);
  const filteredProjects = createMemo(() => filter() === "ALL" ? projects : projects.filter((project) => project.category === filter()));
  const closeMenu = () => setMenuOpen(false);

  onMount(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.id) setActiveSection(entry.target.id);
        }
      });
    }, { threshold: 0.14, rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-reveal], main section[id]").forEach((element) => observer.observe(element));
    onCleanup(() => observer.disconnect());
  });

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("hello@notlikelion.dev");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = "mailto:hello@notlikelion.dev";
    }
  };

  return (
    <>
      <a class="skip-link" href="#main">본문 바로가기</a>
      <div class="ambient ambient-one" aria-hidden="true"></div>
      <div class="ambient ambient-two" aria-hidden="true"></div>
      <header class="site-header">
        <nav class="nav wrap" aria-label="주요 메뉴">
          <a class="brand" href="#top" onClick={closeMenu}>
            <span class="brand-symbol">N<span>.</span></span>
            <span class="brand-name">NOTLIKELION <small>ENGINEERING PORTFOLIO</small></span>
          </a>
          <button class="menu-toggle" type="button" aria-label={menuOpen() ? "메뉴 닫기" : "메뉴 열기"} aria-expanded={menuOpen()} onClick={() => setMenuOpen(!menuOpen())}>
            <span></span><span></span>
          </button>
          <div class={"nav-links " + (menuOpen() ? "is-open" : "")}>
            <For each={navigation}>{(item) =>
              <a class={activeSection() === item.href.slice(1) ? "active" : ""} href={item.href} onClick={closeMenu}>{item.label}</a>
            }</For>
            <a class="nav-cta" href="https://github.com/notlikelion" target="_blank" rel="noopener noreferrer">GitHub <span>↗</span></a>
          </div>
        </nav>
      </header>

      <main id="main">
        <section class="hero wrap" id="top">
          <div class="hero-copy">
            <div class="availability"><span class="pulse-dot"></span> OPEN TO LEARNING & COLLABORATION</div>
            <p class="eyebrow">AWS CLOUD · DEVOPS · INFRASTRUCTURE</p>
            <h1>Building the<br /><span class="gradient-text">infrastructure</span><br />behind ideas<span class="hero-period">.</span></h1>
            <p class="hero-description">안녕하세요. 클라우드와 인프라의 원리를 이해하고, 자동화로 더 나은 운영을 만드는 엔지니어를 꿈꿉니다. 배우는 데서 멈추지 않고 직접 구축하고 배포하며, 실패와 개선의 과정을 기록합니다.</p>
            <div class="hero-actions">
              <a class="button button-primary" href="#projects">Explore my work <span>↗</span></a>
              <a class="button button-ghost" href="#about">More about me <span>↓</span></a>
            </div>
            <div class="hero-meta">
              <div><span class="meta-label">FOCUS</span><strong>Cloud & DevOps</strong></div>
              <div><span class="meta-label">MINDSET</span><strong>Learn · Build · Improve</strong></div>
              <div><span class="meta-label">BASED IN</span><strong>Seoul, South Korea</strong></div>
            </div>
          </div>
          <div class="hero-visual">
            <div class="visual-orbit orbit-a"></div>
            <div class="visual-orbit orbit-b"></div>
            <ThreeScene />
            <div class="float-chip chip-top"><span class="chip-icon">☁</span><span><b>AWS CLOUD</b><small>Infrastructure</small></span></div>
            <div class="float-chip chip-bottom"><span class="chip-icon orange">⌘</span><span><b>DEVOPS</b><small>Automation flow</small></span></div>
            <div class="visual-caption"><span>FIG. 001</span><span>CONNECTED SYSTEMS / 3D STUDY</span></div>
          </div>
          <a class="scroll-cue" href="#about"><span></span> SCROLL TO EXPLORE</a>
        </section>

        <section class="marquee-band" aria-label="핵심 관심 기술">
          <div class="marquee-track"><For each={Array.from({ length: 2 })}>{() => <div class="marquee-content"><For each={["AWS", "LINUX", "NETWORK", "CI / CD", "DOCKER", "AUTOMATION", "OBSERVABILITY"]}>{(item) => <span>{item}<i>✳</i></span>}</For></div>}</For></div>
        </section>

        <section class="section about-section" id="about">
          <div class="wrap">
            <Reveal class="section-heading"><p class="section-kicker">01 / THE PERSON</p><h2>Curiosity turns<br />into <span class="gradient-text">capability.</span></h2><p class="section-lead">기술을 나열하기보다, 왜 그렇게 동작하는지 이해하고 직접 확인하는 과정을 중요하게 생각합니다.</p></Reveal>
            <div class="about-layout">
              <Reveal class="about-statement"><span class="quote-mark">“</span><h3>작동하는 것과<br /><em>잘 운영되는 것</em>은<br />다르다고 믿습니다.</h3><p>개발과 인프라를 분리해서 보지 않습니다. 코드가 사용자에게 전달되는 과정, 서비스가 실행되는 환경, 장애를 감지하고 회복하는 과정까지 하나의 흐름으로 이해하려고 합니다.</p><div class="signature">LEARN BY BUILDING <span>✳</span></div></Reveal>
              <div class="principle-stack">
                <Reveal class="principle-card"><span class="principle-number">01</span><div><h3>Understand the why</h3><p>도구 사용법에 앞서 네트워크와 운영체제, 클라우드 서비스의 기본 원리를 파악합니다.</p></div><span class="principle-arrow">↗</span></Reveal>
                <Reveal class="principle-card"><span class="principle-number">02</span><div><h3>Build it for real</h3><p>작은 실습이라도 실제 환경에 배포하고 로그와 결과를 확인하며 검증합니다.</p></div><span class="principle-arrow">↗</span></Reveal>
                <Reveal class="principle-card"><span class="principle-number">03</span><div><h3>Document the learning</h3><p>아키텍처와 트러블슈팅을 기록하고, 다음 작업에서 재사용할 수 있게 정리합니다.</p></div><span class="principle-arrow">↗</span></Reveal>
              </div>
            </div>
          </div>
        </section>

        <section class="section stack-section" id="stack">
          <div class="wrap">
            <Reveal class="section-heading split-heading"><div><p class="section-kicker">02 / THE TOOLKIT</p><h2>Tools are changing.<br /><span class="gradient-text">Fundamentals stay.</span></h2></div><p class="section-lead">현재 학습하거나 실습에 활용하는 기술입니다. 숙련도를 과장하지 않고 경험을 쌓으며 하나씩 확장하고 있습니다.</p></Reveal>
            <div class="skill-grid"><For each={skills}>{(skill, index) =>
              <Reveal class="skill-card"><div class="skill-card-top"><span class="skill-icon">{skill.icon}</span><span class="skill-index">0{index() + 1}</span></div><div class="skill-category">{skill.category} <span>·</span> {skill.level}</div><h3>{skill.name}</h3><p>{skill.detail}</p><div class="skill-line"><span></span></div></Reveal>
            }</For></div>
          </div>
        </section>

        <section class="section projects-section" id="projects">
          <div class="wrap">
            <Reveal class="section-heading split-heading"><div><p class="section-kicker">03 / SELECTED WORK</p><h2>Ideas into<br /><span class="gradient-text">working systems.</span></h2></div><p class="section-lead">학습을 실제 결과물로 연결하는 중입니다. 각 프로젝트의 설계와 구현 과정은 GitHub에서 확인할 수 있습니다.</p></Reveal>
            <div class="project-toolbar"><span>PROJECT INDEX <b> / 2026</b></span><div class="filter-list"><For each={["ALL", "CLOUD", "DELIVERY", "BACKEND", "OPS"]}>{(item) => <button class={filter() === item ? "filter active" : "filter"} onClick={() => setFilter(item)}>{item}</button>}</For></div></div>
            <div class="project-grid"><For each={filteredProjects()}>{(project) =>
              <Reveal class="project-card"><a class="project-image" href={project.link} target="_blank" rel="noopener noreferrer"><img src={project.image} alt="" loading="lazy" /><span class="image-overlay"></span><span class="project-open">VIEW PROJECT ↗</span><span class="project-number">{project.id}</span></a><div class="project-info"><p class="project-type">{project.type}</p><h3>{project.title}</h3><p class="project-description">{project.description}</p><div class="project-footer"><div class="project-tags"><For each={project.tags}>{(tag) => <span>{tag}</span>}</For></div><a href={project.link} target="_blank" rel="noopener noreferrer" aria-label={project.title + " GitHub 저장소"}>↗</a></div></div></Reveal>
            }</For></div>
          </div>
        </section>

        <section class="section journey-section" id="journey">
          <div class="wrap">
            <Reveal class="section-heading"><p class="section-kicker">04 / THE ROAD AHEAD</p><h2>Always in<br /><span class="gradient-text">progress.</span></h2><p class="section-lead">클라우드 리소스를 생성하는 수준을 넘어, 보안과 비용을 고려해 설계하고 자동화된 방식으로 배포·운영할 수 있는 엔지니어링 기반을 쌓고 있습니다.</p></Reveal>
            <div class="journey-list"><For each={journey}>{(step) =>
              <Reveal class="journey-item"><span class="journey-number">{step.number}</span><div class="journey-main"><span class="journey-code">{step.code}</span><h3>{step.title}</h3><p>{step.text}</p></div><span class="journey-symbol">↗</span></Reveal>
            }</For></div>
          </div>
        </section>

        <section class="contact-section" id="contact">
          <div class="contact-glow"></div><div class="wrap contact-inner"><Reveal><p class="section-kicker">05 / SAY HELLO</p><h2>Let's build<br /><span class="gradient-text">something reliable.</span></h2><p>함께 배우고, 만들고, 더 나은 운영을 고민할 기회를 기다립니다.</p><div class="contact-actions"><a class="button button-primary" href="https://github.com/notlikelion" target="_blank" rel="noopener noreferrer">Find me on GitHub ↗</a><button class="button button-outline" onClick={copyEmail}>{copied() ? "Copied to clipboard ✓" : "Copy email address ⧉"}</button></div></Reveal><div class="contact-coordinate">37° 33' N<br />126° 58' E <span>SEOUL / KR</span></div></div>
        </section>
      </main>

      <footer class="site-footer"><div class="wrap footer-inner"><a class="footer-brand" href="#top">N<span>.</span></a><span>© {new Date().getFullYear()} NOTLIKELION · BUILT WITH CURIOSITY.</span><a href="#top">BACK TO TOP ↑</a></div></footer>
    </>
  );
}
