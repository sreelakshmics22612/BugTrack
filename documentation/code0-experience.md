## Activity 01 – Backend Architecture and Code Review

**Objective:** Review the MERN backend architecture, database relationships, authentication, authorization and bug management implementation.

**Tool:** Code0 VS Code Extension using OpenRouter.

**AI Contribution:** Code0 inspected the backend controllers, models, routes and middleware. It identified architectural strengths and suggested improvements related to validation, security, performance and integration testing.

**Independent Verification:** The recommendations were compared against the previously prepared source code. Existing project ownership validation and mandatory project-field validation were identified, contradicting some AI recommendations.

**Decision:** Redundant validation recommendations were rejected. Caching was deferred to avoid unnecessary architectural complexity. Integration testing and cross-user authorization testing were accepted as useful improvements.

**Outcome:** Obtained an actionable backend review while maintaining independent technical judgment. Runtime verification of authorization remains pending.

**Limitations Encountered:** The initial shell command failed. Code0 recovered by using its file inspection tools.

## Activity 02 – API Integration Test Preparation

**Objective:** Use Code0 to assist in designing integration and authorization tests for the Bug Management module.

**AI Contribution:** Code0 inspected backend files and proposed API test scenarios covering CRUD operations, filtering, input validation and authorization.

**Independent Verification:** The generated PowerShell script was reviewed and found to contain incomplete logic, incorrect status-code handling, missing authentication header integration and corrupted endpoint references.

**Corrective Action:** The generated script was rejected. The task was divided into smaller test specifications to improve response reliability and simplify independent verification.

**Outcome:** Useful test scenarios were identified. Script execution and runtime validation remain pending.

**Learning:** AI-generated code requires independent review, particularly when handling authentication, database operations and automated testing.