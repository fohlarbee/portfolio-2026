# Portfolio Update Instructions

## devfola.vercel.app — Repositioned as AI Engineer & Full-Stack Developer

Apply the changes below across your portfolio site. They mirror the final CV exactly.

---

## 1. PAGE TITLE & META

```diff
- "Olanrewaju Samuel Folaranmi | Backend-Focused Full-Stack Engineer"
+ "Olanrewaju Samuel Folaranmi | AI Engineer & Full-Stack Developer"

- description: "Building scalable backend systems and full-stack applications for fintech and SaaS."
+ description: "Building LLM-powered products, autonomous AI agents, and RAG systems. Full-Stack Engineer specialising in Python, Golang, LangChain, and LangGraph."
```

---

## 2. HERO SECTION

```diff
- Backend-Focused Full-Stack Engineer
+ AI Engineer · Full-Stack Developer · Golang & Python

- Building scalable backend systems and full-stack applications for fintech and SaaS.
  Focused on clean architecture, production reliability, and delivering value through code.
+ Building LLM-powered products, autonomous agents, and RAG systems that solve real-world
  problems. 4.5+ years of full-stack depth — now applied to AI-native product development.
```

---

## 3. ABOUT SECTION

```diff
- Backend-focused Full-Stack Engineer with 4.5+ years of industry experience building and
  scaling production web and mobile applications. Strong in JavaScript, TypeScript, Golang,
  Node.js, and NestJS, with a proven track record of delivering fintech and SaaS products,
  including AI-powered features, from concept to deployment using clean architecture and
  cloud-ready systems.
+ Full-Stack Engineer with 4.5+ years delivering production web and mobile applications,
  now specialising in AI Engineering. Currently building LLM-powered products, autonomous
  AI agents, and RAG systems using LangChain, LangGraph, Python, and Golang. Strong
  background in fintech, clean architecture, and cloud-ready systems — applying that
  engineering depth to AI-native product development.
```

---

## 4. SKILLS SECTION

Add **AI / ML** as the first and most prominent skill group, before all others:

```
AI / ML  ← NEW — place this FIRST
  LangChain · LangGraph · CrewAI · RAG Systems
  Vector Databases (Pinecone, Supabase pgvector)
  OpenAI API · Gemini API · AI Agents · MCP · Prompt Engineering
```

Update existing groups:

```diff
Languages
  Python · JavaScript · TypeScript · Golang       ← no change

Backend
  Node.js · NestJS  · REST APIs          ← add FastAPI
  Microservices · System Design                   ← add Microservices

Frontend
  React · Next.js · React Native                  ← no change

Databases
  PostgreSQL · MySQL · SQLite · MongoDB · Supabase ← add Supabase

DevOps & Cloud
  Docker · AWS · CI/CD · Railway · Render          ← add Railway, Render

- Remove the standalone "Networking" / "Other" category
```

---

## 5. WORK EXPERIENCE SECTION

Replace the entire experience section with the three roles below, in this order:

---

### Role 1 — Golang Developer · Nawo LTD · Jan 2024 – Present

- Built scalable Golang backend using clean architecture — covering auth, party sessions, QR flows, wallet, and feed ranking
- Set up Dockerized environments and CI/CD pipelines, enabling consistent production releases

---

### Role 2 — Full-Stack Engineer · Paybancx LTD · Aug 2021 – Nov 2025

> _Paybancx is a Nigerian mobile banking app — wallet management, bill payments, P2P transfers, and AURA-X AI assistant._

- Shipped production fintech features for payments, onboarding, and financial data flows across web and Android
- Led end-to-end Android release pipeline on Google Play Store — QA, signing, and staged rollouts

---

### Role 3 — Frontend Engineer · Nawo LTD · Mar 2022 – Present

> _Nawo brings Nigeria's iconic money-spraying culture into the digital age — spray money at parties without stress, no mint wahala, no EFCC drama._

- Developed and shipped React Native mobile features for iOS and Android
- Led production releases to Apple App Store and Google Play Store across multiple versions

---

## 6. EDUCATION SECTION

No structural changes. Keep existing entries as-is:

- **B.Sc. Computer Science** — University of Jos, Plateau State · Nov 2019 – Aug 2025
  _Relevant coursework: Software Architecture, Project Management, Distributed Systems_
- **Blockchain Development Program** — Blockfuse Labs, Jos · Dec 2025 – Present
  _Specialisation in Decentralised Applications and Smart Contracts_

---

## 7. CERTIFICATIONS SECTION

```
- Project Management Professional (PMP)
- Certified Database Engineer — CS50, Cambridge
```

Remove any mention of "AI Engineering Roadmap (in progress)" — do not list this.

---

## 8. RESUME DOWNLOAD LINK

Update to point to the new file:

```diff
- href="/Olanrewaju-Samuel-Folaranmi-resume.pdf"
+ href="/Olanrewaju-Samuel-Folaranmi-Resume.pdf"
```

Export the updated `.docx` as a PDF and place it in your `/public` folder.

---

## SUMMARY OF CHANGES

| Section         | Before                              | After                                                |
| --------------- | ----------------------------------- | ---------------------------------------------------- |
| Title / Hero    | Backend-Focused Full-Stack Engineer | AI Engineer · Full-Stack Developer · Golang & Python |
| Skills          | No AI section                       | AI / ML listed first                                 |
| Nawo (Golang)   | Generic backend bullets             | Specific bullets only                                |
| Nawo (Frontend) | Generic mobile bullets              | Includes product context + specific bullets          |
| Paybancx        | Generic fintech bullets             | Includes product context + specific bullets          |
| Certifications  | Included "in progress" note         | Clean — only completed certs                         |
