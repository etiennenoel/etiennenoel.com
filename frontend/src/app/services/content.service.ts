import { Injectable } from '@angular/core';
import { HomePageContent } from '../models/home-page-content.model';
import { AboutMeContent } from '../models/about-me-content.model';
import { Education } from '../models/education.model';
import { Project } from '../models/project.model';
import { ChromeAiLayer } from '../models/chrome-ai-layer.interface';
import { ChromeAiLayerId } from '../models/chrome-ai-layer-id.type';
import { CareerRole } from '../models/career-role.interface';
import { FlagshipAppCard } from '../models/flagship-app-card.interface';
import { WebAiApiDemo } from '../models/webai-api-demo.interface';
import { WebAiEvalRow } from '../models/webai-eval-row.interface';
import { NoelStep } from '../models/noel-step.interface';
import { AskNoelIntent } from '../models/ask-noel-intent.interface';
import { CwNormalCity } from '../models/cw-normal-city.interface';
import { PhareAlertRule } from '../models/phare-alert-rule.interface';
import { PhareAlertScenario } from '../models/phare-alert-scenario.interface';
import { PhareIncidentStep } from '../models/phare-incident-step.interface';

@Injectable({
  providedIn: 'root',
})
export class ContentService {
  private readonly chromeAiLayers: Record<ChromeAiLayerId, ChromeAiLayer> = {
    features: {
      id: 'features',
      title: 'Hybrid AI for Chrome Features',
      description:
        'Driving technical strategy and deployment of both on-device and server-side AI architectures powering core, user-facing features directly inside Chrome.',
    },
    apis: {
      id: 'apis',
      title: 'Built-In AI Web APIs',
      description:
        'Spearheading development and launch of free, standardized browser AI APIs for web developers — including Prompt, Summarizer, Writer, Rewriter, Proofreader, Translator, Semantic Embedder, and Web Speech.',
    },
    ondevice: {
      id: 'ondevice',
      title: 'On-Device Inference · Gemini Nano & WebNN',
      description:
        'Optimizing Google’s Gemini Nano models for efficient client-side execution and championing native-like JavaScript ML speeds through the Web Neural Network API (WebNN).',
    },
    server: {
      id: 'server',
      title: 'Server-Side & Private Inference',
      description:
        'Scaling robust server-side inference architectures for Chrome and pioneering secure Private Inference protocols that protect user privacy at web scale.',
    },
    delivery: {
      id: 'delivery',
      title: 'Model Delivery & Quality Pipelines',
      description:
        'Architecting scalable model distribution across Chrome and overseeing the full quality lifecycle — data collection, human evaluation, automated LoRAs, and prompt tuning.',
    },
  };

