# System Architecture

**Status:** Proposed architecture  
**Initial target:** SolutionAMA

## 1. Architectural Overview

The application should be divided into four principal areas:

1.  Content Layer
2.  Site Configuration Layer
3.  Presentation Layer
4.  Repository Layer

ASP.NET Core provides the authoring and management experience. GitHub
stores committed content and history. The existing site build pipeline
converts repository content into the hosted documentation website.

## 2. Logical Flow

```mermaid
flowchart TD
    A[Author] --> B[ASP.NET Core Content Studio]
    B --> C[Content Layer<br/>Markdown source, metadata, document identity]
    B --> D[Site Configuration Layer<br/>Site, language, repository, paths, URL rules]
    B --> E[Presentation Layer<br/>Editor preview and site-specific profiles]
    B --> F[Repository Layer<br/>GitHub files, commits, history, conflict checks]
    C --> G[GitHub Repository]
    D --> G
    E --> G
    F --> G
    G --> H[Existing Build and Deployment Workflow]
    H --> I[Hosted Documentation Site]
```

## 3. Content Layer

Responsibilities include reading and preserving Markdown source,
managing document metadata, representing document identity and
relationships, and supporting common content conventions without
embedding site-specific presentation decisions.

## 4. Site Configuration Layer

Responsibilities include defining configured sites, associating a site
with a GitHub repository and branch, defining content roots and language
roots, defining path-to-URL conventions, and identifying preview
profiles.

The first configured site is SolutionAMA.

## 5. Presentation Layer

Responsibilities include rendering Markdown for editor preview, applying
site-specific preview profiles, and keeping layout and styling separate
from source content.

The preview renderer must not be assumed to produce pixel-identical
output to MkDocs. Parser extensions, HTML handling, navigation, theme
behavior, and CSS can differ. The supported Markdown subset and parity
tests must be defined.

## 6. Repository Layer

Responsibilities include browsing files, reading Markdown source,
creating/updating/moving/renaming/deleting files, creating commits,
retrieving history, detecting external changes, and handling repository
permissions.

Repository operations should be isolated behind an interface so the
editor is not coupled directly to GitHub API details.

## 7. Application Database

The database is for application state, not canonical document bodies.
Candidate data includes users, permissions, site/repository
configuration, and operational audit records. Whether a database is
needed in the first release remains a design decision.

## 8. Candidate Technology

These are candidates, not final package selections:

1.  ASP.NET Core on .NET 10
2.  Bootstrap 5.3.7
3.  CodeMirror 6 for browser-based Markdown editing
4.  Markdig for .NET-side Markdown preview
5.  HtmlSanitizer for preview-output sanitization
6.  GitHub REST API for repository operations

Versions, licensing, maintenance, API behavior, and compatibility must
be verified before implementation.

## 9. Security Boundaries

1.  Store GitHub credentials securely; never expose tokens to
       browser-side code.
2.  Apply least-privilege repository permissions.
3.  Validate paths and repository targets on the server.
4.  Sanitize rendered preview HTML according to an explicit policy.
5.  Treat Markdown source as content, not executable application code.
6.  Review iframe, script, style, event-handler, URL, and embedded-media
    policies explicitly.
