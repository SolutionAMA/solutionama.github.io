# Development Roadmap

**Status:** Proposed sequence  
**Initial target:** SolutionAMA

## Phase 1 — Foundations

**Objective:** Establish content conventions and project boundaries.

Tasks:

1. Confirm foundational design principles.
2. Inspect the current SolutionAMA repository and MkDocs configuration.
3. Define document identity, metadata, path, and URL conventions.
4. Decide how shared content is sourced and distributed.
5. Define the supported Markdown and embedded HTML subset.

Exit criteria:

1. Foundational decisions are documented.
2. Open questions and assumptions are listed.
3. Implementation does not proceed on unresolved critical assumptions.

## Phase 2 — Repository Explorer

**Objective:** Browse the SolutionAMA repository safely.

Tasks:

1. Configure the initial repository connection.
2. Browse folders and files.
3. Read Markdown source.
4. Display file paths and relevant metadata.
5. Implement server-side authorization and path validation.

Exit criteria:

1. The user can reliably browse and open existing Markdown documents.
2. No repository write operation is required yet.

## Phase 3 — Markdown Editor and Preview

**Objective:** Provide the core authoring experience.

Tasks:

1. Implement the split editor and preview layout.
2. Preserve the original Markdown source.
3. Support approved embedded HTML.
4. Add preview sanitization with an explicit allowlist.
5. Test preview behavior against the actual MkDocs renderer.

Exit criteria:

1. Markdown can be edited and previewed.
2. Preview rendering does not overwrite source.
3. Known renderer differences are documented.

## Phase 4 — GitHub Document Operations

**Objective:** Manage documents through GitHub.

Tasks:

1. Create, update, delete, rename, and move documents.
2. Implement conflict detection.
3. Decide and implement single-file and/or batch commit behavior.
4. Show operation results and relevant commit information.

Exit criteria:

1. Document operations work safely against the SolutionAMA repository.
2. Conflicts are not silently overwritten.

## Phase 5 — SolutionAMA Validation

**Objective:** Validate the complete authoring workflow.

Tasks:

1. Use the editor for real documentation changes.
2. Confirm GitHub Actions behavior.
3. Verify resulting URLs and hosted pages.
4. Review repository history and recovery behavior.

Exit criteria:

1. The complete workflow is usable for SolutionAMA.
2. Normal changes do not require a separate manual publishing step.

## Phase 6 — Multi-site Expansion

**Objective:** Add the other sites incrementally.

Candidate sites are KJVAMA, OPSHUBAMA, WORKHUBAMA, and ENG4KOR. Order
and timing remain to be decided.

Tasks:

1. Add site configuration and repository profiles.
2. Validate each site's Markdown extensions and URL rules.
3. Add site-specific preview/presentation profiles.
4. Test shared-content distribution and update behavior.

Exit criteria:

1. Each added site can be managed without introducing site-specific assumptions into the core editor.

## Cross-cutting Risks

1.  Git repository growth, especially from binary assets and large histories.
2.  Differences between Markdig preview and MkDocs rendering.
3.  Shared-content synchronization and versioning.
4.  URL changes caused by file moves or renames.
5.  Concurrent edits and GitHub API conflicts.
6.  Security of embedded HTML and repository credentials.
