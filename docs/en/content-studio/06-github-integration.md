# GitHub Integration

**Status:** Proposed

## 1. Role of GitHub

GitHub is the canonical store for committed document source and its
history. The application uses GitHub to browse and manage files rather
than maintaining a separate authoritative document database.

## 2. Initial Repository

The first integration target is:

`SolutionAMA/SolutionAMA.github.io`

The initial implementation should support one configured repository.
Multi-repository support can be enabled after the first workflow is
stable.

## 3. Required Operations

-   List directories and files.
-   Read file content and current version information.
-   Create a Markdown file.
-   Update an existing Markdown file.
-   Delete a file.
-   Rename or move a file through a controlled repository operation.
-   Retrieve commit and file history.
-   Detect stale edits and conflicts.

## 4. Save and Commit Model

The default user-facing operation is Save. The application writes the
document change to GitHub, and the repository's existing automation
handles the subsequent build and deployment.

The commit strategy is pending:

-   Commit each saved file immediately; or
-   Stage multiple edits and create one batch commit.

The preferred direction is to support batch changes while keeping the
interaction simple. Immediate single-file save may also be useful. The
final choice should account for API behavior, conflict handling, user
expectations, and deployment frequency.

## 5. Conflict Handling

Before updating a file, compare the version originally opened with the
latest repository version.

If the remote file changed after editing began: - Do not silently
overwrite it. - Show that the remote version has changed. - Offer a
comparison or reload workflow. - Require explicit resolution before
saving.

## 6. Authentication and Permissions

-   Keep tokens and credentials on the server.
-   Do not send repository tokens to browser JavaScript.
-   Use least-privilege access.
-   Keep repository and branch selection explicit.
-   Audit sensitive repository operations where appropriate.

The authentication mechanism and permission model remain pending.

## 7. Deployment

The application does not replace hosting or the build system. A
successful GitHub update may trigger the repository's existing GitHub
Actions workflow.

The editor should show the save result. Displaying build/deployment
status may be added after the basic repository workflow is stable.

## 8. Repository Hygiene

Avoid committing temporary editor files, generated site output,
unnecessary binaries, or secrets. Large assets should follow a separate
storage policy.
