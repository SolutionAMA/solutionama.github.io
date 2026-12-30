# GitHub Integration

**Status:** Current documentation practice established; custom integration deferred

## 1. Role of GitHub

GitHub is the current source-control backbone for SolutionAMA documentation. The repository stores committed Markdown source, related assets, configuration, and change history.

GitHub is not the entire content operating system. Research, preparation, live sessions, recordings, editing, publishing, and follow-up work may take place across other tools and platforms. Relevant documents and links should connect those activities to the maintained knowledge base.

## 2. Current Repository and Publishing Workflow

The current SolutionAMA documentation repository is:

`SolutionAMA/solutionama.github.io`

The documentation site uses MkDocs. Changes committed to the repository can trigger the existing GitHub Actions build and deployment workflow.

The current practical workflow is:

1. Prepare or edit Markdown and related source files.
2. Review the change.
3. Commit and push the approved changes to the repository.
4. Check the relevant GitHub Actions run.
5. Verify the published page when the change affects the live site.

This workflow is already in use and should remain the default while it is reliable and manageable.

## 3. Existing GitHub Capabilities

The repository and GitHub provide:

- Version history and commit attribution.
- Reviewable changes and diffs.
- Branch-based work where needed.
- Repository access controls.
- Automated build and deployment through GitHub Actions.
- A public or controlled source location for documentation and supporting assets.

Use these existing capabilities before introducing a custom repository-management layer.

## 4. Possible Future Integration

A supporting application may eventually need to browse repositories, read and edit Markdown, create or move files, inspect history, detect conflicts, or manage selected assets.

These are possible capabilities, not approved immediate requirements. A custom integration should be considered only after actual workflow friction has been identified and existing GitHub interfaces or smaller utilities have proved insufficient.

If an integration is justified, define its exact user actions and permissions before implementation.

## 5. Source Integrity and Conflict Handling

Committed repository files remain the canonical documentation source. Any future editor or automation must preserve the original Markdown and avoid silently overwriting newer remote changes.

At minimum, a custom write operation should:

1. Identify the version that was originally read.
2. Check whether the remote file has changed.
3. Stop and report a conflict when the source is stale.
4. Allow the user to compare or reload the latest version.
5. Require an explicit resolution before overwriting.

The existing Git workflow should remain available as a recovery and review path.

## 6. Authentication and Permissions

If a custom integration is introduced:

1. Keep credentials and tokens on the server or in an appropriate secure secret store.
2. Never expose repository tokens to browser-side JavaScript.
3. Apply least-privilege permissions.
4. Make repository and branch targets explicit.
5. Record sensitive operations where appropriate.
6. Define credential rotation, revocation, and recovery procedures.

The authentication and authorization model should be designed from the actual users and operations, not selected in advance.

## 7. Deployment and Verification

GitHub Actions remains responsible for the current documentation build and deployment. A successful source commit does not by itself prove that the published site is correct.

For changes that affect the site, verify:

- The intended workflow ran against the expected commit.
- The build and deployment completed successfully.
- The resulting page and navigation behave as expected.
- Language links, assets, and relevant internal links work.

A future application may display deployment status if this becomes a demonstrated operational need. It is not required for the current workflow.

## 8. Repository Hygiene

Keep generated site output, temporary editor files, secrets, and unnecessary binary assets out of source control. Store images, audio, video, and downloadable files according to an explicit asset policy that considers repository size, access, backup, and cost.

## 9. Decision Gate

Before building custom GitHub integration, document:

1. The repeated task that is currently difficult or error-prone.
2. The existing GitHub feature or workflow that was evaluated.
3. The proposed improvement and its expected benefit.
4. Required permissions and security controls.
5. Ongoing hosting, maintenance, and support costs.

Until this evidence exists, continue using the current repository and GitHub Actions workflow.
