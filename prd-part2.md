
---

# 9. User Journey Maps

## 9.1 Budi's Journey (Student — First Time User)

```
STAGE:        DISCOVER      SIGNUP        ONBOARD       LEARN         PRACTICE      ACHIEVE
              │             │             │             │             │             │
ACTION:       Google        Register      Take          Watch         Do            Get
              "belajar      with          onboarding    first         exercise,     first
              PLC gratis"   email/Google  quiz          lesson        fail, retry   achievement
              │             │             │             │             │             │
TOUCHPOINT:   Landing Page  Auth Flow     Skill         Module        Exercise      Achievement
              SEO           Email verify  Assessment    Page          Page          Modal + XP
              │             │             │             │             │             │
EMOTION:      😐 Curious    😊 Hopeful    😮 Engaged   💡 Learning   😤 Frustrated  🎉 Excited
                                                                     → 😊 Got it!
              │             │             │             │             │             │
PAIN POINT:   "Is this      "Too many     "Will this    "I don't      "Not sure if  "I want
              legit?"       steps?"       match my      understand    my contact    to share
                                          level?"       rungs"        is right"     this!"
              │             │             │             │             │             │
OPPORTUNITY:  Strong        Minimal       Personalized  Visual +      AI Tutor      Shareable
              social proof  auth flow     path suggest  animation     hint system   achievement
```

## 9.2 Andi's Journey (Technician — Returning User)

```
STAGE:        COMMUTE       QUICK START   PRACTICE      STUCK         INSIGHT       CERTIFICATE
              │             │             │             │             │             │
ACTION:       Opens app     Continues     Does          Asks          "Aha!" →      Downloads
              on phone      from where    Intermediate  AI Tutor      explains to   cert, shares
              on KRL        he left       exercise      for hint      colleague     on LinkedIn
              │             │             │             │             │             │
TOUCHPOINT:   Mobile PWA    Dashboard     Exercise      AI Chat       Notes/save    Certificate
              Daily streak  Resume button Page          Widget        feature       page
              │             │             │             │             │             │
EMOTION:      😴 Routine    ✅ Efficient  🧠 Focused   🤔 Confused   💡 Clear!     🏆 Proud
              │             │             │             │             │             │
PAIN POINT:   "Loading      "Where was    "Mobile       "AI gives     "Want to      "Certificate
              slow on       I again?"     keyboard      wrong hint"   save this     looks generic
              mobile"                     covers UI"                  pattern"      / not credible"
              │             │             │             │             │             │
OPPORTUNITY:  PWA + offline  Smart resume  Mobile        RAG-enhanced  Bookmarks    Professional
              cache         point         layout opt.   AI accuracy   / snippets   cert design
```

---

# 10. Functional Requirements

## 10.1 Requirement Classification

Requirements dibagi dalam kategori berikut:
- **MUST HAVE (M)**: Wajib ada di MVP. Tanpa ini platform tidak bisa diluncurkan.
- **SHOULD HAVE (S)**: Penting untuk product-market fit, target V1.0.
- **COULD HAVE (C)**: Valuable tapi bisa defer ke post-launch.
- **WON'T HAVE (W)**: Explicitly out of scope untuk V1.

## 10.2 Authentication & Authorization (AUTH)

| ID | Requirement | Priority | Notes |
|----|-------------|----------|-------|
| AUTH-001 | User dapat mendaftar dengan email + password | M | Password min 8 char, 1 uppercase, 1 number |
| AUTH-002 | User dapat login dengan Google OAuth 2.0 | M | Via NextAuth.js / better-auth |
| AUTH-003 | User dapat login dengan GitHub OAuth | S | Developer users |
| AUTH-004 | Email verification setelah registrasi | M | Resend email feature |
| AUTH-005 | Password reset via email (forgot password flow) | M | Link expired in 1 hour |
| AUTH-006 | JWT-based session management | M | Access token 15min, refresh 30 days |
| AUTH-007 | "Remember me" persistent session | S | 30-day cookie |
| AUTH-008 | Logout dari semua device | S | Revoke semua refresh tokens |
| AUTH-009 | Rate limiting pada auth endpoints | M | Max 5 attempts/15min |
| AUTH-010 | RBAC: roles = user, pro, admin, instructor | M | Row-level security |
| AUTH-011 | 2FA via TOTP (authenticator app) | C | Post-launch |
| AUTH-012 | SSO via SAML untuk institutional accounts | W | V2 feature |

