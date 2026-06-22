# PLC Playground — Product Requirements Document

**Document Version:** 1.0.0  
**Status:** Draft for Review  
**Last Updated:** June 2026  
**Owner:** Product Team — PLC Playground  
**Classification:** Confidential — Internal Use Only

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 0.1.0 | May 2026 | Product Manager | Initial draft skeleton |
| 0.5.0 | June 2026 | Product Manager | Full feature specification |
| 1.0.0 | June 2026 | Product Manager | Final review draft |

---

## Table of Contents

1. Executive Summary
2. Product Vision & Mission
3. Product Goals & Success Metrics (KPI)
4. Market Research & Opportunity
5. Competitor Analysis
6. SWOT Analysis
7. Business Model
8. Target Market & User Personas
9. User Journey Maps
10. Functional Requirements
11. Non-Functional Requirements
12. Complete User Flows
13. Information Architecture & Sitemap
14. Feature Breakdown & Prioritization
15. Detailed Feature Specifications
16. Ladder Editor Architecture
17. PLC Engine Design & Scan Cycle
18. Ladder JSON Schema
19. State Management Architecture
20. AI Tutor Architecture
21. Exercise Engine & Auto-Grading System
22. Gamification System
23. Database Design (ERD & Schema)
24. Drizzle ORM Schema
25. REST API Specification
26. Authentication & Authorization
27. Security Architecture
28. UI/UX Guidelines & Design System
29. Responsive Layout Specification
30. Wireframe Descriptions
31. Dashboard Specification
32. Landing Page Specification
33. Course Structure
34. Project Structure & Folder Architecture
35. Deployment Architecture
36. CI/CD Pipeline
37. Monitoring, Logging & Analytics
38. Error Handling Strategy
39. Testing Strategy
40. Performance Requirements
41. Accessibility Requirements
42. SEO Strategy
43. Future Roadmap (V1–V5)
44. Technical & Product Risks
45. Assumptions & Open Questions
46. Milestones & Sprint Planning
47. Appendix

---

# 1. Executive Summary

## 1.1 Overview

**PLC Playground** adalah platform pembelajaran Programmable Logic Controller (PLC) berbasis web generasi berikutnya yang dirancang untuk menjembatani kesenjangan kritis antara pendidikan otomasi industri dan aksesibilitas digital modern. Dengan menggabungkan metodologi pembelajaran interaktif ala LeetCode, antarmuka drag-and-drop visual seperti Figma, dan simulasi pabrik realistis seperti Factory I/O — semuanya dalam satu aplikasi web terpadu — PLC Playground mendefinisikan ulang cara teknisi, insinyur, dan mahasiswa belajar pemrograman PLC.

Platform ini menghilangkan hambatan terbesar dalam pembelajaran PLC tradisional: **kebutuhan akan perangkat keras fisik yang mahal** dan **software vendor proprietary yang kompleks dan berbayar**. Dengan PLC Playground, siapa pun dengan browser modern dapat mulai belajar, berlatih, dan menguasai pemrograman Ladder Diagram dalam hitungan menit.

## 1.2 Problem Statement

Industri otomasi global menghadapi krisis tenaga kerja yang semakin parah. Menurut laporan Deloitte dan Manufacturing Institute, diproyeksikan akan ada **2,1 juta posisi manufaktur yang tidak terisi** pada tahun 2030 di Amerika Serikat saja, dan situasi serupa terjadi di seluruh Asia Tenggara, termasuk Indonesia. Akar masalahnya adalah:

1. **Barrier to entry yang tinggi**: Software PLC seperti Mitsubishi GX Works, Siemens TIA Portal, atau Omron Sysmac Studio memerlukan lisensi berbayar (USD 2.000–15.000 per seat) dan hardware fisik senilai jutaan rupiah.
2. **Kurikulum pendidikan yang tertinggal**: Institusi pendidikan vokasi dan teknik kesulitan mengikuti perkembangan teknologi PLC karena biaya infrastruktur yang prohibitif.
3. **Tidak ada platform pembelajaran terpusat**: Materi PLC tersebar di YouTube, forum industri, dan manual vendor — tidak ada sumber belajar terstruktur dan terukur seperti yang ada di domain software (Codecademy, LeetCode, freeCodeCamp).
4. **Zero feedback loop**: Pelajar tidak mendapat umpan balik instan tentang apakah program PLC mereka benar — harus menguji di hardware fisik atau meminta mentor.
5. **Engagement rendah**: Metode pembelajaran konvensional (buku teks, manual vendor) tidak gamifikasi dan tidak menarik bagi generasi digital native.

## 1.3 Solution

