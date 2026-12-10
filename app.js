(function () {
  'use strict';

  // ---------- Content ----------
  var T = {
    pt: {
      pageTitle: 'Pedro Viegas – Engenheiro de software sênior, front-end e full stack',
      pageDesc: 'Portfólio de Pedro Viegas, engenheiro de software sênior (front-end e full stack) com 10 anos de experiência. React, TypeScript e Go.',
      navSobre: 'Sobre', navExp: 'Experiência', navProjetos: 'Projetos', navContato: 'Contato',
      langLabel: 'EN', langAria: 'Switch to English',
      heroText: 'Engenheiro de software sênior, front-end e full stack.\n10 anos criando produtos web e mobile com React, TypeScript e Go,\npara empresas do Brasil e dos Estados Unidos.',
      dotsAria: 'Foto em pontos de dois gatos deitados juntos sobre a mesa; os pontos se mexem com o mouse',
      verProjetos: 'Ver projetos', verExp: 'Experiências', digaOla: 'Diga olá',
      kSobre: '01 / SOBRE',
      sobre1: 'Sou desenvolvedor há 10 anos, com foco em React e TypeScript no front-end e Go com MySQL no back-end. Por mais de 4 anos entreguei toda semana, de forma remota e assíncrona, para uma empresa dos Estados Unidos: mantive e expandi a plataforma em React que configura mais de 11.000 telas interativas, criei APIs em Go e revisei código e orientei colegas em um time de 15 pessoas em 4 continentes.',
      sobre2: 'Gosto de interfaces que funcionam bem e têm pequenos momentos especiais de interação. Tenho experiência forte em performance (Core Web Vitals em um site com mais de 10 milhões de visitantes por mês) e acessibilidade (WCAG 2.1). Falo português, inglês fluente e espanhol avançado.',
      cv: 'Baixar currículo', cvFile: 'assets/pedro-viegas-cv-pt.pdf',
      kExp: '04 / EXPERIÊNCIA', expTitle: 'Experiência',
      kProjetos: '03 / PROJETOS', prevAria: 'Projetos anteriores', nextAria: 'Próximos projetos', closeAria: 'Fechar projeto',
      verProjeto: 'Ver projeto', repo: 'Repositório', abrir: 'Abrir',
      kContato: '05 / CONTATO', contatoTitle: 'Vamos conversar?',
      contatoText: 'Disponível para projetos full stack, front-end, de IA e de games, remoto para qualquer lugar do mundo.'
    },
    en: {
      pageTitle: 'Pedro Viegas – Senior software engineer, front end and full stack',
      pageDesc: 'Portfolio of Pedro Viegas, senior software engineer (front end and full stack) with 10 years of experience. React, TypeScript and Go.',
      navSobre: 'About', navExp: 'Experience', navProjetos: 'Projects', navContato: 'Contact',
      langLabel: 'PT', langAria: 'Mudar para português',
      heroText: 'Senior software engineer, front end and full stack.\n10 years building web and mobile products with React, TypeScript and Go,\nfor companies in Brazil and the United States.',
      dotsAria: 'Dotted photo of two cats lying together on the desk; the dots move with the mouse',
      verProjetos: 'See projects', verExp: 'Experience', digaOla: 'Say hello',
      kSobre: '01 / ABOUT',
      sobre1: 'I have been a developer for 10 years, focused on React and TypeScript on the front end and Go with MySQL on the back end. For more than 4 years I shipped every week, fully remote and async, for a US-based company: I maintained and extended the React platform that configures 11,000+ interactive displays, built Go APIs, and reviewed code and mentored teammates on a 15-person team across 4 continents.',
      sobre2: 'I love interfaces that work well and have small, special moments of interaction. I have strong experience in performance (Core Web Vitals on a site with 10M+ monthly visitors) and accessibility (WCAG 2.1). I speak native Portuguese, fluent English and advanced Spanish.',
      cv: 'Download resume', cvFile: 'assets/pedro-viegas-cv-en.pdf',
      kExp: '04 / EXPERIENCE', expTitle: 'Experience',
      kProjetos: '03 / PROJECTS', prevAria: 'Previous projects', nextAria: 'Next projects', closeAria: 'Close project',
      verProjeto: 'View project', repo: 'Repository', abrir: 'Open',
      kContato: '05 / CONTACT', contatoTitle: "Let's talk?",
      contatoText: 'Available for full stack, front-end, AI and game projects, remote from anywhere in the world.'
    }
  };

  var TITLES = {
    pt: { sobre: ['assets/titles/sobre.svg', 168], exp: ['assets/titles/experiencia.svg', 358], projetos: ['assets/titles/projetos.svg', 238], contato: ['assets/titles/conversar.svg', 524] },
    en: { sobre: ['assets/titles/about.svg', 182], exp: ['assets/titles/experience.svg', 326], projetos: ['assets/titles/projects.svg', 234], contato: ['assets/titles/talk.svg', 296] }
  };

  var COLORS = { full: '#ff0080', ai: '#2ee6a6', games: '#ffc83a' };
  var FOLDERS = [['full', 'Full Stack'], ['ai', 'AI'], ['games', 'Games']];
  var LISTS = { full: ['drag', 'xko'], ai: ['aidev'], games: ['restock', 'drag'] };

  var DESC = {
    pt: {
      full: 'Do banco de dados à interface: APIs em Go e Node.js, interfaces rápidas e acessíveis em React, Next.js e TypeScript (performance e WCAG 2.1), testes e deploy com Docker.',
      ai: 'Construindo software com IA como par de programação, com testes e revisão de código garantindo o resultado.',
      games: 'De um jogo 3D aconchegante feito na Unity a um jogo web diário para a comunidade de jogos de luta.'
    },
    en: {
      full: 'From the database to the interface: APIs in Go and Node.js, fast and accessible React, Next.js and TypeScript interfaces (performance and WCAG 2.1), tests and Docker deploys.',
      ai: 'Building software with AI as a pair programmer, with tests and code review keeping it correct.',
      games: 'From a cozy 3D game made in Unity to a daily web game for the fighting game community.'
    }
  };

  var PROJECT_META = {
    drag: { url: 'https://dragonpunchedle.onrender.com/', repo: 'https://github.com/prviegas/dragonpunchedle', img: 'assets/projects/dragonpunchedle.png', tags: ['React', 'TypeScript', 'Node.js', 'Fastify', 'PostgreSQL', 'Docker'] },
    xko: { url: 'https://howto2xko.com/', repo: 'https://github.com/prviegas/2xkoguide', img: 'assets/projects/howto2xko.png', tags: ['React', 'PWA', 'Netlify Identity', 'Git Gateway'] },
    restock: { url: 'https://twocatsandarat.itch.io/restocker-simulator', repo: '', img: 'assets/projects/restocker-simulator.png', tags: ['Unity 6', 'C#', 'URP', 'Shaders', 'Windows', 'PT / EN', 'itch.io'] },
    aidev: { url: 'https://dragonpunchedle.onrender.com/', repo: 'https://github.com/prviegas/dragonpunchedle', img: 'assets/projects/ai-pair-programming.svg', tags: ['Claude Code', 'GitHub Copilot', 'GitHub Actions', 'Code review', '130+ tests'] }
  };

  var PROJECTS = {
    pt: {
      drag: { title: 'Dragonpunchedle', kind: 'JOGO WEB · FULL STACK', summary: 'Jogo diário de adivinhação com mais de 700 personagens de 24 franquias de jogos de luta, no ar e público.', details: 'Jogo full stack no ar e público, com React e TypeScript no front-end, API em Node.js com Fastify e PostgreSQL.\n\nA resposta nunca chega ao navegador: cada palpite é conferido no servidor, e o limite de 10 palpites por dia é garantido dentro de uma transação no banco, comprovado por um teste que dispara 15 palpites simultâneos e salva exatamente 10. Contas com login do Google (OAuth 2.0 com PKCE), senhas e sessões com hash, limite de requisições e Content-Security-Policy.\n\nMais de 130 testes automatizados rodam no GitHub Actions, que sobe a imagem Docker antes de cada deploy. Construído com Claude Code como par de programação.' },
      xko: { title: 'How to 2XKO', kind: 'PWA · GUIA DA COMUNIDADE', summary: 'Guia de estratégia para um jogo de luta, com conteúdo de 10 colaboradores e funcionamento offline.', details: 'PWA em React com conteúdo de 10 colaboradores da comunidade sobre mais de 15 personagens. Instalável, funciona offline e é otimizado para SEO. Interface, arquitetura de informação e login dos colaboradores feitos do zero; cada edição vira um commit auditável.' },
      restock: { title: 'Restocker Simulator', kind: 'JOGO 3D ACONCHEGANTE · DEMO NO ITCH.IO', summary: 'Jogo aconchegante em que você arruma um mercadinho de bairro bagunçado. Demo gratuita no itch.io.', details: 'Jogo aconchegante em que o jogador organiza um mercadinho de bairro bagunçado: são mais de 5.000 itens espalhados pelo chão para guardar em 20 seções, com mais de 300 produtos fictícios feitos à mão. Cada produto no lugar certo rende dinheiro para comprar melhorias na revista de ofertas, e há segredos escondidos pela loja, como os seis ovos premiados do Tio Irineu. A demo gratuita para Windows tem 3 das 20 seções, dura de 30 a 45 minutos e pode ser jogada em português ou inglês.\n\nPor dentro: feito na Unity 6 (URP, C#), com shaders próprios (prévia de posicionamento, contorno de destaque, rótulos impressos nos produtos, efeito de TV antiga e sombras de contato no chão). O conteúdo é guiado por dados: novos produtos, prateleiras e melhorias entram como assets ScriptableObject, sem código novo. Mais de 570 commits e mais de 450 testes automatizados. Construído com Claude Code como par de programação; designs dos produtos feitos em parceria, e parte da arte 3D, fontes e músicas de pacotes licenciados.' },
      aidev: { title: 'Feito com Claude Code', kind: 'PROGRAMAÇÃO EM PAR COM IA', summary: 'Como eu entrego com IA: o Claude Code escreve junto comigo, e testes e revisão de código garantem o resultado.', details: 'Dragonpunchedle e Restocker Simulator foram construídos com o Claude Code como par de programação, com o código revisado por mim. A IA acelera; as proteções mantêm tudo correto: o Dragonpunchedle roda mais de 130 testes automatizados (unitários e de integração contra um PostgreSQL real) no GitHub Actions a cada push, e só faz deploy depois que o CI passa. Na TouchSource, usei Claude Code e GitHub Copilot todos os dias para código, revisão, pull requests e documentação.' }
    },
    en: {
      drag: { title: 'Dragonpunchedle', kind: 'WEB GAME · FULL STACK', summary: 'Daily guessing game with 700+ characters from 24 fighting game franchises, live and public.', details: 'Full stack game, live and public: React and TypeScript on the front end, a Node.js API on Fastify, and PostgreSQL.\n\nThe answer never reaches the browser: every guess is checked on the server, and the 10-guess daily limit is enforced inside a database transaction, proven by a test that fires 15 simultaneous guesses and saves exactly 10. Accounts with Google sign-in (OAuth 2.0 with PKCE), hashed passwords and sessions, rate limiting and a Content-Security-Policy.\n\n130+ automated tests run in GitHub Actions, which boots the Docker image before every deploy. Built with Claude Code as an AI pair programmer.' },
      xko: { title: 'How to 2XKO', kind: 'PWA · COMMUNITY GUIDE', summary: 'Strategy guide for a fighting game, with content from 10 contributors and offline support.', details: 'React PWA with content from 10 community contributors across 15+ characters. Installable, works offline and fully SEO-optimized. UI, information architecture and contributor login built from scratch; every edit lands as an auditable commit.' },
      restock: { title: 'Restocker Simulator', kind: 'COZY 3D GAME · DEMO ON ITCH.IO', summary: 'A cozy game where you tidy up a messy neighborhood grocery store (Repositor Simulator in Portuguese). Free demo on itch.io.', details: 'A cozy game where the player tidies up a messy neighborhood grocery store: over 5,000 items scattered across the floor to sort into 20 sections, with 300+ handmade fictional products. Every product put in the right place earns money to buy upgrades from the offers magazine, and secrets are hidden around the store, like Tio Irineu’s six prized eggs. The free Windows demo has 3 of the 20 sections, takes 30 to 45 minutes and can be played in Portuguese or English.\n\nUnder the hood: built in Unity 6 (URP, C#), with custom shaders for a placement preview, a highlight outline, printed product labels, an old-TV screen effect and floor contact shadows. Content is data-driven: new products, shelves and upgrades are added as ScriptableObject assets, not new code. 570+ commits and 450+ automated tests. Built with Claude Code as an AI pair programmer; product designs by a collaborator, and some 3D art, fonts and music from licensed asset packs.' },
      aidev: { title: 'Built with Claude Code', kind: 'AI PAIR PROGRAMMING', summary: 'How I ship with AI: Claude Code writes alongside me, and tests plus code review keep the result honest.', details: 'Dragonpunchedle and Restocker Simulator were both built with Claude Code as an AI pair programmer, with the code reviewed by me. AI speeds things up; guard rails keep it correct: Dragonpunchedle runs 130+ automated tests (unit and integration against a real PostgreSQL) in GitHub Actions on every push, and deploys only after CI passes. At TouchSource I used Claude Code and GitHub Copilot daily for code, code review, pull requests and documentation.' }
    }
  };

  var SKILL_COLORS = ['#ff0080', '#2ee6a6', '#ffc83a'];
  var SKILLS = [
    ['TS', 'TypeScript'], ['Re', 'React'], ['Nx', 'Next.js'], ['Vu', 'Vue.js'], ['Go', 'Go'], ['Nd', 'Node.js'],
    ['My', 'MySQL'], ['Pg', 'PostgreSQL'], ['RN', 'React Native'], ['3D', 'Three.js'], ['Un', 'Unity / C#'],
    ['Dk', 'Docker'], ['Ai', 'Claude Code']
  ].map(function (s, i) { return [s[0], s[1], SKILL_COLORS[i % 3]]; });

  // [years, company, place, role, text]
  var EXPERIENCE = {
    pt: [
      ['2026 – hoje', 'micro1 · Mercor · Revelo', 'Remoto', 'AI Trainer e AI Training Reviewer', 'Trabalho por contrato revisando e produzindo dados de treinamento de IA: gravações de braços robóticos, aplicações Three.js geradas por IA e entregas de outros treinadores.'],
      ['2022 – 2026', 'TouchSource', 'Colorado, EUA · remoto', 'Desenvolvedor Front End', 'Mantive e expandi a plataforma em React que cerca de 100 usuários internos usam para configurar mais de 11.000 telas interativas, além do site mobile para as equipes de campo. Criei endpoints REST e jobs em Go com MySQL, revisei pull requests e orientei colegas em um time de 15 pessoas em 4 continentes.'],
      ['2021 – 2022', 'iCarros', 'São Paulo · remoto', 'Desenvolvedor Front End', 'Levei as Core Web Vitals de páginas legadas de alto tráfego de reprovadas a aprovadas com Next.js SSR/SSG, em um marketplace de carros com mais de 10 milhões de visitantes por mês. Rodei testes A/B em páginas-chave de conversão.'],
      ['2019 – 2021', 'CEISC', 'Santa Cruz do Sul · remoto', 'Designer de UI/UX e Desenvolvedor', 'Reconstruí o front-end em Vue.js com biblioteca de componentes e arquitetura SCSS, para uma plataforma que já atendeu cerca de 500.000 alunos, do wireframe à produção.'],
      ['2019', 'Universidade de Santa Cruz do Sul', 'Santa Cruz do Sul', 'Desenvolvedor Front End', 'Apliquei a WCAG 2.1 no sistema de gestão de uma universidade com mais de 10.000 alunos e automatizei o site da estação meteorológica, que passou a ler os dados a cada 15 minutos.'],
      ['2018', '1App', 'Santa Cruz do Sul', 'Desenvolvedor Front End', 'Criei cerca de 20 apps em React Native em um time pequeno, passando de colaborador a liderar a implementação de funcionalidades.'],
      ['2016 – 2018', 'Tag Sites', 'Santa Cruz do Sul · remoto', 'Desenvolvedor Web', 'Landing pages e microsites em PHP para escritórios de advocacia de todo o país, com otimizações de SEO que melhoraram o ranqueamento orgânico.']
    ],
    en: [
      ['2026 – now', 'micro1 · Mercor · Revelo', 'Remote', 'AI Trainer & AI Training Reviewer', 'Contract work reviewing and producing AI training data: robotic-arm recordings, AI-generated Three.js applications and other trainers’ submissions.'],
      ['2022 – 2026', 'TouchSource', 'Colorado, USA · remote', 'Front End Developer', 'Maintained and extended the React platform that ~100 internal users rely on to configure 11,000+ interactive displays, plus its mobile-first website for field teams. Built REST endpoints and background jobs in Go on MySQL, reviewed pull requests and mentored teammates on a 15-person team across 4 continents.'],
      ['2021 – 2022', 'iCarros', 'São Paulo · remote', 'Front End Developer', 'Took Core Web Vitals on high-traffic legacy pages from failing to passing with Next.js SSR/SSG, on a car marketplace with 10M+ monthly visitors. Ran A/B tests on key conversion pages.'],
      ['2019 – 2021', 'CEISC', 'Santa Cruz do Sul · remote', 'UI/UX Designer & Developer', 'Rebuilt the front end in Vue.js with a component library and SCSS architecture, for a platform that has served ~500,000 students, from wireframes to production.'],
      ['2019', 'Universidade de Santa Cruz do Sul', 'Santa Cruz do Sul', 'Front End Developer', 'Applied WCAG 2.1 across the management system of a 10,000+ student university, and automated its weather station website to read live data every 15 minutes.'],
      ['2018', '1App', 'Santa Cruz do Sul', 'Front End Developer', 'Built ~20 React Native apps in a small team, growing from contributor to leading feature implementation.'],
      ['2016 – 2018', 'Tag Sites', 'Santa Cruz do Sul · remote', 'Web Developer', 'PHP landing pages and microsites for national law firms, with SEO work that improved organic search rankings.']
    ]
  };

  var CONTACTS = [
    { mono: 'Wa', label: 'WhatsApp', value: { pt: 'Enviar mensagem', en: 'Send a message' }, href: 'https://wa.me/5551997120990', color: '#2ee6a6' },
    { mono: '@', label: 'E-mail', value: 'prvieg@gmail.com', href: 'mailto:prvieg@gmail.com', color: '#ff0080' },
    { mono: 'in', label: 'LinkedIn', value: 'linkedin.com/in/pedro--viegas', href: 'https://linkedin.com/in/pedro--viegas', color: '#ffc83a' },
    { mono: 'gh', label: 'GitHub', value: 'github.com/prviegas', href: 'https://github.com/prviegas', color: '#f3ede4' }
  ];

  // ---------- Helpers ----------
  function el(tag, attrs, children) {
    var node = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === 'text') node.textContent = v;
      else if (k === 'style') node.style.cssText = v;
      else if (k.slice(0, 2) === 'on') node.addEventListener(k.slice(2), v);
      else node.setAttribute(k, v);
    });
    (children || []).forEach(function (c) { if (c) node.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
    return node;
  }
  function svgIcon(d, size, width) {
    var ns = 'http://www.w3.org/2000/svg';
    var s = document.createElementNS(ns, 'svg');
    s.setAttribute('width', size); s.setAttribute('height', size); s.setAttribute('viewBox', '0 0 24 24');
    s.setAttribute('aria-hidden', 'true'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', 'currentColor');
    s.setAttribute('stroke-width', width || '2.6'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round');
    var p = document.createElementNS(ns, 'path'); p.setAttribute('d', d); s.appendChild(p);
    return s;
  }
  var ICON_ARROW = 'M7 17L17 7M9 7h8v8';
  function orgsRow(m, color) {
    if (!m.orgs) return null;
    return el('span', { class: 'orgs' }, m.orgs.map(function (o) { return el('span', { class: 'org', style: 'background:' + color, text: o }); }));
  }

  // ---------- State ----------
  // Portuguese only for visitors whose browser prefers it; everyone else gets English
  function browserLang() {
    var langs = (navigator.languages && navigator.languages.length) ? navigator.languages : [navigator.language || ''];
    return String(langs[0] || '').toLowerCase().indexOf('pt') === 0 ? 'pt' : 'en';
  }
  var saved = null;
  try { saved = localStorage.getItem('pv-lang'); } catch (e) { /* storage unavailable */ }
  var state = {
    lang: saved === 'en' || saved === 'pt' ? saved : browserLang(),
    folder: 'full', page: 0, selected: null
  };
  var PER_PAGE = 2;

  // ---------- Render ----------
  function renderTexts() {
    var t = T[state.lang];
    document.documentElement.lang = state.lang === 'en' ? 'en' : 'pt-BR';
    document.title = t.pageTitle;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t.pageDesc);
    document.querySelectorAll('[data-t]').forEach(function (n) { n.textContent = t[n.getAttribute('data-t')]; });
    document.querySelectorAll('[data-t-aria]').forEach(function (n) { n.setAttribute('aria-label', t[n.getAttribute('data-t-aria')]); });
    document.querySelectorAll('[data-title]').forEach(function (img) {
      var key = img.getAttribute('data-title'), def = TITLES[state.lang][key];
      img.src = def[0]; img.style.width = def[1] + 'px';
      img.alt = key === 'sobre' ? t.navSobre : key === 'exp' ? t.expTitle : key === 'projetos' ? t.navProjetos : t.contatoTitle;
    });
    document.getElementById('cv-link').setAttribute('href', t.cvFile);
    var btn = document.getElementById('lang-btn');
    btn.textContent = t.langLabel; btn.setAttribute('aria-label', t.langAria);
  }

  function renderSkills() {
    var box = document.getElementById('skills-list');
    SKILLS.forEach(function (s) {
      box.appendChild(el('div', { class: 'tile' }, [
        el('div', { class: 'tile-icon', style: 'background:' + s[2], text: s[0] }),
        el('span', { class: 'tile-name', text: s[1] })
      ]));
    });
  }

  function renderExperience() {
    var box = document.getElementById('timeline');
    box.textContent = '';
    EXPERIENCE[state.lang].forEach(function (e, i) {
      box.appendChild(el('li', { class: 'job', style: '--accent:' + SKILL_COLORS[i % 3] }, [
        el('span', { class: 'job-years', text: e[0] }),
        el('div', { class: 'job-main' }, [
          el('h3', { class: 'job-company', text: e[1] }),
          el('p', { class: 'job-role' }, [el('span', { text: e[3] }), el('span', { class: 'job-place', text: e[2] })]),
          el('p', { class: 'job-text', text: e[4] })
        ])
      ]));
    });
  }

  function renderContacts() {
    var box = document.getElementById('contacts');
    box.textContent = '';
    CONTACTS.forEach(function (k) {
      var external = k.href.indexOf('http') === 0;
      box.appendChild(el('a', { class: 'contact', href: k.href, target: external ? '_blank' : null, rel: external ? 'noopener' : null }, [
        el('span', { class: 'contact-icon', style: 'background:' + k.color, text: k.mono }),
        el('span', { class: 'contact-label', text: k.label }),
        el('span', { class: 'contact-value', text: typeof k.value === 'string' ? k.value : k.value[state.lang] })
      ]));
    });
  }

  function renderProjects() {
    var t = T[state.lang], color = COLORS[state.folder];
    var tabs = document.getElementById('tabs');
    tabs.textContent = '';
    FOLDERS.forEach(function (f) {
      var active = f[0] === state.folder;
      tabs.appendChild(el('button', {
        class: 'tab' + (active ? ' active' : ''), type: 'button', role: 'tab', 'aria-selected': active ? 'true' : 'false',
        style: 'background:' + COLORS[f[0]], text: f[1],
        onclick: function () { state.folder = f[0]; state.page = 0; state.selected = null; renderProjects(); }
      }));
    });

    var folder = document.getElementById('folder');
    folder.textContent = '';
    folder.style.background = color;

    var ids = LISTS[state.folder];
    var pages = Math.ceil(ids.length / PER_PAGE);
    var page = Math.min(state.page, pages - 1);
    var go = function (delta) { return function () { state.page = (page + delta + pages) % pages; state.selected = null; renderProjects(); }; };

    folder.appendChild(el('div', { class: 'folder-top' }, [
      el('p', { class: 'folder-desc', text: DESC[state.lang][state.folder] }),
      el('div', { class: 'arrows' }, [
        el('button', { class: 'btn icon-btn', type: 'button', 'aria-label': t.prevAria, onclick: go(-1) }, [svgIcon('M15 18l-6-6 6-6', 20)]),
        el('button', { class: 'btn icon-btn', type: 'button', 'aria-label': t.nextAria, onclick: go(1) }, [svgIcon('M9 18l6-6-6-6', 20)])
      ])
    ]));

    if (state.selected) {
      var id = state.selected, p = PROJECTS[state.lang][id], m = PROJECT_META[id];
      var links = [];
      if (m.url) links.push(el('a', { class: 'btn small bg-amber', href: m.url, target: '_blank', rel: 'noopener', text: t.verProjeto }));
      if (m.repo) links.push(el('a', { class: 'btn small bg-mint', href: m.repo, target: '_blank', rel: 'noopener', text: t.repo }));
      folder.appendChild(el('div', { class: 'proj-detail' }, [
        el('img', { class: 'proj-img', src: m.img, alt: p.title, loading: 'lazy' }),
        el('div', { class: 'proj-info' }, [
          el('div', { class: 'proj-head' }, [
            el('div', {}, [el('h3', { text: p.title }), orgsRow(m, color)]),
            el('button', {
              class: 'btn close-btn', type: 'button', 'aria-label': t.closeAria, style: 'background:' + color,
              onclick: function () { state.selected = null; renderProjects(); }
            }, [svgIcon('M6 6l12 12M18 6L6 18', 18, '2.8')])
          ]),
          el('p', { class: 'proj-details', text: p.details }),
          p.roles ? el('ul', { class: 'roles' }, p.roles.map(function (r) {
            return el('li', {}, [
              el('span', { class: 'role-head' }, [el('strong', { style: 'color:' + color, text: r[0] }), el('span', { class: 'role-title', text: r[1] })]),
              el('span', { class: 'role-text', text: r[2] })
            ]);
          })) : null,
          el('div', { class: 'tags' }, m.tags.map(function (tag) { return el('span', { class: 'tag', text: tag }); })),
          links.length ? el('div', { class: 'proj-links' }, links) : null
        ])
      ]));
      return;
    }

    var grid = el('div', { class: 'proj-grid' });
    ids.slice(page * PER_PAGE, page * PER_PAGE + PER_PAGE).forEach(function (pid) {
      var p = PROJECTS[state.lang][pid], m = PROJECT_META[pid];
      grid.appendChild(el('button', {
        class: 'card', type: 'button',
        onclick: function () { state.selected = pid; renderProjects(); }
      }, [
        el('span', { class: 'card-thumb' }, [el('img', { src: m.img, alt: '' })]),
        el('span', { class: 'card-kind', style: 'color:' + color, text: p.kind }),
        el('span', { class: 'card-title', text: p.title }),
        orgsRow(m, color),
        el('span', { class: 'card-summary', text: p.summary }),
        el('span', { class: 'card-open', style: 'background:' + color }, [t.abrir, ' ', svgIcon(ICON_ARROW, 14, '2.8')])
      ]));
    });
    folder.appendChild(grid);
  }

  function renderAll() { renderTexts(); renderExperience(); renderContacts(); renderProjects(); }

  document.getElementById('lang-btn').addEventListener('click', function () {
    state.lang = state.lang === 'en' ? 'pt' : 'en';
    try { localStorage.setItem('pv-lang', state.lang); } catch (e) { /* ignore */ }
    renderAll();
  });

  renderSkills();
  renderAll();

  // ---------- Interactive dots (hero) ----------
  (function initDots() {
    var cv = document.getElementById('dots');
    if (!cv || !window.DOTS_B64) return;
    var COLS = 288, ROWS = 100, N = COLS * ROWS;
    var raw = atob(window.DOTS_B64);
    var lum = new Uint8Array(N);
    for (var i = 0; i < N; i++) lum[i] = raw.charCodeAt(i);
    var ctx = cv.getContext('2d');
    var hx = new Float32Array(N), hy = new Float32Array(N), x = new Float32Array(N), y = new Float32Array(N);
    var vx = new Float32Array(N), vy = new Float32Array(N), r = new Float32Array(N);
    var W = 0, H = 0, px = -9999, py = -9999, active = false, running = false;
    var RADIUS = 20, PUSH = 4, SPRING = 0.035, DAMP = 0.86;
    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function draw() {
      ctx.fillStyle = '#111111'; ctx.fillRect(0, 0, W, H);
      ctx.fillStyle = '#f5f5f5'; ctx.beginPath();
      for (var i = 0; i < N; i++) {
        var rr = r[i];
        if (rr > 0.3) { ctx.moveTo(x[i] + rr, y[i]); ctx.arc(x[i], y[i], rr, 0, 6.2832); }
      }
      ctx.fill();
    }
    function layout() {
      W = cv.clientWidth; H = cv.clientHeight; if (!W || !H) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var step = Math.max(W / COLS, H / ROWS);
      var ox = (W - COLS * step) / 2, oy = (H - ROWS * step) / 2;
      for (var i = 0; i < N; i++) {
        var c = i % COLS, rw = (i / COLS) | 0;
        hx[i] = x[i] = ox + (c + 0.5) * step; hy[i] = y[i] = oy + (rw + 0.5) * step; vx[i] = vy[i] = 0;
        r[i] = Math.pow(lum[i] / 255, 1.4) * step * 0.62;
      }
      draw();
    }
    function tick() {
      var moving = false, R2 = RADIUS * RADIUS;
      for (var i = 0; i < N; i++) {
        var ax = (hx[i] - x[i]) * SPRING, ay = (hy[i] - y[i]) * SPRING;
        if (active) {
          var dx = x[i] - px, dy = y[i] - py, d2 = dx * dx + dy * dy;
          if (d2 < R2) { var d = Math.sqrt(d2) || 1, f = (1 - d / RADIUS) * PUSH; ax += dx / d * f; ay += dy / d * f; }
        }
        vx[i] = (vx[i] + ax) * DAMP; vy[i] = (vy[i] + ay) * DAMP;
        x[i] += vx[i]; y[i] += vy[i];
        if (!moving && (Math.abs(vx[i]) > 0.02 || Math.abs(vy[i]) > 0.02 || Math.abs(x[i] - hx[i]) > 0.15 || Math.abs(y[i] - hy[i]) > 0.15)) moving = true;
      }
      draw();
      if (moving || active) requestAnimationFrame(tick); else running = false;
    }
    function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }
    function setPos(cx, cy) {
      if (reduceMotion) return;
      var b = cv.getBoundingClientRect();
      px = (cx - b.left) * (W / b.width); py = (cy - b.top) * (H / b.height); active = true; kick();
    }
    function onLeave() { active = false; }
    function onTouch(e) { var t = e.touches[0]; if (t) setPos(t.clientX, t.clientY); }

    cv.addEventListener('pointermove', function (e) { if (e.pointerType !== 'touch') setPos(e.clientX, e.clientY); });
    cv.addEventListener('pointerleave', onLeave);
    cv.addEventListener('touchstart', onTouch, { passive: true });
    cv.addEventListener('touchmove', onTouch, { passive: true });
    cv.addEventListener('touchend', onLeave);
    cv.addEventListener('touchcancel', onLeave);
    if (window.ResizeObserver) new ResizeObserver(layout).observe(cv); else window.addEventListener('resize', layout);
    layout();
  })();
})();