## 10.3 Landing Page (LP)

| ID | Requirement | Priority |
|----|-------------|----------|
| LP-001 | Hero section dengan CTA "Mulai Belajar Gratis" | M |
| LP-002 | Live demo/preview of Ladder Editor (interactive) | M |
| LP-003 | Feature showcase section | M |
| LP-004 | Social proof (testimonials, user count) | S |
| LP-005 | Pricing section (Free vs Pro vs Team) | M |
| LP-006 | FAQ section | S |
| LP-007 | Newsletter signup | C |
| LP-008 | Blog/Resources link | C |
| LP-009 | Multilingual toggle (ID/EN) | S |
| LP-010 | SEO meta tags, OG tags, structured data | M |
| LP-011 | Cookie consent banner (GDPR-lite) | S |
| LP-012 | Sticky header with nav | M |

## 10.4 Dashboard (DASH)

| ID | Requirement | Priority |
|----|-------------|----------|
| DASH-001 | User dapat melihat progress belajar keseluruhan | M |
| DASH-002 | Resume last activity (tombol "Lanjutkan") | M |
| DASH-003 | Daily streak counter | M |
| DASH-004 | XP total dan level indicator | M |
| DASH-005 | Completed exercises count | M |
| DASH-006 | Roadmap progress visual (% completion per module) | M |
| DASH-007 | Recent achievements | S |
| DASH-008 | Leaderboard widget (top 5 friends/global) | S |
| DASH-009 | Recommended next exercise | M |
| DASH-010 | Calendar/activity heatmap (github-style) | S |
| DASH-011 | Notifications bell | S |
| DASH-012 | Quick access to Playground | M |
| DASH-013 | Certificate summary | S |

## 10.5 Learning Roadmap (ROAD)

| ID | Requirement | Priority |
|----|-------------|----------|
| ROAD-001 | Visual roadmap tree (node-based graph) | M |
| ROAD-002 | Nodes: Basic, Intermediate, Advanced, Expert | M |
| ROAD-003 | Prerequisites/unlock sistem (linear + branching) | M |
| ROAD-004 | Per-node progress indicator | M |
| ROAD-005 | Estimated completion time per node | S |
| ROAD-006 | Skill tags per module | S |
| ROAD-007 | Multiple brand-specific tracks (V2) | W |
| ROAD-008 | Print/export roadmap as PDF | C |

## 10.6 Learning Content (LEARN)

| ID | Requirement | Priority |
|----|-------------|----------|
| LEARN-001 | Markdown-based lesson content renderer | M |
| LEARN-002 | Embedded Ladder Diagram viewer (read-only) | M |
| LEARN-003 | Code snippets dengan syntax highlighting | M |
| LEARN-004 | Images dan diagrams in content | M |
| LEARN-005 | Video embed (YouTube) support | S |
| LEARN-006 | Progress tracking: read/unread per lesson | M |
| LEARN-007 | Table of contents sidebar | S |
| LEARN-008 | "Bookmark" lesson feature | S |
| LEARN-009 | Lesson duration estimate | S |
| LEARN-010 | Navigation: prev/next lesson | M |
| LEARN-011 | Mobile-optimized reading mode | M |

## 10.7 Quiz System (QUIZ)

| ID | Requirement | Priority |
|----|-------------|----------|
| QUIZ-001 | Multiple choice questions (single answer) | M |
| QUIZ-002 | Multiple choice questions (multiple answer) | M |
| QUIZ-003 | True/False questions | M |
| QUIZ-004 | Fill in the blank | S |
| QUIZ-005 | Image-based questions (identify ladder element) | S |
| QUIZ-006 | Immediate feedback per answer | M |
| QUIZ-007 | Explanation per answer | M |
| QUIZ-008 | Quiz retry (max 3 attempts) | M |
| QUIZ-009 | Quiz score tracking | M |
| QUIZ-010 | XP reward on quiz completion | M |
| QUIZ-011 | Randomize question order option | S |

## 10.8 Exercise System (EX)

