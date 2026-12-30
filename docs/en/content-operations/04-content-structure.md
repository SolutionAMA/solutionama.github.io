# Content Structure

**Status:** Proposed operating structure; refine through actual use  
**Scope:** Ideas, research, topics, sessions, media, and follow-up work

## 1. Purpose

The content structure should help preserve and connect the work that happens throughout the content lifecycle. It should make it possible to move from an initial idea to research, preparation, a live session or production activity, publication, and follow-up without losing useful context.

The structure should remain lightweight. It is a practical organizing model, not a requirement to create a separate document for every small action.

## 2. Core Content Areas

The following areas provide an initial model:

1. **Ideas and Topics:** Captured ideas, questions, experiences, and potential content subjects.
2. **Research and References:** Findings, source links, notes, evidence, and materials used to develop a topic.
3. **Topic Documents:** The evolving knowledge and content outline for a subject, including its purpose, scope, key points, and related resources.
4. **Sessions:** Preparation notes and records of what actually happened during a live session or other production activity.
5. **Media:** Recordings, selected clips, edited videos, articles, and publication links.
6. **Follow-up:** Unresolved questions, corrections, additional research, future sessions, and content updates.

These areas may be represented by folders, documents, metadata, links, or a combination. Their exact implementation should follow observed usage.

## 3. Example Relationships

A single topic may be researched over time, discussed in more than one session, and result in several publications. A session may cover multiple topics. A recording may produce multiple edited items.

```mermaid
flowchart TD
    A[Idea or Question] --> B[Research and References]
    B --> C[Topic Document]
    C --> D[Session Preparation]
    D --> E[Session Record]
    E --> F[Recording]
    F --> G[Edited Media]
    G --> H[Published Content]
    E --> I[Follow-up Items]
    I --> B
    I --> C
    H --> C
```

Links between these items are more important than forcing every item into a rigid hierarchy.

## 4. Topic Document

A topic document may include:

- Working title and purpose.
- Intended audience and expected outcome, where useful.
- Scope and questions to address.
- Research notes and source references.
- Key points, examples, and supporting material.
- Related sessions and published media.
- Open questions and next steps.
- Review or update notes.

The document should evolve as understanding develops. It need not be a finished script before a topic can be discussed live.

## 5. Session Record

A session record should preserve the difference between the original plan and what actually happened.

Where useful, record:

- Session title, date, channel, and purpose.
- Related topic documents and previous sessions.
- Planned subjects and preparation references.
- Subjects actually discussed and important transitions.
- Decisions, findings, demonstrations, and outcomes.
- Questions left unresolved.
- Follow-up tasks and possible next-session topics.
- Recording location, useful time ranges, and publication links.

The record should be concise enough to maintain consistently. It should support later review and preparation rather than become a transcript by default.

## 6. Media and Publication

Media records should connect published or recorded material to its originating topic and session when possible.

Useful information may include the media title, type, platform, URL or storage location, publication status, related session, editing status, and notes about selected segments.

Large binary assets should not automatically be stored in the documentation repository. Choose storage based on file size, access, backup, cost, and the needs of the publishing workflow.

## 7. Metadata and Status

Metadata should be introduced only when it helps retrieval, coordination, or maintenance. Potential fields include title, summary, topic tags, date, language, status, and relationships to other records.

Possible status values may include idea, researching, preparing, active, under review, published, and needs update. These are candidates for discussion, not a required taxonomy.

Avoid maintaining the same status manually in multiple places. Prefer a clear source of truth for each piece of information.

## 8. Folders, URLs, and Document Identity

Folders may organize content by topic, lifecycle area, project, or publication collection. A folder may also serve a technical purpose, such as holding assets or language-specific content; not every folder is a public category.

For MkDocs-managed documents, repository paths and site URL behavior should be considered together. Renaming or moving a published document may change its URL and should prompt a link and redirect review.

The actual structure should be aligned with the existing repository before changing live paths or navigation.

## 9. Content Types and Interaction

Markdown documents are suitable for topic development, research notes, guides, session records, references, and other maintained knowledge.

Features such as live comments, per-user submissions, moderation queues, and real-time discussions require interactive application behavior and often transactional storage. They should not be simulated as ordinary Markdown documents. Their development remains outside the initial content-structure requirement unless a validated need emerges.

## 10. Initial Adoption

Begin with a small number of useful document patterns:

1. A topic or research document.
2. A live-session preparation and record document.
3. A media or publication record, where the relationship is not already clear from the topic or session document.
4. A lightweight follow-up list or section.

Use these patterns in real work, then refine the structure based on what is easy to maintain and what information is repeatedly needed.
