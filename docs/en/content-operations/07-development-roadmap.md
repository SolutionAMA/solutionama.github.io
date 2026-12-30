# Development Roadmap

**Status:** Proposed sequence  
**Primary environment:** SolutionAMA

## Phase 1 — Content Operations Foundation

**Objective:** Establish the minimum structure needed to operate and document SolutionAMA's own content activities.

Tasks:

1. Review the platform vision and align project documents with it.
2. Define a practical structure for ideas, research, topic documents, live-session records, media, and follow-up work.
3. Establish lightweight conventions for document names, metadata, links, and status.
4. Define a manageable routine for preparation, sessions, review, and follow-up.
5. Identify which existing tools and services can support the workflow without new development.

Exit criteria:

1. The core content workflow and its basic records are documented.
2. The initial document structure is usable in the existing MkDocs site.
3. Responsibilities and unresolved questions are clear.
4. No substantial custom software is required to begin operating.

## Phase 2 — Practical Content Workflow

**Objective:** Apply the workflow to real content activities and build continuity between them.

Tasks:

1. Capture and prioritize ideas and potential topics.
2. Research selected topics and develop maintainable source documents.
3. Prepare and conduct live sessions or other production activities.
4. Record actual topics, decisions, outcomes, unresolved questions, and follow-up tasks.
5. Review recordings and select material for editing or publication.
6. Publish selected content and connect it to source documents and session records.
7. Update documents as the work develops.

Exit criteria:

1. The workflow has been used in real activities, not only described on paper.
2. Session records and content documents provide useful continuity.
3. The time and administrative effort required are manageable.
4. Initial examples demonstrate how content moves from idea to publication and follow-up.

## Phase 3 — Review and Validation

**Objective:** Identify recurring problems and determine which improvements are worthwhile.

Tasks:

1. Review the workflow after a practical period of use.
2. Identify repeated delays, duplicated work, information loss, and avoidable manual steps.
3. Separate process problems from tool limitations.
4. Evaluate whether existing GitHub, MkDocs, and other available tools can address each issue.
5. Prioritize improvements by user value, frequency, risk, and maintenance cost.
6. Record decisions, assumptions, and open questions.

Exit criteria:

1. The most important recurring problems are supported by practical examples.
2. Each proposed improvement has a clear reason and expected benefit.
3. Simpler process or configuration changes have been considered first.
4. There is an explicit decision about whether custom tooling is justified.

## Phase 4 — Lightweight Tools and Automation

**Objective:** Reduce validated repetitive work without creating a large software burden.

Tasks may include:

1. Improve documentation templates, navigation, and content conventions.
2. Automate repeatable checks or routine repository operations.
3. Improve links between topics, sessions, recordings, and published media.
4. Add small utilities for status tracking or follow-up where useful.
5. Evaluate a Markdown authoring or repository-management tool only if existing workflows remain insufficient.
6. Measure whether each change reduces effort or improves reliability.

Exit criteria:

1. Each introduced tool or automation addresses an observed problem.
2. The workflow remains understandable and maintainable.
3. The benefit is greater than the ongoing operating and maintenance cost.
4. Creative work and human judgment remain central.

## Phase 5 — Platform and Application Development

**Objective:** Develop substantial software only when validated requirements justify it.

Tasks:

1. Define the specific users, workflows, and problems the application must support.
2. Establish functional, security, operational, and maintenance requirements.
3. Decide which data belongs in Markdown and GitHub and which requires structured transactional storage.
4. Define repository integration, authorization, conflict handling, backup, and recovery requirements.
5. Compare building, adopting, or extending existing tools.
6. Implement and validate a limited first scope before expanding.

Exit criteria:

1. Requirements are based on demonstrated operating needs.
2. The proposed architecture is proportionate to the problem.
3. Security and maintenance responsibilities are understood.
4. The first implementation can be validated through real SolutionAMA work.

## Phase 6 — Multi-site Expansion

**Objective:** Extend proven workflows and supporting tools to other sites when justified.

Candidate sites include KJVAMA, OPSHUBAMA, WORKHUBAMA, and ENG4KOR. Their order and timing remain undecided.

Tasks:

1. Identify each site's content model, language requirements, repository conventions, and publishing workflow.
2. Determine which practices and tools can be reused and which require site-specific configuration.
3. Validate Markdown extensions, navigation, URLs, and presentation differences.
4. Define shared-content ownership and synchronization only where cross-site reuse is needed.
5. Add sites incrementally and verify each one independently.

Exit criteria:

1. Each added site can use the proven workflow without unnecessary coupling.
2. Site-specific requirements remain explicit and manageable.
3. Expansion does not undermine the simplicity or sustainability of the overall operating model.

## Cross-cutting Considerations

1. **Sustainability:** Keep the workload and administration proportionate to available time and energy.
2. **Content continuity:** Preserve useful context across documents, sessions, recordings, and publications.
3. **Source integrity:** Protect canonical Markdown and Git history.
4. **Security:** Protect credentials, enforce authorization, and validate untrusted input.
5. **Compatibility:** Account for differences between Markdown preview tools and the actual MkDocs build.
6. **Repository health:** Avoid unnecessary generated files and large binary assets.
7. **Maintainability:** Consider long-term hosting, support, and maintenance costs before adding capabilities.
8. **Decision clarity:** Mark proposals and assumptions clearly; do not treat roadmap items as approved implementation commitments.