  private readonly careerRoles: CareerRole[] = [
    {
      id: 'chrome-ai',
      chapter: '01 · Present',
      company: 'Google',
      companyMark: 'google',
      title: 'Chrome AI Platform Lead',
      period: '2024 – Present',
      location: 'San Francisco, CA',
      scopeBadge: '25+ Engineers · Full Chrome AI Stack',
      summary:
        'Directing the engineering strategy and execution for integrating state-of-the-art AI directly into Google Chrome. Leading an organization of 25+ engineers across specialized teams — owning the complete AI stack from ML infrastructure and model delivery to developer APIs and internal Chrome features.',
      hasAiBlueprint: true,
      highlights: [
        {
          label: 'Hybrid AI for Chrome Features',
          detail:
            'Technical strategy and deployment of on-device and server-side AI architectures powering core user-facing Chrome features.',
        },
        {
          label: 'Built-In AI Web APIs',
          detail:
            'Foundational, free browser AI APIs for web developers: Prompt, Summarizer, Writer, Rewriter, Proofreader, Translator, Semantic Embedder, and Web Speech.',
        },
        {
          label: 'Comprehensive Inference Architecture',
          detail:
            'End-to-end inference spanning Gemini Nano client-side optimization, robust server-side inference, and secure Private Inference protocols.',
        },
        {
          label: 'High-Performance Web ML & Model Quality',
          detail:
            'Native-speed JS inference via WebNN alongside scalable model delivery, data collection, human evaluation, automated LoRAs, and prompt tuning.',
        },
      ],
    },
    {
      id: 'chrome-storage',
      chapter: '02',
      company: 'Google',
      companyMark: 'google',
      title: 'Engineering Manager, Storage',
      period: '2022 – 2024',
      location: 'San Francisco, CA',
      scopeBadge: 'Chrome Core Web Storage',
      summary:
        'Led Chrome’s core web storage platform — modernizing client-side persistence, shipping high-performance browser file storage, and safely retiring legacy database engines used across billions of sessions.',
      highlights: [
        {
          label: 'Origin Private File System & Storage',
          detail:
            'Enabled complex desktop-class web applications (Photoshop, VS Code, SQLite WASM) to achieve fast, sandboxed local storage inside Chrome.',
        },
        {
          label: 'WebSQL Deprecation',
          detail:
            'Planned and executed the multi-year retirement of legacy WebSQL, reducing browser security attack surface while guiding enterprise migrations.',
        },
      ],
    },
    {
      id: 'appdirect',
      chapter: '03',
      company: 'AppDirect',
      companyMark: 'appdirect',
      title: 'Senior Engineering Manager, Billing',
      period: '2018 – 2022',
      location: 'Montréal, QC',
      scopeBadge: 'Enterprise Cloud Billing',
      summary:
        'Led engineering teams building AppDirect’s core recurring billing and invoicing engine — processing high-volume subscription commerce for global telecom and enterprise cloud marketplaces.',
      highlights: [
        {
          label: 'Billing & Ledger Reliability',
          detail:
            'Owned multi-currency rating, invoicing pipelines, and settlement accuracy across millions of active enterprise subscriptions.',
        },
        {
          label: 'Organization Growth',
          detail:
            'Built and mentored multi-team engineering groups in Montréal through rapid platform modernization.',
        },
      ],
    },
    {
      id: 'boostmi',
      chapter: '04',
      company: 'boostmi',
      companyMark: 'boostmi',
      title: 'Co-Founder & CTO',
      period: '2015 – 2018',
      location: 'Montréal, QC',
      scopeBadge: 'Co-Founder · Mobile + Dispatch + Hardware',
      summary:
        'Co-founded a digital roadside assistance platform and connected-hardware company — owning the entire technical stack from real-time dispatch APIs and mobile apps to embedded jump-starter diagnostics.',
      highlights: [
        {
          label: 'Real-Time Dispatch Platform',
          detail:
            'Built live GPS routing, driver matching, and automated insurance partner workflows from scratch across Canada.',
        },
        {
          label: 'From Zero to Scale',
          detail:
            'Hired the founding engineering team and guided product architecture through major automotive and insurance partnerships.',
        },
      ],
    },
    {
      id: 'eaton',
      chapter: '05',
      company: 'EATON · CYME',
      companyMark: 'eaton',
      title: 'Software Engineer',
      period: '2014 – 2015',
      location: 'Saint-Bruno, QC',
      scopeBadge: 'Power Grid Simulation',
      summary:
        'Engineered electrical distribution analysis software for Eaton’s CYME division — building high-density modeling interfaces used by utility engineers to simulate load flow, fault analysis, and grid resilience.',
      highlights: [
        {
          label: 'Mission-Critical Precision',
          detail:
            'Developed simulation tooling where numerical correctness and clarity directly supported real-world power distribution grids.',
        },
      ],
    },
  ];

