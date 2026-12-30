# Design Principles

**Status:** Foundational baseline  
**Scope:** SolutionAMA content operations and supporting tools

These principles guide how SolutionAMA operates and how supporting tools are evaluated and designed. They distinguish the direction of the content practice from technical implementation choices. A proposed capability or technology is not considered selected merely because it appears in this document.

## 1. Content First

Content development is the primary activity. Technology, platforms, and tools exist to support meaningful content work rather than becoming ends in themselves.

Time and effort should prioritize discovery, research, thinking, documentation, preparation, broadcasting, production, editing, publishing, review, and improvement.

## 2. Workflow Before Software

Establish and test the content workflow through real activity before building substantial software around it. Identify recurring friction from actual use, then decide whether a change in practice, an existing tool, a small automation, or custom software is the appropriate response.

A software feature is not justified only because it is technically possible or appears useful in theory.

## 3. Documentation as a Working Knowledge Base

Documentation should preserve context and support future work, not merely archive completed material. Ideas, research, topic documents, session records, decisions, references, and media should be organized and linked so that they can be found, reviewed, maintained, and reused.

The documentation site is the initial structured workspace for this knowledge base.

## 4. Continuity Across the Content Lifecycle

Preparation, live sessions, recordings, editing, publication, and follow-up work should be connected. A session should produce a useful record of what happened and what may happen next. Published media should link back to its source topics and relevant session records where practical.

The workflow should be adaptable rather than a rigid checklist.

## 5. Sustainable and Practical Operations

The operating model should protect time and energy for meaningful work and allow appropriate rest. Record keeping and administration should be proportionate to their value and should reduce future effort rather than create unnecessary overhead.

Progress should not be measured only by broadcast hours or publication volume.

## 6. Automate Repetition, Preserve Human Judgment

Automation may handle repetitive administration, status tracking, routine checks, and predictable transformations. Research, interpretation, judgment, expression, and creative decisions remain the creator's responsibility unless a specific task is deliberately and appropriately delegated.

## 7. Keep the Software Simple

Prefer existing services and straightforward workflows when they adequately meet the need. Avoid building a large, multi-purpose application before the operating model and recurring requirements have been validated.

Add capabilities incrementally and account for their ongoing maintenance cost.

## 8. Documents as Independent Content Artifacts

For documentation managed through GitHub and MkDocs, use independent Markdown documents as the primary content artifacts. A document should normally have a clear repository path and corresponding site URL.

Examples include topic documents, guides, announcements, FAQs, references, session records, and project documentation. Not every kind of operational data must be represented as a Markdown file.

## 9. GitHub and Deployment as the Current Documentation Backbone

For the existing documentation sites, committed source files in the relevant GitHub repository are the canonical version of the documentation. GitHub history provides a record of committed changes, while the existing build and deployment workflow publishes the site.

Do not introduce a second authoritative copy of Markdown document bodies in an application database without a demonstrated need. Temporary editing state and operational metadata may be stored separately when justified.

## 10. Separate Content from Presentation and Distribution

Keep the meaning and reusable body of content distinct from site-specific navigation, layout, and styling. Distribution channels such as live-streaming services and video platforms are ways to share content; they should not become the only place where its underlying knowledge and context exist.

Where the same content is used across sites, provide suitable presentation and language adaptations without losing the relationship to the source.

## 11. Preserve Source Content and Make Changes Explicit

Editing and preview systems must preserve the original Markdown source. Preview rendering or sanitization must not silently replace the saved source with generated HTML.

Changes to content, paths, navigation, or publication state should be explicit and reviewable. Detect stale edits and version conflicts before overwriting changes.

## 12. Security, Quality, and Operational Safety

Supporting tools and workflows should:

1. Validate repository paths and prevent path traversal.
2. Enforce server-side authorization for protected operations.
3. Treat embedded HTML and other user-controlled input as untrusted at rendering boundaries and define an explicit allowlist.
4. Avoid committing generated output, temporary files, or unnecessary binary assets.
5. Protect repository credentials and avoid exposing secrets to clients or logs.
6. Make destructive operations deliberate and recoverable where possible.
7. Keep site-specific behavior in configuration or presentation adapters rather than leaking it into shared content logic.

## 13. Multi-site Reusability

The long-term direction may include SolutionAMA, KJVAMA, OPSHUBAMA, WORKHUBAMA, and ENG4KOR. SolutionAMA is the first environment in which the operating model and supporting tools are applied.

Do not require simultaneous implementation across all sites. Add another site when the workflow, content requirements, and expected benefit justify the effort.

## 14. Explicit Decision Status

Project documents should distinguish confirmed direction, current practice, proposals, assumptions, and open questions. Technical libraries, packages, APIs, and implementation patterns remain unselected until an explicit decision is recorded.

Review these principles as practical experience develops. Changes should be based on observed needs and their implications for the overall platform direction.