| ID | Requirement | Priority |
|----|-------------|----------|
| EX-001 | Exercise problem statement (markdown) | M |
| EX-002 | Expected behavior description | M |
| EX-003 | Input/Output specification table | M |
| EX-004 | Embedded Ladder Editor in exercise | M |
| EX-005 | "Run" button to execute program | M |
| EX-006 | "Submit" button to run auto-grading | M |
| EX-007 | Test case results panel | M |
| EX-008 | Pass/fail per test case dengan detail | M |
| EX-009 | XP reward on first-time pass | M |
| EX-010 | Hint system (3 progressive hints per exercise) | M |
| EX-011 | AI Tutor integration per exercise | S |
| EX-012 | Solution reveal (after 3 failed attempts or premium) | S |
| EX-013 | Exercise difficulty rating (1–5) | M |
| EX-014 | User rating on exercise quality | S |
| EX-015 | Similar exercises recommendation | S |
| EX-016 | Exercise discussion/comments section | S |
| EX-017 | Save progress (auto-save ladder state) | M |
| EX-018 | Reset exercise to blank | M |
| EX-019 | Exercise completion history | M |
| EX-020 | Execution time display | S |

## 10.9 Ladder Editor (EDITOR)

| ID | Requirement | Priority |
|----|-------------|----------|
| EDITOR-001 | Drag-and-drop canvas for Ladder Diagram | M |
| EDITOR-002 | Rung creation (horizontal rails) | M |
| EDITOR-003 | Contact elements: NO (Normally Open), NC (Normally Closed) | M |
| EDITOR-004 | Coil elements: Output coil, Set coil, Reset coil | M |
| EDITOR-005 | Timer elements: TON, TOF, TP | M |
| EDITOR-006 | Counter elements: CTU, CTD, CTUD | M |
| EDITOR-007 | Math function blocks: ADD, SUB, MUL, DIV | S |
| EDITOR-008 | Comparison blocks: EQ, NE, GT, LT, GE, LE | S |
| EDITOR-009 | Move/transfer blocks: MOV | S |
| EDITOR-010 | Internal relay (M) coils | M |
| EDITOR-011 | Register (D) read/write | S |
| EDITOR-012 | Branch (parallel connection) creation | M |
| EDITOR-013 | Multi-rung programs | M |
| EDITOR-014 | Element tag naming (X0, Y0, M0, T0, C0, D0) | M |
| EDITOR-015 | Element properties panel (timer preset, counter preset) | M |
| EDITOR-016 | Zoom in/out | M |
| EDITOR-017 | Pan canvas | M |
| EDITOR-018 | Undo/redo (Ctrl+Z / Ctrl+Y) | M |
| EDITOR-019 | Copy/paste elements | S |
| EDITOR-020 | Delete selected elements | M |
| EDITOR-021 | Select multiple elements | S |
| EDITOR-022 | Auto-connect detection | M |
| EDITOR-023 | Keyboard shortcuts | S |
| EDITOR-024 | Grid snap | M |
| EDITOR-025 | Export ladder as JSON | M |
| EDITOR-026 | Import ladder from JSON | S |
| EDITOR-027 | Export ladder as PNG/SVG | S |
| EDITOR-028 | Syntax error highlighting | M |
| EDITOR-029 | Element search/palette sidebar | M |
| EDITOR-030 | Collapsible rungs | C |

## 10.10 PLC Simulator (SIM)

| ID | Requirement | Priority |
|----|-------------|----------|
| SIM-001 | PLC Scan Cycle: Read Inputs → Execute → Update Outputs | M |
| SIM-002 | Configurable scan cycle time (10ms–1000ms) | S |
| SIM-003 | Input (X) toggle via UI | M |
| SIM-004 | Output (Y) state visualization | M |
| SIM-005 | Internal relay (M) state display | M |
| SIM-006 | Timer (T) value display (current/preset) | M |
| SIM-007 | Counter (C) value display (current/preset) | M |
| SIM-008 | Data register (D) value display and edit | S |
| SIM-009 | Real-time bit monitoring (force on/off) | S |
| SIM-010 | Start/Stop/Step simulation controls | M |
| SIM-011 | Reset simulation to initial state | M |
| SIM-012 | Simulation speed control | S |
| SIM-013 | Element highlighting during scan (visual trace) | M |
| SIM-014 | Power flow visualization (energized = green) | M |
| SIM-015 | Execution log panel | S |
| SIM-016 | Breakpoint on specific rung | C |
| SIM-017 | Import/export simulation state | C |