  private readonly flagshipApps: FlagshipAppCard[] = [
    {
      id: 'cartoweather',
      group: 'public',
      name: 'CartoWeather',
      route: '/apps/cartoweather',
      statusLabel: 'Live · 9 platforms',
      statusTone: 'emerald',
      categoryLabel: 'Public App',
      shortDescription:
        'Live global weather across 153,000+ cities, climate history back to 1940, and burn-in-safe OLED screensavers for TVs and Macs.',
      fullDescription:
        'Live global weather across 153,000+ cities, a Time Machine back to 1940 (ERA5 & NOAA), climate normals & trip odds, and burn-in-safe OLED screensavers for living-room TVs and Macs.',
      imageSrc: '/images/redesign/cartoweather-mac-saver.jpg',
      imageAlt: 'CartoWeather displayed on dual Apple Studio Display and vertical portrait screensaver',
      imageWidth: 1160,
      imageHeight: 647,
      domainLabel: 'cartoweather.com',
      externalUrl: 'https://cartoweather.com',
      externalLabel: 'cartoweather.com ↗',
      metaLeftLabel: 'Platforms',
      metaLeftValue: 'Web · Apple · Android · TV',
      metaRightLabel: 'Latest Feature',
      metaRightValue: 'OLED TV & macOS .saver',
      ctaLabel: 'Explore showcase →',
    },
    {
      id: 'phare',
      group: 'public',
      name: 'Phare',
      route: '/apps/phare',
      statusLabel: 'Self-Hosted · 6 Ops Tools in 1',
      statusTone: 'emerald',
      categoryLabel: 'Control Center',
      shortDescription:
        'The self-hosted control center I built to run all my apps — watching uptime, servers, backups, email, and releases, with native iPhone and Watch alerts.',
      fullDescription:
        'I got tired of juggling six dashboards just to keep my apps running. Phare brings uptime checks, logs, live server health, encrypted MySQL backups, email, and releases into one self-hosted control center — with native iPhone, Apple Watch, and Android apps.',
      imageSrc: '/images/redesign/phare-control-studio.jpg',
      imageAlt: 'Phare Control Center displayed on a studio monitor alongside iPhone Live Activity and Apple Watch status views',
      imageWidth: 1160,
      imageHeight: 647,
      imageSurfaceBg: '#040a14',
      domainLabel: 'phare.dev',
      externalUrl: 'https://phare.dev',
      externalLabel: 'phare.dev ↗',
      metaLeftLabel: 'Clients & Agent',
      metaLeftValue: 'Web · iOS · Watch · Android · Rust',
      metaRightLabel: 'Security Model',
      metaRightValue: 'Zero Open Ports · Outbound HTTPS',
      ctaLabel: 'Explore showcase →',
    },
    {
      id: 'lisette',
      group: 'public',
      name: 'Lisette Lists',
      route: '/apps/lisette',
      statusLabel: 'Invite Beta · Bilingual EN/FR',
      statusTone: 'emerald',
      categoryLabel: 'Public App',
      shortDescription:
        'A calm, ad-free shared family grocery list that auto-sorts English and French items into 23 store aisles — completely offline.',
      fullDescription:
        'Shared family grocery lists in English and French that sort directly on your phone into 23 store aisles. Instant even when cell signal drops in the supermarket basement — zero ads, ever.',
      imageSrc: '/images/redesign/lisette-lists-studio.jpg',
      imageAlt: 'Lisette Lists grocery app shown on a titanium iPhone and Apple Watch over sunlit stone',
      imageWidth: 1160,
      imageHeight: 647,
      imageSurfaceBg: '#EAECE6',
      domainLabel: 'lisette.app · Invite beta',
      externalUrl: 'https://lisette.app',
      externalLabel: 'lisette.app ↗',
      metaLeftLabel: 'Languages',
      metaLeftValue: 'English & French (incl. slang)',
      metaRightLabel: 'Platforms',
      metaRightValue: 'Web · iOS · Watch · Android',
      ctaLabel: 'Try live demo →',
    },
    {
      id: 'webai',
      group: 'public',
      name: 'WebAI Studio',
      route: '/apps/web-ai-studio',
      statusLabel: 'Live · 10 Built-In AI Playgrounds',
      statusTone: 'emerald',
      categoryLabel: 'Public App',
      shortDescription:
        'A free browser studio to chat with on-device Gemini Nano, test all 10 Chrome Built-In AI APIs, run spreadsheet evals, and benchmark consumer hardware.',
      fullDescription:
        'Experience on-device Gemini Nano directly in Chrome — chat, translate, test all 10 Built-In AI APIs with copy-ready code, run spreadsheet evals, and analyze consumer hardware benchmarks.',
      imageSrc: '/images/redesign/webai-studio-live.jpg',
      imageAlt: 'Live interface of WebAI Studio showing Chat, 10 Built-In AI Playgrounds, Evals, and Benchmarks',
      imageWidth: 1160,
      imageHeight: 837,
      imageSurfaceBg: '#121212',
      imageObjectTop: true,
      domainLabel: 'web-ai.studio · Free & Open',
      externalUrl: 'https://web-ai.studio',
      externalLabel: 'web-ai.studio ↗',
      metaLeftLabel: 'Playgrounds',
      metaLeftValue: '10 Browser AI APIs + Code',
      metaRightLabel: 'Benchmarks',
      metaRightValue: 'Evals · Cortex · Hardware',
      ctaLabel: 'Explore showcase →',
    },
    {
      id: 'noel',
      group: 'private',
      name: 'Noel',
      route: '/apps/noel',
      statusLabel: 'Private · 7 Platforms (incl. Watch)',
      statusTone: 'amber',
      categoryLabel: 'Personal OS',
      shortDescription:
        'My private, multi-platform AI workspace across Mac, Web, iPhone, Apple Watch, Android, and Chrome — dictate voice memos on my wrist and dispatch coding agents to open PRs.',
      fullDescription:
        'My private multi-platform AI workspace. Capture voice memos on Apple Watch or iPhone, transcribe locally with Chrome Built-In AI, dispatch coding agents from your wrist, follow runs in Dynamic Island, and review ready PRs.',
      imageSrc: '/images/redesign/noel-multiplatform-studio.jpg',
      imageAlt: 'Noel running across a MacBook Pro, titanium iPhone Live Activity, and Apple Watch Ultra voice capture',
      imageWidth: 1440,
      imageHeight: 803,
      domainLabel: 'Not public · Private workspace',
      metaLeftLabel: 'Platforms',
      metaLeftValue: 'Watch · iOS · Mac · Web · Android',
      metaRightLabel: 'Workflow',
      metaRightValue: 'Voice capture → Live Agent → PR',
      ctaLabel: 'How it works →',
    },
  ];

