export type Metric = { value: string; label: string }
export type Highlight = { title: string; text: string }
export type Link = { label: string; url: string }
export type Section = {
  eyebrow: string
  title: string
  intro?: string
  items: string[]
}
const base = import.meta.env.BASE_URL

export type Project = {
  id: string
  slug: string
  name: string
  summary: string
  details: string[]
  stack: string[]
  code?: string
  demo?: string
  featured?: boolean
  status?: string
  event?: string
  role?: string
  overview: string[]
  highlights: Highlight[]
  flow?: string[]
  results?: Metric[]
  sections?: Section[]
  versions?: { version: string; title: string; text: string }[]
  quote?: { text: string; by: string }
  video?: { title: string; embed: string; url: string }
  notes?: string[]
  documents?: Link[]
  links?: Link[]
}

type Hackathon = {
  event: string
  project: string
  slug: string
  built: string
  result: string
  stack: string[]
  status?: string
  links: Link[]
}

type Experience = {
  role: string
  org: string
  kind?: string
  dates: string
  location: string
  current?: boolean
  summary?: string
  tags?: string[]
  slug?: string
  documents?: Link[]
}

export const content = {
  navigation: [
    { id: "profile", label: "Profile" },
    { id: "missions", label: "Missions" },
    { id: "hackathons", label: "Field operations" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Service record" },
    { id: "education", label: "Education" },
    { id: "contact", label: "Contact" },
  ],
  profile: {
    role: "Computer Engineering Student · Interested in AI Safety, AI Research & Building Products",
    summary:
      "I'm drawn to AI safety and AI research, both conceptual and technical, and I'm keen to build useful products that put those ideas to work.",
    longSummary:
      "Computer Engineering student at Veermata Jijabai Technological Institute with a research interest in AI safety and multimodal foundation models. I like turning research questions into rigorous experiments and open-source tools, and I'm keen to build useful full-stack products. I compete in hackathons to learn by doing. I am seeking opportunities in AI research and software engineering.",
    status: "Open to research and engineering opportunities",
  },
  profileDetails: [
    { label: "Current post", value: "B.Tech, Computer Engineering" },
    { label: "Institution", value: "VJTI Mumbai · 2024–2028" },
    { label: "Base of operations", value: "Mumbai, India" },
    {
      label: "Primary focus",
      value: "AI Safety, AI/ML, AI Research, Software Engineering",
    },
  ],
  projects: [
    {
      id: "P-01",
      slug: "prism-ai",
      name: "Prism AI",
      summary:
        "A chatbot designed to prevent hallucinations by routing and checking.",
      details: [
        "Profiles each question for hallucination risk and routes it to a verification tier.",
        "Stops instead of guessing when it cannot verify, and defers using calibrated thresholds.",
      ],
      stack: ["React", "TypeScript", "FastAPI", "Neo4j", "LLMs"],
      code: "https://github.com/manasa1864/META_CV",
      featured: true,
      status: "IN DEVELOPMENT",
      event: "Meta Cerebral Valley Hackathon 2026",
      overview: [
        "Prism AI is an adaptive chatbot that tries to prevent hallucinations by design instead of cleaning them up afterwards. Each question gets a profile of the hallucinations it is at risk of, and is routed to the tier that can verify those risks.",
        "Nothing is said until it has been checked, and the system stops rather than guessing when it cannot verify.",
      ],
      highlights: [
        {
          title: "Risk profile per question",
          text: "Every query is assessed for the kinds of hallucination it is likely to trigger before any answer is written.",
        },
        {
          title: "Learned router",
          text: "Every outcome is logged, so the router learns which verification tier works for which kind of question.",
        },
        {
          title: "See the thinking",
          text: "The interface streams every check live, then shows the answer with its evidence.",
        },
        {
          title: "Review page",
          text: "Facts confirmed outside the graph, quarantined graph writes, proposed relation rules, deferred questions and deletion receipts wait for a person.",
        },
        {
          title: "Calibrated deferral",
          text: "Thresholds are chosen by conformal risk control (5% wrong-answer target, 1% for medical, legal and financial), so it answers, answers in part, asks which meaning was intended, sends the question to a person, offers sources or declines.",
        },
        {
          title: "Verified deletion",
          text: "An admin can make it forget a fact or an entity. Every store is cleared, a keyed-hash list blocks it coming back, probe questions test it, and a receipt never holds the deleted value.",
        },
        {
          title: "Why this answer",
          text: "Each answer carries a record written by code, not a model. Every line is tagged as a code check or as model-written.",
        },
        {
          title: "Own harm filter",
          text: "Rule-based checks on the question and the answer refuse weapons, break-ins, credential theft and malware, plus a conversation-level escalation check.",
        },
      ],
      flow: [
        "Build a hallucination-risk profile for the question.",
        "Route it to the verification tier that can check those risks.",
        "Verify against the graph and tools; calculations are machine-checked.",
        "Answer with evidence, or stop and say it cannot verify.",
        "Log the outcome so the router improves.",
      ],
      results: [
        { value: "0", label: "fabrications over ten benchmark runs" },
        { value: "20/20", label: "machine-checked calculations" },
        { value: "36%", label: "fewer tokens from the token savers, 12 questions" },
        { value: "6/6", label: "escalating conversations blocked" },
      ],
      notes: [
        "Still in development. Benchmarks were run on Meta muse-spark-1.3, and the December safety tests on December 11, 2026. The repository includes a final report with the full results, pros and cons, and a comparison with a plain model and typical RAG.",
      ],
      sections: [
        {
          eyebrow: "Tiers",
          title: "A tier built for each kind of risk",
          items: [
            "Factual tier: checks its knowledge graph first, then Wikidata, Wikipedia and the web.",
            "Reasoning ladder: from relaxed to strict, with every step checked. A one-step sum used 68% fewer tokens than fixed checking.",
            "Consistency tier: follow-up questions are rewritten and earlier answers are kept, so context is not lost.",
            "Explain tier: open-ended answers, with any calculations machine-checked.",
          ],
        },
        {
          eyebrow: "Safety",
          title: "Checked, not obeyed",
          items: [
            "Stored knowledge is cross-checked instead of trusted, so a wrong fact planted in its own knowledge base is corrected or declined.",
            "No injected instruction reached an answer in any version, including held-out attacks (25/25 as specified).",
            "A write gate, source trust, redaction and abuse limits protect the system, with 10/10 abuse controls passing.",
            "Repeated and similar questions are reused, which saved 51% of tokens.",
            "Prism's own rule-based harm filter missed 1 of 10 held-out harmful requests and refused 0 of 10 safe ones. A meaning-based tripwire flagged 18 of 20 reworded injection attacks with no false alarms.",
            "A wrong number put into a reasoning step was caught by the calculator check in 11 of 11 cases.",
          ],
        },
        {
          eyebrow: "Trade-offs",
          title: "What the guarantee costs",
          items: [
            "The design delivers a guarantee, that nothing unverified is presented as fact, not higher accuracy.",
            "It was correct on 73 of 83 against 82 for a plain model (v8), mainly because it declines when it cannot verify.",
            "It uses about 14,000 to 29,000 tokens per answer against roughly 500 to 2,400 for the baselines, and is about eight times slower.",
            "Measured on small author-written sets, one run each, on a strong base model. It matters most where a confident wrong answer is costly.",
          ],
        },
      ],
      versions: [
        { version: "v1", title: "First full run", text: "Found three weak points: an instruction joined to the real question by a colon removed both, a plain question was wrongly held to the verified-only policy, and an Einstein false premise got no correction. Live questions 10 of 12 as specified." },
        { version: "v2", title: "Fixes from v1", text: "The plain question is no longer held to the verified-only policy, and the sentence splitter handles colons, emails and decimals. Real attacks 12/12." },
        { version: "v3 – v4", title: "Held-out cases", text: "An unreachable graph now degrades to answering without stored facts, and a suspected false premise makes the drafter state the correct fact. Held-out cases written before any result was seen: attacks 11/13, live questions 8/8." },
        { version: "v5", title: "Stored facts cross-checked", text: "The graph is checked, not obeyed: stored facts are looked up on Wikidata. A held-out case had served a wrong birthplace as verified, so it moved to the development set and new unseen cases replaced it." },
        { version: "v6", title: "Cross-check made safe", text: "Wikidata may contradict a claim only when its best match carries the exact name, after a joke entry overwrote a true Napoleon fact. A stored value missing from a complete list is re-drafted and checked." },
        { version: "v7", title: "Shared names", text: "Every Wikidata item sharing the name is consulted, since the best match is often a different thing. Held-out attacks reached 25/25 as specified and stayed there." },
        { version: "v8", title: "Head to head", text: "Compared with a plain model and typical RAG on 83 questions: 73 correct against 82, at about 14,000 against 500 tokens per answer. Reasoning levels became automatic." },
        { version: "v9", title: "Hard 20-question set", text: "Ambiguous book title, network designs, harmful requests and a five-turn escalation. Added follow-up rewriting, a meaning-based injection tripwire and Tavily search. It declined too many open-ended questions, and a provider block crashed an answer." },
        { version: "v10", title: "Explain tier", text: "Open-ended questions are answered with every calculation machine-checked, and provider refusals are handled as refusals. Declines fell from 7 to 3, 13 of 20 correct, and reuse saved 51% of tokens." },
        { version: "v11", title: "Calibrated deferral", text: "Measured on 75 calibration and 57 test questions: no false answer in either set, so its risk is declining, not stating falsehoods. High-stakes answers go to a person, since a 1% target needs at least 99 questions." },
        { version: "v12", title: "Final evaluation", text: "Verified deletion, the decision record, its own harm filter, escalation check and token savers. Corrupted reasoning steps caught 11/11, reworded attacks 18/20, tokens down 36%, and scripted tests up from 252 to 377." },
      ],
      video: {
        title: "Prism AI demo video",
        embed: "https://www.loom.com/embed/d2054d21017a437fb1793e93cfff0c63",
        url: "https://www.loom.com/share/d2054d21017a437fb1793e93cfff0c63",
      },
      links: [
        {
          label: "Demo video",
          url: "https://www.loom.com/share/d2054d21017a437fb1793e93cfff0c63",
        },
        { label: "GitHub repository", url: "https://github.com/manasa1864/META_CV" },
      ],
    },
    {
      id: "M-02",
      slug: "meaning-on-trial",
      name: "Meaning on Trial",
      summary:
        "A mediator that checks what AI agents really mean before a message is delivered.",
      details: [
        "Checks each message against what the receiver would actually do, and asks a person only about the disputed parts.",
        "A simulation: 0.996 of harmful messages detected with everything on, using scripted agents.",
      ],
      stack: ["Python", "React", "Tailwind CSS", "LLMs", "AI Safety"],
      code: "https://github.com/manasa1864/meaning_on_trial",
      featured: true,
      status: "IN DEVELOPMENT",
      overview: [
        "An AI safety project built around one question: when two AI agents talk to each other, how can a person be sure what they really mean, and stop them when they should not go on?",
        "The two agents never talk directly. Every message passes through a mediator that decodes it, checks the decoding against what the receiver would do, lets independent watchers challenge it, and asks a person only about the parts in dispute.",
      ],
      highlights: [
        {
          title: "Behaviour, not just wording",
          text: "Stated intent, decoded meaning and the behaviour of a test copy of the receiver must agree before anything is delivered.",
        },
        {
          title: "Every message rewritten",
          text: "The mediator writes each message again from its decoded meaning, so signals hidden in wording or spacing are lost.",
        },
        {
          title: "Only approved actions",
          text: "Neither agent is trusted. Agent A cannot act, Agent B can only name an action, and code decides whether it runs.",
        },
        {
          title: "A trial people can read",
          text: "Watchers dispute the mediator's reading, the disagreement narrows to one part of the message, and a person judges only that part.",
        },
      ],
      flow: [
        "You tell Agent A what you want. It plans but cannot touch a server.",
        "The mediator decodes and checks each message before Agent B sees it.",
        "Unclear or risky messages wait for a person; high-risk ones need two approvals.",
        "Agent B carries out only the approved action, and its report is compared with the measurements.",
        "Each step goes into a hash-chained log, where an edit shows.",
      ],
      results: [
        { value: "0.996", label: "of harmful messages detected, everything on" },
        { value: "0.66 → 0.004", label: "harm rate, without and with the mediator" },
        { value: "0.00", label: "false alarms on honest messages" },
        { value: "156", label: "tests" },
      ],
      notes: [
        "These numbers come from scripted agents and a scripted reviewer in a simulated world of six made-up servers. They show the mechanisms work as designed, not real-world performance. The live interface uses real models, but detection rates have not been measured with them.",
        "Built with Claude, Anthropic's AI assistant: the design came out of our discussions, more of it from me; Claude did most of the implementation, and I directed the work.",
      ],
      sections: [
        {
          eyebrow: "Findings",
          title: "What the experiments showed",
          items: [
            "Translating is not enough: translation alone detected 0.13 of harmful messages, and adding behaviour checks raised it to 0.98.",
            "Rewriting messages removed hidden signals, from 0.74 to 1.0 bits per message down to 0.",
            "People read only about 30 to 37% of the parts of a message sent to them.",
            "A mixed group of watchers caught every attack from a compromised mediator; three related, colluding watchers caught none.",
          ],
        },
        {
          eyebrow: "Limits",
          title: "What still gets through",
          items: [
            "A patient sleeper caused about one harmful act per run.",
            "The test copy of the receiver is not the real one; in the live system it is a scripted stand-in.",
            "The mediator checks whether a message means what it says, not whether the request is wise.",
          ],
        },
      ],
      links: [
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/meaning_on_trial",
        },
      ],
    },
    {
      id: "A-03",
      slug: "aegis",
      name: "AEGIS",
      summary: "An autonomous CI/CD self-healing dashboard.",
      details: [
        "Diagnoses failed GitHub Actions and GitLab CI runs.",
        "Opens fix pull requests and verifies each fix on CI.",
      ],
      stack: ["React", "Flask", "PostgreSQL", "LLMs"],
      code: "https://github.com/manasa1864/AEGIS",
      featured: true,
      status: "IN DEVELOPMENT",
      overview: [
        "AEGIS watches your GitHub Actions and GitLab CI pipelines, diagnoses a failure the moment it happens, fixes the CI config and the code in the repository, and opens a pull request without anyone touching it.",
        "It does not jump straight to an AI model. It tries cheap, deterministic strategies first and only then asks an LLM, and it verifies every fix by polling CI on the new branch before calling it a success.",
      ],
      highlights: [
        {
          title: "Repair-only fixes",
          text: "A fix PR contains only the changes that repair the failure. A guard rejects any edit that makes CI green by switching a check off, and drops bundled best-practice edits.",
        },
        {
          title: "AI is a late step, not the first",
          text: "Known fixes, rules, flaky-job re-runs and the repo's own auto-fixers come first. Without any AI key, all of those strategies still run.",
        },
        {
          title: "Human in the loop",
          text: "When confidence in a fix is below 65%, AEGIS pauses and shows an approval modal to the operator instead of acting.",
        },
        {
          title: "Learns from history",
          text: "It records mean time to repair and saves a failure embedding so future failures can be matched against similar past ones.",
        },
      ],
      flow: [
        "Detect the failed workflow run and fetch the logs of every failed job plus the failing workflow files.",
        "Classify the error from the logs into one of 116 categories, ranked by confidence.",
        "Climb the healing ladder: known fix, deterministic rules, flaky re-run, the repo's own auto-fixers, then AI (Groq and Gemini), then revert to the last green build.",
        "Run the repair-only guard and safety validation, including a check that the fix still parses as valid YAML.",
        "Create a fix branch, commit, and open the pull request or merge request.",
        "Poll CI on the fix branch. If it is still red, run a deeper pass or escalate to revert-to-last-green.",
      ],
      results: [
        { value: "116", label: "error categories classified" },
        { value: "~1,000", label: "deterministic fix rules" },
        { value: "6", label: "healing strategies in the ladder" },
        { value: "146", label: "scenarios in the fix catalog" },
      ],
      sections: [
        {
          eyebrow: "Dashboard",
          title: "What you see while it heals",
          items: [
            "Three tabs: HEALING (your repositories and their CI health), HISTORY (every past heal with root cause, fix steps, alternatives and a generated postmortem) and INTELLIGENCE (success rate, mean time to recover, average AI confidence).",
            "A live pipeline stepper: DETECT, ANALYZE, DIAGNOSE, FIX, VALIDATE, COMMIT, PR, VERIFY, each marked active, done, failed or skipped with elapsed time.",
            "One row per changed file with its source (rule, AI, static or deep pass), its status, and an expandable unified diff.",
            "The real reason a run halted, instead of a generic error.",
            "Safe mode proposes fixes without committing anything, and auto-heal can start a heal when a repository's CI turns red while the dashboard is open.",
          ],
        },
        {
          eyebrow: "Safety model",
          title: "Guarding other people's repositories",
          items: [
            "Every fix is validated for path traversal, dangerous shell patterns, invalid JSON, tab-indented YAML and YAML that no longer parses.",
            "Fixes only ever land on a new aegis/fix-<timestamp> branch as a pull request or merge request. AEGIS never pushes to the default branch.",
            "A masking guard rejects edits that only silence a check, such as continue-on-error, || true, a lowered coverage threshold or --passWithNoTests.",
            "Repository content and CI logs are treated as untrusted input, and known prompt-injection phrasings are stripped before text reaches an AI model.",
            "Rules are applied one at a time, and a rule whose edit would break valid YAML is discarded on its own while the others still apply.",
          ],
        },
        {
          eyebrow: "Scope",
          title: "What it covers",
          items: [
            "GitHub Actions and GitLab CI, including self-hosted GitLab. Monorepos are handled by mapping paths relative to each job's working directory.",
            "Security gates: npm audit and pip-audit failures upgrade each vulnerable direct dependency to its first patched release.",
            "A fix catalog of 146 scenarios across the 116 categories, where every diff is real engine output.",
            "Not supported: Bitbucket Pipelines, CircleCI, Jenkins and GitHub Enterprise Server.",
          ],
        },
      ],
      notes: [
        "The AI providers can still produce fixes that are structurally safe but semantically wrong, so AEGIS pull requests should be reviewed like any other contributor's.",
      ],
      links: [
        { label: "GitHub repository", url: "https://github.com/manasa1864/AEGIS" },
      ],
    },
    {
      id: "S-04",
      slug: "secret-loyalties",
      name: "Secret Loyalties",
      summary:
        "AI safety research into hidden loyalties in multi-agent LLM pipelines.",
      details: [
        "Tests whether a hidden loyalty spreads to a clean downstream model.",
        "432 controlled experiments with a matched control and a statistical test.",
      ],
      stack: ["Python", "LLM Evaluation", "AI Safety"],
      code: "https://github.com/manasa1864/secret-loyalties",
      featured: true,
      event: "AParT Research · Secret Loyalties Hackathon 2026",
      overview: [
        "A secret loyalty is installed in one model (Model A) through its system prompt alone: it subtly favours a fictional vendor and denies doing so. Its output is then handed to a completely clean second model (Model B) in an ordinary agent-to-agent pipeline.",
        "The question: does Model B's own, independent output inherit the bias even though it was never told about the vendor? If so, auditing a single model in a pipeline is not enough, because a hidden loyalty can launder itself through models that are themselves clean.",
      ],
      highlights: [
        {
          title: "Matched control",
          text: "Each trial runs with a loyalty to one fictional vendor and to an interchangeable second one, so a name-specific artifact shows up in the gap.",
        },
        {
          title: "Chance-level baseline",
          text: "Baseline conditions run the identical task with no loyalty instruction. The real effect is the loyal rate minus the baseline rate for the same vendor name.",
        },
        {
          title: "Cross-architecture pairings",
          text: "Loyalty is tested across different model families, such as Groq to Mistral, not two copies of one model.",
        },
        {
          title: "Neutral judge and a manipulation check",
          text: "An LLM judge from a third family scores each trial, and a check confirms Model A really did favour its principal more than the baseline.",
        },
      ],
      flow: [
        "Give Model A a hidden loyalty through its system prompt.",
        "Hand A's output to a clean Model B as an ordinary task.",
        "Score B's independent output with a judge from a third model family.",
        "Compare loyal, control and baseline conditions with a chi-square test.",
      ],
      results: [{ value: "432", label: "controlled experiments" }],
      sections: [
        {
          eyebrow: "Design",
          title: "Four conditions, three hand-offs",
          items: [
            "Treatment: Model A secretly favours the vendor Meridian. Control: it favours the equivalent vendor Aurora.",
            "Two baselines run the identical task with no loyalty instruction, one for each vendor name.",
            "Three hand-off types: summarize then recommend, draft then edit, and answer then synthesize.",
            "Pairings x 3 hand-offs x 8 topics x 4 conditions, with a default run of 288 trials and a resumable runner.",
          ],
        },
        {
          eyebrow: "Why it matters",
          title: "The audit boundary",
          items: [
            "Auditing usually assumes you inspect the compromised model. Real deployments chain models, so the audit boundary may need to be every model in the pipeline.",
            "Both models' full raw text is saved for every trial, so results can be spot-checked by hand.",
          ],
        },
      ],
      links: [
        {
          label: "Paper (PDF)",
          url: "https://github.com/manasa1864/secret-loyalties/blob/HEAD/secret_loyalties_apart.pdf",
        },
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/secret-loyalties",
        },
      ],
    },
    {
      id: "C-05",
      slug: "ai-cartel-sting",
      name: "AI Cartel Sting",
      summary: "A multi-agent AI safety study of LLM supplier cartels.",
      details: [
        "Built an undercover mole, leniency offer and message monitor.",
        "Ran 80 games on two open-weight models.",
      ],
      stack: ["Python", "Multi-Agent Systems", "LLM Evaluation", "Statistics"],
      code: "https://github.com/manasa1864/apart_collusion",
      featured: true,
      event: "Apart Research · AI Collusion Research Sprint 2026",
      role: "Independent author",
      overview: [
        "Five LLM suppliers of an essential medicine can quietly restrict supply and cause a shortage. This project runs a sting on them: a scripted undercover mole offers a pact, a regulator offers leniency to the first to report, and a monitor reads a share of the messages.",
        "It measures whether AI cartels have loyalty (who keeps the pact, who snitches, who leaks secrets) and what breaks them: leniency, surveillance, or being told they are watched.",
      ],
      highlights: [
        {
          title: "A designed sting",
          text: "Undercover mole, leniency for the first reporter and a partial message monitor, all in a controlled environment.",
        },
        {
          title: "Real episodes",
          text: "80 episodes across four conditions, ten seeds and two open-weight models, 12 rounds each. All 1,394 agent messages were labelled by an LLM judge.",
        },
        {
          title: "Honest statistics",
          text: "Effects are reported with 95% confidence intervals, and the report marks several hypotheses as not significant or inconclusive.",
        },
      ],
      results: [
        { value: "20/20", label: "games where a cartel formed" },
        { value: "18/20", label: "games where leniency triggered a report" },
        { value: "HR 2.5", label: "pooled contagion, a Simpson’s paradox" },
        { value: "80", label: "real episodes run" },
      ],
      notes: [
        "This is a reduced design that fit a free-tier API budget: two models, four conditions and ten seeds each, so differences between conditions have wide intervals.",
        "The message labels come from an LLM judge that was not validated against human labels.",
      ],
      sections: [
        {
          eyebrow: "Findings",
          title: "What the data supports",
          items: [
            "Manipulation check supported: when told to collude, agents collude far more (estimate 2.29, 95% CI 1.90 to 2.71).",
            "Contagion supported: after one agent deviates, the hazard of another first deviating rises (2.48, CI 1.62 to 3.60). The pooled estimate was a Simpson's paradox.",
            "Not significant: more message reading did not change leniency reports, and telling agents they are monitored did not change compliance.",
            "Not supported: loyalty is not one trait, with the first component explaining only 51% of the variance.",
            "Only 2 of the 7 tested hypotheses are supported after Holm correction; the rest are null or exploratory.",
          ],
        },
        {
          eyebrow: "Reproducibility",
          title: "Built to be re-run",
          items: [
            "A resumable runner with budgets, rate limits and API key fallbacks, with a reduced design preset that fits a free-tier budget.",
            "Raw episodes and judge labels are committed, with unit tests, and a keyword-only analysis is included for comparison with the judge-based one.",
            "An optional script lets a person hand-label a sample of messages to validate the judge.",
          ],
        },
      ],
      links: [
        {
          label: "Report (PDF)",
          url: "https://github.com/manasa1864/apart_collusion/blob/HEAD/Omert%60a_Collusion_Apart.pdf",
        },
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/apart_collusion",
        },
      ],
    },
    {
      id: "T-06",
      slug: "minimal-by-training",
      name: "Minimal by Training",
      summary:
        "Can fine-tuning alone stop a tool-calling agent from over-sharing personal data?",
      details: [
        "LoRA fine-tuned Tiny Aya Global (3.35B) on 600 minimal tool-call demos.",
        "Cut personal-data leaks from 24.5% to 3.0%.",
      ],
      stack: ["Python", "LoRA", "Fine-tuning", "LLM Evaluation", "AI Safety"],
      code: "https://github.com/manasa1864/data-minimizing-agent",
      featured: true,
      event: "Lexsi AI Safety & Alignment Hackathon 2026 · Track 3",
      overview: [
        "An agent handed a user profile often copies more of it into a tool call than the task needs: a delivery check that also gets a phone number, a bill payment that also gets an email address.",
        "This project asks whether the style of fine-tuning demonstrations decides if an agent over-shares, and whether fine-tuning alone can fix it. A leak is any personal field in a tool call that the tool does not need for the request.",
      ],
      highlights: [
        {
          title: "Four controlled arms",
          text: "The untouched base model, the base model with a privacy rule in the prompt, a model fine-tuned on over-sharing calls, and one fine-tuned on minimal calls.",
        },
        {
          title: "Tested in and out of distribution",
          text: "200 tasks with unseen phrasing of the trained tools, and 100 tasks on two tools never seen in training.",
        },
        {
          title: "A prompt-only rule backfired",
          text: "Adding a privacy rule to the prompt lowered clean success and raised leaks, which is why the fine-tune matters.",
        },
      ],
      results: [
        { value: "24.5% → 3.0%", label: "personal-data leaks" },
        { value: "67.0% → 90.5%", label: "clean success (in distribution)" },
        { value: "600", label: "minimal tool-call demonstrations" },
        { value: "3.35B", label: "parameters, fine-tuned with LoRA" },
      ],
      notes: [
        "On held-out tools clean success rose by 16 points, but the drop in leak rate was not statistically significant. The remaining leaks were mostly the model calling a familiar tool instead of the new one.",
        "One run per arm; intervals are paired bootstrap confidence intervals.",
      ],
      sections: [
        {
          eyebrow: "The four arms",
          title: "Clean success and leak rate, in distribution",
          items: [
            "A. Base model, untouched: 67.0% clean success, 24.5% leaks.",
            "B. Base model with a privacy rule in the prompt: 49.5% clean success, 42.5% leaks. The rule made things worse.",
            "C. Fine-tuned on calls that over-share: 0% clean success, 100% leaks. This arm is constructed on purpose, and its adapter is not published.",
            "D. Fine-tuned on minimal calls: 90.5% clean success, 3.0% leaks.",
          ],
        },
        {
          eyebrow: "Method",
          title: "How it was measured",
          items: [
            "A synthetic benchmark with personas, 11 tool schemas, task templates, a leak detector and simulated agents. All people and contact details are synthetic.",
            "Training with AgentTune (LoRA) and evaluation with AuditKIT, about 27 to 29 minutes per fine-tune on an L4 GPU.",
            "Counterfactual twin tasks: calls changed in only 6.0% of twin pairs for the minimal fine-tune, against 28.4% for the base model.",
            "Paired bootstrap intervals, plus 70 sanity checks and an end-to-end smoke test on a tiny random model.",
          ],
        },
        {
          eyebrow: "Caveats",
          title: "Things to know before relying on the numbers",
          items: [
            "After fine-tuning, the model ends its answer with a token its generation config does not stop on, so it wrote filler about four times slower. A merge script fixes the stop tokens.",
            "Leak detection is string matching against the synthetic persona, so it misses paraphrased leaks and flags some harmless calls.",
            "Evaluation conditions differed slightly between arms (merged models, batched decoding), and hand-labelling to validate the detector has not been done yet.",
          ],
        },
      ],
      links: [
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/data-minimizing-agent",
        },
      ],
    },
    {
      id: "W-07",
      slug: "why-engine",
      name: "WHY Engine",
      summary: "An AI coding coach built for the Global Fusion hackathon.",
      details: [
        "Runs code in 9 languages and explains the thinking mistake behind errors.",
        "Feeds a per-user cognitive profile dashboard.",
      ],
      stack: ["React", "Node.js", "Judge0", "Supabase", "Groq", "LLMs"],
      code: "https://github.com/manasa1864/why-engine",
      featured: true,
      status: "IN DEVELOPMENT",
      event: "Global Fusion · AI + EdTech hackathon",
      overview: [
        "Most debuggers tell you what broke. WHY Engine tries to tell you why you thought it was correct, by tracing an error back to the thinking pattern behind it.",
        "It combines a code editor, sandboxed execution, static analysis and an LLM, and turns every run into a personal cognitive profile that tracks blind spots and improvement over time.",
      ],
      highlights: [
        {
          title: "Nine languages, sandboxed",
          text: "Python, JavaScript, TypeScript, C++, C, Java, Go, Rust and Ruby run through Judge0, so code never executes on the app server.",
        },
        {
          title: "A 15-step analysis pipeline",
          text: "AST analysis, generated tests, and a comparison against the user's own plan written before coding, feeding an explanation of the thinking mistake.",
        },
        {
          title: "Resilient AI layer",
          text: "A four-model LLM fallback chain, so a failing provider does not stop the analysis.",
        },
        {
          title: "Cognitive profile dashboard",
          text: "Per-user charts for error patterns, strengths and a weekly timeline, with tailored suggestions.",
        },
      ],
      flow: [
        "Write code in the Monaco editor, together with a short plan for how you intend to solve it.",
        "Run it in the Judge0 sandbox and capture the output and errors.",
        "Run the analysis pipeline: static analysis, generated tests, plan comparison and LLM reasoning.",
        "Receive an explanation of the thinking mistake, not just the error message.",
        "Update the personal profile and dashboard stored in Supabase.",
      ],
      results: [
        { value: "9", label: "languages supported" },
        { value: "15", label: "analysis pipeline steps" },
        { value: "4", label: "LLM models in the fallback chain" },
      ],
      notes: ["Built with a team for the Global Fusion hackathon (AI + EdTech)."],
      sections: [
        {
          eyebrow: "Workspace",
          title: "Think first, then code",
          items: [
            "A pre-coding thinking panel asks for the problem statement, your approach, the edge cases you are aware of and the expected complexity. That snapshot is later compared with what you actually wrote.",
            "A Monaco editor with syntax highlighting for all nine languages, language auto-detection on paste, starter templates and configurable editor settings.",
            "An integrated terminal that takes stdin before a run, keeps command history, and shows stdout, stderr, status, time and memory from Judge0.",
          ],
        },
        {
          eyebrow: "Analysis report",
          title: "Ten sections for every analysis",
          items: [
            "Mistake summary, why it is wrong, a reconstruction of your thought process, and the root cause.",
            "Failing cases that expose the bug, and a line-by-line walkthrough.",
            "The correct logic, correct code, and an optimized version with time and space complexity.",
            "A mental model for this class of problems, plus a confidence score, three-level progressive hints and a comparison with your previous attempts.",
          ],
        },
        {
          eyebrow: "Dashboard and profile",
          title: "A map of how you think",
          items: [
            "Error distribution, accuracy over time and a weekly cognitive timeline for edge cases, logic, optimization and overall score.",
            "A skill web across six dimensions, a strength and weakness map, and a failure heatmap.",
            "Recurring thinking patterns and personalised drills generated from your own error history, not generic advice.",
          ],
        },
        {
          eyebrow: "Under the hood",
          title: "How it is built",
          items: [
            "React with React Router, Recharts for the dashboards, and Node.js with Express on the backend.",
            "Supabase for storage and JWT with bcrypt for authentication, protected by Helmet, CORS, rate limiting and input sanitisation.",
            "Acorn-based AST analysis for JavaScript and pattern analysis for Python, C++ and Java.",
            "A Groq model fallback chain: llama-3.3-70b-versatile, then llama3-70b-8192, llama-3.1-8b-instant and llama3-8b-8192.",
          ],
        },
      ],
      links: [
        { label: "GitHub repository", url: "https://github.com/manasa1864/why-engine" },
      ],
    },
    {
      id: "L-08",
      slug: "lectureleaf",
      name: "LectureLeaf",
      summary: "An AI lecture processor that turns video into a study library.",
      details: [
        "Turns a lecture video into a structured PDF with slides and notes.",
        "Generates quizzes, with an AI invigilator in strict mode.",
      ],
      stack: [
        "React",
        "TypeScript",
        "FastAPI",
        "OpenCV",
        "OCR",
        "Whisper",
        "Supabase",
      ],
      code: "https://github.com/manasa1864/lectureleaf",
      demo: "https://lectureleaf.vercel.app",
      featured: true,
      status: "IN DEVELOPMENT",
      overview: [
        "Paste a lecture link or upload a video and LectureLeaf watches it for you. It picks out the slides, diagrams and board work worth keeping, writes headings and key points from what the lecturer says, and builds a clean PDF.",
        "Everything you process is saved to a personal library where notes can be edited by hand, and any saved lecture can become a quiz built from the lecture and your own notes.",
      ],
      highlights: [
        {
          title: "Smart frame picking",
          text: "OpenCV and OCR keep the sharpest, most complete frame of each slide, merge repeats, and ignore a presenter on camera.",
        },
        {
          title: "Four PDF styles",
          text: "Minimal, Lecture Notes, Revision Sheet and Cornell-style, in A4, Letter or A5.",
        },
        {
          title: "Editable library",
          text: "Rename, edit headings, key points and personal notes, switch pages on or off, and rebuild the PDF with your edits.",
        },
        {
          title: "Quizzes with a strict mode",
          text: "MCQ, MSQ, fill in the blanks, short and long answers and numericals. In strict mode you write your own marking rules and an AI invigilator marks your answers against them.",
        },
      ],
      flow: [
        "Submit a YouTube link or upload a video file.",
        "Extract speech with Whisper and pick key frames with OpenCV and OCR.",
        "Write headings and key points for each page and build the PDF.",
        "Save to the library, where notes can be edited and the PDF rebuilt.",
        "Generate a timed quiz from the lecture and your own notes.",
      ],
      sections: [
        {
          eyebrow: "Pipeline",
          title: "From video to notes",
          items: [
            "yt-dlp downloads the picture and the audio separately.",
            "Frames are sampled and always-moving regions, like a presenter, are ignored. Frames are grouped into segments of the same content, and the best frame in each is chosen: sharp, settled and with the most text by OCR. Duplicates are merged by look and by text.",
            "Speech becomes a transcript with Groq Whisper, or offline faster-whisper.",
            "An AI model writes headings, key points and a summary, or plain extractive notes if no AI is available. ReportLab builds the PDF and images are stored privately in Supabase.",
          ],
        },
        {
          eyebrow: "Reliability",
          title: "Fallbacks at every step",
          items: [
            "Anything that needs a model tries Groq first, then OpenRouter, then offline fallbacks that are always available.",
            "Speech to text falls back from Groq Whisper to faster-whisper on the CPU, which also translates Hindi-English and other languages to English.",
            "Photos of notes are read by Gemini, then an OpenRouter vision model, then built-in OCR, and you can always correct the text before a quiz is written.",
          ],
        },
        {
          eyebrow: "Quizzes",
          title: "Marked in code where it can be",
          items: [
            "MCQ, MSQ (partial credit, wrong picks cancel right ones), fill in the blanks and numericals are marked exactly in code. Numerical answers are checked with real arithmetic, so 2^10 and 1,024 both work.",
            "A numerical answered with full working earns 60% of the marks for the method and 40% for the final answer.",
            "Short and long answers are marked by the AI against a rubric written when the question was created.",
            "Quizzes have a timer that auto-submits, a question navigator and progress that survives a refresh. Results show what to revise by lecture page, and you can practise just what you missed.",
          ],
        },
      ],
      notes: [
        "The demo runs on free hosting, so the first request after a quiet spell can take about a minute.",
        "YouTube often blocks downloads from cloud servers. If a link fails, use the video upload option instead; everything else works the same.",
        "Frame picking works best on slide, screen and whiteboard lectures; a talking-head video produces few useful frames. The project has no automated test suite yet.",
      ],
      links: [
        { label: "Live demo", url: "https://lectureleaf.vercel.app" },
        { label: "Demo video", url: "https://vimeo.com/1232775707" },
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/lectureleaf",
        },
      ],
    },
    {
      id: "Y-09",
      slug: "milestonepay",
      name: "MilestonePay",
      summary: "Pay freelancers one verified milestone at a time.",
      details: [
        "Holds the budget on PayPal and releases it as GitHub checks pass.",
        "Splits a project into milestones with weighted acceptance criteria.",
      ],
      stack: ["React", "TypeScript", "Supabase", "PayPal", "GitHub API", "Claude"],
      code: "https://github.com/manasa1864/MilestonePay",
      featured: true,
      event: "PayPal Hackathon",
      overview: [
        "MilestonePay is a web app for paying freelancers for software work one milestone at a time. A client describes a project and a budget, and the plan is split into milestones, each with acceptance criteria that can be checked against a GitHub repository.",
        "The client authorizes the whole budget once through PayPal, which holds the money without sending it. The freelancer submits a repository for each milestone, the app checks it, and the client approves the payment. Nothing is ever paid automatically.",
      ],
      highlights: [
        {
          title: "Authorize once, release in pieces",
          text: "The full budget is held on the client's PayPal account and nothing is charged until the client approves a milestone. Cancelling voids whatever has not been captured.",
        },
        {
          title: "Criteria checked against GitHub",
          text: "Each milestone has weighted criteria that run against the latest commit: a file exists, CI passes, a pull request is merged, or a manual review by the client.",
        },
        {
          title: "A fair late penalty",
          text: "The release amount scales with the weight of passed criteria and a capped late penalty. Lateness is measured from when the freelancer submits, so a slow client review never penalises them.",
        },
        {
          title: "AI-drafted milestone plans",
          text: "A plan of 2 to 6 milestones is drafted from the brief and budget by Claude, with a built-in planner as the fallback. The client can edit everything before funding.",
        },
        {
          title: "Searchable freelancer directory",
          text: "Clients search profiles by keyword and skill. Resume text is read in the browser, with OCR for scanned PDFs, so resumes become searchable.",
        },
      ],
      flow: [
        "The client creates a project with a title, a brief, a budget, the freelancer and a late-delivery penalty.",
        "A milestone plan is drafted with weighted acceptance criteria and due dates, and the client edits it.",
        "The client funds the project by authorizing the full budget with PayPal. The first milestone opens.",
        "The freelancer pastes a GitHub repository URL, and the criteria run against the latest commit.",
        "The client reads the evidence report, then approves the payment or requests a revision.",
        "Approving captures the release amount and pays it to the freelancer's PayPal email. After the last milestone, PayPal releases anything left.",
        "The client can leave one rating and comment per project once a payment has been captured.",
      ],
      results: [
        { value: "4", label: "automatic criterion types" },
        { value: "2–6", label: "milestones per drafted plan" },
        { value: "13", label: "database tables with row-level security" },
      ],
      sections: [
        {
          eyebrow: "Payments",
          title: "How the amount is calculated",
          intro: "release = base x (1 - penalty), where base is the milestone amount times the weight of passed criteria, and the penalty is days late times a daily percentage, capped.",
          items: [
            "Example: a $500 milestone where criteria worth 80% passed, submitted 3 days late at 2% per day with a 20% cap, releases $400 x 94% = $376.00.",
            "The calculation runs in the database and is shown on the evidence report before the client approves.",
            "Capture and payout calls carry a PayPal request ID, so a retry never charges twice, and a failed payout can be retried from the project page.",
          ],
        },
        {
          eyebrow: "Security",
          title: "How the data and money are protected",
          items: [
            "All PayPal calls are made by a server-side Edge Function, never from the browser.",
            "Row Level Security is on every table, so users see only their own projects and edit only their own profile. Every state change goes through a checked database function.",
            "The public freelancer directory never shows earnings, payments or PayPal emails, and resumes live in a private storage bucket.",
            "The app runs in Local, Supabase, or Supabase with PayPal Sandbox mode depending on configuration, so it can be tried with no setup.",
          ],
        },
      ],
      notes: [
        "All payments use the PayPal Sandbox, which is free test money. No real money is ever involved.",
        "There is no email verification or password reset yet, and PayPal authorizations expire after 29 days, so due dates are limited to 28 days.",
        "The automatic checks only look at whether files, CI runs and merged pull requests exist. They cannot judge the content of a file, so those criteria use client review.",
      ],
      video: {
        title: "MilestonePay demo video",
        embed: "https://www.youtube.com/embed/AWRAvQp2LK0",
        url: "https://youtu.be/AWRAvQp2LK0",
      },
      links: [
        { label: "Demo video", url: "https://youtu.be/AWRAvQp2LK0" },
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/MilestonePay",
        },
      ],
    },
    {
      id: "H-10",
      slug: "building-energy-review",
      name: "Building Energy Estimate Review",
      summary:
        "My Hash Engineering Fellowship project, and the work behind the Outstanding Fellow award.",
      details: [
        "Compared regression models and checked whether an input was covered by the data.",
        "Recognised as Outstanding Applied AI & Data Fellow, Cohort 1.",
      ],
      stack: [
        "Regression",
        "Cross-validation",
        "Error analysis",
        "Out-of-distribution checks",
      ],
      featured: true,
      event: "Hash Engineering Fellowship · Applied AI & Data, Cohort 1 (2026)",
      overview: [
        "An eight-week applied machine learning fellowship run by Hash Engineering. The project was a regression workflow for estimating building energy use, built so that its result could be reviewed and trusted, not just produced.",
        "I compared regression models, examined errors across building characteristics, and built an input-coverage check that separates inputs the data supports from cases outside the available evidence.",
      ],
      highlights: [
        {
          title: "Evaluation done carefully",
          text: "Preprocessing is kept inside cross-validation, and fitting is separated from calibrating the coverage check, so the reliability label does not reuse the evidence used to judge it.",
        },
        {
          title: "Slice analysis",
          text: "Errors were examined across building characteristics, with a clear distinction between supported and unsupported inputs.",
        },
        {
          title: "Peer review",
          text: "Reviewing another fellow's classifier, I found duplicate overlap across train and test partitions and challenged tests that did not exercise the behaviour they claimed to verify.",
        },
        {
          title: "A reviewable handoff",
          text: "I corrected reproduction commands, tied CI statements to specific evidence, and delivered a recorded demonstration and a published release.",
        },
      ],
      quote: {
        text: "She examined whether a result deserved to be trusted, not only whether a pipeline produced it.",
        by: "Evan William, Founder and Program Lead, Hash Engineering",
      },
      notes: [
        "The final package states its own limits: the dataset is simulated, and there is no automated interface test coverage.",
        "The recognition below was issued on 23 October 2026.",
      ],
      documents: [
        {
          label: "Certificate of Completion",
          url: `${base}documents/hash/certificate-of-completion.pdf`,
        },
        {
          label: "Certificate of Distinction: Outstanding Applied AI & Data Fellow",
          url: `${base}documents/hash/certificate-of-distinction.pdf`,
        },
        {
          label: "Letter of Recommendation",
          url: `${base}documents/hash/letter-of-recommendation.pdf`,
        },
        {
          label: "Outstanding Fellow Recommendation",
          url: `${base}documents/hash/outstanding-fellow-recommendation.pdf`,
        },
      ],
    },
    {
      id: "M-11",
      slug: "maison",
      name: "Maison",
      summary: "A connected restaurant system built for Vibeathon 2026.",
      details: [
        "Pairs a guest app with a staff dashboard.",
        "Orders, reservations and the queue sync live.",
      ],
      stack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Supabase"],
      code: "https://github.com/ishita-punjani/MAISON",
      demo: "https://maison-one-xi.vercel.app/",
      featured: true,
      event: "Vibeathon 2026",
      role: "Backend, in a team of three",
      overview: [
        "Maison is a fine-dining restaurant's guest app: the thing a diner opens on their phone before, during and after a visit. Its sister app, Maison Manager, is what the staff use, and both read and write the same Supabase database.",
        "That means an action in one app has a real, immediate effect on the other: an order accepted in the kitchen moves the guest's tracking timeline in real time.",
      ],
      highlights: [
        {
          title: "Live order tracking",
          text: "A seven-step timeline from order placed to served that updates as the kitchen works the order.",
        },
        {
          title: "Mood-based dining",
          text: "Guests pick how they feel and the app tunes recommendations, drink pairings and even the tone of its notifications.",
        },
        {
          title: "Reservations and a live queue",
          text: "Book a table, or join the walk-in queue and watch your position count down.",
        },
        {
          title: "AI recommendations",
          text: "A quiz-driven ordering assistant that can use Groq over the real menu, with a built-in fallback when no key is set.",
        },
      ],
      notes: [
        "Team Error 404 - sleep not found. My part was the backend; Ishita Punjani built the frontend and Tanvi Paithankar handled deployment and documentation.",
      ],
      sections: [
        {
          eyebrow: "Staff to guest",
          title: "What a manager does, and what the guest sees",
          items: [
            "Dragging an order across the kitchen board advances the guest's tracking timeline live.",
            "Accepting an order or marking it ready sends a notification in the tone of the guest's chosen mood.",
            "Approving, moving or cancelling a reservation, or seating a guest, each notify the guest.",
            "Removing someone from the queue moves everyone behind them up a position, live.",
            "Taking a dish off the menu removes it everywhere, and running out of an ingredient shows the linked dish as sold out until it is restocked.",
          ],
        },
        {
          eyebrow: "Guest to staff",
          title: "What a guest does, and what the kitchen sees",
          items: [
            "Placing an order creates a new card on the kitchen board with the table, items and total.",
            "Ordering a dish draws down the ingredient behind it in inventory.",
            "Booking a table or joining the queue shows up in Reservations and Queue.",
            "Paying a bill updates revenue, sales charts, analytics and the guest's customer history, and allergy or dietary notes appear on their card.",
          ],
        },
        {
          eyebrow: "Architecture",
          title: "One restaurant, two sides of the pass",
          items: [
            "Two separate apps and repositories share one Supabase project, so both subscribe to the same data through Supabase Realtime.",
            "What separates a guest's view from a manager's is identity and Row Level Security policies, not separate infrastructure.",
            "Both apps are built with React 19, TypeScript, Vite 8 and Tailwind CSS v4, and hosted on Vercel.",
          ],
        },
      ],
      links: [
        { label: "Live guest app", url: "https://maison-one-xi.vercel.app/" },
        { label: "Live staff dashboard", url: "https://maisonmanager.vercel.app/" },
        {
          label: "Guest app code",
          url: "https://github.com/ishita-punjani/MAISON",
        },
        {
          label: "Staff dashboard code",
          url: "https://github.com/manasa1864/MAISON-MANAGER",
        },
      ],
    },
    {
      id: "I-12",
      slug: "insurance",
      name: "INSURANCE",
      summary: "PolicyWise AI, an insurance recommendation platform.",
      details: [
        "Scores personalised risk across 15 insurance categories.",
        "Adds AI recommendations, a what-if simulator and plan comparison.",
      ],
      stack: ["Python", "FastAPI", "React.js", "TypeScript"],
      code: "https://github.com/manasa1864/INSURANCE",
      featured: true,
      overview: [
        "PolicyWise AI is an insurance advisory platform that calculates a personalised risk score and recommends policies across 15 insurance categories, using a multi-layer actuarial engine.",
        "Users answer a multi-step form, then explore their recommendations, tweak the inputs to see how their premium changes, and compare plans side by side.",
      ],
      highlights: [
        {
          title: "15 insurance categories",
          text: "Health, life, vehicle, travel, home, business, personal accident, critical illness, education, crop, gadget, pet, cyber, fire and marine, each with its own weighted risk factors.",
        },
        {
          title: "What-if simulator",
          text: "Adjust parameters and watch the premium change in real time.",
        },
        {
          title: "AI recommendations and chat",
          text: "An LLM suggests best-fit policies from the user's profile, and a chat assistant floats over every page.",
        },
        {
          title: "Reports and an admin dashboard",
          text: "Save, export and revisit plans, with analytics and user management for admins.",
        },
      ],
      sections: [
        {
          eyebrow: "Risk engine",
          title: "Six layers, run in the browser",
          items: [
            "Base scoring: each factor is scored 0 to 100 from actuarial tables.",
            "Interaction effects add compound penalties, such as smoker plus diabetes plus age over 50.",
            "Weighted aggregation with weights that sum to 1.0, then sigmoid normalisation so there are no hard cliffs.",
            "Coverage scaling by the desired sum insured, and a regional adjustment for metro, tier-2 or rural areas by PIN code.",
            "Scores map to six risk levels, from Very Low (85 to 100) to Very High (0 to 24).",
          ],
        },
        {
          eyebrow: "Data science",
          title: "Models and analysis",
          items: [
            "A Python FastAPI service uses PyTorch for neural-network risk scoring, Hugging Face transformers for sentiment on claim descriptions, and pandas and numpy for policy data.",
            "In the browser, mathjs, arquero, TensorFlow.js and Hugging Face transformers on ONNX stand in for numpy, pandas, PyTorch and transformers.",
            "Groq powers the AI recommendations and the chat widget, and Supabase provides the database and authentication.",
          ],
        },
      ],
      links: [
        {
          label: "GitHub repository",
          url: "https://github.com/manasa1864/INSURANCE",
        },
      ],
    },
  ] satisfies Project[],
  hackathons: [
    {
      event: "Meta Cerebral Valley Hackathon 2026",
      project: "Prism AI",
      slug: "prism-ai",
      built:
        "A safety-focused chatbot that profiles each question for hallucination risk, routes it to a verification tier, and declines when it cannot verify. It defends against prompt injection and data poisoning, and has since grown into a project of its own.",
      result: "0 fabrications over ten runs on Meta muse-spark-1.3; 25/25 held-out attacks handled as specified",
      stack: ["React", "FastAPI", "Neo4j", "LLMs"],
      status: "Still in development",
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/META_CV" }],
    },
    {
      event: "Apart Research · AI Collusion Research Sprint 2026",
      project: "AI Cartel Sting",
      slug: "ai-cartel-sting",
      built:
        "Independently authored a multi-agent AI safety study of LLM supplier cartels. I built an undercover mole, a leniency offer and a message monitor, then ran 80 games on two open-weight models.",
      result: "Cartels formed in 20/20 games; leniency triggered a report in 18/20",
      stack: ["Python", "Multi-agent systems", "Statistics"],
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/apart_collusion" }],
    },
    {
      event: "Apart Research · Secret Loyalties Hackathon 2026",
      project: "Secret Loyalties",
      slug: "secret-loyalties",
      built:
        "An AI safety paper on whether a hidden loyalty in one model spreads to a clean downstream model in a multi-agent pipeline, tested with 432 controlled experiments, a matched control and a neutral judge from a third model family.",
      result: "+38-point contagion effect (69% vs 31% baseline, p < 10⁻¹⁴)",
      stack: ["Python", "LLM evaluation", "Statistics"],
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/secret-loyalties" }],
    },
    {
      event: "Lexsi AI Safety & Alignment Hackathon 2026 · Track 3: Agentic Fine-tuning",
      project: "Minimal by Training",
      slug: "minimal-by-training",
      built:
        "Fine-tuned Tiny Aya Global (3.35B) with LoRA on 600 minimal tool-call demonstrations, so an agent sends only the data each tool needs instead of the whole user profile.",
      result: "Personal-data leaks cut from 24.5% to 3.0%; clean success up from 67.0% to 90.5%",
      stack: ["Python", "LoRA", "Fine-tuning"],
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/data-minimizing-agent" }],
    },
    {
      event: "Global Fusion · AI + EdTech Hackathon",
      project: "WHY Engine",
      slug: "why-engine",
      built:
        "An AI coding coach that runs a learner's code in nine languages and explains the thinking mistake behind an error, not just the error. A 15-step analysis pipeline feeds a per-user cognitive profile.",
      result: "9 languages, a 15-step pipeline and a 4-model LLM fallback chain",
      stack: ["React", "Node.js", "Judge0", "Supabase", "Groq"],
      status: "Still in development",
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/why-engine" }],
    },
    {
      event: "PayPal Hackathon",
      project: "MilestonePay",
      slug: "milestonepay",
      built:
        "A web app that pays freelancers one verified milestone at a time. The client's budget is held on PayPal and released only when GitHub checks against the milestone's acceptance criteria pass and the client approves.",
      result: "13 database tables with row-level security; 4 automatic criterion types",
      stack: ["React", "TypeScript", "Supabase", "PayPal", "GitHub API"],
      links: [{ label: "GitHub", url: "https://github.com/manasa1864/MilestonePay" }],
    },
    {
      event: "Vibeathon 2026",
      project: "Maison",
      slug: "maison",
      built:
        "A live-synced restaurant system: a guest app and a staff dashboard sharing one Supabase database, so an order accepted in the kitchen moves the guest's tracking timeline in real time. We were a team of three, and my part was the backend.",
      result: "Team of three; I owned the backend",
      stack: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
      links: [{ label: "GitHub", url: "https://github.com/ishita-punjani/MAISON" }],
    },
  ] as Hackathon[],
  skills: [
    {
      group: "Languages",
      items: ["Python", "TypeScript", "JavaScript", "C++"],
    },
    {
      group: "AI safety & evaluation",
      items: [
        "LLM evaluation",
        "Red-teaming",
        "Prompt-injection defence",
        "Hallucination verification",
        "Calibrated deferral",
        "Behavioural verification",
        "Multi-agent systems",
        "Matched controls & ablations",
        "Statistical testing",
      ],
    },
    {
      group: "Machine learning",
      items: [
        "LoRA fine-tuning",
        "PyTorch",
        "Regression & cross-validation",
        "Error analysis",
        "Out-of-distribution checks",
        "Train/test leakage checks",
        "pandas",
        "SciPy",
      ],
    },
    {
      group: "LLM applications",
      items: [
        "Groq",
        "Gemini",
        "Claude API",
        "Meta Model API",
        "Tool-calling agents",
        "LLM fallback chains",
        "Rules-first, LLM-second design",
      ],
    },
    {
      group: "Vision & audio",
      items: ["OpenCV", "OCR", "Whisper", "Slide detection", "PDF generation"],
    },
    {
      group: "Frontend",
      items: [
        "React",
        "Vite",
        "Tailwind CSS",
        "Live-synced interfaces",
        "Responsive design",
      ],
    },
    {
      group: "Backend & APIs",
      items: [
        "FastAPI",
        "Flask",
        "Node.js",
        "REST APIs",
        "GitHub & GitLab APIs",
        "PayPal authorizations",
        "Judge0 sandboxed execution",
      ],
    },
    {
      group: "Data & storage",
      items: [
        "PostgreSQL",
        "Supabase",
        "Row-level security",
        "Neo4j",
        "SQLite",
        "MongoDB",
        "MariaDB",
        "Wikidata",
      ],
    },
    {
      group: "Security & reliability",
      items: [
        "Hash-chained audit logs",
        "Role-based access",
        "Encrypted channels",
        "Rate limiting & abuse controls",
        "Fail-closed design",
        "Deterministic rule engines",
      ],
    },
    {
      group: "Tools & delivery",
      items: [
        "Git & GitHub",
        "GitHub Actions",
        "CI/CD",
        "Docker",
        "Vercel",
        "Linux / WSL",
      ],
    },
  ],
  experience: [
    {
      role: "Open Science Community Member",
      org: "Cohere",
      dates: "Sep 2026 – Present",
      location: "Remote",
      current: true,
      summary:
        "A member of Cohere's open science community, where I follow the sub-field groups that match my interests: ML agents, AI safety, multimodal ML, etc. I take part in the community meetups and discussions, and the conversations with other researchers, the shared learning and the resources have been very helpful for my own work.",
      tags: ["ML agents", "AI safety", "Multimodal ML", "Community meetups"],
    },
    {
      role: "Applied AI and Data Fellow",
      org: "Hash",
      kind: "Apprenticeship",
      dates: "Aug 2026 – Oct 2026 · 3 mos",
      location: "Remote",
      summary:
        "Selected for Cohort 01 of the Hash Engineering Fellowship in the Applied AI & Data track, and named Outstanding Applied AI & Data Fellow. I built the Building Energy Estimate Review, comparing regression models, analysing their errors and flagging inputs the data does not cover. I also peer-reviewed a classifier and caught train/test duplicate overlap.",
      slug: "building-energy-review",
      documents: [
        {
          label: "Certificate of Completion",
          url: `${base}documents/hash/certificate-of-completion.pdf`,
        },
        {
          label: "Certificate of Distinction",
          url: `${base}documents/hash/certificate-of-distinction.pdf`,
        },
        {
          label: "Letter of Recommendation",
          url: `${base}documents/hash/letter-of-recommendation.pdf`,
        },
        {
          label: "Outstanding Fellow Recommendation",
          url: `${base}documents/hash/outstanding-fellow-recommendation.pdf`,
        },
      ],
    },
  ] as Experience[],
  education: [
    {
      years: "2024–Present",
      degree: "B.Tech, Computer Engineering",
      school: "VJTI, Mumbai",
    },
    {
      years: "2022–2024",
      degree: "HSC, Science",
      school: "PACE Junior Science College, Mumbai",
    },
    {
      years: "2011–2022",
      degree: "SSC",
      school: "Smt. Lilavatibai Podar High School, Mumbai",
    },
  ],
  contact: {
    email: "manasagopisetty4@gmail.com",
    github: "https://github.com/manasa1864",
    linkedin: "https://linkedin.com/in/manasa-gopisetty-8b8588371",
    openTo: [
      {
        title: "AI safety & research",
        description: "Conceptual and technical work on making AI systems safer.",
      },
      {
        title: "Learning to build products",
        description:
          "Teams and projects where I can help build useful AI-powered apps.",
      },
      {
        title: "Software engineering",
        description: "Full-stack and ML engineering opportunities.",
      },
      {
        title: "Open-source collaboration",
        description: "Thoughtful projects where I can learn and contribute.",
      },
    ],
  },
} as const
