export const email = "achyuth.web3@gmail.com";
export const nav = [
  ["/", "Home"],
  ["/about", "About"],
  ["/projects", "Projects"],
  ["/skills", "Capabilities"],
  ["/experience", "Journey"],
  ["/contact", "Contact"],
];
export type Project = {
  slug: string;
  name: string;
  number: string;
  category: string;
  color: string;
  tagline: string;
  intro: string;
  status: string;
  stack: string[];
  repo: string;
  demo: string;
  problem: string;
  concept: string;
  features: string[];
  architecture: string[];
  challenge: string;
  takeaway: string;
  boundary: string;
  cover: [string, string];
  question: string;
  // Only for projects the default "how this was built" text does not describe.
  built?: { title: string; body: string };
};
export const projects: Project[] = [
  {
    slug: "callcoach",
    name: "CallCoach",
    number: "01",
    category: "AI / Voice",
    color: "#f0b267",
    tagline: "Say it out loud. Before it counts.",
    intro:
      "Spoken interview practice with an AI interviewer that asks follow-up questions and scores the answers.",
    status: "Working app + guest demo",
    stack: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "WebSocket",
      "Gemini API",
      "Tailwind CSS",
      "Three.js",
      "JUnit",
      "Vitest",
    ],
    repo: "https://github.com/Achyuth777/CallCoach",
    demo: "https://call-coach-v1.vercel.app",
    problem:
      "Reading a list of interview questions is the easy part. Answering out loud, to someone who then asks why, is harder.",
    concept:
      "Pick an interview type, a role and an interviewer, then answer by voice or typing. The interviewer follows up on what you said, and the report quotes your own words back to you.",
    features: [
      "Live WebSocket sessions for technical, HR, behavioural and system design interviews.",
      "Gemini plays the interviewer, then scores the transcript.",
      "Transcripts and reports saved in PostgreSQL to review afterwards.",
      "85 JUnit and Vitest test files across the React frontend and Spring Boot API.",
    ],
    architecture: [
      "React + Three.js / interview room and reports",
      "Spring Boot / REST API and live WebSocket session",
      "Gemini API / interviewer replies and scoring",
      "PostgreSQL / accounts, transcripts and reports",
    ],
    challenge:
      "Sign-in failed on iPhones and in Safari. The site and the API were on different domains, so those browsers blocked the login cookie. Routing API calls through Vercel, on the site’s own address, fixed it.",
    takeaway:
      "A login that works in Chrome can still fail on a phone. Where a cookie comes from is part of the design, and so is testing on the devices people use.",
    boundary:
      "Voice needs Chrome or Edge on a computer; typing works in any desktop browser. The free server can take a minute to wake. Scores are practice feedback, not hiring decisions.",
    cover: ["Practice that", "answers back."],
    question: "Did you really say that?",
  },
  {
    slug: "potluck-pledge",
    name: "Potluck Pledge",
    number: "02",
    category: "AWS / Serverless",
    color: "#ffcf7a",
    tagline: "One shared list. A full item stays full.",
    intro:
      "A shared potluck list where guests claim dishes from one link and hosts see what is still missing.",
    status: "Team hackathon project on AWS",
    stack: [
      "React",
      "TypeScript",
      "Node.js",
      "AWS Lambda",
      "API Gateway",
      "DynamoDB",
      "Amplify",
      "AWS SAM",
      "Vitest",
    ],
    repo: "https://github.com/Achyuth777/potluck-pledge",
    demo: "https://potluck-pledge.amplify.app",
    problem:
      "Potlucks get planned in a group chat. Three people promise cake, nobody brings plates, and the host scrolls back the night before to work out what is missing.",
    concept:
      "One board, split into what is still needed and what is covered. Guests open the link, type a name and claim a spot, with no account or app.",
    features: [
      "Guests claim or release a dish from one shared link.",
      "A full item refuses new claims, even when two phones tap together.",
      "Hosts see how many spots are covered and who is bringing what.",
      "Sharing by WhatsApp, link or QR code, with a board that refreshes every 5 seconds.",
    ],
    architecture: [
      "React on Amplify / host board and guest page",
      "API Gateway / public HTTPS routes",
      "Lambda (Node.js) / input checks, claims and releases",
      "DynamoDB / events, items and claims in one table",
    ],
    challenge:
      "Two guests can tap the last spot at the same moment. Each claim is one DynamoDB transaction that only goes through while there is room, so one guest gets the spot and the other is told it is full. A test sends 8 claims for one spot at once and expects a single winner.",
    takeaway:
      "Greying out a button is not a rule. The limit has to sit where the data is saved, and losing a race is a normal answer, not a server error.",
    boundary:
      "A hackathon build with no account login: anyone with the private host link can edit that list.",
    cover: ["One spot.", "One claim."],
    question: "Who gets the last spot?",
    built: {
      title: "Built by a team of four.",
      body: "We made this for WeMakeDevs Winter Hacks, an AWS hackathon, and I ran every AWS deploy. AI coding tools accelerated implementation. The write-up in the repository names the team and lists what each tool did.",
    },
  },
  {
    slug: "treasuryflow",
    name: "TreasuryFlow",
    number: "03",
    category: "Fintech",
    color: "#e8ab77",
    tagline: "Every payment needs a paper trail.",
    intro:
      "Exploring programmable payments, approval policies and recoverable settlement.",
    status: "Local-chain project + browser simulation",
    stack: [
      "React",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Solidity",
      "ethers.js",
      "Ganache",
      "Docker",
      "Cloudflare D1 / R2",
    ],
    repo: "https://github.com/Achyuth777/treasuryflow",
    demo: "https://treasuryflows.vercel.app",
    problem:
      "A payment request, its approval and its ledger entry can drift apart. Retrying an interrupted workflow should never create a second payment.",
    concept:
      "Model the complete lifecycle: request, authorize, settle and reconcile. Make policy and recovery explicit rather than treating settlement as a single button.",
    features: [
      "Idempotent requests and threshold-based approval policies.",
      "Local Solidity settlement with due-date checks and daily limits.",
      "Reconciliation against chain events for interrupted settlements.",
      "A separate hosted company workspace with roles, invoices, manual payment records and audit history.",
    ],
    architecture: [
      "React / request and approval interface",
      "Spring Boot / workflow and idempotency",
      "PostgreSQL / application ledger",
      "Solidity + Ganache / local settlement",
    ],
    challenge:
      "A transaction may settle before the application records its result. Event-based reconciliation restores the ledger without blindly paying again.",
    takeaway:
      "Financial software needs explicit state transitions and recovery paths. Correctness includes what happens after a partial failure.",
    boundary:
      "Educational local EVM system. The linked browser demo simulates payments. The separate company workspace records payments made elsewhere. No real funds are moved.",
    cover: ["Trust is a", "process."],
    question: "Who can authorize a payment?",
  },
  {
    slug: "supplylens",
    name: "SupplyLens",
    number: "04",
    category: "Product systems",
    color: "#b8c9a0",
    tagline: "See the shortage. Before it happens.",
    intro:
      "Connecting demand, inventory and purchasing decisions in one supply-chain workspace.",
    status: "Database-backed MVP",
    stack: [
      "React",
      "TypeScript",
      "Vinext",
      "Next.js",
      "Tailwind CSS",
      "Drizzle ORM",
      "Recharts",
      "Cloudflare Workers",
      "D1",
      "Zod",
    ],
    repo: "https://github.com/Achyuth777/SupplyLens",
    demo: "https://supplylens-intelligence.achyuthpvvirat.chatgpt.site",
    problem:
      "Inventory is a timing problem. Demand forecasts, supplier lead times and incoming orders need to tell the same story before a purchasing decision is made.",
    concept:
      "A planning workspace that makes those relationships visible, then connects the forecast to the purchase-order lifecycle.",
    features: [
      "Forecast demand with exponential smoothing (α = 0.3).",
      "Explore supplier delays and demand shocks against inventory runway.",
      "Move purchase orders from draft to ordered to received.",
      "Protect database writes with revision checks and duplicate-receipt guards.",
    ],
    architecture: [
      "React + Recharts / planning UI",
      "Vinext + Workers / validated requests",
      "Zod / input contracts",
      "D1 / inventory and order records",
    ],
    challenge:
      "Receiving an order changes inventory. Repeating that action must not count the same stock twice; revision checks and duplicate guards protect that boundary.",
    takeaway:
      "A useful forecast needs an operational next step. The most important design connection is between the planning model and a safely recorded purchase order.",
    boundary:
      "Synthetic starting data; the hosted workspace requires ChatGPT sign-in. External supply-chain integrations are future work.",
    cover: ["Signals become", "decisions."],
    question: "When does stock run out?",
  },
  {
    slug: "argus-ai",
    name: "Argus AI",
    number: "05",
    category: "AI / Web3",
    color: "#aeb3ed",
    tagline: "Make risk visible. Before the edge.",
    intro:
      "A Solana DeFi risk simulator for exploring positions under market stress.",
    status: "Demo-position risk simulator",
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Solana Wallet Adapter",
      "Solana web3.js",
      "Kamino SDK",
      "Gemini API (optional)",
    ],
    repo: "https://github.com/Achyuth777/argus-ai",
    demo: "https://argus-sooty.vercel.app",
    problem:
      "A healthy-looking collateral position can change quickly when the market moves. A headline balance alone does not explain liquidation exposure.",
    concept:
      "Show modeled health factors, stress the collateral value and explain what repayment or additional collateral would do to the position.",
    features: [
      "Modeled health factors, liquidation buffers and target repayment calculations.",
      "Stress scenarios for correlated collateral and stable debt.",
      "Simulated protection rules with balance, expiry, spending and approval checks.",
      "Deterministic explanations plus an optional experimental Gemini endpoint.",
    ],
    architecture: [
      "Next.js + React / scenario interface",
      "Demo positions / model inputs",
      "Risk math / stress and target calculations",
      "Safeguard checks / simulated protection",
    ],
    challenge:
      "A risk model is only as useful as its assumptions. The simulation explicitly assumes correlated collateral and stable debt; it is not a live lending indexer.",
    takeaway:
      "Explanations and constraints belong beside the number. A protection proposal needs limits and consent, not just a calculated action.",
    boundary:
      "Demo positions only. No live lending indexing, autonomous execution or background monitoring. Protection actions are simulated; the portfolio lab is educational, not financial advice.",
    cover: ["Understand", "the exposure."],
    question: "What does a market shock change?",
  },
];
export const routes = [
  "/",
  "/about",
  "/projects",
  "/skills",
  "/experience",
  "/contact",
  ...projects.map((p) => "/projects/" + p.slug),
];
export function pageTitle(path: string) {
  return (
    (projects.find((p) => path === "/projects/" + p.slug)?.name ||
      nav.find((n) => n[0] === path)?.[1] ||
      "Not found") + " — Achyuth PV // Cyber Ronin"
  );
}
