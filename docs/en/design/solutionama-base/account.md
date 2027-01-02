# Account Component Design

## 1. Purpose

`SolutionAMA.Base.Account` provides an independent management identity through which related activities, states, and history can be connected and managed over time.

An Account is not a login credential and is not merely a child record of Member. It is a stable management reference that is not inherently bound to a particular customer relationship, organization, institution, title, or single activity period.

The guiding principle is **Manage Activities Through Account.**

## 2. Adoption Principle

Account is a standard component of SolutionAMA Base. Even a simple application serving an individual customer should use an Account-centered activity path from the beginning so activity data is not directly coupled to Member.

This does not mean every application must immediately implement complex activity features. Account provides the shared management reference; the application connects the activity components required by its actual business needs.

## 3. Responsibilities

Account is responsible for:

- Providing a stable internal Account identifier.
- Managing external identifiers associated with the Account.
- Managing the Account's basic status and lifecycle.
- Providing a reference through which related activity and history records can be connected.
- Preserving management identity continuity when activities are paused, resumed, or moved between environments.
- Representing relationships with a Member or other related parties when required by business needs.

Account does not itself provide:

- Login or verification of authentication credentials.
- Password, authentication-token, or session management.
- Role and access-control decisions.
- One set of business rules that overrides the specific rules of different activities.
- Storage of all activity data in a single Account table.

## 4. Identity Model

An Account has a stable internal identifier independent of Member.

| Field | Purpose |
|---|---|
| `account_id` | Internal primary key for the Account, using `uniqueidentifier`. |
| `status` | Management status of the Account itself. |
| `created_at` | Time the Account was created. |
| `updated_at` | Time the Account information was last updated. |

External values such as email addresses and external platform IDs, which identify or connect an Account outside the system, belong to the Account identity area. Whether these values are stored in the Account table or in a separate external-identifier table must be decided after reviewing multiple-identifier requirements and real use cases.

An external identifier does not replace `account_id`. Activity records reference the stable `account_id`, not an email address or external ID.

## 5. Relationship with Member

Member represents the customer relationship, while Account provides an independent activity-management identity.

A business relationship between Member and Account may be recorded, but Account is not assumed to be subordinate to Member. The relationship's direction, cardinality, effective period, and change history must be defined from actual business requirements.

If a customer relationship changes from an individual to an organization, or the responsible customer changes, the Account identity and its existing activity history must not automatically be recreated or transferred. Relationship changes and activity-management identity are separate concerns.

## 6. Activity and History Management

Activity data should generally use `account_id` as its foreign key or stable reference key.

Examples include:

- Education programs and participation records.
- Training activities and progress states.
- Project participation and outcomes.
- Pause and resumption history.
- Long-term growth and performance records.

Each activity component retains its own tables, business rules, and lifecycle. Account does not replace the detailed activity data; it provides a reference through which related activities can be connected and viewed continuously.

Multiple independent activities may be associated with one Account. Ending or pausing one activity does not automatically change the state of another activity.

## 7. External Identifiers and Email Policy

Email addresses and external platform identifiers are treated as external identifiers for Account. These values may change and therefore are not used as internal primary keys.

The initial email-based identity policy follows these principles:

- Define normalization rules for whitespace and letter case.
- Enforce uniqueness of normalized email values at the database constraint level.
- Explicitly define whether an email associated with a withdrawn or closed Account may be reused by another Account.
- Never connect an existing Account or its activity history to a new user solely because the email address is identical.
- Keep email ownership verification and login authentication within Security.

If email reuse is prohibited, the external identifier of a closed Account remains included in uniqueness enforcement. This policy does not mean an email address permanently proves a person's identity; it is an operational rule to prevent an existing management identity and its activity history from being incorrectly associated with a third party.

## 8. Status and Lifecycle

Account status represents the lifecycle of the Account management identity. It must not be conflated with the Member's customer-relationship status, login eligibility, or the status of a particular activity.

The exact status values and transition rules must be finalized after reviewing the first consuming application's business requirements. In particular, a paused activity must be distinguished from closure of the Account itself. Pausing or ending one activity does not mean the entire Account is closed.

## 9. Data Access and Dependencies

When shared data-access infrastructure is required, Account may use `SolutionAMA.Base.Database` and Dapper. It must not directly depend on a specific database provider. Provider selection and connection-string configuration belong to the consuming application.

Activity components reference the stable `account_id`. Account does not own the SQL or persistence structure of every activity and does not take over the data-access responsibilities of individual activity components.

## 10. Proposed Project Structure

```text
src/SolutionAMA.Base.Account/
├─ Models/
├─ Interfaces/
├─ Services/
└─ SolutionAMA.Base.Account.csproj
```

Add only the types and folders required by the actual implementation. Finalize the relationship model and external-identifier storage structure after requirements are confirmed.

## 11. Implementation Sequence

1. Finalize the Account internal identifier and basic status model.
2. Finalize external-identifier and email policies.
3. Define the business relationship and cardinality between Member and Account.
4. Define shared principles for activity data that references Account.
5. Design models and public operation contracts.
6. Design Database integration and unit/integration tests.

## 12. Design Principles Summary

- Account is an independent management identity distinct from Member.
- Activities and history are generally connected through Account.
- Preserve Account activity continuity when its relationship with Member changes.
- Manage email and external identifiers within the Account identity area.
- Account is not a login account and does not implement authentication or authorization.
- Each activity retains its own data and lifecycle.
- Account does not consolidate all activities into one table.