  private readonly webAiApis: WebAiApiDemo[] = [
    {
      id: 'prompt',
      name: 'Prompt API',
      desc: 'Direct access to Chrome’s on-device Gemini Nano for open-ended reasoning, structured JSON output, and multimodal text, image, or audio prompts.',
      input: 'Give me 3 focused weekend project ideas using Chrome Built-In AI APIs.',
      output:
        '1. Offline Meeting Summarizer — drop transcripts in and get local action items.\n2. Bilingual Email Proofreader — fix grammar in EN/FR without sending text to a server.\n3. Local Tab Organizer — classify open tabs into clean JSON groups using responseConstraint.',
      code: `const status = await LanguageModel.availability();\nif (status !== "unavailable") {\n  const session = await LanguageModel.create({\n    initialPrompts: [{ role: "system", content: "Be concise." }]\n  });\n  const reply = await session.prompt("Give me 3 Web AI project ideas.");\n}`,
    },
    {
      id: 'summarizer',
      name: 'Summarizer API',
      desc: 'Distills long articles, docs, or comments into key points, TL;DRs, or headlines locally on the user’s machine.',
      input: 'Summarize the main differences between Angular and React in 3 short bullets.',
      output:
        '• Architecture: Angular ships a full batteries-included framework; React is a focused UI library.\n• Language & Tooling: Angular is TypeScript-first with built-in DI and routing; React pairs with ecosystem choices.\n• State & Updates: Both support fine-grained reactive primitives and modern SSR.',
      code: `const summarizer = await Summarizer.create({\n  type: "key-points",\n  format: "markdown",\n  length: "short"\n});\nconst summary = await summarizer.summarize(articleText);`,
    },
    {
      id: 'writer',
      name: 'Writer API',
      desc: 'Drafts new emails, release notes, or replies from a short task prompt with configurable tone, format, and length.',
      input: 'Draft a short beta invite note for a calm, ad-free family grocery app.',
      output:
        'You’re invited to try Lisette Lists — a shared family grocery list that sorts items by aisle in English and French, works offline in the store, and stays 100% ad-free.',
      code: `const writer = await Writer.create({\n  tone: "neutral",\n  format: "plain-text",\n  length: "short"\n});\nconst draft = await writer.write("Invite note for a family grocery app");`,
    },
    {
      id: 'rewriter',
      name: 'Rewriter API',
      desc: 'Rephrases existing user text to adjust tone, tighten clarity, or shorten paragraphs without leaving the browser.',
      input:
        'Make more concise: "In order to ensure that our model runs effectively without utilizing external cloud resources, everything executes locally."',
      output: 'Everything runs locally on your device — no external cloud calls needed.',
      code: `const rewriter = await Rewriter.create({\n  tone: "more-formal",\n  length: "shorter"\n});\nconst refined = await rewriter.rewrite(sourceDraft);`,
    },
    {
      id: 'translator',
      name: 'Translator API',
      desc: 'Translates text between language pairs on-device with streaming support and zero per-character cloud fees.',
      input: 'Translate "Hello, how are you?" from English into French.',
      output: '« Bonjour, comment allez-vous ? »',
      code: `const availability = await Translator.availability({\n  sourceLanguage: "en",\n  targetLanguage: "fr"\n});\nconst translator = await Translator.create({ sourceLanguage: "en", targetLanguage: "fr" });\nconst fr = await translator.translate("Hello, how are you?");`,
    },
    {
      id: 'detector',
      name: 'Language Detector API',
      desc: 'Identifies the language of user text locally and returns ranked BCP-47 language codes with confidence scores.',
      input: 'Detect language of: "Crème 35% et baguette fraîche pour ce soir."',
      output: '1. fr (French) — 0.99 confidence\n2. en (English) — 0.004 confidence',
      code: `const detector = await LanguageDetector.create();\nconst results = await detector.detect("Crème 35% et baguette fraîche");\nconsole.log(results[0].detectedLanguage, results[0].confidence);`,
    },
    {
      id: 'proofreader',
      name: 'Proofreader API',
      desc: 'Corrects spelling and grammar locally with optional structured error labels and plain-language explanations.',
      input: 'Proofread: "Their going to ship the new web feature tomorow morning."',
      output:
        'Corrected: "They’re going to ship the new web feature tomorrow morning."\n• Their → They’re (grammar)\n• tomorow → tomorrow (spelling)',
      code: `const proofreader = await Proofreader.create({\n  expectedInputLanguages: ["en"]\n});\nconst result = await proofreader.proofread(userText);`,
    },
    {
      id: 'embedder',
      name: 'Semantic Embedder API',
      desc: 'Computes dense vector representations right in the browser for local semantic search, clustering, and private RAG.',
      input: 'Embed query: "burn-in safe OLED weather screensaver"',
      output:
        'Local embedding vector generated for semantic search and cosine-similarity ranking — entirely on-device.',
      code: `// Experimental playground in WebAI Studio\nconst vector = await embedder.embed("burn-in safe OLED weather screensaver");\nconst score = cosineSimilarity(vector, docVector);`,
    },
    {
      id: 'decisions',
      name: 'Decisions API',
      desc: 'Structured yes/no classification, multiple-choice routing, and calibrated rubric scoring backed by constrained decoding.',
      input: 'Classify grocery item "PQ" into [Produce, Bakery, Dairy, Household]:',
      output: 'Decision: "Household" (validated against JSON enum constraint)',
      code: `const session = await LanguageModel.create();\nconst category = await session.prompt("Classify: PQ", {\n  responseConstraint: {\n    type: "string",\n    enum: ["Produce", "Bakery", "Dairy", "Household"]\n  }\n});`,
    },
    {
      id: 'speech',
      name: 'Web Speech API',
      desc: 'Pairs browser speech recognition and synthesis with on-device Gemini Nano for private voice-driven web workflows.',
      input: 'Mic transcript → "Summarize my last 3 commits for the team standup"',
      output: 'Browser speech transcript piped directly into Summarizer.create() for a concise local summary.',
      code: `const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;\nconst recognition = new SpeechRecognition();\nrecognition.onresult = async (e) => {\n  const text = e.results[0][0].transcript;\n  const reply = await session.prompt(text);\n};`,
    },
  ];

