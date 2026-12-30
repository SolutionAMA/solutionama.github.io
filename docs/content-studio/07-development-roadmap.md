# Development Roadmap

**Status:** Proposed sequence\
**Initial target:** SolutionAMA

## Phase 1 --- Foundations

**Objective:** Establish content conventions and project boundaries.

Tasks: - Confirm foundational design principles. - Inspect the current
SolutionAMA repository and MkDocs configuration. - Define document
identity, metadata, path, and URL conventions. - Decide how shared
content is sourced and distributed. - Define the supported Markdown and
embedded HTML subset.

Exit criteria: - Foundational decisions are documented. - Open questions
and assumptions are listed. - Implementation does not proceed on
unresolved critical assumptions.

## Phase 2 --- Repository Explorer

**Objective:** Browse the SolutionAMA repository safely.

Tasks: - Configure the initial repository connection. - Browse folders
and files. - Read Markdown source. - Display file paths and relevant
metadata. - Implement server-side authorization and path validation.

Exit criteria: - The user can reliably browse and open existing Markdown
documents. - No repository write operation is required yet.

## Phase 3 --- Markdown Editor and Preview

**Objective:** Provide the core authoring experience.

Tasks: - Implement the split editor and preview layout. - Preserve the
original Markdown source. - Support approved embedded HTML. - Add
preview sanitization with an explicit allowlist. - Test preview behavior
against the actual MkDocs renderer.

Exit criteria: - Markdown can be edited and previewed. - Preview
rendering does not overwrite source. - Known renderer differences are
documented.

## Phase 4 --- GitHub Document Operations

**Objective:** Manage documents through GitHub.

Tasks: - Create, update, delete, rename, and move documents. - Implement
conflict detection. - Decide and implement single-file and/or batch
commit behavior. - Show operation results and relevant commit
information.

Exit criteria: - Document operations work safely against the SolutionAMA
repository. - Conflicts are not silently overwritten.

## Phase 5 --- SolutionAMA Validation

**Objective:** Validate the complete authoring workflow.

Tasks: - Use the editor for real documentation changes. - Confirm GitHub
Actions behavior. - Verify resulting URLs and hosted pages. - Review
repository history and recovery behavior.

Exit criteria: - The complete workflow is usable for SolutionAMA. -
Normal changes do not require a separate manual publishing step.

## Phase 6 --- Multi-site Expansion

**Objective:** Add the other sites incrementally.

Candidate sites are KJVAMA, OPSHUBAMA, WORKHUBAMA, and ENG4KOR. Order
and timing remain to be decided.

Tasks: - Add site configuration and repository profiles. - Validate each
site's Markdown extensions and URL rules. - Add site-specific
preview/presentation profiles. - Test shared-content distribution and
update behavior.

Exit criteria: - Each added site can be managed without introducing
site-specific assumptions into the core editor.

## Cross-cutting Risks

-   Git repository growth, especially from binary assets and large
    histories.
-   Differences between Markdig preview and MkDocs rendering.
-   Shared-content synchronization and versioning.
-   URL changes caused by file moves or renames.
-   Concurrent edits and GitHub API conflicts.
-   Security of embedded HTML and repository credentials.
