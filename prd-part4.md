
---

# 23. Database Design (ERD & Schema)

## 23.1 Entity Relationship Diagram

```mermaid
erDiagram
    USERS {
        uuid id PK
        string email UK
        string display_name
        string avatar_url
        string password_hash
        string role
        string subscription_tier
        string subscription_id
        timestamp subscription_expires_at
        string timezone
        string language_preference
        boolean email_verified
        timestamp email_verified_at
        int total_xp
        int current_level
        int current_streak
        int longest_streak
        date last_active_date
        int streak_freezes_available
        timestamp created_at
        timestamp updated_at
        timestamp deleted_at
    }

    OAUTH_ACCOUNTS {
        uuid id PK
        uuid user_id FK
        string provider
        string provider_account_id
        string access_token
        string refresh_token
        timestamp token_expires_at
        timestamp created_at
    }

    MODULES {
        uuid id PK
        string slug UK
        string title
        string title_id
        string description
        string description_id
        int order_index
        string difficulty_level
        boolean is_published
        timestamp published_at
        timestamp created_at
        timestamp updated_at
    }

    LESSONS {
        uuid id PK
        uuid module_id FK
        string slug UK
        string title
        string title_id
        text content_markdown
        text content_markdown_id
        int order_index
        int estimated_minutes
        boolean is_published
        timestamp created_at
        timestamp updated_at
    }

    QUIZZES {
        uuid id PK
        uuid lesson_id FK
        uuid module_id FK
        string title
        int pass_threshold
        int max_attempts
        boolean randomize_questions
        timestamp created_at
    }

    QUIZ_QUESTIONS {
        uuid id PK
        uuid quiz_id FK
        text question_text
        string question_type
        json options
        json correct_answers
        text explanation
        int order_index
        int points
    }

    EXERCISES {
        uuid id PK
        uuid module_id FK
        uuid lesson_id FK
        string slug UK
        string title
        string title_id
        text problem_statement
        text problem_statement_id
        text expected_behavior
        int difficulty
        string category
        json tags
        int estimated_minutes
        json starter_ladder
        json forbidden_elements
        json required_elements
        int max_rungs
        boolean is_published
        float avg_completion_rate
        float avg_attempts_to_pass
        float avg_time_minutes
        timestamp created_at
        timestamp updated_at
    }

    EXERCISE_HINTS {
        uuid id PK
        uuid exercise_id FK
        int level
        text content
        text content_id
    }

    TEST_CASES {
        uuid id PK
        uuid exercise_id FK
        string scenario
        json initial_inputs
        json initial_outputs
        json initial_relays
        json initial_timers
        json initial_counters
        json initial_registers
        json steps
        json expected_outputs
        json expected_relays
        json expected_timer_done
        json expected_counter_done
        json expected_registers
        int weight
        boolean is_required
        int order_index
    }

    USER_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid module_id FK
        float completion_percentage
        int xp_earned
        timestamp started_at
        timestamp completed_at
        timestamp updated_at
    }

    USER_LESSON_PROGRESS {
        uuid id PK
        uuid user_id FK
        uuid lesson_id FK
        boolean is_read
        timestamp read_at
        timestamp created_at
    }

    EXERCISE_SUBMISSIONS {
        uuid id PK
        uuid user_id FK
        uuid exercise_id FK
        json ladder_json
        boolean passed
        int score
        int passed_test_cases
        int total_test_cases
        json test_case_results
        int execution_time_ms
        int attempt_number
        timestamp submitted_at
    }

    QUIZ_ATTEMPTS {
        uuid id PK
        uuid user_id FK
        uuid quiz_id FK
        json answers
        int score
        int max_score
        boolean passed
        int attempt_number
        timestamp started_at
        timestamp completed_at
    }

    SAVED_PROGRAMS {
        uuid id PK
        uuid user_id FK
        string name
        text description
        json ladder_json
        string visibility
        string share_token UK
        int likes_count
        int forks_count
        int views_count
        json tags
        timestamp created_at
        timestamp updated_at
    }

    PROGRAM_LIKES {
        uuid id PK
        uuid user_id FK
        uuid program_id FK
        timestamp created_at
    }

    PROGRAM_COMMENTS {
        uuid id PK
        uuid program_id FK
        uuid user_id FK
        uuid parent_comment_id FK
        text content
        boolean is_deleted
        timestamp created_at
        timestamp updated_at
    }

    ACHIEVEMENTS {
        uuid id PK
        string name UK
        string name_id
        text description
        text description_id
        string icon
        string category
        json criteria
        int xp_reward
        string rarity
        boolean is_secret
    }

    USER_ACHIEVEMENTS {
        uuid id PK
        uuid user_id FK
        uuid achievement_id FK
        timestamp unlocked_at
    }

    XP_TRANSACTIONS {
        uuid id PK
        uuid user_id FK
        int amount
        string source_type
        uuid source_id
        string description
        int balance_after
        timestamp created_at
    }

    CERTIFICATES {
        uuid id PK
        uuid user_id FK
        uuid module_id FK
        string verification_id UK
        string pdf_url
        timestamp issued_at
        boolean is_revoked
    }

    AI_INTERACTIONS {
        uuid id PK
        uuid user_id FK
        uuid exercise_id FK
        string session_id
        string role
        text content
        int tokens_used
        int hint_level
        boolean is_rated
        int rating
        timestamp created_at
    }

    NOTIFICATIONS {
        uuid id PK
        uuid user_id FK
        string type
        string title
        text body
        json data
        boolean is_read
        timestamp read_at
        timestamp created_at
    }

    USERS ||--o{ OAUTH_ACCOUNTS : "has"
    USERS ||--o{ USER_PROGRESS : "tracks"
    USERS ||--o{ USER_LESSON_PROGRESS : "reads"
    USERS ||--o{ EXERCISE_SUBMISSIONS : "submits"
    USERS ||--o{ QUIZ_ATTEMPTS : "attempts"
    USERS ||--o{ SAVED_PROGRAMS : "saves"
    USERS ||--o{ PROGRAM_LIKES : "likes"
    USERS ||--o{ PROGRAM_COMMENTS : "comments"
    USERS ||--o{ USER_ACHIEVEMENTS : "earns"
    USERS ||--o{ XP_TRANSACTIONS : "earns"
    USERS ||--o{ CERTIFICATES : "receives"
    USERS ||--o{ AI_INTERACTIONS : "chats"
    USERS ||--o{ NOTIFICATIONS : "receives"
    
    MODULES ||--o{ LESSONS : "contains"
    MODULES ||--o{ EXERCISES : "contains"
    MODULES ||--o{ USER_PROGRESS : "tracked_by"
    MODULES ||--o{ CERTIFICATES : "awards"
    
    LESSONS ||--o{ QUIZZES : "has"
    LESSONS ||--o{ EXERCISES : "has"
    LESSONS ||--o{ USER_LESSON_PROGRESS : "tracked_by"
    
    QUIZZES ||--o{ QUIZ_QUESTIONS : "contains"
    QUIZZES ||--o{ QUIZ_ATTEMPTS : "attempted_by"
    
    EXERCISES ||--o{ EXERCISE_HINTS : "has"
    EXERCISES ||--o{ TEST_CASES : "has"
    EXERCISES ||--o{ EXERCISE_SUBMISSIONS : "receives"
    EXERCISES ||--o{ AI_INTERACTIONS : "context_for"
    
    SAVED_PROGRAMS ||--o{ PROGRAM_LIKES : "receives"
    SAVED_PROGRAMS ||--o{ PROGRAM_COMMENTS : "receives"
    
    ACHIEVEMENTS ||--o{ USER_ACHIEVEMENTS : "earned_by"
```

