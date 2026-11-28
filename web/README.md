# Talk to Your Experts (web app)

A web app for chatting with the MyFirstDropshippingEmployee expert team:

- **Sidebar** listing every agent with its name, role, personality and model (Opus, Sonnet or Haiku), grouped by domain and searchable.
- **Chat window** for talking to one expert. Each expert answers with its own system prompt, preloaded skills, knowledge folder and research docs.
- **Ask the whole team**: Morgan, the orchestrator, picks the right experts, each expert writes an independent brief, and Morgan merges the briefs into one answer. You can open each expert's brief.

Your Claude API key stays on the server. All Claude API calls run in Netlify Functions, which read the key from the `ANTHROPIC_API_KEY` environment variable in Netlify. The browser never sees it.

---

## Deploy to Netlify (step by step)

You need:
- A **Claude API key** from the [Claude Console](https://platform.claude.com/) (Settings → API keys). Usage is billed to that account.
- A free **Netlify** account, signed in with GitHub.
- Access to this repository on GitHub.

### 1. Create the site from GitHub

1. In Netlify, choose **Add new project → Import an existing project → GitHub**.
2. Authorize Netlify if asked, then pick the `MyFirstDropshippingEmployee` repository.
3. Branch to deploy: **main**.
4. Leave the build settings as Netlify fills them in. The `netlify.toml` file at the root of the repo already sets everything:
   - base directory `web`
   - build command `npm run build`
   - publish directory `dist`
   - functions directory `netlify/functions`
   - Node.js 22
5. Click **Deploy**. The first deploy builds the site, but chatting won't work until you add the API key in the next step.

### 2. Add your API key (and a password)

1. In the new site, go to **Project configuration → Environment variables → Add a variable → Add a single variable**.
2. Key: `ANTHROPIC_API_KEY`. Value: your Claude API key.
3. Tick **Contains secret values**. Make sure the scopes include **Functions** (the default "All scopes" does).
4. Click **Create variable**.
5. **Strongly recommended:** add a second variable, `APP_PASSWORD`, set to a password of your choice and also marked secret. Without it, anyone who finds your site's URL can chat with your experts on your API bill. With it, the app asks for the password once per browser.

### 3. Redeploy so the functions see the new variables

Environment variables only reach functions after a new deploy: **Deploys → Trigger deploy → Deploy project**.

### 4. Try it

Open the site URL (for example `https://your-site-name.netlify.app`):
1. Pick an expert in the sidebar and send a message, or choose **Ask the whole team**.
2. If you set `APP_PASSWORD`, enter it when asked.

### 5. Recommended safeguards

- Keep `APP_PASSWORD` set, and share it only with people who should use the app.
- Set a monthly **spend limit** for the API key's workspace in the Claude Console.
- On paid Netlify plans you can also turn on Netlify's own site-wide password protection in the project's access control settings.

### Updating

- **Every push to `main` redeploys automatically.**
- The build reads the agents and their knowledge folders from the repository. So when you add documents to `knowledge/<agent-name>/`, or change an agent or skill, push to `main` and the experts will use the new material after the deploy finishes.

---

## Run it on your computer

```bash
cd web
npm install
```

Then, from the **repository root**:

```bash
ANTHROPIC_API_KEY=your-key npx netlify-cli dev
```

Open http://localhost:8888. `netlify dev` runs the Vite dev server and the Netlify Functions together. `npm run dev` inside `web/` starts only the front end: the sidebar works, but sending messages fails because there are no functions.

Other commands, run in `web/`:

```bash
npm run build
```

```bash
npm run typecheck
```

`npm run build` runs the same build as Netlify (generate the team data, type-check, Vite build). `npm run typecheck` type-checks the front end and the functions.

---

## How it works

```
web/
  scripts/build-agents.mjs     Build step: reads .claude/agents, .claude/skills, knowledge/ and docs/
  server/claude.mts            Shared server code: Claude client, models, streaming, validation, password
  server/generated/team.json   (generated) system prompts, bundled into the functions only
  netlify/functions/
    chat.mts                   POST /api/chat           one expert: chat, or a brief for a panel
    panel-plan.mts             POST /api/panel/plan     Morgan frames the question and picks the panel
    panel-summary.mts          POST /api/panel/summary  Morgan merges the briefs into one answer
  src/                         React app (sidebar, chat, team view)
  src/generated/agents.json    (generated) public directory data: names, roles, personalities, models
```

**Build time.** `scripts/build-agents.mjs` reads every agent file in `.claude/agents/` and builds a system prompt for each one from:
- the agent's own instructions;
- the full text of its preloaded skills;
- every text document in its knowledge folder (`.md`, `.txt`, `.csv`, `.json`, `.yaml`; PDFs and other binary files are listed but not included);
- the `docs/` files the agent is told to start with.

The prompts go into `server/generated/team.json`, which is bundled into the functions and never sent to the browser. The browser only gets names, roles, personalities and models.

**Models.** Each agent's `model:` field picks its model:

| Agent setting | Model |
|---|---|
| `opus` | `claude-opus-5-5` |
| `sonnet` | `claude-sonnet-5-5` |
| `haiku` | `claude-haiku-5-5` |

- **Refusal fallbacks:** Opus and Sonnet requests turn on server-side refusal fallbacks (`fallbacks: "default"`), so if a model declines, a fallback model finishes the answer and the app tells you. Haiku 5.5 has no fallback option.
- **Caching:** the large system prompts are cached, so follow-up messages are cheaper.

**Netlify's 60-second limit.** Netlify stops a function after 60 seconds, so:
- **Shorter, faster answers:** answers are capped in length and use a moderate thinking effort.
- **Clean stop:** a function stops the model at about 54 seconds and tells you, instead of cutting the connection.
- **Team questions in steps:** each team question runs as several short requests (pick the panel → briefs in parallel → combined answer), so no single request needs more than 60 seconds and you see progress as it happens.

**What the experts can't do here.** In this app the experts have no tools:
- they can't browse the web, read files or run commands;
- everything they know is what was loaded at build time.

They're told to say when a price, fee or rule should be checked live. For panels that use live web research, use Claude Code with `claude --agent expert-panel-orchestrator` (see the repository's `CLAUDE.md`).