## 10.11 Factory Simulation (FACTORY)

| ID | Requirement | Priority |
|----|-------------|----------|
| FACTORY-001 | 2D canvas-based factory visualization | M |
| FACTORY-002 | Conveyor belt component (start/stop) | M |
| FACTORY-003 | Proximity sensor (output: X signal when object detected) | M |
| FACTORY-004 | Pneumatic cylinder (extend/retract) | M |
| FACTORY-005 | Motor (on/off, direction) | M |
| FACTORY-006 | Lamp/indicator light | M |
| FACTORY-007 | Push button (momentary/latching) | M |
| FACTORY-008 | Object/workpiece simulation | M |
| FACTORY-009 | Connect factory I/O to PLC simulator I/O | M |
| FACTORY-010 | Preset factory scenarios (sorting, bottling, packing) | S |
| FACTORY-011 | User-buildable factory scenes | C |
| FACTORY-012 | Speed control for simulation | S |
| FACTORY-013 | Statistics panel (throughput, cycle time) | C |

## 10.12 Auto-Grading System (GRADE)

| ID | Requirement | Priority |
|----|-------------|----------|
| GRADE-001 | Test case execution against submitted ladder | M |
| GRADE-002 | Multiple test scenarios per exercise | M |
| GRADE-003 | Input state injection per test case | M |
| GRADE-004 | Output state verification per test case | M |
| GRADE-005 | Timer behavior verification | M |
| GRADE-006 | Counter behavior verification | M |
| GRADE-007 | Timing-based tests (simulate N scan cycles) | M |
| GRADE-008 | Partial credit scoring | S |
| GRADE-009 | Feedback per failed test case | M |
| GRADE-010 | Execution time measurement | S |
| GRADE-011 | Element count analysis (efficiency check) | C |
| GRADE-012 | Grading result persistence | M |

## 10.13 AI Tutor (AI)

| ID | Requirement | Priority |
|----|-------------|----------|
| AI-001 | Context-aware hints based on current exercise | M |
| AI-002 | Explain concept in simple terms | M |
| AI-003 | Analyze submitted ladder and identify issues | M |
| AI-004 | Progressive hint system (3 levels) | M |
| AI-005 | Chat history within exercise session | S |
| AI-006 | AI explains test case failure | M |
| AI-007 | Concept explanation with examples | M |
| AI-008 | "Show me how to start" walkthrough mode | S |
| AI-009 | User rating per AI response | M |
| AI-010 | AI Code Review (separate feature, Pro only) | S |
| AI-011 | Suggested study resources | S |
| AI-012 | Rate limiting per tier (free: 10/day, pro: 100/day) | M |

## 10.14 Gamification (GAME)

| ID | Requirement | Priority |
|----|-------------|----------|
| GAME-001 | XP system: earn XP per completed exercise/quiz/lesson | M |
| GAME-002 | Level system based on total XP | M |
| GAME-003 | Daily streak: consecutive day login + activity | M |
| GAME-004 | Streak freeze (pro feature, 1/week) | S |
| GAME-005 | Achievement badges (50+ achievements) | S |
| GAME-006 | Global leaderboard (weekly, monthly, all-time) | S |
| GAME-007 | Friend leaderboard | C |
| GAME-008 | Challenge mode (compete with friends) | C |
| GAME-009 | Certificate of completion (per module/track) | M |
| GAME-010 | Certificate verification page (public URL) | M |
| GAME-011 | Certificate PDF download | M |
| GAME-012 | Milestone rewards (50, 100, 500 exercises) | S |
| GAME-013 | Daily challenges | C |

## 10.15 Community (COMM)

| ID | Requirement | Priority |
|----|-------------|----------|
| COMM-001 | Share Ladder Diagram (public/private/unlisted) | M |
| COMM-002 | View community-shared diagrams | M |
| COMM-003 | Fork/copy community diagrams | M |
| COMM-004 | Like/upvote shared diagrams | S |
| COMM-005 | Comment on shared diagrams | S |
| COMM-006 | Search/filter community diagrams | S |
| COMM-007 | User profile page (public stats, shared diagrams) | M |
| COMM-008 | Follow users | C |
| COMM-009 | Activity feed | C |
| COMM-010 | Report inappropriate content | M |
| COMM-011 | Moderation tools for admin | M |