---

# 24. Drizzle ORM Schema

## 24.1 Complete Schema File

```typescript
// src/db/schema.ts
import {
  pgTable, uuid, text, varchar, integer, boolean, timestamp,
  date, real, jsonb, unique, index, pgEnum
} from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';
import { createId } from '@paralleldrive/cuid2';

// Enums
export const userRoleEnum = pgEnum('user_role', ['user', 'pro', 'instructor', 'admin']);
export const subscriptionTierEnum = pgEnum('subscription_tier', ['free', 'pro', 'team', 'institutional']);
export const difficultyEnum = pgEnum('difficulty', ['1', '2', '3', '4', '5']);
export const visibilityEnum = pgEnum('visibility', ['public', 'private', 'unlisted']);
export const achievementCategoryEnum = pgEnum('achievement_category', ['learning', 'exercises', 'streak', 'community', 'special']);
export const rarityEnum = pgEnum('rarity', ['common', 'uncommon', 'rare', 'epic', 'legendary']);
export const questionTypeEnum = pgEnum('question_type', ['single_choice', 'multiple_choice', 'true_false', 'fill_blank']);
export const xpSourceEnum = pgEnum('xp_source', ['lesson', 'quiz', 'exercise', 'project', 'community', 'achievement', 'streak', 'daily_login']);
export const notificationTypeEnum = pgEnum('notification_type', ['achievement', 'streak', 'comment', 'like', 'system', 'subscription']);

// === USERS ===
export const users = pgTable('users', {
  id: uuid('id').primaryKey().defaultRandom(),
  email: varchar('email', { length: 255 }).unique().notNull(),
  displayName: varchar('display_name', { length: 100 }).notNull(),
  avatarUrl: text('avatar_url'),
  bio: text('bio'),
  passwordHash: text('password_hash'),
  role: userRoleEnum('role').default('user').notNull(),
  subscriptionTier: subscriptionTierEnum('subscription_tier').default('free').notNull(),
  subscriptionId: varchar('subscription_id', { length: 255 }),
  subscriptionExpiresAt: timestamp('subscription_expires_at'),
  timezone: varchar('timezone', { length: 100 }).default('Asia/Jakarta'),
  languagePreference: varchar('language_preference', { length: 10 }).default('id'),
  emailVerified: boolean('email_verified').default(false).notNull(),
  emailVerifiedAt: timestamp('email_verified_at'),
  
  // Gamification
  totalXp: integer('total_xp').default(0).notNull(),
  currentLevel: integer('current_level').default(1).notNull(),
  currentStreak: integer('current_streak').default(0).notNull(),
  longestStreak: integer('longest_streak').default(0).notNull(),
  lastActiveDate: date('last_active_date'),
  streakFreezesAvailable: integer('streak_freezes_available').default(0).notNull(),
  
  // Timestamps
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
  deletedAt: timestamp('deleted_at'),
}, (table) => ({
  emailIdx: index('users_email_idx').on(table.email),
  roleIdx: index('users_role_idx').on(table.role),
  totalXpIdx: index('users_total_xp_idx').on(table.totalXp),
}));

// === OAUTH ACCOUNTS ===
export const oauthAccounts = pgTable('oauth_accounts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  provider: varchar('provider', { length: 50 }).notNull(),  // 'google', 'github'
  providerAccountId: varchar('provider_account_id', { length: 255 }).notNull(),
  accessToken: text('access_token'),
  refreshToken: text('refresh_token'),
  tokenExpiresAt: timestamp('token_expires_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  providerAccountIdx: unique().on(table.provider, table.providerAccountId),
}));

// === MODULES ===
export const modules = pgTable('modules', {
  id: uuid('id').primaryKey().defaultRandom(),
  slug: varchar('slug', { length: 100 }).unique().notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  titleId: varchar('title_id', { length: 255 }),
  description: text('description'),
  descriptionId: text('description_id'),
  iconEmoji: varchar('icon_emoji', { length: 10 }),
  orderIndex: integer('order_index').notNull(),
  difficultyLevel: varchar('difficulty_level', { length: 20 }).notNull(),
  prerequisiteIds: jsonb('prerequisite_ids').default('[]'),
  isPublished: boolean('is_published').default(false).notNull(),
  publishedAt: timestamp('published_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
});

// === LESSONS ===
export const lessons = pgTable('lessons', {
  id: uuid('id').primaryKey().defaultRandom(),
  moduleId: uuid('module_id').references(() => modules.id, { onDelete: 'cascade' }).notNull(),
  slug: varchar('slug', { length: 100 }).unique().notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  titleId: varchar('title_id', { length: 255 }),
  contentMarkdown: text('content_markdown').notNull(),
  contentMarkdownId: text('content_markdown_id'),
  orderIndex: integer('order_index').notNull(),
  estimatedMinutes: integer('estimated_minutes').default(10).notNull(),
  isPublished: boolean('is_published').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  moduleIdIdx: index('lessons_module_id_idx').on(table.moduleId),
}));

// === QUIZZES ===
export const quizzes = pgTable('quizzes', {
  id: uuid('id').primaryKey().defaultRandom(),
  lessonId: uuid('lesson_id').references(() => lessons.id, { onDelete: 'set null' }),
  moduleId: uuid('module_id').references(() => modules.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  passThreshold: integer('pass_threshold').default(70).notNull(),
  maxAttempts: integer('max_attempts').default(3).notNull(),
  randomizeQuestions: boolean('randomize_questions').default(false).notNull(),
  xpReward: integer('xp_reward').default(20).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// === QUIZ QUESTIONS ===
export const quizQuestions = pgTable('quiz_questions', {
  id: uuid('id').primaryKey().defaultRandom(),
  quizId: uuid('quiz_id').references(() => quizzes.id, { onDelete: 'cascade' }).notNull(),
  questionText: text('question_text').notNull(),
  questionType: questionTypeEnum('question_type').notNull(),
  options: jsonb('options'),           // [{id, text}]
  correctAnswers: jsonb('correct_answers').notNull(), // [optionId] or string
  explanation: text('explanation'),
  explanationId: text('explanation_id'),
  orderIndex: integer('order_index').notNull(),
  points: integer('points').default(1).notNull(),
});

// === EXERCISES ===
export const exercises = pgTable('exercises', {
  id: uuid('id').primaryKey().defaultRandom(),
  moduleId: uuid('module_id').references(() => modules.id, { onDelete: 'set null' }),
  lessonId: uuid('lesson_id').references(() => lessons.id, { onDelete: 'set null' }),
  slug: varchar('slug', { length: 100 }).unique().notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  titleId: varchar('title_id', { length: 255 }),
  problemStatement: text('problem_statement').notNull(),
  problemStatementId: text('problem_statement_id'),
  expectedBehavior: text('expected_behavior').notNull(),
  difficulty: integer('difficulty').notNull(),  // 1–5
  category: varchar('category', { length: 50 }).notNull(),
  tags: jsonb('tags').default('[]'),
  estimatedMinutes: integer('estimated_minutes').default(15).notNull(),
  starterLadder: jsonb('starter_ladder'),
  forbiddenElements: jsonb('forbidden_elements').default('[]'),
  requiredElements: jsonb('required_elements').default('[]'),
  maxRungs: integer('max_rungs'),
  isPublished: boolean('is_published').default(false).notNull(),
  
  // Computed stats (updated via background job)
  avgCompletionRate: real('avg_completion_rate').default(0),
  avgAttemptsToPass: real('avg_attempts_to_pass').default(0),
  avgTimeMinutes: real('avg_time_minutes').default(0),
  
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  moduleIdIdx: index('exercises_module_id_idx').on(table.moduleId),
  difficultyIdx: index('exercises_difficulty_idx').on(table.difficulty),
  slugIdx: index('exercises_slug_idx').on(table.slug),
}));

// === EXERCISE HINTS ===
export const exerciseHints = pgTable('exercise_hints', {
  id: uuid('id').primaryKey().defaultRandom(),
  exerciseId: uuid('exercise_id').references(() => exercises.id, { onDelete: 'cascade' }).notNull(),
  level: integer('level').notNull(),  // 1, 2, or 3
  content: text('content').notNull(),
  contentId: text('content_id'),
});

// === TEST CASES ===
export const testCases = pgTable('test_cases', {
  id: uuid('id').primaryKey().defaultRandom(),
  exerciseId: uuid('exercise_id').references(() => exercises.id, { onDelete: 'cascade' }).notNull(),
  scenario: varchar('scenario', { length: 255 }).notNull(),
  initialInputs: jsonb('initial_inputs').default('{}').notNull(),
  initialOutputs: jsonb('initial_outputs').default('{}').notNull(),
  initialRelays: jsonb('initial_relays').default('{}').notNull(),
  initialTimers: jsonb('initial_timers').default('{}').notNull(),
  initialCounters: jsonb('initial_counters').default('{}').notNull(),
  initialRegisters: jsonb('initial_registers').default('{}').notNull(),
  steps: jsonb('steps').default('[]').notNull(),
  expectedOutputs: jsonb('expected_outputs').notNull(),
  expectedRelays: jsonb('expected_relays'),
  expectedTimerDone: jsonb('expected_timer_done'),
  expectedCounterDone: jsonb('expected_counter_done'),
  expectedRegisters: jsonb('expected_registers'),
  weight: integer('weight').default(1).notNull(),
  isRequired: boolean('is_required').default(true).notNull(),
  orderIndex: integer('order_index').notNull(),
}, (table) => ({
  exerciseIdIdx: index('test_cases_exercise_id_idx').on(table.exerciseId),
}));

// === USER PROGRESS ===
export const userProgress = pgTable('user_progress', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  moduleId: uuid('module_id').references(() => modules.id, { onDelete: 'cascade' }).notNull(),
  completionPercentage: real('completion_percentage').default(0).notNull(),
  xpEarned: integer('xp_earned').default(0).notNull(),
  startedAt: timestamp('started_at').defaultNow().notNull(),
  completedAt: timestamp('completed_at'),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userModuleUnique: unique().on(table.userId, table.moduleId),
  userIdIdx: index('user_progress_user_id_idx').on(table.userId),
}));

// === USER LESSON PROGRESS ===
export const userLessonProgress = pgTable('user_lesson_progress', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  lessonId: uuid('lesson_id').references(() => lessons.id, { onDelete: 'cascade' }).notNull(),
  isRead: boolean('is_read').default(false).notNull(),
  readAt: timestamp('read_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userLessonUnique: unique().on(table.userId, table.lessonId),
}));

// === EXERCISE SUBMISSIONS ===
export const exerciseSubmissions = pgTable('exercise_submissions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  exerciseId: uuid('exercise_id').references(() => exercises.id, { onDelete: 'cascade' }).notNull(),
  ladderJson: jsonb('ladder_json').notNull(),
  passed: boolean('passed').notNull(),
  score: integer('score').notNull(),
  passedTestCases: integer('passed_test_cases').notNull(),
  totalTestCases: integer('total_test_cases').notNull(),
  testCaseResults: jsonb('test_case_results').notNull(),
  executionTimeMs: integer('execution_time_ms'),
  attemptNumber: integer('attempt_number').notNull(),
  submittedAt: timestamp('submitted_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('exercise_submissions_user_id_idx').on(table.userId),
  exerciseIdIdx: index('exercise_submissions_exercise_id_idx').on(table.exerciseId),
  userExerciseIdx: index('exercise_submissions_user_exercise_idx').on(table.userId, table.exerciseId),
}));

// === QUIZ ATTEMPTS ===
export const quizAttempts = pgTable('quiz_attempts', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  quizId: uuid('quiz_id').references(() => quizzes.id, { onDelete: 'cascade' }).notNull(),
  answers: jsonb('answers').notNull(),
  score: integer('score').notNull(),
  maxScore: integer('max_score').notNull(),
  passed: boolean('passed').notNull(),
  attemptNumber: integer('attempt_number').notNull(),
  startedAt: timestamp('started_at').notNull(),
  completedAt: timestamp('completed_at'),
});

// === SAVED PROGRAMS ===
export const savedPrograms = pgTable('saved_programs', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  name: varchar('name', { length: 255 }).notNull(),
  description: text('description'),
  ladderJson: jsonb('ladder_json').notNull(),
  visibility: visibilityEnum('visibility').default('private').notNull(),
  shareToken: varchar('share_token', { length: 100 }).unique(),
  likesCount: integer('likes_count').default(0).notNull(),
  forksCount: integer('forks_count').default(0).notNull(),
  viewsCount: integer('views_count').default(0).notNull(),
  tags: jsonb('tags').default('[]'),
  forkedFromId: uuid('forked_from_id'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
  updatedAt: timestamp('updated_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('saved_programs_user_id_idx').on(table.userId),
  visibilityIdx: index('saved_programs_visibility_idx').on(table.visibility),
  shareTokenIdx: index('saved_programs_share_token_idx').on(table.shareToken),
}));

// === PROGRAM LIKES ===
export const programLikes = pgTable('program_likes', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  programId: uuid('program_id').references(() => savedPrograms.id, { onDelete: 'cascade' }).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userProgramUnique: unique().on(table.userId, table.programId),
}));

// === ACHIEVEMENTS ===
export const achievements = pgTable('achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  name: varchar('name', { length: 100 }).unique().notNull(),
  nameId: varchar('name_id', { length: 100 }),
  description: text('description').notNull(),
  descriptionId: text('description_id'),
  icon: varchar('icon', { length: 50 }).notNull(),
  category: achievementCategoryEnum('category').notNull(),
  criteria: jsonb('criteria').notNull(),
  xpReward: integer('xp_reward').default(0).notNull(),
  rarity: rarityEnum('rarity').default('common').notNull(),
  isSecret: boolean('is_secret').default(false).notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
});

// === USER ACHIEVEMENTS ===
export const userAchievements = pgTable('user_achievements', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  achievementId: uuid('achievement_id').references(() => achievements.id, { onDelete: 'cascade' }).notNull(),
  unlockedAt: timestamp('unlocked_at').defaultNow().notNull(),
}, (table) => ({
  userAchievementUnique: unique().on(table.userId, table.achievementId),
  userIdIdx: index('user_achievements_user_id_idx').on(table.userId),
}));

// === XP TRANSACTIONS ===
export const xpTransactions = pgTable('xp_transactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  amount: integer('amount').notNull(),
  sourceType: xpSourceEnum('source_type').notNull(),
  sourceId: uuid('source_id'),
  description: varchar('description', { length: 255 }).notNull(),
  balanceAfter: integer('balance_after').notNull(),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('xp_transactions_user_id_idx').on(table.userId),
  createdAtIdx: index('xp_transactions_created_at_idx').on(table.createdAt),
}));

// === CERTIFICATES ===
export const certificates = pgTable('certificates', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  moduleId: uuid('module_id').references(() => modules.id, { onDelete: 'set null' }),
  verificationId: varchar('verification_id', { length: 50 }).unique().notNull(),
  pdfUrl: text('pdf_url').notNull(),
  issuedAt: timestamp('issued_at').defaultNow().notNull(),
  isRevoked: boolean('is_revoked').default(false).notNull(),
  revokedAt: timestamp('revoked_at'),
  revokedReason: text('revoked_reason'),
}, (table) => ({
  verificationIdIdx: index('certificates_verification_id_idx').on(table.verificationId),
  userIdIdx: index('certificates_user_id_idx').on(table.userId),
}));

// === AI INTERACTIONS ===
export const aiInteractions = pgTable('ai_interactions', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  exerciseId: uuid('exercise_id').references(() => exercises.id, { onDelete: 'set null' }),
  sessionId: varchar('session_id', { length: 100 }).notNull(),
  role: varchar('role', { length: 20 }).notNull(),   // 'user' | 'assistant'
  content: text('content').notNull(),
  tokensUsed: integer('tokens_used'),
  hintLevel: integer('hint_level'),
  isRated: boolean('is_rated').default(false).notNull(),
  rating: integer('rating'),    // 1 (thumbs down) | 2 (thumbs up)
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('ai_interactions_user_id_idx').on(table.userId),
  sessionIdIdx: index('ai_interactions_session_id_idx').on(table.sessionId),
}));

// === NOTIFICATIONS ===
export const notifications = pgTable('notifications', {
  id: uuid('id').primaryKey().defaultRandom(),
  userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
  type: notificationTypeEnum('type').notNull(),
  title: varchar('title', { length: 255 }).notNull(),
  body: text('body'),
  data: jsonb('data'),
  isRead: boolean('is_read').default(false).notNull(),
  readAt: timestamp('read_at'),
  createdAt: timestamp('created_at').defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index('notifications_user_id_idx').on(table.userId),
  isReadIdx: index('notifications_is_read_idx').on(table.isRead),
}));

// === RELATIONS ===
export const usersRelations = relations(users, ({ many }) => ({
  oauthAccounts: many(oauthAccounts),
  progress: many(userProgress),
  lessonProgress: many(userLessonProgress),
  submissions: many(exerciseSubmissions),
  quizAttempts: many(quizAttempts),
  savedPrograms: many(savedPrograms),
  achievements: many(userAchievements),
  xpTransactions: many(xpTransactions),
  certificates: many(certificates),
  aiInteractions: many(aiInteractions),
  notifications: many(notifications),
}));

export const modulesRelations = relations(modules, ({ many }) => ({
  lessons: many(lessons),
  exercises: many(exercises),
  userProgress: many(userProgress),
  certificates: many(certificates),
}));

export const exercisesRelations = relations(exercises, ({ one, many }) => ({
  module: one(modules, { fields: [exercises.moduleId], references: [modules.id] }),
  lesson: one(lessons, { fields: [exercises.lessonId], references: [lessons.id] }),
  hints: many(exerciseHints),
  testCases: many(testCases),
  submissions: many(exerciseSubmissions),
}));
```