**Conversations** are kept in your browser's local storage per expert. **New chat** and **New session** clear them. Each answer's full content (including the model's hidden thinking blocks) is sent back unchanged on the next turn, as the API requires.

---

## Costs (estimates)

- **One expert message:** the first message to an expert sends its system prompt, roughly 3k–20k tokens depending on the agent. Follow-ups read it from the cache at a fraction of the price.
- **One team question:** about 4–7 model calls.
- **Opus agents** (12 of 32) cost the most per token, **Haiku agents** the least.
- For current per-token prices, see the [Claude pricing page](https://www.anthropic.com/pricing). Watch real usage in the Claude Console after a few days, and set a spend limit there.

---

## Troubleshooting

| What you see | What to do |
|---|---|
| "ANTHROPIC_API_KEY is not set" | Add the variable (step 2), make sure its scopes include Functions, then redeploy (step 3). |
| "The Claude API rejected the API key" | Check the key in the Claude Console, update the variable in Netlify, redeploy. |
| "The API isn't available…" locally | Run `npx netlify-cli dev` from the repository root, not `npm run dev`. |
| "Stopped at Netlify's 60-second function limit" | Ask a narrower question, or a follow-up to continue. |
| "Password required" keeps coming back | The password you typed doesn't match `APP_PASSWORD`. To change it, update the variable and redeploy. |
| A new knowledge document isn't used | Only text files are loaded, and only at build time. Push to `main` and wait for the deploy. |
| Rate limit message | Wait a minute. For heavier use, raise your API rate limits in the Claude Console. |
