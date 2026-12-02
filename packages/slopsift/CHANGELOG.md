# slopsift

## 0.12.1

### Patch Changes

- Include AI-style notes for occasional detached descriptions and reader-first warnings for unclear change summaries.

## 0.12.0

### Minor Changes

- 05f9fb3: Read a pasted block comment as prose, so `*` line prefixes no longer turn wrapped sentences into bullets and hide their length. Stop flagging `` `label`: verb `` definitions as agentless rationale and "is used to" as a hidden actor. Add `wh-fragment` and `list-without-break` to reader-first. Stop counting clear pronouns and words like the "that" in "prove that" as vague references, stop raising ordinary sentences to warnings only because long sentences are nearby, and add `distant-pronoun`. `sentence-load` now judges structure (how long a subject waits for its verb, how much is open at once, and idea density) instead of length, so length alone earns only a note. It also flags nested subjects, such as a long clause between a subject and its verb, using word order so a parser misreading can't hide them. Its `warningWords` option and the `clause-breaks`, `technical-labels`, `heavy-punctuation` and `nearby-loaded-sentences` metrics are removed.

### Patch Changes

- Updated dependencies [05f9fb3]
  - writinglint-core@0.6.0
  - writinglint-rulepack-ai-style@0.6.3
  - writinglint-rulepack-reader-first@0.6.0
  - writinglint-parser-node@0.3.3

## 0.11.0

### Minor Changes

- f15b2e4: Add machine-readable split-point anchors and multi-dimensional magnitude metrics to sentence-load findings so automated rewrites can target real clause boundaries and measure partial improvement. Stamp structured SlopSift results with the producing ruleset version, and add a model-safe `brief` output format without product names, rule IDs, file paths, or source locations.

### Patch Changes

- Updated dependencies [f15b2e4]
  - writinglint-core@0.5.0
  - writinglint-rulepack-reader-first@0.5.0
  - writinglint-parser-node@0.3.2
  - writinglint-rulepack-ai-style@0.6.2

## 0.10.0

### Minor Changes

- 17fff83: Add an inspectable sequential reading trace and reader-first cognitive-load findings for concept introduction, relationship churn, dormant-thread reactivation, unresolved promises, undefined decision standards, interrupted procedure handoffs, and sustained working-memory pressure. Markdown extraction now exposes section, disclosure, quotation, and ordered-step structure so these findings can respect meaningful reading boundaries while preserving exact UTF-16 source ranges.

### Patch Changes

- Updated dependencies [17fff83]
  - writinglint-core@0.4.0
  - writinglint-rulepack-reader-first@0.4.0
  - writinglint-parser-node@0.3.1
  - writinglint-rulepack-ai-style@0.6.1

## 0.9.0

### Minor Changes

- 2a392fa: Require Node.js 24 or newer across the published WritingLint and SlopSift packages. Node.js 20 is no longer maintained, and the repository now builds, tests, deploys, and publishes with the current long-term support release.

### Patch Changes

- Updated dependencies [2a392fa]
  - writinglint-core@0.3.0
  - writinglint-parser-node@0.3.0
  - writinglint-rulepack-ai-style@0.6.0
  - writinglint-rulepack-reader-first@0.3.0

## 0.8.2

### Patch Changes

- Make reader-first linting stricter for loaded sentences, repeated fragments, label-led explanations, abstract reference chains, and explanatory brackets or dashes. Keep Markdown list items as separate parser sentences so the stricter limits judge each item instead of the complete list.
- 024ce1f: Add compact output to normal CLI linting through `--format compact` or `--feedback compact`. Use `text` as the normal format name while preserving `stylish` and `detailed` as compatibility aliases.
- Updated dependencies
  - writinglint-rulepack-reader-first@0.2.0

## 0.8.1

### Patch Changes

- 8ccc2fd: Document complete Claude Code and Codex Stop-hook installation, and make the maintained plugin use the AI-style and reader-first rulepacks with compact feedback by default.

## 0.8.0

### Minor Changes

- Add reusable language foundations, the independent reader-first rulepack, and compact Stop-hook feedback for coding agents. Remove the standards-derived package, importer, corpus, dictionary, and conformance surface.

### Patch Changes

- Updated dependencies
  - writinglint-core@0.2.0
  - writinglint-parser-node@0.2.0
  - writinglint-rulepack-reader-first@0.1.0
  - writinglint-rulepack-ai-style@0.5.1

## 0.7.0

### Minor Changes

- Add a repeatable `--rulepack` option and the independent reader-first pack for cognitive load and unexplained jargon.

### Patch Changes

- Updated dependencies
  - writinglint-rulepack-reader-first@0.1.0

## 0.6.0

### Minor Changes

- Add `slopsift agent doctor` and `slopsift agent demo` for proving the automatic correction loop, confirm successful rewrites to the user, and keep plugin interruptions limited to warning- and error-level findings.

## 0.5.0

### Minor Changes

