# Project Overview

**Project:** SolutionAMA Content Studio  
**Status:** Planning  
**Initial target:** SolutionAMA documentation repository

## Purpose

Build an ASP.NET Core application for authoring, previewing, organizing,
and managing Markdown documentation. GitHub stores committed source and
history; the existing GitHub Pages and documentation build workflow
remain responsible for hosting and deployment.

The first implementation targets SolutionAMA. The architecture should
allow later support for KJVAMA, OPSHUBAMA, WORKHUBAMA, and ENG4KOR.

## Motivation

Because the documentation sites are hosted from GitHub repositories, a
separate traditional publishing operation is generally unnecessary.
Content such as announcements, articles, FAQs, guides, and reference
materials can be represented as individual Markdown documents with
repository paths and corresponding URLs.

## Goals

-   Treat Markdown documents as the primary content artifacts.
-   Provide document and folder browsing, editing, preview, and
    management.
-   Use GitHub as the canonical store for committed document content and
    history.
-   Minimize manual publishing through the existing automated deployment
    workflow.
-   Separate reusable content from site-specific navigation, layout, and
    styling.
-   Start with SolutionAMA and expand incrementally.

## Initial Non-goals

-   Replacing GitHub Pages or MkDocs.
-   Building a general-purpose real-time social platform.
-   Implementing live comments, likes, or reactions as Markdown files.
-   Supporting all five repositories in the first release.
-   Duplicating document bodies in the application database.

Features requiring transactional or user-specific state may use a
separate service or database where justified.

## Intended Workflow

1.  Connect to the SolutionAMA repository.
2.  Browse the documentation structure.
3.  Create or open a Markdown document.
4.  Edit Markdown, including approved embedded HTML.
5.  Preview the rendered result.
6.  Save the document to GitHub.
7.  Let the repository's existing automation build and deploy the site.
8.  Review the hosted result when necessary.

## Success Criteria

A user can safely browse, create, edit, preview, and save SolutionAMA
Markdown documents through the application, with changes committed to
GitHub and the existing deployment workflow functioning as expected.