---

# 25. REST API Specification

## 25.1 API Design Principles

- **Base URL:** `https://api.plcplayground.com/v1`
- **Protocol:** HTTPS only
- **Format:** JSON (Content-Type: application/json)
- **Auth:** Bearer token (JWT) in Authorization header
- **Versioning:** URL path versioning (/v1/, /v2/)
- **Pagination:** Cursor-based for feeds, offset for lists
- **Rate Limiting:** Per-user and per-IP, headers in response

### Standard Response Envelope

```typescript
// Success
{
  "success": true,
  "data": { ... },
  "meta": {
    "requestId": "req_abc123",
    "timestamp": "2026-06-01T10:00:00Z"
  }
}

// Error
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format",
    "details": [
      { "field": "email", "message": "Must be a valid email address" }
    ]
  },
  "meta": {
    "requestId": "req_abc123",
    "timestamp": "2026-06-01T10:00:00Z"
  }
}

// Paginated List
{
  "success": true,
  "data": [...],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalItems": 150,
    "totalPages": 8,
    "hasNextPage": true,
    "hasPrevPage": false
  }
}
```

## 25.2 Authentication Endpoints

### POST /auth/register
```http
POST /v1/auth/register
Content-Type: application/json

{
  "email": "budi@example.com",
  "password": "SecurePass123!",
  "displayName": "Budi Santoso"
}

Response 201:
{
  "success": true,
  "data": {
    "user": {
      "id": "usr_abc123",
      "email": "budi@example.com",
      "displayName": "Budi Santoso",
      "role": "user",
      "emailVerified": false
    },
    "message": "Registration successful. Please check your email to verify your account."
  }
}

Errors:
- 409 EMAIL_ALREADY_EXISTS
- 422 VALIDATION_ERROR (invalid email, weak password)
- 429 RATE_LIMIT_EXCEEDED
```