- Validate Claude Code and Codex Stop events with bounded rewrite feedback, and add Pi, dirty Git, and active-transcript adapters.

## 0.4.0

### Minor Changes

- Detect compressed technical explanations with graded signals for sustained passive voice, headline-style fragments, implementation-detail pileups, abstract process narration, agentless rationale fragments, and inline negative redefinitions. Preserve JSDoc paragraph boundaries so those findings stay locally calibrated and map to exact source ranges.

### Patch Changes

- Updated dependencies
  - writinglint-rulepack-ai-style@0.5.0

## 0.3.1

### Patch Changes

- Process large documents with bounded sequential ONNX inference batches,
  preventing parser memory from growing with every sentence in a file.
- Updated dependencies
  - writinglint-parser-node@0.1.7

## 0.3.0

### Minor Changes

- Add a document-aware `performed-revelation` rule for repeated headline-like
  payoffs, staged questions, and compressed takeaway paragraphs. Calibrate
  related rules against a local human-versus-AI A/B corpus
  so quoted absolutes, measured comparisons, explicit connectives, isolated
  parallelism, and long documents do not become warnings merely through volume.

### Patch Changes

- Updated dependencies
  - writinglint-rulepack-ai-style@0.4.0

## 0.2.2

### Patch Changes

- Detect comma splices independently of sentence length, and grade em-dash overuse using local clusters as well as whole-document frequency so unrelated prose cannot dilute a real pattern.
- Updated dependencies
  - writinglint-rulepack-ai-style@0.3.1

## 0.2.1

### Patch Changes

- 1c0e418: Refresh the shared build, test, documentation, browser-extension, and release
  toolchain. The consolidated dependency update is verified against the CLI
  package, browser editor, Chrome extension, VS Code extension host, and
  Cloudflare Worker bundle.

## 0.2.0

### Minor Changes

- d31b82d: Add four graph-backed, document-aware rules for compressed explanations:
  referential compression, premature closure, mirrored binary outcomes, and
  undefined central terms. The browser editor now preserves visible mouse
  selection across every paragraph and handles Ctrl/Cmd+A explicitly.

### Patch Changes

- Updated dependencies [d31b82d]
  - writinglint-rulepack-ai-style@0.3.0

## 0.1.8

### Patch Changes

- Updated dependencies [d3ff348]
  - writinglint-rulepack-ai-style@0.2.0

## 0.1.7

### Patch Changes

- c3e1369: Add document-aware rules for repeated dependency frames and unsupported outcome-claim stacks. Improve repeated-transition, semantic-redundancy, and uniform-structure detection with evidence, polarity, procedural-list, and confidence guards.
- Updated dependencies [c3e1369]
  - writinglint-rulepack-ai-style@0.1.6

## 0.1.6

### Patch Changes

- 99fd3cf: Prevent overlength prose blocks and Markdown tables from aborting a lint run by
  adding table boundaries, defensive parser chunking, and structured per-file
  runtime diagnostics.

  Extract visible Astro copy and static page metadata, lint substantial multiline
  prose templates in JavaScript and TypeScript, and report explicitly selected
  files that contain no extractable prose.

- Updated dependencies [99fd3cf]
  - writinglint-parser-node@0.1.6

## 0.1.5

### Patch Changes

- 2d2e53f: Publish versioned agent-facing rule metadata and rule URLs, and add a GitHub
  Actions annotation formatter to SlopSift.
- Updated dependencies [2d2e53f]
  - writinglint-rulepack-ai-style@0.1.5

## 0.1.4

### Patch Changes

- f9057e0: Expose the source extractor as a browser-safe `slopsift/extract` entry point so browser editors can lint Markdown with the same masking and exact offsets as the CLI.

## 0.1.3

### Patch Changes

- Catch formulaic "X then Y" sequencing, clause-level "X, not Y" contrasts,
  and balanced three-clause slogans.
- Updated dependencies
  - writinglint-rulepack-ai-style@0.1.4

## 0.1.2

### Patch Changes

- Add explicit website, documentation, GitHub, npm, and model-license links to
  the published package README.

## 0.1.1

### Patch Changes

- Expand graph-backed coverage for false agency, staged negative contrast, and
  dramatic fragments. SlopSift now suppresses semantic-redundancy in code comments,
  reports length-normalized JSON metrics, supports report-only `--exit-zero`, and
  provides explicit unmatched-pattern behavior for CI.
- Updated dependencies
  - writinglint-parser-node@0.1.2
  - writinglint-rulepack-ai-style@0.1.3

## 0.1.0

### Patch Changes

- Consume the public WritingLint parser dependency chain and verify the CLI
  through an isolated registry install.
- Updated dependencies

  - writinglint-core@0.1.1
  - writinglint-parser-node@0.1.1
  - writinglint-rulepack-ai-style@0.1.2

- Flag the emerging phrases “the real bottleneck” and metaphorical “load-bearing”
  as informational AI-writing tells, while preserving literal construction usage.
