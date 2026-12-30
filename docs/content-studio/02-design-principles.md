# Design Principles

**Status:** Foundational baseline\
**Scope:** SolutionAMA Content Studio and future multi-site support

These principles capture the direction agreed during planning. They
guide architecture but do not imply that every technical detail or
package has been selected.

## 1. Document-first Architecture --- Confirmed

Content is primarily represented as independent Markdown documents
rather than rows containing complete article bodies in a central
application database.

Examples include announcements, articles, guides, FAQs, reference
documents, and static knowledge-base entries. A document should normally
have a clear repository path and corresponding site URL.

## 2. GitHub as the Source of Truth --- Confirmed

Committed Markdown source files in the relevant GitHub repository are
the canonical content. The application may keep temporary editing state
and operational metadata, but it should not maintain a second
authoritative copy of document bodies in its database.

GitHub commit history provides version history for committed content.
The application should expose relevant history and detect conflicts
before overwriting changes.

## 3. Minimal Publishing Workflow --- Confirmed

The normal workflow should minimize separate publishing operations.
Saving a document to GitHub is the primary content operation; the
repository's existing automation builds and deploys the site.

A separate publishing action may be considered for batch commits or
controlled release workflows, but it is not required for every document.

## 4. Content and Presentation Separation --- Confirmed

The meaning and body of reusable content should be separated from
site-specific visual presentation. Shared content should not depend
unnecessarily on CSS classes, navigation structures, or layout
conventions belonging to one site.

Each site may render the same content using its own templates, styles,
navigation, and components.

## 5. Multi-site Reusability --- Confirmed Direction

The architecture should support SolutionAMA, KJVAMA, OPSHUBAMA,
WORKHUBAMA, and ENG4KOR over time. SolutionAMA is the first
implementation target. The other sites do not need to be implemented
simultaneously.

## 6. Database Restraint --- Confirmed

The database should be reserved for application concerns that benefit
from structured, transactional storage, such as user accounts,
authorization, repository configuration, operational settings, and audit
records.

The database should not become the canonical store for Markdown document
bodies.

## 7. Preserve Source Content --- Confirmed

The editor and preview pipeline must not silently rewrite Markdown
source into rendered or sanitized HTML. The original Markdown remains
the saved artifact. Sanitization applies to preview output, not as an
automatic replacement for source.

## 8. Explicit Decision Status --- Confirmed

Documents must distinguish confirmed decisions from proposals and open
questions. A library, package, API, or implementation pattern is not
selected merely because it appears in a proposal.

## 9. Quality and Safety --- Proposed

-   Detect stale edits and GitHub version conflicts before overwriting
    content.
-   Validate repository paths and prevent path traversal.
-   Treat embedded HTML as untrusted at the preview boundary and define
    an explicit allowlist.
-   Avoid committing generated output, temporary files, or unnecessary
    binary assets.
-   Keep site-specific behavior in configuration or presentation
    adapters.