## 10.16 Playground (PLAY)

| ID | Requirement | Priority |
|----|-------------|----------|
| PLAY-001 | Free-form Ladder Editor without constraints | M |
| PLAY-002 | Save programs (My Programs) | M |
| PLAY-003 | Auto-save every 30 seconds | M |
| PLAY-004 | Run simulation dari Playground | M |
| PLAY-005 | Share to Community from Playground | M |
| PLAY-006 | Import exercise as starting point | S |
| PLAY-007 | Multiple program slots (5 free, unlimited pro) | S |
| PLAY-008 | Program naming and tagging | S |

## 10.17 Project-Based Learning (PROJECT)

| ID | Requirement | Priority |
|----|-------------|----------|
| PROJECT-001 | Guided projects (multi-exercise with narrative) | S |
| PROJECT-002 | Project phases (planning → implementation → testing) | S |
| PROJECT-003 | Project progress tracking | S |
| PROJECT-004 | Factory simulation integration | S |
| PROJECT-005 | Project submission and grading | S |
| PROJECT-006 | Project certificate | S |
| PROJECT-007 | Community showcase for projects | C |

## 10.18 User Profile & Settings (PROFILE)

| ID | Requirement | Priority |
|----|-------------|----------|
| PROFILE-001 | Edit display name, avatar, bio | M |
| PROFILE-002 | Change password | M |
| PROFILE-003 | Change email | M |
| PROFILE-004 | Notification preferences | S |
| PROFILE-005 | Language preference | S |
| PROFILE-006 | Theme: light/dark/system | M |
| PROFILE-007 | Delete account (GDPR compliance) | M |
| PROFILE-008 | Download my data | S |
| PROFILE-009 | Subscription management | M |
| PROFILE-010 | Learning stats page | S |

## 10.19 Admin Panel (ADMIN)

| ID | Requirement | Priority |
|----|-------------|----------|
| ADMIN-001 | User management (view, ban, promote) | M |
| ADMIN-002 | Content management (exercises, lessons, quizzes) | M |
| ADMIN-003 | Exercise CRUD with test case builder | M |
| ADMIN-004 | Analytics dashboard | M |
| ADMIN-005 | Community moderation | M |
| ADMIN-006 | Revenue dashboard | S |
| ADMIN-007 | Feature flag management | S |

---

# 11. Non-Functional Requirements

## 11.1 Performance Requirements

| Requirement | Target | Critical |
|-------------|--------|---------|
| Page load (LCP) | < 2.5 seconds on 4G | Yes |
| API response (P50) | < 150ms | Yes |
| API response (P95) | < 500ms | Yes |
| API response (P99) | < 1000ms | Yes |
| PLC simulation tick | < 50ms per scan cycle | Yes |
| Concurrent users supported | 1,000 simultaneous | Yes |
| Max users before scaling | 50,000 registered | Yes |
| Database query (P95) | < 100ms | Yes |
| File upload speed | < 5 seconds for 5MB | No |
| WebSocket latency | < 100ms | Yes |
| Time to Interactive (TTI) | < 3.5 seconds | Yes |
| First Contentful Paint (FCP) | < 1.8 seconds | Yes |

## 11.2 Scalability Requirements

| Scenario | Requirement |
|----------|-------------|
| Horizontal scaling | Backend harus stateless, scale via load balancer |
| Database | Connection pooling, read replicas for analytics |
| Caching | Redis untuk session, rate limiting, frequently accessed data |
| CDN | Static assets via Cloudflare CDN (global edge) |
| Auto-scaling | Vercel serverless functions auto-scale |
| Queue | Bull/BullMQ untuk heavy jobs (grading, AI calls) |

## 11.3 Reliability Requirements

| Requirement | Target |
|-------------|--------|
| System uptime (SLA) | 99.5% monthly (max 3.6 hours downtime/month) |
| Planned maintenance window | Max 30 min, during off-peak (2–4 AM WIB) |
| Data backup frequency | Daily automated backup, 30-day retention |
| Recovery Time Objective (RTO) | < 4 hours |
| Recovery Point Objective (RPO) | < 24 hours |
| Disaster recovery | Multi-region backup (primary: Singapore, secondary: Tokyo) |

## 11.4 Security Requirements

