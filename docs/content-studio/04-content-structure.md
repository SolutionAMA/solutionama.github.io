# Content Structure

**Status:** Proposed; validate against the SolutionAMA repository

## 1. Document as the Primary Content Unit

A content item is normally stored as an individual Markdown file. Its
repository path contributes to its public URL according to the target
site's URL rules.

Illustrative structure:

``` text
docs/
└── community/
    ├── index.md
    ├── announcements/
    │   ├── index.md
    │   ├── welcome.md
    │   └── site-update.md
    ├── questions/
    │   ├── index.md
    │   └── markdown-question.md
    └── guides/
        ├── index.md
        └── getting-started.md
```

This is an example, not an approved change to the live repository.

## 2. URL Mapping

A possible MkDocs-style mapping is:

  ----------------------------------------------------------------------------------------
  Source file                                  Example URL
  -------------------------------------------- -------------------------------------------
  `community/announcements/welcome.md`         `/community/announcements/welcome/`

  `community/questions/markdown-question.md`   `/community/questions/markdown-question/`

  `community/guides/getting-started.md`        `/community/guides/getting-started/`
  ----------------------------------------------------------------------------------------

Actual URL behavior depends on the site's MkDocs configuration and must
be tested.

## 3. Metadata

A front-matter format may be used for title, description, tags, date,
and draft status.

Example for discussion:

``` yaml
---
title: "Getting Started"
description: "An introduction to the documentation site."
tags:
  - guide
  - introduction
---
```

The exact fields, date semantics, supported values, and draft handling
remain pending.

## 4. Categories and Collections

Folders may represent categories or collections. An `index.md` may
provide a landing page and link to child documents.

The application must not assume that every folder is a public category;
folders may also be used for language separation or assets.

## 5. Document Operations

Subject to permission and conflict checks, the editor should support
create, read, update, delete, rename, and move. A move or rename can
change a public URL. The application should warn the user and provide a
redirect-management workflow where supported.

## 6. Content Types and Interaction

Document-based content is suitable for announcements, guides, FAQs,
reference pages, and static knowledge-base entries.

Live comments, likes, per-user submissions, moderation queues, and
real-time discussions require transactional state. They should be
handled by a separate service or database-backed component rather than
simulated as ordinary Markdown files.

## 7. Assets

Images, audio, video, and downloadable files need explicit storage
rules. Large binary files can increase Git repository size and make
history more expensive. Decide which assets belong in each site
repository and which should use separate storage or hosting.