  private readonly webAiEvalRows: WebAiEvalRow[] = [
    {
      prompt: 'Extract JSON {city, tempC} from "Montréal -4°C snow"',
      api: 'Prompt API',
      expected: '{"city":"Montréal","tempC":-4}',
    },
    { prompt: 'Translate "Lait 2%" (fr → en)', api: 'Translator API', expected: '"2% Milk"' },
    {
      prompt: 'Summarize 420-word PR diff into 2 key points',
      api: 'Summarizer API',
      expected: '2 concise bullets ≤ 180 chars',
    },
    {
      prompt: 'Proofread "We ships on-device AI tomorow"',
      api: 'Proofreader API',
      expected: '"We ship on-device AI tomorrow"',
    },
  ];

  private readonly noelSteps: NoelStep[] = [
    {
      step: 1,
      shortTag: '01 · Apple Watch',
      shortLabel: 'Record on Wrist',
      tag: '01 · Apple Watch',
      title: 'Press the Action button and speak — even without your phone.',
      body: 'Noel runs a standalone watchOS app with offline queueing. Capturing a voice memo over Wi-Fi, LTE, or offline takes one press on your wrist and syncs the moment you reconnect.',
    },
    {
      step: 2,
      shortTag: '02 · Built-In AI',
      shortLabel: 'Transcribe Locally',
      tag: '02 · On-Device Built-In AI',
      title: 'Transcribed and titled right in your browser.',
      body: 'Voice memos are transcribed locally with Web Speech and Chrome’s on-device Gemini Nano, then auto-titled with the Summarizer API and filed into the right project — private and free.',
    },
    {
      step: 3,
      shortTag: '03 · Watch & iPhone',
      shortLabel: 'Dispatch & Steer',
      tag: '03 · Watch & iPhone',
      title: 'Dispatch from your wrist. Steer live from your phone.',
      body: 'One tap sends the task to an online Mac runner. Dynamic Island tracks elapsed time while the live chat lets you read progress and send follow-up instructions mid-run.',
    },
    {
      step: 4,
      shortTag: '04 · macOS',
      shortLabel: 'Open & Merge PR',
      tag: '04 · macOS Runner',
      title: 'Isolated branch, verified tests, ready Pull Request.',
      body: 'The Mac creates an isolated git worktree, loads your coding standards, runs tests, and opens PR #42. Merging automatically marks the task done across every device.',
    },
  ];

  private readonly askNoelIntents: AskNoelIntent[] = [
    {
      id: 'remember',
      label: 'Remember',
      input: 'Alex is allergic to peanuts',
      chip: 'REMEMBER',
      chipBg: 'rgba(229,154,61,0.18)',
      chipFg: '#F5B041',
      title: 'Saves a private memory locally',
      body: 'Detects a personal fact and stores it in your encrypted memory list on Enter — zero external AI calls.',
    },
    {
      id: 'ask',
      label: 'Ask',
      input: 'What is the cabin wifi?',
      chip: 'ASK',
      chipBg: 'rgba(143,184,222,0.18)',
      chipFg: '#8FB8DE',
      title: 'Answers only from your own notes — never guesses',
      body: '“PineRidge-5G (password masked ••••••••)” — cited from Cabin Notes. If nothing matches, Ask Noel says so.',
    },
    {
      id: 'do',
      label: 'Do',
      input: 'Label my last note Japan 2027',
      chip: 'DO',
      chipBg: 'rgba(52,199,123,0.18)',
      chipFg: '#34C77B',
      title: 'Confirms before changing anything',
      body: 'Shows the exact proposed edit (“Add label Japan 2027 to Travel checklist”) and waits for Enter.',
    },
  ];

