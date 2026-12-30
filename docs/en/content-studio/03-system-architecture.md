# System Architecture

**Status:** Conceptual direction; implementation deferred until requirements are validated  
**Scope:** Supporting systems for SolutionAMA content operations

## 1. Purpose and Boundary

SolutionAMA is a content-centered project, not an application defined by a predetermined technical architecture. The operating workflow comes first. This document records architectural boundaries and principles for tools that may be introduced after practical needs have been established.

The current content workspace is the MkDocs documentation site. GitHub stores committed Markdown source and history, and the existing build and deployment workflow publishes the site. These components form the current documentation backbone; they do not imply that a separate Content Operations application must be built.

## 2. Current Operating Architecture

The current arrangement can be understood as four cooperating areas:

1. **Content and knowledge:** Ideas, research, topic documents, session records, references, and follow-up work.
2. **Production and distribution:** Live sessions, recordings, editing, videos, articles, and other publications.
3. **Documentation and source control:** Markdown documents in GitHub repositories, organized and published through MkDocs.
4. **People and external channels:** The creator, collaborators where applicable, audiences, and distribution platforms such as CHZZK and YouTube.

These areas should be connected through clear references and practical records. No single platform should become the only place where the underlying knowledge and context exist.

## 3. Conceptual Information Flow

```mermaid
flowchart TD
    A[Ideas and Questions] --> B[Research and Development]
    B --> C[Topic Documents and References]
    C --> D[Preparation]
    D --> E[Live Session or Production]
    E --> F[Session Record and Recording]
    F --> G[Review and Editing]
    G --> H[Publication]
    F --> I[Follow-up Work]
    H --> C
    I --> B
    I --> C
    C --> J[GitHub Markdown Repository]
    J --> K[MkDocs Build and Deployment]
    K --> L[Documentation Site]
```

This is an operating model, not a commitment to implement a new application or a fully automated pipeline.

## 4. Content and Knowledge Responsibilities

The content workspace should make it possible to:

- Preserve ideas, research findings, references, and topic development.
- Connect related topics and supporting documents.
- Prepare for sessions and record what actually occurred.
- Link recordings and published media to relevant documents.
- Track unresolved questions and follow-up work at a practical level.
- Update source material as understanding changes.

The initial implementation should use the existing Markdown and MkDocs capabilities wherever they are sufficient.

## 5. Supporting Tool Boundaries

If practical experience justifies additional tools, responsibilities may be separated into the following logical areas:

1. **Content access:** Reading and organizing source documents and their metadata.
2. **Workflow support:** Linking topics, sessions, media, and follow-up items.
3. **Presentation:** Providing previews or interfaces appropriate to a selected site and language.
4. **Repository integration:** Accessing GitHub files, commits, and history.
5. **Identity and permissions:** Protecting operations that require user-specific access.
6. **Automation:** Performing predictable, repetitive checks or operations.

These are conceptual boundaries. They do not require separate services, projects, or deployment units.

## 6. Data and Persistence

Use Markdown and GitHub for documentation content where they remain appropriate. Do not duplicate document bodies in a database merely to support a proposed editor.

Structured storage may become useful for user accounts, permissions, workflow state, session metadata, operational records, or other data that requires transactional updates and queries. The need, ownership, retention, and recovery requirements must be established before selecting a database.

The first operating workflow should not depend on introducing a database.

## 7. Technology Decisions

The following technologies are part of the existing technical context or possible future candidates, not an approved application stack for immediate implementation:

- ASP.NET Core and .NET for a future server-side application, if justified.
- GitHub and its APIs for repository operations.
- MkDocs and the current Python-based build configuration for documentation publishing.
- Markdown and the site's configured extensions for source content.
- Browser-based editing and .NET Markdown rendering libraries if a custom editor is later required.
- Bootstrap or other presentation technologies where they fit an actual interface requirement.

Before adoption, verify current support, compatibility, security, licensing, maintenance, and operational cost. Do not select a package solely because it appeared in an earlier proposal.

## 8. Security and Reliability Principles

Any future supporting system must:

1. Keep repository credentials and secrets out of browser-side code and public repositories.
2. Apply least-privilege access and server-side authorization.
3. Validate repository targets, branches, and file paths.
4. Detect stale versions and avoid silently overwriting external changes.
5. Treat embedded HTML and user-controlled content as untrusted at rendering boundaries.
6. Make destructive operations deliberate and recoverable where possible.
7. Preserve source content and provide appropriate backup and recovery procedures.
8. Avoid unnecessary services, dependencies, and operational complexity.

## 9. Architecture Decision Gates

A detailed application architecture should be prepared only after the following questions have practical answers:

1. Which recurring workflow problem cannot be solved adequately with the current tools?
2. Who needs the capability, and what actions must they perform?
3. What information must be stored, and which source is authoritative?
4. Does the need require a database, authentication, or multiple repositories?
5. Can an existing tool or a small automation solve the problem more economically?
6. What are the security, backup, hosting, and maintenance responsibilities?

Until these questions are answered, this document remains a set of architectural boundaries rather than an implementation specification.