### POST /auth/login
```http
POST /v1/auth/login
Content-Type: application/json

{
  "email": "budi@example.com",
  "password": "SecurePass123!"
}

Response 200:
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGci...",
    "refreshToken": "rt_abc123",
    "expiresIn": 900,
    "user": {
      "id": "usr_abc123",
      "email": "budi@example.com",
      "displayName": "Budi Santoso",
      "role": "user",
      "subscriptionTier": "free",
      "totalXp": 250,
      "currentLevel": 2,
      "currentStreak": 5,
      "avatarUrl": "https://..."
    }
  }
}

Errors:
- 401 INVALID_CREDENTIALS
- 403 EMAIL_NOT_VERIFIED
- 429 RATE_LIMIT_EXCEEDED (5 attempts/15min)
```

### POST /auth/refresh
```http
POST /v1/auth/refresh
Content-Type: application/json

{ "refreshToken": "rt_abc123" }

Response 200:
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGci...",
    "expiresIn": 900
  }
}
```

### POST /auth/oauth/:provider
```http
POST /v1/auth/oauth/google
Content-Type: application/json

{ "code": "4/0AfJoh...", "redirectUri": "https://app.plcplayground.com/auth/callback/google" }

Response 200:
{
  "success": true,
  "data": {
    "accessToken": "eyJhbGci...",
    "refreshToken": "rt_abc123",
    "isNewUser": true,
    "user": { ... }
  }
}
```

