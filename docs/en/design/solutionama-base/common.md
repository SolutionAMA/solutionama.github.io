# Common Component Design

## 1. Purpose

`SolutionAMA.Base.Common` is the small, domain-neutral foundation shared by SolutionAMA.Base packages.

Its purpose is to provide a few stable primitives that are genuinely reused across multiple components. It is not a general-purpose dumping ground for every helper method.

## 2. Responsibility

The first version should be intentionally small.

### Included

- **Guard clauses:** reusable argument validation for public APIs (for example, null, empty, and out-of-range checks) where the .NET platform does not already provide a clear equivalent.
- **Result primitives:** a small, explicit representation of an operation that may succeed or fail without using exceptions for expected business outcomes.
- **Shared, domain-neutral value types:** only when at least two Base components need the same type and the type has no dependency on a specific component.

### Excluded

- ASP.NET Core concerns: HTTP responses, controllers, middleware, model binding, claims, and request context.
- Database concerns: connections, transactions, repositories, SQL, and ORM/Dapper helpers.
- Identity and security policy: users, passwords, tokens, roles, permissions, and authorization decisions.
- Application-specific entities, business rules, and workflow logic.
- Logging, configuration, dependency-injection registration, and hosting abstractions unless a later, concrete cross-package requirement proves they belong here.
- Convenience extension methods that merely wrap an existing .NET API without adding consistent behavior.

## 3. Project and Namespace

- Project: `SolutionAMA.Base.Common`
- Root namespace: `SolutionAMA.Base.Common`
- NuGet package ID: `SolutionAMA.Base.Common`

Suggested source layout:

```text
src/
  SolutionAMA.Base.Common/
    Guard/
    Results/
    SolutionAMA.Base.Common.csproj
tests/
  SolutionAMA.Base.Common.Tests/
    Guard/
    Results/
    SolutionAMA.Base.Common.Tests.csproj
```

Keep folders aligned with public concepts. Avoid creating folders for hypothetical future features.

## 4. Dependency Rules

1. Common depends only on the .NET Base Class Library (BCL).
2. Common must not reference ASP.NET Core, Dapper, database providers, or other SolutionAMA.Base packages.
3. Other Base packages may reference Common when they need its stable primitives.
4. Common must not reference higher-level packages.

```text
Security / Database / Member / Authorization / Document / Board
                         |
                         v
                       Common
```

A package should not reference Common just because it exists; add the dependency only when a shared primitive is actually used.

## 5. Result API Design

The initial Result API has three public types in the `SolutionAMA.Base.Common` namespace.

### 5.1 Result

Use the non-generic `Result` for operations that do not need to return a value.

- `Result.Success()` creates a successful result.
- `Result.Failure(error)` creates a failed result.

### 5.2 Result<T>

Use `Result<T>` for operations that return a value on success.

- `Result<T>.Success(value)` creates a successful result containing the value.
- `Result<T>.Failure(error)` creates a failed result containing an error.

Both types expose `IsSuccess`, `IsFailure`, and `Error`. Accessing `Error` on a successful result throws `InvalidOperationException`. `Result<T>` also exposes `Value`; accessing it on a failed result throws `InvalidOperationException`.

Constructors are not public. Callers use the named factory methods so they cannot create a result with both a value and an error, or with neither.

### 5.3 Error

`Error` is a minimal, domain-neutral record:

```csharp
public sealed record Error(string Code, string Message);
```

- `Code` is a stable identifier that application code can inspect.
- `Message` is a human-readable description.
- The initial design does not include exception objects or collections of errors.

### 5.4 Error and exception boundary

Use Result for expected outcomes, such as a requested member not being found or a business validation rule not being satisfied. Keep exceptions for unexpected or technical failures. Result must not silently convert exceptions into ordinary failures.

The initial API intentionally excludes automatic HTTP response mapping, exception conversion, error aggregation, and functional helpers such as `Map` and `Bind`. Add such capabilities only when concrete consumers demonstrate a need.

## 6. Testing

Use a dedicated test project, `SolutionAMA.Base.Common.Tests`.

- Test public behavior, not private implementation details.
- Cover normal cases, boundary cases, and invalid inputs.
- Keep tests deterministic and independent of network, filesystem, database, and environment state.
- Use the same target framework as the library.
- Keep test-only dependencies in the test project; do not add them to the NuGet package.

## 7. Implementation Status

- Guard clause API: implemented; local build and test verification pending.
- `Error`, `Result`, and `Result<T>`: initial implementation committed; local build and test verification pending.
- NuGet publication: not part of the initial implementation.

## 8. Design Rules

- Prefer clear, explicit APIs over clever abstractions.
- Keep public surface area small; public APIs are compatibility commitments.
- Do not add a type until there is a real consumer or a clearly demonstrated cross-package need.
- Do not introduce third-party runtime dependencies into Common.
- Use English for code, identifiers, namespaces, package IDs, and folder names.
