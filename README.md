# Aman Kumar | Developer Portfolio

**Software engineering portfolio** · Interactive systems demos · Creative frontend engineering

[Live portfolio](https://aman-portfolio-two-phi.vercel.app) · [GitHub profile](https://github.com/Aman07coder) · [CodeXShare](https://github.com/Aman07coder/codeXShare) · [FinanceApp](https://github.com/Aman07coder/FinanceApp) · [URL Shortener](https://github.com/Aman07coder/url-shortener)

---

Personal portfolio featuring an interactive ringed planet, developer terminal, algorithm visualizer, load balancing simulator and three interactive project playgrounds.

## Highlights

- Draggable procedural planet with three palettes and reduced-motion support.
- Ask Aman uses a server-side Vercel AI Gateway function with a local TF-IDF fallback. Job matching highlights known skills by keyword, without uploading descriptions.
- Ctrl or Command + K opens section search.
- Developer terminal, algorithm visualizer and load-balancing simulator.
- Three project playgrounds covering real-time collaboration, budgeting and URL shortening.
- Static architecture with no build-time dependencies.

## Run locally

Open index.html in a modern browser, or run `python -m http.server 8000` from the project root and visit http://localhost:8000.

## Deploy

Serve the repository root as a static site. No build command, package installation or API keys are needed. Review the contact links, photo and résumé before publishing.

## Edit

- index.html — bio, projects, links and contest ratings
- design.css — responsive styling and animation
- orbit.js, orbit.css and motion.js — planet rendering, layout and scroll effects
- guide.js — local portfolio search, skill matching and navigation
- lab.js — binary search and sorting demos
- studio.js — terminal, traffic simulation and coding dashboard
- projects.js — CodeXShare room sync, FinanceApp budgeting and URL Shortener interactive previews
- aman.webp and Aman-Kumar.pdf — portrait and downloadable résumé

Ratings are manually maintained. Project demos use local in-memory sample data, not production API credentials or live user data. CodeXShare and FinanceApp link to their separate deployed applications; URL Shortener links to its repository and setup instructions until a deployed URL is available. Traffic figures are local simulations.


## Chat and voice

Deploy the repository root to Vercel with OIDC enabled or set AI_GATEWAY_API_KEY in server environment variables. Chat uses nvidia/nemotron-3.5-lightning-free. Providers may retain chats for model improvement. The function limits input and output and throttles per warm instance. Configure account spending controls and edge rate limits for public traffic. A static server alone uses local search.

Only Ask sends a question and up to two recent exchanges. The app keeps chat in page memory and clears it on closing or changing tabs in the dialog. Browser speech recognition can send audio to browser services. Voice input submits on recognition and requests speech synthesis for replies. Browser support, permission and installed voices vary.