### POST /auth/forgot-password
```http
POST /v1/auth/forgot-password
{ "email": "budi@example.com" }

Response 200:
{ "success": true, "data": { "message": "Reset link sent if email exists" } }
```

### POST /auth/reset-password
```http
POST /v1/auth/reset-password
{ "token": "reset_abc123", "newPassword": "NewSecurePass123!" }

Response 200:
{ "success": true, "data": { "message": "Password reset successful" } }
```

## 25.3 User Endpoints

### GET /users/me
```http
GET /v1/users/me
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "id": "usr_abc123",
    "email": "budi@example.com",
    "displayName": "Budi Santoso",
    "avatarUrl": "https://cdn.plcplayground.com/avatars/usr_abc123.jpg",
    "bio": "Mahasiswa teknik elektro yang belajar PLC",
    "role": "user",
    "subscriptionTier": "pro",
    "totalXp": 1250,
    "currentLevel": 4,
    "currentStreak": 12,
    "longestStreak": 15,
    "lastActiveDate": "2026-06-01",
    "emailVerified": true,
    "createdAt": "2026-05-01T10:00:00Z"
  }
}
```

### PATCH /users/me
```http
PATCH /v1/users/me
Authorization: Bearer {accessToken}

{
  "displayName": "Budi S.",
  "bio": "Updated bio",
  "timezone": "Asia/Jakarta",
  "languagePreference": "id"
}

Response 200: { "success": true, "data": { "user": { ... } } }
```