  private readonly cwNormalCities: CwNormalCity[] = [
    {
      key: 'sanramon',
      name: 'San Ramon',
      seed: 0,
      headline: 'Today’s high is 1° below normal for December 6.',
      recCold: -2,
      recColdYr: 2013,
      normLow: 6,
      normHigh: 15,
      recHot: 20,
      recHotYr: 2014,
      todayHigh: 13,
      dateLabel: 'December 6',
    },
    {
      key: 'montreal',
      name: 'Montréal',
      seed: 1.7,
      headline: 'Today’s high is 3° above normal for December 6.',
      recCold: -24,
      recColdYr: 1989,
      normLow: -7,
      normHigh: 0,
      recHot: 13,
      recHotYr: 2001,
      todayHigh: 3,
      dateLabel: 'December 6',
    },
    {
      key: 'miami',
      name: 'Miami',
      seed: 3.1,
      headline: 'Today’s high is 2° above normal for December 6.',
      recCold: 6,
      recColdYr: 1962,
      normLow: 18,
      normHigh: 25,
      recHot: 31,
      recHotYr: 1978,
      todayHigh: 27,
      dateLabel: 'December 6',
    },
    {
      key: 'paris',
      name: 'Paris',
      seed: 4.5,
      headline: 'Today’s high is 1° above normal for December 6.',
      recCold: -10,
      recColdYr: 1980,
      normLow: 3,
      normHigh: 8,
      recHot: 16,
      recHotYr: 1953,
      todayHigh: 9,
      dateLabel: 'December 6',
    },
  ];

  private readonly phareIncidentSteps: PhareIncidentStep[] = [
    {
      id: 'detect',
      stepNumber: 1,
      time: '03:14',
      tabLabel: '1. Catch it',
      kicker: '03:14:02 · STEP 1 OF 4',
      title: 'Caught before anyone notices.',
      body: 'An uptime check spots payments-api returning errors while the 5-second host agent catches a sudden CPU spike on the server. Both show up together right away.',
      tags: [
        { label: 'HTTP 503', tone: 'red' },
        { label: 'CPU 94%', tone: 'amber' },
      ],
    },
    {
      id: 'trace',
      stepNumber: 2,
      time: '03:14',
      tabLabel: '2. Find why',
      kicker: '03:14:03 · STEP 2 OF 4',
      title: 'One trail points straight to the bad deploy.',
      body: 'Instead of digging through three dashboards, Phare follows one request from the iPhone app through payments-api and highlights v2.4.1, shipped 12 minutes ago.',
      tags: [
        { label: '3 connected hops', tone: 'teal' },
        { label: 'payments-api v2.4.1', tone: 'blue' },
      ],
    },
    {
      id: 'page',
      stepNumber: 3,
      time: '03:14',
      tabLabel: '3. Wake me',
      kicker: '03:14:04 · STEP 3 OF 4',
      title: 'On my Lock Screen. Quiet for everything else.',
      body: 'Real outages light up a live card on my iPhone Lock Screen, Apple Watch, and Android phone. Staging noise stays silent so I actually trust the alert.',
      tags: [
        { label: 'iPhone Live Activity', tone: 'violet' },
        { label: 'Apple Watch', tone: 'amber' },
      ],
    },
    {
      id: 'recover',
      stepNumber: 4,
      time: '03:16',
      tabLabel: '4. Auto-clear',
      kicker: '03:16:16 · STEP 4 OF 4',
      title: 'When it recovers, it cleans up after itself.',
      body: 'Two minutes later, the server is healthy again. Phare replaces the red alert with a green confirmation and dismisses the Lock Screen card on its own.',
      tags: [
        { label: 'Back online in 2m 14s', tone: 'green' },
        { label: 'Auto-clears in 15m', tone: 'neutral' },
      ],
    },
  ];

