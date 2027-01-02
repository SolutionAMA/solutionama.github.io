# Common 구성 요소 설계

## 1. 목적

`SolutionAMA.Base.Common`은 SolutionAMA.Base의 여러 패키지가 함께 사용하는 작고 도메인에 종속되지 않는 기반 구성 요소다.

목표는 여러 구성 요소에서 실제로 재사용되는 안정적인 기본 기능만 제공하는 것이다. 모든 공통 유틸리티를 무조건 넣는 저장소나 편의 기능 모음으로 만들지 않는다.

## 2. 책임 범위

첫 번째 버전은 의도적으로 작게 시작한다.

### 포함할 기능

- **Guard clauses:** 공개 API의 인수 검증을 일관되게 수행한다. null, 빈 값, 범위 초과 등을 검사하되 .NET에서 이미 명확한 대안을 제공하는 경우 중복 구현하지 않는다.
- **Result 기본 타입:** 예상 가능한 작업 결과의 성공과 실패를 예외에 의존하지 않고 명시적으로 표현한다.
- **공유 값 타입:** 두 개 이상의 Base 구성 요소가 동일하게 필요로 하며 특정 구성 요소에 종속되지 않는 경우에만 추가한다.

### 제외할 기능

- ASP.NET Core 관련 기능: HTTP 응답, 컨트롤러, 미들웨어, 모델 바인딩, Claims, 요청 컨텍스트.
- 데이터베이스 관련 기능: 연결, 트랜잭션, Repository, SQL, ORM/Dapper 도우미.
- 사용자 및 보안 정책: 회원, 비밀번호, 토큰, 역할, 권한, 인증·인가 판단.
- 애플리케이션별 엔터티, 비즈니스 규칙, 업무 흐름.
- 로깅, 설정, DI 등록, 호스팅 추상화. 여러 패키지에서 공통으로 필요하다는 근거가 생기기 전에는 포함하지 않는다.
- 기존 .NET API를 그대로 감싸기만 하는 편의 확장 메서드.

## 3. 프로젝트 및 네임스페이스

- 프로젝트: `SolutionAMA.Base.Common`
- Root namespace: `SolutionAMA.Base.Common`
- NuGet Package ID: `SolutionAMA.Base.Common`

권장 소스 구조:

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

폴더는 실제 공개 개념에 맞춰 구성한다. 앞으로 필요할지 모르는 기능을 예상해 미리 폴더를 만들지 않는다.

## 4. 의존성 원칙

1. Common은 .NET 기본 클래스 라이브러리(BCL)에만 의존한다.
2. Common은 ASP.NET Core, Dapper, 데이터베이스 공급자 또는 다른 SolutionAMA.Base 패키지를 참조하지 않는다.
3. 다른 Base 패키지는 Common의 안정적인 기본 기능이 필요할 때 Common을 참조할 수 있다.
4. Common은 상위 패키지를 참조하지 않는다.

```text
Security / Database / Member / Authorization / Document / Board
                         |
                         v
                       Common
```

Common이 존재한다는 이유만으로 참조하지 않는다. 실제 공통 기능을 사용할 때만 의존성을 추가한다.

## 5. Result API 설계

초기 Result API는 `SolutionAMA.Base.Common` 네임스페이스에 세 가지 공개 타입을 둔다.

### 5.1 Result

값을 반환할 필요가 없는 작업에는 제네릭이 아닌 `Result`를 사용한다.

- `Result.Success()`: 성공 결과를 생성한다.
- `Result.Failure(error)`: 실패 결과를 생성한다.

### 5.2 Result<T>

성공 시 값을 반환하는 작업에는 `Result<T>`를 사용한다.

- `Result<T>.Success(value)`: 값을 포함한 성공 결과를 생성한다.
- `Result<T>.Failure(error)`: 오류를 포함한 실패 결과를 생성한다.

두 타입은 `IsSuccess`, `IsFailure`, `Error` 속성을 제공한다. 성공 결과에서 `Error`에 접근하면 `InvalidOperationException`이 발생한다. `Result<T>`는 `Value`도 제공하며 실패 결과에서 접근하면 같은 예외가 발생한다.

생성자는 public으로 노출하지 않는다. 명명된 정적 팩터리 메서드를 사용해 값과 오류를 동시에 가지거나 둘 다 없는 결과를 만들지 못하게 한다.

### 5.3 Error

`Error`는 최소한의 도메인 중립적 record다.

```csharp
public sealed record Error(string Code, string Message);
```

- `Code`: 애플리케이션 코드에서 검사할 수 있는 안정적인 식별자.
- `Message`: 사람이 이해할 수 있는 설명.
- 초기 설계에는 예외 객체나 여러 오류의 컬렉션을 포함하지 않는다.

### 5.4 Error와 예외의 경계

요청한 회원을 찾지 못했거나 비즈니스 유효성 규칙을 충족하지 못한 경우처럼 예상 가능한 결과에는 Result를 사용한다. 예상하지 못한 오류나 기술적 장애에는 예외를 유지한다. Result가 예외를 일반적인 실패 결과로 조용히 변환해서는 안 된다.

초기 API에서는 HTTP 응답 자동 변환, 예외 변환, 오류 집계, `Map` 및 `Bind` 같은 함수형 도우미를 제외한다. 실제 사용처에서 필요성이 확인될 때만 추가한다.

## 6. 테스트

전용 테스트 프로젝트 `SolutionAMA.Base.Common.Tests`를 둔다.

- private 구현 세부 사항이 아니라 공개 동작을 테스트한다.
- 정상 입력, 경계 조건, 잘못된 입력을 검증한다.
- 네트워크, 파일 시스템, 데이터베이스, 실행 환경 상태에 의존하지 않는 결정적인 테스트를 작성한다.
- 라이브러리와 동일한 Target Framework를 사용한다.
- 테스트 전용 패키지는 테스트 프로젝트에만 추가하고 NuGet 라이브러리 패키지에는 포함하지 않는다.

## 7. 구현 상태

- Guard clause API: 구현 완료; 로컬 빌드 및 테스트 검증 대기.
- `Error`, `Result`, `Result<T>`: 초기 구현을 GitHub에 반영; 로컬 빌드 및 테스트 검증 대기.
- NuGet 배포: 초기 구현 범위에 포함하지 않는다.

## 8. 설계 원칙

- 영리한 추상화보다 명확하고 직접적인 API를 우선한다.
- 공개 API의 범위를 작게 유지한다. 공개 API는 호환성을 유지해야 하는 약속이다.
- 실제 사용처 또는 여러 패키지에 걸친 명확한 필요가 확인되기 전에는 타입을 추가하지 않는다.
- Common에 서드파티 런타임 의존성을 도입하지 않는다.
- 코드, 식별자, 네임스페이스, 패키지 ID, 폴더명은 영어를 사용한다.