PLC Playground memecahkan semua masalah di atas melalui:

| Problem | Solution |
|---------|----------|
| Software mahal & sulit diakses | Browser-based PLC simulator, gratis untuk tier dasar |
| Tidak ada kurikulum terstruktur | Roadmap dari Basic → Advanced dengan learning path yang jelas |
| Zero feedback loop | Auto-grading dengan test case + AI Tutor real-time |
| Engagement rendah | Gamifikasi (XP, streak, leaderboard, achievement, certificate) |
| Tidak bisa praktik tanpa hardware | Visual Ladder Editor + PLC Scan Cycle simulator di browser |
| Tidak ada komunitas | Community untuk berbagi diagram dan project |

## 1.4 Market Opportunity

- **Global PLC Market Size (2024):** USD 14,2 miliar → proyeksi USD 22,8 miliar pada 2030 (CAGR 8,2%)
- **Industrial Automation Training Market:** USD 4,1 miliar (2024) → USD 7,9 miliar (2030)
- **Southeast Asia Manufacturing Boom:** Indonesia, Vietnam, Thailand menjadi hub manufaktur baru dengan kebutuhan tenaga ahli PLC yang melonjak 35% YoY
- **Addressable Market (SAM) Indonesia:** ~180.000 mahasiswa teknik elektro/mekatronik + ~250.000 teknisi industri aktif
- **Total Addressable Market (TAM) Global:** ~12 juta profesional otomasi industri di seluruh dunia

## 1.5 Product at a Glance

```
PLC Playground = LeetCode (structured exercises + auto-grading)
              + Figma (visual drag-and-drop editor)
              + Factory I/O (factory simulation)
              + Duolingo (gamification + streaks)
              + GitHub Copilot (AI assistance)
```

## 1.6 Key Metrics Target (Year 1)

| Metric | Target |
|--------|--------|
| Registered Users | 50,000 |
| Monthly Active Users (MAU) | 15,000 |
| Daily Active Users (DAU) | 3,000 |
| Premium Subscribers | 1,500 |
| Course Completion Rate | ≥ 35% |
| Exercise Attempt Rate | ≥ 60% |
| Net Promoter Score (NPS) | ≥ 45 |
| Monthly Recurring Revenue (MRR) | USD 15,000 |

## 1.7 Technology Foundation

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js 14+, TypeScript, TailwindCSS, Shadcn UI, Framer Motion |
| Backend | NestJS, PostgreSQL, Drizzle ORM, Redis |
| Real-time | Socket.IO |
| AI | OpenAI API (GPT-4o) |
| Deployment | Vercel (Frontend), Railway/Render (Backend), Cloudflare (CDN/DNS) |

---

# 2. Product Vision & Mission

## 2.1 Vision Statement

> **"Menjadi platform pembelajaran PLC #1 di dunia yang memberdayakan setiap engineer, teknisi, dan pelajar untuk menguasai otomasi industri — kapan saja, di mana saja, tanpa batasan perangkat keras atau biaya software."**

Kami membayangkan dunia di mana kesenjangan keterampilan otomasi industri dieliminasi melalui teknologi — di mana seorang mahasiswa SMK di Surabaya memiliki akses belajar PLC yang sama berkualitasnya dengan insinyur otomasi berpengalaman di Stuttgart atau Tokyo.

## 2.2 Mission Statement

> **"Mendemokratisasi pendidikan PLC melalui platform web interaktif yang menggabungkan simulasi real-time, AI-powered mentoring, dan gamifikasi — sehingga setiap orang dapat belajar, berlatih, dan membuktikan kemampuan PLC mereka secara terukur."**

## 2.3 Core Values

### 2.3.1 Accessibility First
Barrier to entry harus seminimal mungkin. Tier gratis harus cukup powerful untuk memberikan nilai nyata. Tidak boleh ada "paywall dini" yang menghalangi pelajar untuk membuktikan nilai platform.

### 2.3.2 Learning by Doing
Teori minimal, praktik maksimal. Setiap konsep harus memiliki exercise interaktif yang dapat dicoba langsung. "Write code, not notes."

### 2.3.3 Intelligent Feedback
Feedback tidak hanya "benar/salah" — platform harus menjelaskan *mengapa* dan memberikan *hint* yang progressif agar pelajar benar-benar memahami.

### 2.3.4 Community Driven
Pengetahuan terbaik datang dari peers. Platform harus memfasilitasi berbagi, kolaborasi, dan peer learning — bukan hanya konsumsi konten top-down.

### 2.3.5 Industry Aligned
Konten dan terminologi harus selaras dengan standar industri nyata (IEC 61131-3, brand-specific PLC conventions) agar sertifikat PLC Playground memiliki nilai di dunia kerja.