| Category | Requirement |
|----------|-------------|
| Authentication | Bcrypt password hashing (min cost factor 12) |
| Transport | HTTPS/TLS 1.3 enforced everywhere |
| CSRF | SameSite cookies + CSRF tokens |
| XSS | Content Security Policy headers, input sanitization |
| SQL Injection | Parameterized queries via Drizzle ORM only |
| Rate Limiting | Per-IP and per-user limits on all sensitive endpoints |
| Secret Management | Environment variables via Vercel/Railway secret management |
| Dependency Security | Automated Dependabot PRs, npm audit in CI |
| OWASP Compliance | Address OWASP Top 10 vulnerabilities |
| Data Encryption | Sensitive fields encrypted at rest |
| Audit Logging | Auth events, admin actions logged immutably |
| PCI DSS | Payment processing via Stripe (PCI-compliant), no card data stored |

## 11.5 Compliance Requirements

| Regulation | Requirement |
|------------|-------------|
| GDPR (for EU users) | Cookie consent, data deletion, data portability |
| Indonesia PDP Law | Consent management, data localization consideration |
| COPPA | No users under 13 (enforce via DOB check) |
| Accessibility | WCAG 2.1 Level AA minimum |
| Payment | Stripe handles PCI DSS, no raw card data in system |

## 11.6 Usability Requirements

| Requirement | Standard |
|-------------|----------|
| Accessibility | WCAG 2.1 Level AA |
| Mobile responsiveness | Fully functional on 320px–2560px width |
| Browser support | Chrome 90+, Firefox 88+, Safari 14+, Edge 90+ |
| Mobile OS | iOS 14+, Android 10+ |
| Error messages | Clear, actionable, user-friendly (no technical jargon) |
| Onboarding | New user completes first exercise within 10 minutes |
| Loading states | Skeleton screens, no blank pages |
| Empty states | Helpful guidance in empty state screens |
| Keyboard navigation | Full keyboard navigation for core features |
| Screen reader | ARIA labels on all interactive elements |

## 11.7 Maintainability Requirements

| Requirement | Standard |
|-------------|----------|
| Code coverage | ≥ 70% unit test coverage |
| Code style | ESLint + Prettier enforced via pre-commit hooks |
| Type safety | TypeScript strict mode, no `any` in production code |
| Documentation | JSDoc on all public functions, README per module |
| Dependency updates | Automated weekly via Dependabot |
| Changelog | Conventional commits + auto-generated CHANGELOG |
| Feature flags | LaunchDarkly or built-in flags for controlled rollout |

---

# 12. Complete User Flows

## 12.1 Registration & Onboarding Flow

```mermaid
flowchart TD
    A([Landing Page]) --> B{Choose Auth Method}
    B --> C[Email Registration Form]
    B --> D[Google OAuth]
    B --> E[GitHub OAuth]
    
    C --> F[Submit email + password]
    F --> G[Backend creates user]
    G --> H[Send verification email]
    H --> I[Email Verification Page]
    I --> J{Email verified?}
    J -->|No| K[Resend email option]
    K --> H
    J -->|Yes| L[Onboarding Flow]
    
    D --> M[Google OAuth Redirect]
    M --> N[OAuth callback]
    N --> O{New user?}
    O -->|Yes| L
    O -->|No| P[Dashboard]
    
    E --> Q[GitHub OAuth Redirect]
    Q --> R[OAuth callback]
    R --> S{New user?}
    S -->|Yes| L
    S -->|No| P
    
    L --> T[Step 1: Profile setup - name, avatar]
    T --> U[Step 2: Background quiz - experience level]
    U --> V[Step 3: Goal setting - learning objectives]
    V --> W[Step 4: Recommended roadmap]
    W --> X[Step 5: First lesson preview]
    X --> P[Dashboard]
```

## 12.2 Exercise Attempt Flow

```mermaid
flowchart TD
    A([Roadmap]) --> B[Select Exercise]
    B --> C[Exercise Page Loads]
    C --> D[Read Problem Statement]
    D --> E[Open Ladder Editor]
    E --> F[Build Ladder Diagram]
    F --> G{Test locally?}
    G -->|Yes| H[Click RUN]
    H --> I[PLC Simulator executes]
    I --> J[View I/O states]
    J --> F
    G -->|No| K[Click SUBMIT]
    K --> L[Auto-Grading Engine]
    L --> M{All test cases pass?}
    M -->|Yes| N[🎉 Exercise Complete!]
    N --> O[Award XP]
    O --> P[Check achievements]
    P --> Q[Suggest next exercise]
    M -->|No| R[Show failed test cases]
    R --> S{Want hint?}
    S -->|Yes| T[Show next progressive hint]
    T --> F
    S -->|No| U{AI Tutor?}
    U -->|Yes| V[Open AI Tutor chat]
    V --> W[AI analyzes ladder + explains issue]
    W --> F
    U -->|No| F
```

