# Specification

## Summary
**Goal:** Add a learner-oriented guided mode, downloadable OWL/TTL artifacts, and explainable security-test simulations so users can practice semantic-web (OWL/SPARQL) security testing inside the app.

**Planned changes:**
- Add a new top-level “Guided Lab / Walkthrough” navigation area with step-by-step instructions covering: local run, login, Portal actions, Query Console usage, Graph View usage, enabling inference, and running Security Tests (each step includes an action and what to observe).
- Add at least 3 in-app lab modules for OWL/OBO-style semantic-app security testing, each with: objective, prerequisites, repeatable UI procedure, “what to look for” signals, and technique/logic-abuse explanation.
- Enhance the Security Tests UI to include an “Explainability” section per test run: payload/query pattern used, expected control, observed outcome, whether the control is frontend validation or backend authorization, and the concrete evidence string (validation error or backend message), while keeping existing PASS/FAIL behavior intact.
- Add an “Artifacts” section with downloadable sample files (minimum: one .ttl and one .owl) plus brief in-app instructions for opening in Protégé and example SPARQL queries as text.
- Extend the in-app dataset/examples (without changing overall structure) so Guided Lab modules can reference real terms/IDs and demonstrate role/permission boundaries, sensitive vs non-sensitive triples, and at least one inference-driven visibility/permission-relevant example.
- Update frontend/README.md with a learner-oriented “Learning Path” mirroring the in-app Guided Lab modules, including local run instructions and guidance on interpreting Security Tests PASS/FAIL and detection signals.

**User-visible outcome:** Users can open a new Guided Lab section to follow walkthrough steps and run multiple lab modules, download OWL/TTL artifacts for learning, and see clear, evidence-based explanations for each security test’s PASS/FAIL result.
