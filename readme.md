# Still --- A Small Space for Mindfulness

> A quiet corner of the web for perspective, reflection, and small acts
> of well-being.

## 1. Project vision

Build a simple, beautiful, peaceful website that helps people pause
during a busy day.

The site should feel like a small digital sanctuary: calm rather than
clinical, thoughtful rather than preachy, and encouraging rather than
demanding. It should offer short moments of inspiration and practical
activities that can be completed in a few minutes.

This is **not exclusively a Stoicism website**. Its content can draw
from mindfulness, Stoicism, Buddhist philosophy, Taoism, psychology,
gratitude, self-compassion, and general well-being.

The experience should be useful even when someone only has one or two
minutes.

## 2. Product principles

1.  **Calm first:** visual design, language, and interactions should
    reduce friction and avoid unnecessary stimulation.
2.  **Small is meaningful:** favor achievable activities that take 1--10
    minutes.
3.  **No pressure:** never use streaks, guilt, competitive scores, or
    aggressive reminders.
4.  **Pluralistic and respectful:** present ideas from different
    traditions without implying that they are interchangeable or that
    one tradition has all the answers.
5.  **Practical, not just inspirational:** pair ideas and quotations
    with simple actions or reflection prompts.
6.  **Privacy by default:** no account, backend, analytics, or
    personal-data collection is required.
7.  **Content over complexity:** make it easy to add and curate quotes,
    exercises, and reflections.

## 3. Suggested technology

Use a static, client-side application.

  -----------------------------------------------------------------------
  Technology                          Responsibility
  ----------------------------------- -----------------------------------
  Vite                                Local development server and
                                      production build

  TypeScript                          Application logic and content types

  HTML                                Semantic page structure

  Vanilla CSS                         Layout, responsive design, themes,
                                      and animation

  Local TypeScript or JSON data       Quotes, exercises, and reflection
                                      prompts

  `localStorage`                      Favorites and lightweight user
                                      preferences

  GitHub Pages or Cloudflare Pages    Free static hosting
  -----------------------------------------------------------------------

### Why this stack?

The application does not need a server, database, authentication, or
complex application framework. Vite and TypeScript provide a fast
development experience while keeping the result small and
understandable.

Do not introduce React, Vue, a backend, or a state-management library
unless the product genuinely grows to need one. If the interface later
becomes significantly more interactive, Svelte would be a reasonable
next step.

## 4. Core experience

The home page should be the main experience, not a dashboard full of
widgets.

### 4.1 Daily inspiration

Display one carefully selected quote, thought, or short reflection.

Include: - The quote or thought. - Author or source, when known. - Its
tradition or theme (for example, Mindfulness, Stoicism, Taoism, or
Psychology). - A short interpretation or practical takeaway. - A button
to show another thought. - A way to save it as a favorite.

Avoid presenting invented quotations as authentic quotes. If attribution
is uncertain, label the text as an original reflection or leave the
author unattributed.

### 4.2 Give me an exercise

The second carousel slide should immediately show a small activity,
chosen to continue the current thought's theme when possible. Visitors
can request **"Another moment"** and choose a category for the next
activity, without an extra start or dismiss step.

Examples: - Take five minutes to meditate. - Follow a one-minute
breathing exercise. - Stretch your shoulders and neck. - Step away from
the screen and look outside. - Write down three things you appreciate. -
Take a mindful walk. - Notice five things you can see, four you can
feel, and three you can hear. - Sit quietly without trying to solve
anything. - Write down one thing you can control and one thing you can
let go. - Send someone a kind message. - Drink a glass of water slowly,
paying attention to the experience. - Spend two minutes tidying one
small space.

Each exercise should include: - A title. - A short description. -
Estimated duration. - Category or theme. - Simple instructions. - An
optional reflection question. - A way to request another activity.

Some activities can have a simple countdown timer. Others should not
require a timer.

### 4.3 Explore by intention

Let visitors choose what they need at that moment, rather than forcing
them into a particular philosophy.

Suggested intentions: - I need to slow down. - I feel overwhelmed. - I
need perspective. - I want to feel grateful. - I need focus. - I want to
reconnect with myself. - I need a little motivation. - I just want a
peaceful moment.

Selecting an intention should suggest a relevant thought and exercise.

### 4.4 Favorites

Allow visitors to save quotes and exercises locally.

Use `localStorage` so favorites survive a page refresh without an
account or server.

### 4.5 Reflection of the day

Offer an optional short question, such as: - What deserves more of my
attention today? - What can I stop worrying about for now? - What is one
small thing I did well? - Where could I be more patient with myself? -
What would make today feel meaningful?

Reflection should be optional and private. Do not send responses
anywhere.

## 5. Content categories