### GET /users/me/stats
```http
GET /v1/users/me/stats
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "totalXp": 1250,
    "currentLevel": 4,
    "xpToNextLevel": 250,
    "currentStreak": 12,
    "longestStreak": 15,
    "totalExercisesCompleted": 35,
    "totalLessonsRead": 28,
    "totalQuizzesPassed": 15,
    "totalTimeLearnedMinutes": 420,
    "achievementsCount": 12,
    "certificatesCount": 1,
    "moduleProgress": [
      {
        "moduleId": "mod_basic",
        "title": "PLC Basic",
        "completionPercentage": 75,
        "xpEarned": 500
      }
    ]
  }
}
```

## 25.4 Learning Content Endpoints

### GET /modules
```http
GET /v1/modules
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": [
    {
      "id": "mod_basic",
      "slug": "plc-basic",
      "title": "PLC Basic",
      "titleId": "Dasar PLC",
      "description": "...",
      "orderIndex": 1,
      "difficultyLevel": "beginner",
      "lessonCount": 12,
      "exerciseCount": 20,
      "quizCount": 3,
      "estimatedHours": 8,
      "isPublished": true,
      "userProgress": {
        "completionPercentage": 75,
        "xpEarned": 500,
        "startedAt": "2026-05-15T10:00:00Z"
      }
    }
  ]
}
```