## 12.3 PLC Simulation Flow

```mermaid
flowchart TD
    A[User submits Ladder JSON] --> B[Parse Ladder JSON]
    B --> C[Initialize I/O table]
    C --> D[Start PLC Scan Cycle]
    D --> E[PHASE 1: Read Inputs]
    E --> F[Copy physical input states to input image register]
    F --> G[PHASE 2: Execute Program]
    G --> H[Evaluate rung 0]
    H --> I{More rungs?}
    I -->|Yes| J[Evaluate rung N+1]
    J --> I
    I -->|No| K[PHASE 3: Update Outputs]
    K --> L[Copy output image register to physical outputs]
    L --> M[Update UI visualization]
    M --> N{Continue simulation?}
    N -->|Yes| O[Wait scan cycle time]
    O --> E
    N -->|No| P[Stop]
    
    E --> Q[Check for forced I/O overrides]
    G --> R[Update timer/counter accumulator values]
    K --> S[Trigger factory simulation update]
```

## 12.4 AI Tutor Interaction Flow

```mermaid
sequenceDiagram
    participant U as User
    participant FE as Frontend
    participant BE as Backend
    participant AI as OpenAI API
    participant DB as Database

    U->>FE: Click "Ask AI Tutor"
    FE->>FE: Serialize current ladder JSON
    FE->>BE: POST /api/ai/hint {exerciseId, ladderJson, question, chatHistory}
    BE->>DB: Get exercise context (problem, test cases, solution hints)
    DB-->>BE: Exercise data
    BE->>BE: Check rate limit (Redis)
    BE->>BE: Build system prompt with context
    BE->>AI: POST /v1/messages {system, messages, stream:true}
    AI-->>BE: Stream tokens
    BE-->>FE: Stream response via SSE
    FE->>FE: Render streaming markdown
    FE->>U: Display AI response
    U->>FE: Rate response (👍/👎)
    FE->>BE: POST /api/ai/feedback {messageId, rating}
    BE->>DB: Store feedback
```

## 12.5 Certificate Issuance Flow

```mermaid
flowchart TD
    A[User completes all exercises in track] --> B[System checks completion criteria]
    B --> C{All required exercises passed?}
    C -->|No| D[Show remaining requirements]
    C -->|Yes| E{Quiz scores pass threshold?}
    E -->|No| F[Prompt retake quiz]
    E -->|Yes| G{User is Pro tier?}
    G -->|No| H[Prompt upgrade to Pro]
    G -->|Yes| I[Generate certificate]
    I --> J[Create unique verification ID]
    J --> K[Store certificate in DB]
    K --> L[Generate PDF via template]
    L --> M[Store PDF in object storage]
    M --> N[Send email with certificate]
    N --> O[Show certificate page]
    O --> P[User downloads PDF]
    O --> Q[User copies verification URL]
    Q --> R[Share on LinkedIn/social]
```

---

# 13. Information Architecture & Sitemap

## 13.1 Information Architecture

