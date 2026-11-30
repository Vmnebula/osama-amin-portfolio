(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e={
  name:`Muhammad`,
  first:`Muhammad`,
  role:`Managing Director & AI Cloud Architect`,
  tagline:`Managing Director at VM Nebula · Open Source Contributor`,
  blurb:`I architected and built VM Nebula—the managed cloud for autonomous AI agents with built-in spend guardrails—alongside voice-first retail software, iOS AI products, and upstream open-source infrastructure.`,
  email:`contact@vmnebula.com`,
  phone:``,
  phoneAlt:``,
  location:`Global · Remote`,
  timeZone:`UTC`,
  careerStart:`2020-01-01T00:00:00Z`,
  resume:`https://vmnebula.com`,
  github:`https://github.com/Vmnebula`,
  linkedin:``
},
t=[
  {text:`hello`,label:`English`},
  {text:`salam`,label:`Urdu`},
  {text:`marhaba`,label:`Arabic`},
  {text:`servus`,label:`German`}
],
n=[
  `Leading [VM Nebula](https://vmnebula.com) — the 1-click cloud computer for autonomous AI agents with hard spending limits — and shipping upstream patches to [Lastbook](https://github.com/Immortal-Protocols/lastbook), [AsyncSSH](https://github.com/ronf/asyncssh), [APScheduler](https://github.com/agronholm/apscheduler), [fsspec](https://github.com/fsspec/filesystem_spec), [Agno](https://github.com/agno-agi/agno), and [Redis](https://github.com/redis/redis-py).`
],
r=[
  {name:`Python`,slug:`python`,note:`core systems`},
  {name:`TypeScript`,slug:`typescript`,note:`web & cloud`},
  {name:`FastAPI`,slug:`fastapi`,note:`production APIs`},
  {name:`React`,slug:`react`,note:`web interfaces`},
  {name:`Next.js`,slug:`nextdotjs`,note:`product portals`},
  {name:`Docker`,slug:`docker`,note:`isolated runtimes`},
  {name:`Kubernetes`,slug:`kubernetes`,note:`cluster orchestration`},
  {name:`PostgreSQL`,slug:`postgresql`,note:`primary data store`},
  {name:`Google Cloud`,slug:`googlecloud`,note:`cloud infrastructure`},
  {name:`LangChain`,slug:`langchain`,note:`agent workflows`},
  {name:`LangGraph`,slug:`langgraph`,note:`stateful orchestration`},
  {name:`Django`,slug:`django`,note:`business systems`}
],
i=[
  {
    company:`VM Nebula`,
    href:`https://vmnebula.com`,
    logo:`/osama-amin-portfolio/img/logos/recruit41.webp`,
    title:`Managing Director & Chief Architect`,
    period:`2024 - Present`,
    location:`vmnebula.com`,
    summary:`The agent cloud with a spending limit. Dedicated cloud computers for autonomous AI agents with 1-click deployment, persistent storage, and strict cost guardrails.`,
    impact:[
      {label:`1-Click Agent Cloud`,stat:`Instant deploy`,text:`Deploy OpenClaw, Agent Zero, n8n, and custom AI agents on dedicated cloud VMs with persistent memory and storage.`},
      {label:`Built-In Spend Limits`,stat:`Zero bill shock`,text:`Real-time per-minute usage metering and hard request-path spending caps that keep 24/7 autonomous agents within budget.`}
    ],
    clients:[
      {
        name:`Sarkit`,
        href:`https://sarkit.pk`,
        logo:`/osama-amin-portfolio/img/logos/atomicwork.png`,
        summary:`National award-winning Voice AI Point-of-Sale and retail operating system converting natural speech and supplier invoices into structured ledger records.`,
        impact:[
          {label:`National Winner (Technology Innovation)`,text:`Selected 1st Place nationwide out of 700+ companies in Technology Innovation (2026); featured in Arab News, HUM News, and Express News.`}
        ]
      },
      {
        name:`Cheeky`,
        href:`https://cheeky.vmnebula.com`,
        logo:`/osama-amin-portfolio/img/logos/spotdraft.png`,
        summary:`Apple App Store-approved AI study tutor with conversational voice explanations, interactive quizzes, and 3D visual learning.`,
        impact:[
          {label:`Apple App Store Approved (2026)`,text:`Shipped end-to-end cross-platform voice and 3D AI learning experience approved for global iOS distribution.`}
        ]
      }
    ]
  },
  {
    company:`Open Source Contributions`,
    href:`https://github.com/Vmnebula`,
    logo:`/osama-amin-portfolio/img/logos/think41.svg`,
    title:`Open Source Contributor (Lastbook, AsyncSSH, APScheduler, fsspec, Agno & Redis)`,
    period:`2025 - Present`,
    location:`Global Open Source`,
    summary:`15+ merged upstream pull requests delivering async networking, scheduling, filesystem integrity, and offline AI reliability fixes across core Python and AI libraries.`,
    impact:[
      {label:`Lastbook, AsyncSSH & APScheduler`,stat:`15+ merged PRs`,text:`10 merged PRs in Immortal-Protocols/lastbook, 2 merged DST/jitter fixes in APScheduler, eager-task auth fix in AsyncSSH, plus merged patches in fsspec and Agno.`},
      {label:`Core Python Async Ecosystem`,stat:`Production systems`,text:`Active contributor across Redis (redis-py), AnyIO, NATS.py, and RQ focusing on connection lifecycles, concurrency, and queue safety.`}
    ]
  },
  {
    company:`NayaCloud Technologies`,
    href:`https://nayacloud.com`,
    logo:`/osama-amin-portfolio/img/logos/nokia.svg`,
    title:`Managing Director & Cloud Architect`,
    period:`2020 - Present`,
    location:`nayacloud.com`,
    summary:`Enterprise cloud architecture, applied AI voice & automation systems, and multi-cloud platform engineering across GCC and global deployments.`,
    impact:[
      {label:`Cloud & AI Delivery`,stat:`Multi-cloud`,text:`Architected bilingual Arabic/English AI voice agents, isolated virtual desktops, zero-trust networking, and automated CI/CD across GCP, Azure, and AWS.`},
      {label:`Recognition & Ecosystem`,stat:`National Winner`,text:`1st Place National Winner in Technology Innovation (2026); Orbit Startups (SOSV) ecosystem; published Bulk AI Studio on Google Workspace Marketplace.`}
    ]
  }
],
a=[
  {label:`Flagship`,value:`VM Nebula`,detail:`A computer for your AI agent`,more:`1-click cloud with hard spending limits`,href:`https://vmnebula.com`},
  {label:`Open Source`,value:`15+ Merged OSS PRs`,detail:`Lastbook, AsyncSSH, APScheduler, fsspec, Agno`,more:`plus upstream work in Redis, AnyIO & NATS.py`,href:`https://github.com/Vmnebula`},
  {label:`Recognition`,value:`National Award Winner`,detail:`1st Place · Technology Innovation`,more:`selected #1 out of 700+ companies (2026)`,href:`https://sarkit.pk`},
  {label:`Press`,value:`Arab News Feature`,detail:`Voice AI & retail innovation`,more:`featured in Arab News, HUM News & Express News`,href:`https://www.arabnews.pk/pakistan/saudi-backed-wafi-energy-honors-pakistani-entrepreneurs-at-awards-show-3006278`}
],
o={
  "VM Nebula":{itch:`AI agents die on laptops or cause surprise cloud bills.`,built:`Dedicated cloud VMs for AI agents with hard spending limits.`},
  Sarkit:{itch:`Merchants do not want to type into complex ERPs.`,built:`Voice-first software that turns speech and bills into ledger entries.`},
  Cheeky:{itch:`Static flashcards fail when students need to talk through hard topics.`,built:`Apple App Store-approved conversational AI study tutor with 3D visuals.`},
  Substacker:{itch:`Teams lose track of AI spend across providers.`,built:`Open-source cost attribution, live reporting, and budget controls.`},
  "Vorlagen Direkt":{itch:`Business templates often hide behind paywalls.`,built:`Fast browser calculators and formula-verified workbooks.`}
},
s=[
  {
    name:`VM Nebula`,
    kind:`Cloud Platform for AI Agents`,
    year:`2026`,
    hook:`A computer for your AI agent.`,
    blurb:`Deploy OpenClaw, Agent Zero, or n8n in 1 click on dedicated cloud VMs with persistent storage and strict AI spend controls.`,
    points:[
      `Dedicated cloud environments with persistent memory and storage`,
      `1-click templates for OpenClaw, Agent Zero, n8n, and custom agents`,
      `Built-in spending limits and live per-minute cost visibility`
    ],
    stack:[`Cloud Infrastructure`,`Containers`,`AI Agents`],
    shot:`/osama-amin-portfolio/img/projects/whisprcatch.jpg`,
    live:`https://vmnebula.com`,
    repo:`https://github.com/Vmnebula`
  },
  {
    name:`Sarkit`,
    kind:`Voice AI Point of Sale`,
    year:`2026`,
    hook:`Speak your sale. It updates the ledger.`,
    blurb:`National award-winning Voice AI retail operating system. Converts natural speech and supplier invoices into structured inventory and accounting records.`,
    points:[
      `Voice-to-ledger workflows in natural local languages`,
      `Automated line-item extraction from supplier invoices`,
      `1st Place National Winner in Technology Innovation (2026)`
    ],
    stack:[`Voice AI`,`Document Vision`,`Cloud Sync`],
    shot:`/osama-amin-portfolio/img/projects/daytrail.jpg`,
    live:`https://sarkit.pk`,
    repo:`https://github.com/Vmnebula`
  },
  {
    name:`Cheeky`,
    kind:`iOS AI Study App`,
    year:`2026`,
    hook:`Study smarter with a voice buddy.`,
    blurb:`Approved on the Apple App Store. Conversational AI tutor helping learners talk through topics, run interactive quizzes, and explore concepts in 3D.`,
    points:[
      `Approved for global distribution on the Apple App Store (2026)`,
      `Real-time conversational voice tutoring and adaptive quizzes`,
      `Interactive 3D visual explanations for complex subjects`
    ],
    stack:[`iOS`,`Voice AI`,`3D Visuals`],
    shot:`/osama-amin-portfolio/img/projects/agentconf.jpg`,
    live:`https://cheeky.vmnebula.com`,
    repo:`https://github.com/Vmnebula`
  },
  {
    name:`Substacker`,
    kind:`Open-Source FinOps`,
    year:`2026`,
    hook:`AI cost attribution across providers.`,
    blurb:`Tracks AI usage by team and workflow with live reporting, budget guardrails, and anomaly detection so engineering teams stay in control of spend.`,
    points:[
      `Unified cost attribution across providers and teams`,
      `Live budget controls and anomaly detection`,
      `Open-source and self-hostable`
    ],
    stack:[`Cost Intelligence`,`Real-Time Metering`,`Open Source`],
    shot:`/osama-amin-portfolio/img/projects/dayblocks.jpg`,
    live:`https://github.com/Vmnebula/substacker`,
    repo:`https://github.com/Vmnebula/substacker`
  },
  {
    name:`Vorlagen Direkt`,
    kind:`Business Tools & Templates`,
    year:`2026`,
    hook:`Interactive business calculators and clean workbooks.`,
    blurb:`Fast browser-based financial and operational calculators paired with clean, formula-verified spreadsheet templates for small businesses.`,
    points:[
      `Instant client-side calculators with zero server lag`,
      `Formula-verified Excel and OpenDocument workbooks`,
      `Built for clarity, speed, and practical daily use`
    ],
    stack:[`Web Applications`,`Financial Tools`,`Spreadsheets`],
    shot:`/osama-amin-portfolio/img/projects/chaoslab.jpg`,
    live:`https://vorlagen-direkt.com`,
    repo:`https://github.com/Vmnebula`
  }
],
c={now:`Right now.`,work:`Selected work & experience.`,stack:`Core toolkit.`,github:`Proof of work.`,off:`Highlights & recognition.`,contact:`Get in touch.`,quests:`Shipped products.`},
l=structuredClone({profile:e,greetings:t,currently:n,techStack:r,experience:i,offbeat:a,projects:s,titles:c}),
u=()=>structuredClone(l);
function d(e,t){let n=(e,t)=>{Array.isArray(t)&&t.length&&e.splice(0,e.length,...t)};if(t.profile&&Object.assign(e.profile,t.profile),t.titles)for(let[n,r]of Object.entries(t.titles))r&&(e.titles[n]=r);n(e.greetings,t.greetings),n(e.currently,t.currently),n(e.techStack,t.techStack),n(e.experience,t.experience),n(e.offbeat,t.offbeat),n(e.projects,t.projects)}
function f(o){d({profile:e,greetings:t,currently:n,techStack:r,experience:i,offbeat:a,projects:s,titles:c},o)}
export{t as a,s as c,c as d,i,o as l,n,a as o,u as r,e as s,f as t,r as u};