### GET /modules/:moduleId/lessons
```http
GET /v1/modules/mod_basic/lessons
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": [
    {
      "id": "les_001",
      "slug": "introduction-to-plc",
      "title": "Pengenalan PLC",
      "orderIndex": 1,
      "estimatedMinutes": 10,
      "isRead": true,
      "readAt": "2026-05-15T11:00:00Z"
    }
  ]
}
```

### GET /lessons/:lessonId
```http
GET /v1/lessons/les_001
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "id": "les_001",
    "moduleId": "mod_basic",
    "slug": "introduction-to-plc",
    "title": "Pengenalan PLC",
    "contentMarkdown": "# Pengenalan PLC\n\n...",
    "estimatedMinutes": 10,
    "isRead": false,
    "prevLesson": { "id": "les_000", "slug": "...", "title": "..." },
    "nextLesson": { "id": "les_002", "slug": "...", "title": "..." }
  }
}
```

### POST /lessons/:lessonId/complete
```http
POST /v1/lessons/les_001/complete
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "xpEarned": 10,
    "totalXp": 1260,
    "newAchievements": [],
    "streakUpdated": true,
    "currentStreak": 13
  }
}
```

## 25.5 Exercise Endpoints

### GET /exercises
```http
GET /v1/exercises?moduleId=mod_basic&difficulty=2&page=1&pageSize=20
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": [...exercises with user completion status],
  "pagination": { ... }
}
```

### GET /exercises/:exerciseId
```http
GET /v1/exercises/ex_001
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "id": "ex_001",
    "slug": "start-stop-circuit",
    "title": "Start-Stop Circuit",
    "titleId": "Rangkaian Start-Stop",
    "problemStatement": "## Deskripsi\n\nBuat program PLC...",
    "expectedBehavior": "When X0 (START) is pressed...",
    "difficulty": 2,
    "category": "basic_contacts",
    "tags": ["contacts", "coils", "motor"],
    "estimatedMinutes": 15,
    "starterLadder": null,
    "forbiddenElements": [],
    "requiredElements": ["NO_CONTACT", "NC_CONTACT", "OUTPUT_COIL"],
    "testCasesCount": 4,
    
    "userStatus": {
      "hasAttempted": true,
      "hasPassed": false,
      "attempts": 2,
      "hintsUsed": 1,
      "bestScore": 75,
      "lastAttemptAt": "2026-06-01T09:00:00Z",
      "lastLadderJson": { ... }  // Auto-saved progress
    },
    
    "stats": {
      "avgCompletionRate": 0.62,
      "avgAttemptsToPass": 2.1,
      "avgTimeMinutes": 18
    }
  }
}
```

### POST /exercises/:exerciseId/submit
```http
POST /v1/exercises/ex_001/submit
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "ladderJson": { ... }  // Full LadderProgram JSON
}

Response 200:
{
  "success": true,
  "data": {
    "submissionId": "sub_abc123",
    "passed": false,
    "score": 75,
    "passedTestCases": 3,
    "totalTestCases": 4,
    "attemptNumber": 3,
    "xpEarned": 0,
    "testCaseResults": [
      {
        "testCaseId": "tc_001",
        "scenario": "Motor starts when START pressed",
        "passed": true,
        "assertions": [
          { "tag": "Y0", "expected": true, "actual": true, "passed": true, "message": "✓ Y0 is ON as expected" }
        ]
      },
      {
        "testCaseId": "tc_002",
        "scenario": "Motor stays on after START released (seal-in)",
        "passed": false,
        "assertions": [
          { "tag": "Y0", "expected": true, "actual": false, "passed": false, "message": "✗ Y0 expected ON, got OFF" }
        ]
      }
    ],
    "feedback": "Test case 'Motor stays on after START released' failed. Y0 expected ON but got OFF.",
    "newAchievements": [],
    "hintsAvailable": 2
  }
}
```

### POST /exercises/:exerciseId/hint
```http
POST /v1/exercises/ex_001/hint
Authorization: Bearer {accessToken}
Content-Type: application/json

{ "level": 1 }

Response 200:
{
  "success": true,
  "data": {
    "hint": "# Hint Level 1\n\nFikirkanlah tentang **seal-in contact**...",
    "level": 1,
    "totalHintsAvailable": 3,
    "hintsUsed": 1
  }
}
```

### POST /exercises/:exerciseId/save-progress
```http
POST /v1/exercises/ex_001/save-progress
Authorization: Bearer {accessToken}

{ "ladderJson": { ... } }

Response 200: { "success": true, "data": { "savedAt": "2026-06-01T10:30:00Z" } }
```

## 25.6 AI Tutor Endpoints