## 2.4 Strategic Pillars

```
┌─────────────────────────────────────────────────────────────┐
│                    PLC PLAYGROUND                           │
│                                                             │
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌─────────┐ │
│  │  LEARN    │  │ PRACTICE  │  │   PROVE   │  │ CONNECT │ │
│  │           │  │           │  │           │  │         │ │
│  │ Roadmap   │  │ Exercises │  │ Grading   │  │Community│ │
│  │ Materials │  │ Simulator │  │Leaderboard│  │ Sharing │ │
│  │  Quizzes  │  │ Projects  │  │Certificate│  │ Forums  │ │
│  └───────────┘  └───────────┘  └───────────┘  └─────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

# 3. Product Goals & Success Metrics (KPI)

## 3.1 Business Goals

### G1: Achieve Product-Market Fit (Month 1–6)
- Validasi bahwa pengguna menemukan nilai nyata dalam platform
- Target retention D7 ≥ 30%, D30 ≥ 15%

### G2: Build Core Learning Engine (Month 1–4)
- Simulator PLC berjalan stabil di browser
- Minimal 50 exercise dengan auto-grading
- Roadmap Basic + Intermediate selesai

### G3: Monetization Foundation (Month 4–8)
- Stripe payment integration berjalan
- 3% free-to-paid conversion rate
- MRR USD 5,000+ pada bulan ke-8

### G4: Community & Virality (Month 6–12)
- Community sharing fitur aktif
- Organic referral dari user (viral coefficient > 0.3)
- Leaderboard & achievement mendorong engagement

### G5: Scale to 50K Users (Month 12)
- Infrastructure stabil di 50K registered users
- Uptime ≥ 99.5%
- P95 latency < 500ms

## 3.2 Product Goals

### PG1: Learning Efficacy
Pengguna yang menyelesaikan roadmap Basic harus mampu menulis program PLC sederhana untuk aplikasi industri nyata.

### PG2: Engagement
Platform harus setara engagement dengan platform pembelajaran terbaik (Duolingo, LeetCode) — bukan sekadar konten pasif.

### PG3: Technical Accuracy
Simulasi PLC harus akurat secara teknis — perilaku scan cycle, timing, dan logika harus merepresentasikan PLC hardware nyata dengan fidelitas tinggi.

### PG4: AI Quality
AI Tutor harus memberikan hint yang relevan dan akurat ≥ 85% waktu, diukur melalui user rating dan hallucination detection.

## 3.3 Key Performance Indicators (KPI)

### 3.3.1 Acquisition KPIs

| KPI | Formula | Target M6 | Target M12 |
|-----|---------|-----------|------------|
| Monthly New Registrations | Count new accounts | 3,000 | 8,000 |
| Organic Traffic (SEO) | GA4 organic sessions | 10,000/mo | 35,000/mo |
| Paid CAC | Ad spend / new paid users | < USD 25 | < USD 20 |
| Referral Rate | Referred signups / total signups | 15% | 25% |

### 3.3.2 Activation KPIs

| KPI | Formula | Target |
|-----|---------|--------|
| Activation Rate | Users completing first exercise / total signups | ≥ 45% |
| Time to First Exercise | Time from signup to first exercise attempt | < 10 min |
| Onboarding Completion | Users completing onboarding flow / total signups | ≥ 60% |

### 3.3.3 Retention KPIs

| KPI | Formula | Target |
|-----|---------|--------|
| D1 Retention | Users returning day after signup | ≥ 40% |
| D7 Retention | Users returning 7 days after signup | ≥ 25% |
| D30 Retention | Users returning 30 days after signup | ≥ 12% |
| Weekly Active Rate | WAU / MAU | ≥ 40% |
| Average Session Duration | Avg time per session | ≥ 18 min |
| Daily Streak Average | Avg streak days of active users | ≥ 5 days |

### 3.3.4 Revenue KPIs

| KPI | Formula | Target M6 | Target M12 |
|-----|---------|-----------|------------|
| Monthly Recurring Revenue | Sum of active subscriptions | USD 5,000 | USD 15,000 |
| Free-to-Paid Conversion | Paid users / registered users | 2% | 3.5% |
| Average Revenue Per User (ARPU) | MRR / MAU | USD 2.5 | USD 4 |
| Churn Rate | Cancelled subs / total paid subs | < 5%/mo | < 4%/mo |
| Lifetime Value (LTV) | ARPU / Churn Rate | USD 50 | USD 100 |
| LTV:CAC Ratio | LTV / CAC | ≥ 3:1 | ≥ 5:1 |

### 3.3.5 Learning Efficacy KPIs

| KPI | Formula | Target |
|-----|---------|--------|
| Exercise Completion Rate | Exercises completed / exercises started | ≥ 65% |
| First-Attempt Pass Rate | Exercises passed on first try / total attempts | ≥ 30% |
| Course Completion Rate | Users completing full course / users starting | ≥ 35% |
| Certificate Issued | Count of certificates issued | 500/mo (M12) |
| AI Tutor Satisfaction | % positive ratings on AI responses | ≥ 80% |

### 3.3.6 Technical KPIs

| KPI | Target |
|-----|--------|
| Simulator Accuracy | PLC simulation matches real hardware behavior ≥ 99% |
| Uptime (SLA) | ≥ 99.5% monthly |
| P50 API Latency | < 150ms |
| P95 API Latency | < 500ms |
| P99 API Latency | < 1000ms |
| Core Web Vitals (LCP) | < 2.5s |
| Core Web Vitals (FID/INP) | < 100ms |
| Core Web Vitals (CLS) | < 0.1 |
| Error Rate | < 0.5% of API requests |

### 3.3.7 Engagement KPIs

| KPI | Target |
|-----|--------|
| NPS (Net Promoter Score) | ≥ 45 |
| CSAT (Customer Satisfaction) | ≥ 4.2/5 |
| Community Posts/Week | 100+ (M6), 500+ (M12) |
| Playground Sessions/DAU | ≥ 1.5 sessions |
| Leaderboard Participation | ≥ 40% of active users |

---

# 4. Market Research & Opportunity

## 4.1 Industry Context

### 4.1.1 Global PLC Market

Pasar PLC global bernilai USD 14,2 miliar pada 2024 dan diproyeksikan tumbuh pada CAGR 8,2% hingga mencapai USD 22,8 miliar pada 2030. Pertumbuhan ini didorong oleh:

- **Industri 4.0 & Smart Manufacturing**: Adopsi IoT industri, digital twin, dan otomasi cerdas membutuhkan lebih banyak programmer PLC
- **Reshoring manufaktur**: AS, Eropa, dan Jepang memindahkan produksi kembali ke negeri sendiri, menciptakan demand insinyur otomasi lokal
- **Southeast Asia manufacturing hub**: Indonesia, Vietnam, Thailand menerima investasi manufaktur masif dari Tiongkok + Jepang

### 4.1.2 Skills Gap Crisis

**Global:**
- 2,1 juta posisi manufaktur tidak terisi di AS pada 2030 (Deloitte, 2024)
- 87% eksekutif manufaktur melaporkan kesulitan merekrut pekerja terampil otomasi

**Indonesia:**
- BPJS Ketenagakerjaan melaporkan 35% pertumbuhan YoY pada lowongan insinyur otomasi
- Gaji teknisi PLC berpengalaman: Rp 8–25 juta/bulan
- Hanya ~15 institusi pendidikan di Indonesia yang memiliki lab PLC memadai

### 4.1.3 E-Learning Market Dynamics

| Platform | Model | Users | Revenue (ARR) |
|----------|-------|-------|---------------|
| Coursera | Subscription + certificates | 148M | USD 635M |
| Udemy | Marketplace | 73M | USD 889M |
| LeetCode | Freemium | 23M+ | USD 100M+ (est.) |
| Pluralsight | B2B SaaS | 17M | USD 500M |
| Codecademy | Freemium | 50M | USD 75M |

**Key insight**: Tidak ada pemain dominan di segmen PLC/industrial automation learning. Market kosong dan siap untuk diisi.

## 4.2 Southeast Asia Focus

### 4.2.1 Indonesia

- 280.000+ perusahaan manufaktur aktif
- 1,2 juta mahasiswa aktif di program teknik
- Penetrasi internet 78%, mobile-first population
- Growing appetite for upskilling post-pandemic
- Government priority: Making Indonesia 2045 industrial superpower

### 4.2.2 Vietnam
- FDI manufaktur tertinggi di ASEAN (2023)
- 500+ pabrik elektronik membutuhkan teknisi PLC
- Strong technical education system

### 4.2.3 Thailand
- Automotive hub Asia — Toyota, Honda, BMW
- PLC demand sangat tinggi di sektor otomotif

## 4.3 Customer Discovery Insights

Berdasarkan 47 wawancara dengan potential users (mahasiswa teknik, teknisi industri, insinyur):

**Pain Points Teratas:**
1. "Software PLC yang tersedia terlalu mahal untuk belajar sendiri" — 89% responden
2. "Tidak ada cara untuk berlatih tanpa hardware fisik" — 94% responden
3. "Tutorial di YouTube tidak terstruktur dan tidak ada feedback" — 78% responden
4. "Sulit tahu apakah program PLC saya sudah benar sebelum dicoba di mesin" — 96% responden
5. "Tidak ada komunitas berbahasa Indonesia yang aktif untuk PLC" — 71% responden

**Willingness to Pay:**
- 72% bersedia membayar USD 5–15/bulan untuk platform yang komprehensif
- 85% tertarik dengan model "gratis untuk belajar, bayar untuk sertifikat"

---

# 5. Competitor Analysis

## 5.1 Direct Competitors

### 5.1.1 Factory I/O

| Aspek | Factory I/O | PLC Playground |
|-------|------------|----------------|
| Model | Desktop software | Web-based |
| Price | USD 99–399/year | Freemium |
| PLC Support | Multiple brands | Browser simulator (multi-brand roadmap) |
| Simulation | 3D factory simulation | 2D factory simulation |
| Learning Path | None | Structured roadmap |
| Auto-Grading | None | Yes |
| AI Features | None | AI Tutor + Code Review |
| Community | None | Yes |
| Mobile | No | Responsive web |
| **Verdict** | Powerful simulation, no learning | Complete learning platform |

### 5.1.2 PLC Fiddle / PLC Simulator Pro

| Aspek | PLC Fiddle | PLC Playground |
|-------|-----------|----------------|
| Platform | Web | Web |
| Price | Free | Freemium |
| UI Quality | Basic/outdated | Modern, polished |
| Learning Content | None | Structured curriculum |
| Auto-Grading | None | Yes |
| AI Features | None | Yes |
| Community | None | Yes |
| Gamification | None | Full gamification |

### 5.1.3 Siemens LOGO! Soft Comfort / TIA Portal

| Aspek | TIA Portal | PLC Playground |
|-------|-----------|----------------|
| Purpose | Professional tool | Learning platform |
| Price | USD 2,000–15,000/license | Freemium |
| Accessibility | Download, PC only | Browser-based |
| Learning | Manual only | Interactive curriculum |
| Complexity | Enterprise-grade | Progressive |

### 5.1.4 Mitsubishi GX Works3

| Aspek | GX Works3 | PLC Playground |
|-------|----------|----------------|
| Purpose | Professional IDE | Learning platform |
| Price | Bundled with hardware | Freemium |
| Web Access | No | Yes |
| Learning Path | No | Yes |
| Auto-Grading | No | Yes |

## 5.2 Indirect Competitors

### 5.2.1 Udemy PLC Courses

**Strengths**: Large catalog, affordable one-time purchase, known brand  
**Weaknesses**: Video-only, no interactive simulation, no auto-grading, outdated content  
**PLC Playground Advantage**: Interactive > passive video learning

### 5.2.2 YouTube (Free PLC Channels)

**Strengths**: Free, large variety, visual learning  
**Weaknesses**: Unstructured, no feedback, no exercises, no credential  
**PLC Playground Advantage**: Structured + interactive + certified

### 5.2.3 RealPars

| Aspek | RealPars | PLC Playground |
|-------|----------|----------------|
| Model | Subscription (USD 59/mo) | Freemium (USD 12/mo premium) |
| Content | Video courses | Interactive + exercises |
| Simulation | No | Yes (browser-based) |
| AI Features | No | Yes |
| Price | Expensive | Competitive |
| Target | Professionals | Students + professionals |

### 5.2.4 LinkedIn Learning / Coursera (PLC Courses)

**Strengths**: Brand recognition, employer recognition  
**Weaknesses**: Generic, no specialized PLC simulator, no practical exercises  
**PLC Playground Advantage**: Deep specialization + hands-on practice

## 5.3 Competitive Positioning Matrix

```
                    HIGH INTERACTIVITY
                           │
                           │
          PLC Playground ● │
                           │
                           │         ● RealPars