Use a diverse collection of themes. Categories are organizational
labels, not claims that different philosophies teach identical things.

  -----------------------------------------------------------------------
  Category                Focus                   Example activity
  ----------------------- ----------------------- -----------------------
  Mindfulness             Attention to the        Observe your breathing
                          present                 for two minutes

  Stoicism                Perspective and what we Separate what is in
                          control                 your control from what
                                                  is not

  Buddhist philosophy     Compassion and          Practice a short
                          non-attachment          loving-kindness
                                                  reflection

  Taoism                  Balance and simplicity  Do one task without
                                                  rushing

  Gratitude               Appreciating ordinary   List three things you
                          moments                 appreciate

  Self-compassion         A kinder relationship   Write to yourself as
                          with yourself           you would to a friend

  Focus                   Attention and           Take a distraction-free
                          intentional work        five-minute break

  Nature                  Connection with the     Observe the sky, a
                          natural world           tree, or a plant

  Movement                Gentle physical         Stretch or take a short
                          well-being              walk

  Reflection              Self-awareness and      Answer one thoughtful
                          meaning                 question
  -----------------------------------------------------------------------

## 6. Visual direction

### Overall feeling

Think of a quiet reading room, a minimalist meditation space, or a
peaceful morning.

The design should feel: - Minimal and spacious. - Warm, natural, and
grounded. - Elegant but approachable. - Modern without looking like a
corporate productivity tool. - Comfortable on desktop and mobile.

### Suggested palette

Use this as a starting point, not a rigid specification.

  Role                   Color              Hex
  ---------------------- ------------------ -----------
  Main background        Warm ivory         `#F5F3ED`
  Secondary background   Soft sage          `#E5EAE1`
  Primary text           Deep forest        `#263B32`
  Secondary text         Muted olive-gray   `#737D72`
  Accent                 Muted terracotta   `#B77D62`
  Card surface           Soft white         `#FCFBF7`

Use subtle contrast and avoid excessive borders, shadows, gradients, and
saturated colors.

### Typography

Consider: - A gentle serif font for quotes and prominent headings. - A
clean sans-serif font for navigation, instructions, and body text. -
Comfortable line height and readable font sizes.

Prefer locally bundled fonts or system font stacks to avoid unnecessary
external dependencies.

### Layout and interactions

-   Give the main quote or reflection plenty of breathing room.
-   Use a restrained number of cards and controls.
-   Keep navigation simple.
-   Use subtle transitions, never distracting animations.
-   Respect `prefers-reduced-motion`.
-   Make buttons easy to understand and accessible.
-   Ensure the layout works well on small mobile screens.

Avoid: - Gamification and streak counters. - Busy dashboards. -
Excessive icons and decorative elements. - Notifications, pop-ups, and
autoplay. - Generic stock imagery that makes the site feel like a
wellness advertisement.

## 7. Suggested home page structure

1.  **Header:** small brand mark and minimal navigation.
2.  **Welcome:** a quiet greeting, such as "Take a moment for yourself."
3.  **Daily thought:** the main quote or reflection.
4.  **Exercise invitation:** a prominent "Give me an exercise" action.
5.  **Choose your intention:** a compact set of needs or moods.
6.  **Daily reflection:** one optional question.
7.  **Footer:** a subtle reminder that small moments matter.

The page should not display every feature at once. Prioritize the daily
thought and exercise.

## 8. Content model

Keep content separate from presentation. A simple TypeScript model is
sufficient.

Example:

``` ts
export type Theme =
  | "mindfulness"
  | "stoicism"
  | "buddhist-philosophy"
  | "taoism"
  | "gratitude"
  | "self-compassion"
  | "focus"
  | "nature"
  | "movement"
  | "reflection";

export interface Quote {
  id: string;
  text: string;
  author?: string;
  source?: string;
  theme: Theme;
  interpretation?: string;
  attributionVerified: boolean;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  theme: Theme;
  instructions: string[];
  reflectionPrompt?: string;
  hasTimer: boolean;
}

export interface ReflectionPrompt {
  id: string;
  text: string;
  theme: Theme;
}
```

Example content:

``` ts
export const exercises: Exercise[] = [
  {
    id: "quiet-breathing",
    title: "A quiet moment",
    description: "Give yourself a few minutes without needing to accomplish anything.",
    durationMinutes: 5,
    theme: "mindfulness",
    instructions: [
      "Find a comfortable position.",
      "Let your shoulders relax.",
      "Notice the natural rhythm of your breathing.",
      "When your attention wanders, gently return to your breath.",
      "Finish by noticing how you feel."
    ],
    reflectionPrompt: "What did you notice when you slowed down?",
    hasTimer: true
  }
];
```

The content model can evolve, but avoid building a complicated
content-management system.

## 9. Exercise selection behavior

The exercise recommendation should feel varied but relevant.

