# Multi-site Content and Presentation

**Status:** Confirmed direction; implementation model proposed

## 1. Objective

A single reusable content source should be capable of appearing on
different sites with distinct visual identities and presentation
structures.

The goal is not to make five sites look alike. It is to reuse content
where appropriate while allowing each site to preserve its own purpose,
navigation, layout, and visual language.

## 2. Target Sites

  Site          Intended presentation emphasis
  ------------- --------------------------------------------------
  KJVAMA        Bible study and readable study material
  OPSHUBAMA     Operations, procedures, and technical guidance
  WORKHUBAMA    Projects, workflows, and work execution
  ENG4KOR       Language learning and educational material
  SolutionAMA   Solutions, technology, and project documentation

These are broad positioning descriptions, not final theme
specifications.

## 3. Separation of Responsibilities

-   **Content:** Meaning and body of the document.
-   **Site configuration:** Repository, language, content path, URL
    rules, and capabilities.
-   **Presentation:** Theme, templates, components, layout, typography,
    and styling.
-   **Repository:** Stored files and version history.

A site should not need to change the meaning of shared content merely to
apply its own design.

## 4. Shared Source Versus Site Copies

Two distribution models are possible.

### Model A — Shared canonical source

A central content source is referenced or imported by each site during
its build.

Advantages:

1. One canonical source.
2. Corrections can flow to multiple sites.
3. Less duplicated source content.

Considerations:

1. Build pipelines need a reliable dependency or synchronization mechanism.
2. Version pinning and rollback must be defined.
3. A source update may affect several sites.

### Model B — Per-site repository copies

A common source is authored once and synchronized into selected site
repositories. Each repository contains its own copy and applies its own
presentation.

Advantages:

1. Each site can build independently.
2. Site-specific edits can be made locally.

Considerations:

1. Copies can drift.
2. Synchronization and conflict resolution are required.
3. Canonical ownership rules must be explicit.

**Pending decision:** Select the distribution model after examining the
five repositories and their build workflows. Shared content does not
mean every site must publish every document.

## 5. Content Portability

Reusable content should prefer semantic Markdown structures and a
documented set of extensions. Avoid unnecessary site-specific CSS
classes and HTML structures in shared source.

A common syntax must be tested against each target site's actual
MkDocs/Python-Markdown configuration. Markdig preview behavior alone
does not guarantee compatibility with published sites.

## 6. Preview Strategy

The editor should preview content in the context of a selected site
profile.

Validate headings and anchors, lists, tables, links, images, code
blocks, admonitions, embedded HTML, custom Markdown extensions, and
theme-specific components. Identify preview features that differ from
the actual site renderer.