  private readonly phareAlertRules: PhareAlertRule[] = [
    {
      priority: 1,
      name: 'Staging went quiet',
      condition: 'monitor:staging-*:silent',
      actionLabel: 'Stay silent',
      actionTone: 'teal',
      sources: ['PUSH_MONITOR'],
      pattern: 'monitor:staging-*:silent',
      minSeverity: 'INFO',
      channels: [],
      continueMatching: false,
    },
    {
      priority: 2,
      name: 'Critical production outage',
      condition: 'Production checks · Critical',
      actionLabel: 'Wake phone & watch',
      actionTone: 'red',
      sources: ['HEALTH_CHECK', 'PUSH_MONITOR'],
      pattern: '**',
      minSeverity: 'CRITICAL',
      channels: ['iPhone Live Activity', 'Apple Watch', 'Android'],
      continueMatching: false,
    },
    {
      priority: 3,
      name: 'Backups & email health',
      condition: 'MySQL backups or SES alerts',
      actionLabel: 'Post to Ops chat',
      actionTone: 'amber',
      sources: ['MYSQL_BACKUP', 'EMAIL_REPUTATION'],
      pattern: '**',
      minSeverity: 'WARNING',
      channels: ['Telegram #ops'],
      continueMatching: false,
    },
    {
      priority: 4,
      name: 'Everything else',
      condition: 'Lower-priority warnings',
      actionLabel: 'Calm summary',
      actionTone: 'green',
      sources: [],
      pattern: '**',
      minSeverity: 'INFO',
      channels: ['Browser Push', 'Email'],
      continueMatching: false,
    },
  ];

  private readonly phareAlertScenarios: PhareAlertScenario[] = [
    {
      id: 'prod-outage',
      label: 'Production is down',
      source: 'HEALTH_CHECK',
      conditionKey: 'health:api.cartoweather.com:down',
      severity: 'CRITICAL',
      serviceLabel: 'api.cartoweather.com',
      statusCode: 'DOWN · 503',
      summary: 'Lights up a live card on my iPhone Lock Screen, Apple Watch, and Android phone immediately.',
      recoverySummary: 'Back online. Phare turns the card green and clears it on its own 15 minutes later.',
    },
    {
      id: 'staging-silent',
      label: 'Staging went quiet',
      source: 'PUSH_MONITOR',
      conditionKey: 'monitor:staging-worker:silent',
      severity: 'CRITICAL',
      serviceLabel: 'staging-worker',
      statusCode: 'MUTED',
      summary: 'Caught by Rule #1 first. Logged quietly inside Phare — screen stays dark, zero wakeups.',
      recoverySummary: 'Staging came back on its own. Because it was muted, my phone never buzzed once.',
    },
    {
      id: 'mysql-backup',
      label: 'MySQL backup failed',
      source: 'MYSQL_BACKUP',
      conditionKey: 'mysql:primary:failed',
      severity: 'ERROR',
      serviceLabel: 'mysql-primary backup',
      statusCode: 'BACKUP ERR',
      summary: 'Skips the phone wake-up rules and sends a clean alert straight to Telegram #ops.',
      recoverySummary: 'Encrypted backup retry finished cleanly and resolved the thread in Telegram #ops.',
    },
    {
      id: 'api-warning',
      label: 'Queue backed up',
      source: 'API',
      conditionKey: 'billing:webhook-backlog',
      severity: 'WARNING',
      serviceLabel: 'billing queue',
      statusCode: 'SLOW',
      summary: 'Too minor to wake anyone up. Lands calmly in Browser Push and Team Email for morning review.',
      recoverySummary: 'Queue drained back to normal and cleared itself automatically.',
    },
  ];

