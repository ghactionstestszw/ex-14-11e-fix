---
applyTo: "**"
excludeAgent: "code-review"
---
When fixing a failing CI job:
- Fix the application code. Do not change files in test/ unless the test itself is wrong; explain why if you do.
- Never add continue-on-error, `|| true`, or remove workflow steps to make a job pass.
