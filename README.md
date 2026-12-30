# Aman Kumar | Developer Portfolio

**Software engineering portfolio** · Interactive systems demos · Creative frontend engineering

[Live portfolio](https://aman-portfolio-two-phi.vercel.app) · [GitHub profile](https://github.com/Aman07coder) · [CodeXShare](https://github.com/Aman07coder/codeXShare) · [FinanceApp](https://github.com/Aman07coder/FinanceApp) · [URL Shortener](https://github.com/Aman07coder/url-shortener)

---

Personal portfolio featuring an interactive ringed planet, developer terminal, algorithm visualizer, load balancing simulator and three interactive project playgrounds.

## Highlights

- Draggable procedural planet with three palettes and reduced-motion support.
- Ask Aman offers optional on-device Qwen generation and instant local TF-IDF search. Job matching highlights known skills by keyword, without uploading descriptions.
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

Serve over HTTPS or localhost. Ask Aman starts in local search mode. Enable on-device AI downloads Qwen2.5-0.5B-Instruct (int8) from Hugging Face and Transformers.js from jsDelivr, around 550 MB. It runs in a worker using WebAssembly. Use a current desktop browser with sufficient memory. Browser caching depends on available storage. Disable to release the model. Generated answers can be inaccurate.

Speak submits recognized words and reads the answer using browser speech APIs. Select English or Hindi. Voice availability depends on browser, permissions and installed voices. Speech services may process audio online. Closing the dialog clears the conversation.

Cloud chat is disabled by default. Gateway access returned 403 during deployment. After provisioning Vercel AI Gateway access via OIDC or a server-only AI_GATEWAY_API_KEY, set ENABLE_PORTFOLIO_CLOUD=true and redeploy to expose the opt-in checkbox. This sends the question and up to two recent exchanges to Nemotron via Gateway. The provider may retain chats for training. Configure account limits and edge rate limits before enabling. The built-in throttle is per warm instance.

On-device generation uses retrieved portfolio facts and the previous question for follow-ups. A vocabulary overlap check flags some unsupported summaries and displays a labeled portfolio reference instead. It cannot guarantee factual accuracy. English questions work best.