Initial behavior: 1. If the visitor selected an intention, prioritize
matching exercises. 2. Otherwise, select from the complete exercise
collection. 3. Avoid showing the same exercise repeatedly when
alternatives exist. 4. Keep the duration appropriate for a quick break.
5. Allow the visitor to request another exercise.

This can be implemented entirely in TypeScript. No AI API or external
service is needed.

## 10. Privacy and persistence

Use browser `localStorage` for: - Favorite quote IDs. - Favorite
exercise IDs. - Optional preferred theme. - Optional last-visited date
or dismissed content IDs, if useful.

Do not store sensitive personal reflections by default. If journaling is
added later, explain clearly that entries remain in the browser and
provide a way to delete them.

The application must remain fully usable when local storage is
unavailable or empty.

## 11. Accessibility and quality

-   Use semantic HTML.
-   Support keyboard navigation.
-   Provide visible focus states.
-   Use accessible names for icon-only buttons.
-   Maintain sufficient color contrast.
-   Do not rely on color alone to communicate meaning.
-   Respect reduced-motion preferences.
-   Make timer controls usable with a keyboard and screen reader.
-   Avoid flashing or rapidly changing content.

## 12. Suggested project structure

``` text
still/
├── public/
│   └── favicon.svg
├── src/
│   ├── content/
│   │   ├── quotes.ts
│   │   ├── exercises.ts
│   │   └── reflections.ts
│   ├── styles/
│   │   ├── base.css
│   │   ├── components.css
│   │   └── theme.css
│   ├── types/
│   │   └── content.ts
│   ├── utils/
│   │   ├── selection.ts
│   │   └── storage.ts
│   ├── main.ts
│   └── index.html
├── README.md
├── package.json
├── tsconfig.json
└── vite.config.ts
```

Keep the structure small. Do not create abstractions for hypothetical
future requirements.

## 13. Implementation phases

### Phase 1 --- A beautiful, useful foundation

-   Set up Vite and TypeScript.
-   Create the responsive home page.
-   Implement the daily thought.
-   Add a curated initial set of quotes and reflections.
-   Implement exercise selection.
-   Add a small initial collection of exercises.
-   Establish the visual design system.

### Phase 2 --- Personal experience

-   Add favorites using `localStorage`.
-   Add intention-based exercise suggestions.
-   Add a simple meditation/breathing timer.
-   Add the daily reflection prompt.
-   Add a way to filter or explore themes.

### Phase 3 --- Refinement

-   Improve accessibility.
-   Add subtle transitions and reduced-motion support.
-   Add more high-quality content.
-   Test mobile layouts.
-   Verify the production build.
-   Deploy to a free static hosting provider.

Do not implement all phases at once. Get Phase 1 polished before
expanding.

## 14. Acceptance criteria

The initial version is complete when:

-   [ ] The website runs locally with a simple development command.
-   [ ] It builds into static files.
-   [ ] It does not require a backend, database, API key, or account.
-   [ ] The home page displays a daily thought.
-   [ ] The visitor can request another thought.
-   [ ] The visitor can request a random exercise.
-   [ ] Exercises include clear instructions and estimated duration.
-   [ ] At least one exercise supports a simple timer.
-   [ ] The visual design feels calm, clean, and consistent.
-   [ ] The site works on desktop and mobile.
-   [ ] Favorites persist locally.
-   [ ] The site remains useful without JavaScript-dependent external
    services.
-   [ ] No personal information is transmitted to a server.

## 15. Instructions for an AI coding assistant

Use this README as the product and technical specification.

When implementing the project:

1.  First inspect the existing repository and preserve any useful
    conventions or working code.
2.  Follow the technology choices and product principles in this
    document.
3.  Build a working application, not just a mockup or static screenshot.
4.  Prioritize visual quality, usability, accessibility, and simplicity.
5.  Keep content separate from UI components.
6.  Use local content and browser storage. Do not add a backend or
    external AI dependency.
7.  Do not add dependencies unless there is a clear benefit.
8.  Do not over-engineer. Prefer straightforward TypeScript and CSS.
9.  Use meaningful, original content. Verify quote attribution and do
    not invent sources.
10. Run the production build and fix any errors before considering the
    task complete.

### First implementation request

Build **Phase 1** as a complete, polished, responsive website.

Start with the home page. It should immediately communicate calm and
invite the visitor to pause. The daily thought and exercise action
should be the visual focus.

Make thoughtful design decisions independently. Do not stop to ask about
minor colors, spacing, typography, or layout choices. Use the visual
direction in this README as guidance, and aim for a cohesive result
rather than a collection of unrelated cards.

At the end, provide: - A summary of what was implemented. - The project
structure. - The commands to install dependencies, run locally, and
build. - Any remaining limitations or recommended next steps.

------------------------------------------------------------------------

## Final thought

The purpose of this project is not to teach people how to become
perfect, productive, or permanently happy.

It is simply to give them a place to pause, breathe, reflect, and return
to their day with a little more perspective.
