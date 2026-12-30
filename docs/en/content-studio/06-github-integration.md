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

1. List directories and files.
2. Read file content and current version information.
3. Create a Markdown file.
4. Update an existing Markdown file.
5. Delete a file.
6. Rename or move a file through a controlled repository operation.
7. Retrieve commit and file history.
8. Detect stale edits and conflicts.

## 4. Save and Commit Model

The default user-facing operation is Save. The application writes the
document change to GitHub, and the repository's existing automation
handles the subsequent build and deployment.

The commit strategy is pending:

1. Commit each saved file immediately.
2. Stage multiple edits and create one batch commit.

The preferred direction is to support batch changes while keeping the
interaction simple. Immediate single-file save may also be useful. The
final choice should account for API behavior, conflict handling, user
expectations, and deployment frequency.

## 5. Conflict Handling

Before updating a file, compare the version originally opened with the
latest repository version.

If the remote file changed after editing began, apply the following
principles:

1. Do not silently overwrite it.
2. Show that the remote version has changed.
3. Offer a comparison or reload workflow.
4. Require explicit resolution before saving.

## 6. Authentication and Permissions

1. Keep tokens and credentials on the server.
2. Do not send repository tokens to browser JavaScript.
3. Use least-privilege access.
4. Keep repository and branch selection explicit.
5. Audit sensitive repository operations where appropriate.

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
