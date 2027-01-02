# Member Component Architecture

## 1. Purpose

`SolutionAMA.Base.Member` provides reusable member-domain capabilities for SolutionAMA applications. It owns member identity, profile data, and member lifecycle state. It does not own authentication, password handling, or authorization decisions.

## 2. Responsibilities

The component is responsible for:

- Representing a member and its stable internal identity.
- Representing externally supplied identifiers used to locate a member.
- Managing member profile data.
- Managing the member's lifecycle status.
- Defining member-oriented operations required by consuming applications.
- Persisting member data through `SolutionAMA.Base.Database` and Dapper.

The component does not provide:

- Password hashing, password verification, or credential storage.
- Login, authentication flows, tokens, or session management.
- Role, permission, policy, or access-control evaluation.
- ASP.NET Core controllers, endpoints, or UI.
- Application-specific onboarding or business workflows.

## 3. Project Dependencies

`SolutionAMA.Base.Member` may reference:

- `SolutionAMA.Base.Database` for provider-neutral connection creation and Dapper-based data access.
- `SolutionAMA.Base.Common` only when a concrete shared primitive is required.

The Member component must not reference a concrete database provider. Provider selection and connection-string configuration belong to the consuming application.

Security and Authorization remain separate components. Member data may be associated with authentication identities by the consuming application, but Member does not implement authentication.

## 4. Identity Model

The initial member identity model follows these conventions:

| Field | Purpose |
|---|---|
| `internal_user_id` | Stable internal primary key (`uniqueidentifier`). |
| `external_user_id` | External identifier, initially an email address, protected by a unique index. |
| `name` | The member's real or registered name. It may be nullable depending on the consuming application's requirements. |
| `display_name` | The name shown in the user interface; the member's public-facing display name. |
| `status` | The member's own lifecycle status, not an authentication or authorization status. |
| `created_at` | The time the member record was created. |
| `updated_at` | The time the member record was last updated. |

The internal identifier is the durable key used by the application. The external identifier is a lookup value and may change under an explicitly defined update operation. Do not use the email address as the primary key. `name` and `display_name` serve different purposes: `name` is the real or registered name, while `display_name` is the name presented in the user interface.

The physical table name is `member`. Database identifiers follow lowercase `snake_case` naming.

The initial member lifecycle uses these four statuses:

| Status | Meaning |
|---|---|
| `pending` | The registration process is in progress. |
| `active` | The member is in normal active standing. |
| `suspended` | The member's use of the service is suspended. Member data is retained. |
| `withdrawn` | The member has withdrawn. The record is retained as withdrawn rather than physically deleted. |

The `status` field represents only the member-domain lifecycle. It must not directly determine whether login is allowed or whether the member may access a particular resource. The initial allowed status transitions are:

| Current status | Allowed next status |
|---|---|
| `pending` | `active`, `withdrawn` |
| `active` | `suspended`, `withdrawn` |
| `suspended` | `active`, `withdrawn` |
| `withdrawn` | None; it is a terminal state. |

`withdrawn` is irreversible and terminal. No transition is provided to reactivate a withdrawn member. Whether a new registration may reuse the same external identifier (for example, an email address), and how the existing withdrawn record and new member record should be handled if reuse is allowed, must be decided in a separate design that accounts for the unique-index policy.

The exact column set, nullability, length limits, and normalization rules must be finalized in the database schema design before implementation.

## 5. Initial Domain Scope

The first implementation should stay deliberately small:

- Member identity.
- Basic profile fields required by the first consuming application.
- Member status and status transitions.
- Creation and update timestamps where required by the shared data model.

Do not add profile preferences, audit history, social identities, multi-tenant membership, or elaborate lifecycle workflows until a real consuming scenario requires them.

## 6. Data Access

The component uses `IDbConnectionFactory` from `SolutionAMA.Base.Database` and Dapper directly.

Data access operations should:

- Create and dispose a connection within the operation or explicit unit of work.
- Use asynchronous Dapper APIs.
- Accept and pass `CancellationToken` values.
- Parameterize all SQL inputs.
- Use explicit transactions only when multiple writes must be atomic.
- Keep SQL and member-specific mapping inside this component.

Do not introduce Repository or Unit of Work abstractions by default. Add an abstraction only when a concrete use case demonstrates a need that cannot be handled cleanly by the existing component boundary.

## 7. Proposed Project Structure

```text
src/SolutionAMA.Base.Member/
├─ Models/
├─ Interfaces/
├─ Services/
└─ SolutionAMA.Base.Member.csproj
```

This is a proposed starting structure, not a requirement to create empty directories. Add folders alongside the first real types that need them.

## 8. Implementation Sequence

1. Confirm the member fields and status model required by the first consuming application.
2. Define the member model and operation contracts.
3. Add the Database project reference and implement Dapper-based persistence.
4. Add unit tests for domain behavior and integration tests for SQL Server persistence.
5. Document the schema and usage patterns in English and Korean.

## 9. Design Boundary

Member owns member-domain data and operations. Database owns provider-neutral connection infrastructure. Security owns credential-related capabilities. Authorization owns access decisions. The consuming application composes these components into its authentication and business workflows.