LOW PRICE ─────────────────┼───────────────────── HIGH PRICE
                           │
                           │   ● Factory I/O
         ● PLC Fiddle      │
                           │              ● TIA Portal
                           │
                    LOW INTERACTIVITY
```

## 5.4 Competitive Advantages (Moat)

1. **First-mover advantage**: No existing platform combines all features
2. **Network effects**: Community + leaderboard + shared diagrams create sticky ecosystem
3. **AI differentiation**: Real-time AI tutor not available anywhere else in PLC education
4. **Content moat**: Proprietary exercise library with auto-grading takes time to replicate
5. **Brand**: "PLC Playground" brand positioning as the go-to practice environment
6. **Localization**: Indonesian-first approach in an underserved market

---

# 6. SWOT Analysis

## 6.1 Strengths

| # | Strength | Impact |
|---|----------|--------|
| S1 | First comprehensive web-based PLC learning platform | High differentiation |
| S2 | No hardware/software installation required | Massive accessibility boost |
| S3 | AI-powered tutoring at scale | Personalized learning without human cost |
| S4 | Gamification drives organic engagement | Reduces paid marketing need |
| S5 | Modern tech stack (Next.js, NestJS) | Fast iteration, developer-friendly |
| S6 | Freemium model lowers barrier to adoption | Wide funnel |
| S7 | Indonesia-first market focus | Deep market knowledge |
| S8 | Auto-grading scales infinitely | No human grading bottleneck |

## 6.2 Weaknesses

| # | Weakness | Mitigation |
|---|----------|-----------|
| W1 | Browser simulation can't replicate 100% of hardware behavior | Clearly communicate limitations, focus on learning accuracy |
| W2 | No physical hardware integration (yet) | Roadmap: IoT bridge module in V3 |
| W3 | Cold start problem — no content at launch | Pre-launch content sprint, 50+ exercises ready at launch |
| W4 | AI hallucination risk in technical domain | Fine-tuning + RAG + human review pipeline |
| W5 | Single developer/small team initially | Phased feature rollout, MVP-first approach |
| W6 | English + Indonesian content needed | Start Indonesian-first, English in V2 |

## 6.3 Opportunities

| # | Opportunity | Potential Impact |
|---|------------|-----------------|
| O1 | Indonesia government's vocational education push (Kemendikbud) | B2B partnership with SMK/polytechnic |
| O2 | Industry 4.0 adoption accelerating in SEA | Growing urgency for PLC skills |
| O3 | Corporate training market (B2B SaaS) | 10x revenue potential vs B2C |
| O4 | Hardware vendor partnerships (Mitsubishi, Omron) | Certified learning path, co-marketing |
| O5 | Certification market — employers seeking credential proof | Certificate premium tier |
| O6 | No dominant platform exists — land-grab opportunity | First-mover advantage |
| O7 | API/white-label for universities | Institutional licensing |

## 6.4 Threats

| # | Threat | Probability | Impact | Response |
|---|--------|------------|--------|----------|
| T1 | Mitsubishi/Siemens launches free simulator | Low | High | Build content moat, community, AI differentiation |
| T2 | OpenAI releases industrial-specific AI tool | Medium | Medium | Integrate rapidly, differentiate on domain specificity |
| T3 | Copycat competitors from Vietnam/China | High | Medium | Move fast, build brand, content moat |
| T4 | Budget cuts in vocational education | Low | Medium | Diversify to B2B corporate training |
| T5 | Browser technology limitations for simulation | Low | High | Continuous R&D, WebAssembly exploration |

---

# 7. Business Model

## 7.1 Revenue Streams

### 7.1.1 B2C Subscription (Primary — 60% of revenue target)

**Free Tier (Freemium)**
- Access to first 2 modules of Basic roadmap
- 15 exercises with auto-grading
- Basic Ladder Editor (limited elements)
- 3 Playground sessions/day
- Community read access
- Ad-supported (non-intrusive)

**Pro Tier — USD 12/month (or USD 99/year)**
- Full roadmap access (Basic → Advanced)
- Unlimited exercises
- Full Ladder Editor (all elements)
- Unlimited Playground
- AI Tutor (100 queries/month)
- AI Code Review (50 reviews/month)
- Factory Simulation access
- Project-Based Learning
- Certificate issuance
- Community full access (post + comment)
- Priority support

**Team Tier — USD 49/month per 5 seats**
- All Pro features
- Team dashboard
- Progress tracking for team members
- Custom roadmap assignment
- Admin controls

### 7.1.2 B2B Institutional Licensing (Secondary — 25% of revenue target)

**University/Polytechnic License**
- Per-student pricing: USD 3/student/month (min 50 students)
- Custom branding option
- LMS integration (LTI)
- Instructor dashboard
- Custom exercise builder

**Corporate Training License**
- Per-employee pricing: USD 8/employee/month (min 10 employees)
- Custom skill tracks
- Progress reporting
- API access
- Dedicated support

### 7.1.3 One-Time Purchases (Tertiary — 10% of revenue)

- Premium Certificate (PDF + blockchain verification): USD 15
- Practice Exam Bundle (per brand): USD 25
- Custom project templates: USD 5–20

### 7.1.4 Marketplace (Future — V3)
- User-created exercise packs sold to community
- Revenue share: 70% creator / 30% platform

## 7.2 Pricing Strategy

**Penetration pricing** untuk market entry:
- Free tier sangat generous untuk drive adoption
- Pro tier di bawah harga RealPars (USD 59/mo) tapi lebih feature-rich
- Annual discount (30%) untuk improve LTV

**Price localization:**
- Indonesia: Rp 75.000/bulan (Pro) — sesuai daya beli lokal
- SEA: USD 8/bulan (Pro)
- Global: USD 12/bulan (Pro)

## 7.3 Unit Economics

```
Assumptions (Month 12):
- MAU: 15,000
- Paid users: 1,500 (10% of MAU)
- ARPU: USD 10/month
- CAC: USD 20
- Churn: 5%/month
- LTV: USD 10 / 0.05 = USD 200
- LTV:CAC = 10:1 ✓ (healthy)
- Gross Margin: ~85% (SaaS)
```

## 7.4 Growth Strategy

**Phase 1 (Month 1–3): Seeding**
- Product Hunt launch
- Indonesian tech community (Discord, Twitter/X)
- SMK/polytechnic outreach
- Content marketing: "PLC tutorial gratis" SEO

**Phase 2 (Month 3–6): Growing**
- YouTube channel (PLC tutorial in Bahasa Indonesia)
- Partnership with manufacturing associations
- Google Ads (targeted: "belajar PLC", "simulasi PLC")
- Referral program launch

**Phase 3 (Month 6–12): Scaling**
- B2B institutional sales outreach
- Hardware vendor co-marketing
- International expansion (Vietnam, Thailand)
- PR in trade publications

---

# 8. Target Market & User Personas

## 8.1 Total Addressable Market Segmentation

```
TAM: 12 million industrial automation professionals globally
  │
  ├── SAM (Serviceable): 1.5 million in SEA
  │     │
  │     ├── SOM Y1 (Indonesia): 50,000 users
  │     └── SOM Y2 (SEA): 200,000 users
  │
  └── Segments:
        ├── Students (35%): Engineering students at university/polytechnic
        ├── Technicians (30%): Field technicians wanting to upskill
        ├── Engineers (20%): Automation engineers wanting brand expansion
        └── Instructors (15%): Teachers needing teaching tools