  private readonly projects: Project[] = [
    {
      name: 'Built-In AI Web APIs',
      description: 'Standardizing browser APIs for on-device inference.',
      url: 'https://developer.chrome.com/docs/ai/built-in',
      iconClass: 'bi bi-command',
      tags: ['Web AI', 'Chrome', 'API Design'],
      role: 'Chrome AI Platform Lead',
      stat: '1B+ Users',
      challenge: 'Running LLMs in a browser requires careful memory, model delivery, and hardware orchestration.',
      solution:
        'Shipped standardized Built-In AI APIs powered by Gemini Nano and hybrid inference architectures directly inside Chrome.',
    },
    {
      name: 'WebNN API',
      description: 'Hardware acceleration for neural networks on the web.',
      url: 'https://www.w3.org/TR/webnn/',
      iconClass: 'bi bi-lightning-charge',
      tags: ['Web AI', 'W3C', 'Hardware'],
      role: 'Chrome AI Platform Lead',
      stat: 'W3C Standard',
      challenge: 'JavaScript ML workloads need portable access to client GPUs, NPUs, and CPUs.',
      solution: 'Championing native-speed browser ML inference through the Web Neural Network API.',
    },
    {
      name: 'WebAI Studio',
      description: 'A free studio to chat with Gemini Nano, test all 10 Built-In AI APIs, and run local evals.',
      url: 'https://web-ai.studio/',
      iconClass: 'bi bi-palette',
      tags: ['Web App', 'Angular', 'Web AI'],
      role: 'Creator',
      stat: 'Live',
      challenge: 'Developers need an instant way to test on-device browser AI without setup overhead.',
      solution: 'Built a free browser studio with 10 API playgrounds, copy-ready JS snippets, and spreadsheet evals.',
    },
    {
      name: 'Phare',
      description:
        'Self-hosted control center for logs, 5-second Rust host telemetry, encrypted MySQL backups, transactional email, and multi-platform release artifacts.',
      url: 'https://phare.dev',
      iconClass: 'bi bi-broadcast',
      tags: ['Cloud Ops', 'Rust', 'SwiftUI', 'Kotlin', 'Pristine-TS'],
      role: 'Creator',
      stat: 'Self-Hosted',
      challenge:
        'Running web, mobile, and TV apps meant stitching together six separate tools for uptime, logs, host metrics, backups, email, and releases.',
      solution:
        'Built one self-hosted control center with a 5-second Rust telemetry agent, zero-disk AES-256-GCM MySQL backup workers, and native iOS, Watch, and Android apps with Live Activities.',
    },
    {
      name: 'Pristine-TS',
      description: 'A lightweight, modular, and extensible framework for NodeJS.',
      url: 'https://github.com/magieno/pristine-ts',
      iconClass: 'bi bi-shield-check',
      tags: ['Open Source', 'NodeJS', 'Framework'],
      role: 'Creator',
      stat: 'Open Source',
      challenge: 'Building clean, strongly typed NodeJS backends without heavy framework lock-in.',
      solution: 'Created an opinionated TypeScript backend framework focused on modularity and explicit contracts.',
    },
    {
      name: 'TSyringe (Maintainer)',
      description: 'A lightweight dependency injection container for TypeScript.',
      url: 'https://github.com/microsoft/tsyringe',
      iconClass: 'bi bi-code',
      tags: ['Open Source', 'TypeScript', 'DI'],
      role: 'Maintainer',
      stat: '4M+ Downloads/mo',
      challenge: 'TypeScript developers needed a lightweight DI container without runtime boilerplate.',
      solution: 'Maintained Microsoft’s minimal decorator-based TypeScript dependency injection container.',
    },
  ];

  private readonly education: Education[] = [
    {
      institution: 'École Polytechnique de Montréal',
      degree: 'B.Eng.',
      major: 'Software Engineering',
      graduationYear: '2014',
      location: 'Montréal, QC',
    },
    {
      institution: 'Champlain College Saint-Lambert',
      degree: 'DEC',
      major: 'Pure & Applied Sciences',
      graduationYear: '2009',
      location: 'Saint-Lambert, QC',
    },
  ];

  private readonly homePageContent: HomePageContent = {
    typedTextFull: 'Building the Intelligent Web.',
    featuredProjects: this.projects.slice(0, 3),
    projects: this.projects,
    jobs: this.careerRoles.slice(0, 2).map((role) => ({
      company: role.company,
      role: role.title,
      period: role.period,
      location: role.location,
      desc: role.summary,
      impact: role.highlights.map((h) => `${h.label}: ${h.detail}`),
    })),
    education: this.education,
  };

  private readonly aboutMeContent: AboutMeContent = {
    title: 'Career',
  };

  getChromeAiLayer(id: ChromeAiLayerId): ChromeAiLayer {
    return this.chromeAiLayers[id];
  }

  getCareerRoles(): CareerRole[] {
    return this.careerRoles;
  }

  getFlagshipApps(): FlagshipAppCard[] {
    return this.flagshipApps;
  }

  getEducation(): Education[] {
    return this.education;
  }

  getWebAiApis(): WebAiApiDemo[] {
    return this.webAiApis;
  }

  getWebAiEvalRows(): WebAiEvalRow[] {
    return this.webAiEvalRows;
  }

  getNoelSteps(): NoelStep[] {
    return this.noelSteps;
  }

  getAskNoelIntents(): AskNoelIntent[] {
    return this.askNoelIntents;
  }

  getCwNormalCities(): CwNormalCity[] {
    return this.cwNormalCities;
  }

  getPhareIncidentSteps(): PhareIncidentStep[] {
    return this.phareIncidentSteps;
  }

  getPhareAlertRules(): PhareAlertRule[] {
    return this.phareAlertRules;
  }

  getPhareAlertScenarios(): PhareAlertScenario[] {
    return this.phareAlertScenarios;
  }

  getHomePageContent(): HomePageContent {
    return this.homePageContent;
  }

  getProjects(): Project[] {
    return this.projects;
  }

  getAboutMeContent(): AboutMeContent {
    return this.aboutMeContent;
  }
}