### POST /ai/hint
```http
POST /v1/ai/hint
Authorization: Bearer {accessToken}
Content-Type: application/json

{
  "exerciseId": "ex_001",
  "question": "Kenapa Y0 langsung mati waktu saya lepas X0?",
  "ladderJson": { ... },
  "chatHistory": [
    { "role": "user", "content": "..." },
    { "role": "assistant", "content": "..." }
  ],
  "hintLevel": 1
}

Response 200 (Server-Sent Events for streaming):
data: {"type":"token","content":"Pertanyaan yang bagus!"}
data: {"type":"token","content":" Dalam PLC,"}
data: {"type":"token","content":" untuk membuat output tetap aktif..."}
data: {"type":"done","messageId":"msg_abc123","tokensUsed":150}
```

### POST /ai/review
```http
POST /v1/ai/review
Authorization: Bearer {accessToken}  [Pro only]
Content-Type: application/json

{
  "ladderJson": { ... },
  "exerciseId": "ex_001",
  "focusAreas": ["logic", "best_practices"]
}

Response 200:
{
  "success": true,
  "data": {
    "reviewId": "rev_abc123",
    "overall": "needs_improvement",
    "score": 65,
    "issues": [
      {
        "severity": "warning",
        "rungIndex": 0,
        "elementId": "elem-002",
        "description": "Seal-in contact tidak ditambahkan pada rung ini",
        "suggestion": "Tambahkan NO contact Y0 secara paralel dengan X0 untuk self-latching"
      }
    ],
    "strengths": ["Penggunaan NC contact untuk STOP button sudah benar"],
    "suggestions": ["Pertimbangkan menambahkan emergency stop rung terpisah"],
    "bestPracticeViolations": [],
    "safetyConsiderations": []
  }
}
```

### POST /ai/feedback
```http
POST /v1/ai/feedback
Authorization: Bearer {accessToken}

{ "messageId": "msg_abc123", "rating": 2 }  // 1=thumbs down, 2=thumbs up

Response 200: { "success": true }
```

## 25.7 Leaderboard Endpoints

### GET /leaderboard/:type
```http
GET /v1/leaderboard/weekly_xp?page=1&pageSize=50
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": {
    "type": "weekly_xp",
    "period": "2026-W22",
    "entries": [
      {
        "rank": 1,
        "userId": "usr_xyz",
        "displayName": "Rina Kartika",
        "avatarUrl": "...",
        "level": 6,
        "xpThisPeriod": 850,
        "isCurrentUser": false
      }
    ],
    "currentUserEntry": {
      "rank": 45,
      "xpThisPeriod": 120
    }
  }
}
```

## 25.8 Community Endpoints

### GET /community/programs
```http
GET /v1/community/programs?sort=likes&tags=timer&page=1&pageSize=20
Authorization: Bearer {accessToken}

Response 200:
{
  "success": true,
  "data": [...programs],
  "pagination": { ... }
}
```

### POST /community/programs/:programId/like
```http
POST /v1/community/programs/prog_abc/like
Authorization: Bearer {accessToken}

Response 200:
{ "success": true, "data": { "liked": true, "totalLikes": 42 } }
```

### POST /community/programs/:programId/fork
```http
POST /v1/community/programs/prog_abc/fork
Authorization: Bearer {accessToken}

Response 201:
{ "success": true, "data": { "programId": "prog_new", "name": "Fork of ..." } }
```

## 25.9 Gamification Endpoints

### GET /users/me/achievements
```http
GET /v1/users/me/achievements

Response 200:
{
  "success": true,
  "data": {
    "unlocked": [...achievements with unlockedAt],
    "locked": [...achievements (hidden if isSecret)],
    "total": 12,
    "unlocked_count": 8
  }
}
```

### GET /users/me/certificates
```http
GET /v1/users/me/certificates

Response 200:
{
  "success": true,
  "data": [
    {
      "id": "cert_abc",
      "verificationId": "PLC-2026-ABC123",
      "module": { "id": "mod_basic", "title": "PLC Basic" },
      "pdfUrl": "https://cdn.plcplayground.com/certs/PLC-2026-ABC123.pdf",
      "issuedAt": "2026-06-01T10:00:00Z",
      "verificationUrl": "https://plcplayground.com/certificate/PLC-2026-ABC123"
    }
  ]
}
```

### GET /certificate/:verificationId (Public)
```http
GET /v1/certificate/PLC-2026-ABC123
# No auth required — public verification

Response 200:
{
  "success": true,
  "data": {
    "isValid": true,
    "holderName": "Budi Santoso",
    "module": "PLC Basic",
    "issuedAt": "2026-06-01",
    "verificationId": "PLC-2026-ABC123"
  }
}
```

## 25.10 Rate Limiting Headers

All API responses include:
```http
X-RateLimit-Limit: 100
X-RateLimit-Remaining: 95
X-RateLimit-Reset: 1717236000
X-RateLimit-Policy: "100;w=60"
```

Rate limits by endpoint group:
| Endpoint Group | Free | Pro | Admin |
|---------------|------|-----|-------|
| Auth endpoints | 5/15min | 5/15min | 20/15min |
| General API | 60/min | 200/min | Unlimited |
| AI hint | 10/day | 100/day | Unlimited |
| AI review | 0/day | 50/day | Unlimited |
| Submit exercise | 20/hour | 100/hour | Unlimited |
| Grading (heavy) | 10/hour | 50/hour | Unlimited |