```

## 8.2 User Personas

### Persona 1: "Budi the Vocational Student" 🎓

**Demographics:**
- Age: 18–22 tahun
- Education: D3/D4 Teknik Elektro or Teknik Mekatronika
- Location: Bandung, Surabaya, Medan
- Income: Rp 0–2 juta/bulan (still studying)
- Device: Smartphone + laptop (shared or personal)

**Goals:**
- Lulus kuliah dengan nilai tinggi
- Dapat pekerjaan di pabrik atau perusahaan otomasi bergaji baik
- Memiliki portfolio/sertifikat yang membedakan dirinya dari kandidat lain
- Belajar PLC sebelum dapat akses lab di kampus

**Pain Points:**
- Lab PLC kampus terbatas (giliran penggunaan 2 jam/minggu)
- Tidak mampu membeli software PLC vendor sendiri
- Tutorial YouTube tidak terstruktur dan membingungkan
- Tidak tahu apakah program PLC-nya benar tanpa hardware

**Behavior:**
- Belajar malam hari setelah kuliah
- Aktif di forum Discord dan YouTube
- Suka challenge dan gamifikasi
- Budget sangat terbatas

**Quote:** *"Gue mau bisa PLC sebelum magang, tapi lab kampus antri mulu dan software-nya mahal. Ada nggak yang bisa dipake gratis di laptop gue?"*

**PLC Playground Usage:**
- Tier: Free → Pro setelah dapat KKN/magang
- Features: Roadmap, Exercises, Leaderboard, Achievement, Certificate
- Session: 45–90 menit, 4–5x/minggu

---

### Persona 2: "Andi the Factory Technician" 🔧

**Demographics:**
- Age: 25–35 tahun
- Education: SMK Teknik Elektro atau D3
- Location: Cikarang, Bekasi, Karawang (industrial belt)
- Income: Rp 5–12 juta/bulan
- Device: Smartphone (primarily), laptop

**Goals:**
- Naik jabatan dari teknisi ke maintenance supervisor
- Bisa maintain dan troubleshoot PLC brand yang berbeda
- Mendapat sertifikat formal untuk CV
- Tidak harus bergantung pada vendor support

**Pain Points:**
- Di pabrik hanya pakai 1 brand PLC — perlu belajar brand lain secara mandiri
- Tidak ada waktu ikut kursus tatap muka (shift kerja)
- Belajar dari manual vendor sangat membosankan
- Takut salah program PLC di mesin production

**Behavior:**
- Belajar saat commute (KRL, angkot) dan jam istirahat
- Tertarik konten praktis vs teori
- Mau bayar jika ada ROI jelas (naik gaji)
- Aktif di grup WhatsApp teknisi industri

**Quote:** *"Saya kerja di pabrik pakai Mitsubishi, tapi bos bilang mau ganti ke Siemens. Mau belajar tapi nggak ada waktu ikut kursus dan hardware-nya mahal."*

**PLC Playground Usage:**
- Tier: Pro (bayar sendiri atau company sponsorship)
- Features: Brand-specific exercises, AI Tutor, Certificate, Factory Sim
- Session: 20–45 menit, mobile-first, 3–4x/minggu

---

### Persona 3: "Dewi the Automation Engineer" 👩‍💻

**Demographics:**
- Age: 26–38 tahun
- Education: S1 Teknik Elektro / Teknik Sistem
- Location: Jakarta, Surabaya, Batam
- Income: Rp 12–30 juta/bulan
- Device: MacBook/PC (primary), smartphone

**Goals:**
- Expand expertise ke multi-brand PLC (currently expert di 1 brand)
- Tetap update dengan tren terbaru (IEC 61131-3, safety PLC)
- Mentoring junior technicians di timnya
- Side project: bangun automation consulting

**Pain Points:**
- License berbeda untuk setiap brand PLC — terlalu mahal
- Tidak ada cara efisien untuk mengecek dan review kode PLC junior
- Butuh referensi cepat untuk troubleshooting
- Tidak ada platform untuk berbagi best practice dengan peers

**Behavior:**
- Deep-dive learner — membaca dokumentasi lengkap
- Suka code review dan peer learning
- LinkedIn aktif, mungkin menulis artikel teknis
- Budget tersedia untuk tools produktivitas

**Quote:** *"Saya expert di Mitsubishi tapi client baru punya Omron. Perlu ngerti syntax-nya, tapi download semua IDE vendor itu menghabiskan waktu dan storage laptop."*

**PLC Playground Usage:**
- Tier: Pro atau Team (untuk tim)
- Features: Multi-brand comparison, AI Code Review, Community, Project-Based Learning
- Session: 30–60 menit, desktop-first, 2–3x/minggu

---

### Persona 4: "Pak Rudi the Vocational Instructor" 👨‍🏫

**Demographics:**
- Age: 35–50 tahun
- Education: S1/S2 Teknik
- Location: Across Indonesia (SMK/polytechnic)
- Income: Rp 8–20 juta/bulan
- Device: PC/laptop

**Goals:**
- Memberikan pengalaman belajar PLC interaktif kepada siswa tanpa hardware mahal
- Tracking progress siswa secara individual
- Mengurangi beban grading manual
- Mendapat platform resmi yang bisa direkomendasikan ke institusi

**Pain Points:**
- Lab hardware PLC rusak dan tidak ada budget pengganti
- Grading program PLC siswa manual dan sangat time-consuming
- Tidak ada LMS yang terintegrasi dengan simulasi PLC
- Sulit memantau siswa mana yang paham dan mana yang tertinggal

**Quote:** *"Kalau ada platform yang bisa simulasi PLC dan otomatis nilai pekerjaan siswa, saya bisa fokus mengajar konsep daripada ngurusin hardware yang rusak."*

**PLC Playground Usage:**
- Tier: Institutional license
- Features: Student dashboard, auto-grading reports, assignment builder, progress tracking
- Session: Admin use + assign exercises to students

---

### Persona 5: "Kevin the Career Changer" 🔄

**Demographics:**
- Age: 28–40 tahun
- Background: Non-technical (accountant, sales, logistics)
- Location: Urban Indonesia
- Income: Rp 6–15 juta/bulan
- Device: Laptop/PC

**Goals:**
- Beralih ke bidang otomasi industri yang gajinya lebih tinggi
- Belajar dari nol tanpa background teknik yang kuat
- Validasi kemampuan dengan sertifikat yang diakui industri
- Membangun portfolio project

**Pain Points:**
- Entry barrier tinggi — tidak tahu harus mulai dari mana
- Takut tidak bisa memahami konsep teknis
- Butuh guidance lebih dari sekadar konten
- Tidak ada jalur jelas dari "pemula total" ke "siap kerja"

**Quote:** *"Saya kerja di gudang logistik tapi lihat teknisi PLC gajinya 2x lipat saya. Pengen belajar tapi takut susah dan nggak ada yang bisa bantu kalau stuck."*

**PLC Playground Usage:**
- Tier: Free → Pro setelah melihat nilai
- Features: Roadmap dari zero, AI Tutor intensif, certification
- Session: 60–90 menit, 5–6x/minggu (bootcamp mode)

