# Member Component Design

## 1. Purpose

`SolutionAMA.Base.Member` manages basic information and customer relationships for individual or organizational customers. It holds only the information needed to represent a customer. It is not the center for managing activities, progress, outcomes, or history.

The guiding principle is **Keep Member Simple. Manage Activities Through Account.**

## 2. Responsibilities

Member is responsible for:

- Managing basic information for individual or organizational customers.
- Managing a member's name and display name.
- Managing simple member-specific information required by a site.
- Managing the basic status of the customer relationship.
- Creating a Member and updating its basic information.

Member is not responsible for:

- Managing external identifiers such as email addresses or login IDs that belong to Account.
- Login, authentication credentials, tokens, or sessions.
- Roles, permissions, policies, or access-control decisions.
- Education, training, projects, or other activities.
- Activity status, progress, outcomes, or long-term history.
- Tracking and connecting activity data.

## 3. Identity Model

A Member has its own stable internal identifier.

| Field | Purpose |
|---|---|
| `member_id` | Internal primary key for the Member, using `uniqueidentifier`. |
| `name` | Individual customer's name or organization customer's name. |
| `display_name` | Name displayed in the user interface. |
| `status` | Basic status of the customer relationship. |
| `created_at` | Time the Member was created. |
| `updated_at` | Time the Member information was last updated. |

Member does not use an email address as its external identifier or primary key. External identifiers related to email and login are designed within the responsibility boundaries of Account and the authentication components.

The exact column set, nullability, length limits, and required fields for each customer type must be finalized during schema design after reviewing the first consuming application's requirements.

## 4. Relationship Between Member and Account

Member represents the customer relationship. Account provides an independent management identity through which related activities and history can be connected.

They have distinct responsibilities. Member is not assumed to own the identity or lifecycle of an Account. Where a business process needs to associate an Account with a customer, owner, or other related party, that relationship is defined explicitly.

Even in a simple service that starts with one individual customer, activity data should generally be designed around Account rather than linked directly to Member. This reduces the need to reshape the activity model around Member if organizational customers, multiple activity types, or changes in customer relationships arise later.

## 5. Boundary for Activity Data

Activity data should generally reference the stable internal Account identifier, `account_id`.

The following data should not be linked directly to Member:

- Activity and participation records.
- Activity-specific status and progress history.
- Education, training, project outcomes, and performance data.
- Long-term activity history across multiple environments.

Each activity retains its own data and lifecycle. Account does not combine every activity into one table; it provides a stable reference through which related activity records can be connected and managed continuously.

## 6. Email and External Identifiers

Information needed for Account's activity and identity paths, such as email addresses and external platform identifiers, does not belong in Member.

Basic information for a withdrawn or closed Member and external identifiers held by Account are managed under separate responsibilities. Email normalization, uniqueness, changes, and reuse policies are defined in the Account design rather than coupled to the Member identity model.

Security is responsible for verifying email ownership for authentication and managing login credentials. An identical email address alone must not be treated as proof that two records represent the same person or that a person owns previously recorded activity history.

## 7. Data Access and Dependencies

When shared data-access infrastructure is required, Member may use `SolutionAMA.Base.Database` and Dapper. It must not directly depend on a specific database provider. Provider selection and connection-string configuration belong to the consuming application.

Member does not directly manage Account activity tables or activity-specific persistence structures. Any reference or relationship between the two components must be defined explicitly from a concrete business requirement.

## 8. Proposed Project Structure

```text
src/SolutionAMA.Base.Member/
├─ Models/
├─ Interfaces/
├─ Services/
└─ SolutionAMA.Base.Member.csproj
```

Add folders when real types require them. Do not create empty folders or abstractions for hypothetical future features.

## 9. Implementation Principles

1. Keep the Member public API focused on basic customer information and simple member-specific information.
2. Do not add email-based external identity or activity-tracking responsibilities to Member.
3. Design activities and history around Account.
4. Do not force the Member–Account relationship into an unnecessary parent-child structure.
5. Implement only the minimum scope required by the consuming application.

## 10. Design Boundary Summary

Member manages customer relationships and basic information. Account provides an independent activity-management identity and continuity of activities. Security handles authentication, while Authorization handles access decisions. Consuming applications compose the relationships they need without merging the responsibilities of these components.