```
PLC Playground
├── Public Routes (unauthenticated)
│   ├── / (Landing Page)
│   ├── /login
│   ├── /register
│   ├── /forgot-password
│   ├── /reset-password/:token
│   ├── /verify-email/:token
│   ├── /pricing
│   ├── /about
│   ├── /blog
│   │   ├── /blog/:slug
│   ├── /certificate/:id (Public verification)
│   ├── /community (Read-only for guests)
│   └── /u/:username (Public profile)
│
├── Auth Routes (authenticated)
│   ├── /dashboard (Home)
│   ├── /onboarding (First-time setup)
│   │
│   ├── /learn (Roadmap)
│   │   ├── /learn/roadmap
│   │   ├── /learn/:moduleSlug (Module page)
│   │   │   ├── /learn/:moduleSlug/lessons/:lessonSlug
│   │   │   └── /learn/:moduleSlug/quiz/:quizId
│   │   └── /learn/progress
│   │
│   ├── /exercise (Exercise Hub)
│   │   ├── /exercise (List/filter)
│   │   ├── /exercise/:exerciseId (Exercise page)
│   │   └── /exercise/history
│   │
│   ├── /playground (Free coding)
│   │   ├── /playground (New session)
│   │   └── /playground/:programId (Saved program)
│   │
│   ├── /projects (Project-Based Learning)
│   │   ├── /projects (List)
│   │   └── /projects/:projectId
│   │
│   ├── /community (Social)
│   │   ├── /community (Feed)
│   │   ├── /community/:shareId (Shared diagram)
│   │   └── /community/new (Create share)
│   │
│   ├── /leaderboard
│   │   ├── /leaderboard/global
│   │   └── /leaderboard/friends
│   │
│   ├── /achievements
│   ├── /certificates
│   │
│   ├── /settings
│   │   ├── /settings/profile
│   │   ├── /settings/account
│   │   ├── /settings/notifications
│   │   ├── /settings/subscription
│   │   └── /settings/privacy
│   │
│   └── /u/:username (Own profile)
│
└── Admin Routes (/admin/*) - role: admin only
    ├── /admin/dashboard
    ├── /admin/users
    ├── /admin/content
    │   ├── /admin/content/modules
    │   ├── /admin/content/exercises
    │   └── /admin/content/quizzes
    ├── /admin/community
    └── /admin/analytics
```

## 13.2 Navigation Structure

### Primary Navigation (Authenticated)
```
[Logo]  Learn  Practice  Community  Leaderboard  [Playground]  [🔔] [Avatar]
```

### Mobile Navigation (Bottom Bar)
```
[🏠 Home]  [📚 Learn]  [⚡ Practice]  [👥 Community]  [👤 Profile]
```

### Dashboard Sidebar (Desktop)
```
📊 Dashboard
──────────────
📚 Roadmap
  ├── Basic
  ├── Intermediate
  └── Advanced
⚡ Exercises
🛝 Playground
🏗️ Projects
──────────────
👥 Community
🏆 Leaderboard
🏅 Achievements
📜 Certificates
──────────────
⚙️ Settings
```

---

# 14. Feature Breakdown & Prioritization

## 14.1 Feature Matrix (MoSCoW)

```
MVP (Launch) = M items
V1.1 (Month 2–3) = S items  
V1.2 (Month 4–6) = C items
V2 (Month 7+) = W items
```

## 14.2 MVP Feature Set

**Core Value Proposition (Must Ship for Launch):**
1. ✅ Authentication (Email + Google)
2. ✅ Landing Page
3. ✅ Dashboard with progress
4. ✅ Basic → Intermediate Roadmap
5. ✅ Lesson content viewer
6. ✅ Ladder Editor (basic elements)
7. ✅ PLC Simulator (scan cycle)
8. ✅ 50+ Exercises with auto-grading
9. ✅ Quiz system
10. ✅ AI Tutor (hint mode)
11. ✅ XP + Level system
12. ✅ Daily streak
13. ✅ Playground
14. ✅ Certificate (Pro)
15. ✅ Subscription (Stripe)

## 14.3 Feature Prioritization Matrix

| Feature | Impact | Effort | Priority Score | Sprint |
|---------|--------|--------|----------------|--------|
| PLC Simulator | Very High | Very High | 9/10 | S1–S4 |
| Ladder Editor | Very High | Very High | 9/10 | S1–S4 |
| Auto-Grading | Very High | High | 9/10 | S3–S5 |
| Exercise Library | Very High | High | 9/10 | S2–S6 |
| Auth System | High | Medium | 8/10 | S1 |
| Dashboard | High | Medium | 8/10 | S2 |
| AI Tutor | High | High | 8/10 | S4–S6 |
| Roadmap | High | Medium | 7/10 | S2–S3 |
| Gamification | Medium | Medium | 7/10 | S5–S7 |
| Community | Medium | Medium | 6/10 | S7–S9 |
| Factory Sim | Medium | High | 6/10 | S6–S8 |
| Certificate | Medium | Low | 6/10 | S7 |
| Leaderboard | Low | Low | 5/10 | S8 |
| Projects | Low | High | 4/10 | S9–S12 |

