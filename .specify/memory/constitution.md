<!-- Sync Impact Report
Version: 0.0.0 -> 1.0.0
Modified principles: 
  - [PRINCIPLE_1_NAME] -> I. Simplicity & Optimization
  - [PRINCIPLE_2_NAME] -> II. High Performance
  - [PRINCIPLE_3_NAME] -> III. Vanilla Web Stack
  - [PRINCIPLE_4_NAME] -> IV. Maintainability
  - [PRINCIPLE_5_NAME] -> Removed
Added sections: Core Principles, Governance
Removed sections: Additional Constraints, Development Workflow
Templates requiring updates: 
  - .specify/templates/plan-template.md (✅ generic, no changes needed)
  - .specify/templates/spec-template.md (✅ generic, no changes needed)
  - .specify/templates/tasks-template.md (✅ generic, no changes needed)
Follow-up TODOs: N/A
-->
# Pintura Constitution

## Core Principles

### I. Simplicity & Optimization
The codebase MUST be simple, optimized, and maintainable. Avoid unnecessary abstractions. Every piece of code must have a clear purpose.

### II. High Performance
The site MUST load fast and run efficiently for users accessing it. Performance considerations are paramount in all technical decisions.

### III. Vanilla Web Stack
ONLY JavaScript, HTML, and CSS are permitted. The use of external frontend frameworks (e.g., React, Angular, Vue) or heavy styling libraries (e.g., Tailwind, Bootstrap) is strictly forbidden unless an exception is explicitly granted in this Constitution.

### IV. Maintainability
Code MUST follow clean practices, use descriptive names, semantic HTML, and modular CSS and JavaScript to ensure the project can be maintained easily.

## Governance

Amendments to this constitution, particularly those suggesting a deviation from the Vanilla Web Stack principle, MUST be documented, justified, and approved before implementation. All pull requests MUST verify compliance with these core principles.

**Version**: 1.0.0 | **Ratified**: 2026-06-14 | **Last Amended**: 2026-06-14
