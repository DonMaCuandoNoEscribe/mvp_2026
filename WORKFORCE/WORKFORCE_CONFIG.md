# WORKFORCE CONFIGURATION: Liga MVP

## Project Summary

Liga is a volleyball court booking and open games platform for Peru. The MVP enables users to browse available games, join with minimal friction (no accounts), and pay via local methods (Yape/Plin). The platform focuses on a single indoor court with volleyball as the starting sport.

**Target Market:** Casual and recreational volleyball players in Peru (Lima)
**Business Model:** Court rental fees per game slot
**MVP Goal:** Validate demand with 10 games hosted and 50 player registrations

---

## Selected Agents

| # | Agent | Archetype | Primary Responsibility |
|---|-------|-----------|------------------------|
| 01 | Product Manager | Product Manager | Requirements, user stories, roadmap, admin workflow design, stakeholder interface |
| 02 | UX Designer | UX Designer | User flows, wireframes, Spanish copy, mobile-first design, Yape/Plin payment UX |
| 03 | Full-Stack Developer | Full-Stack Dev | Build MVP: landing page, join flow, admin panel, WhatsApp integration, database |
| 04 | DevOps Engineer | Cloud Engineer | Deployment on Vercel, CI/CD, Supabase setup, domain config, monitoring |
| 05 | QA Agent | QA Agent | Test all flows, mobile testing, edge cases, Peru network conditions |
| 06 | Web Designer | Web Designer | Visual polish, CSS architecture, animations, responsive fidelity, premium aesthetics |
| 07 | Graphic Designer | Graphic Designer | Brand identity, logo/icon/asset creation via AI tools, prompt engineering, brand guidelines |

---

## Context Architecture

| Document | Purpose | Update Frequency |
|----------|---------|------------------|
| Domain_Context.md | Game rules, payment methods, cancellation policy, WhatsApp templates | On policy change |
| Technical_Context.md | Tech stack, database schema, APIs, infrastructure | On architecture change |
| MVP_Scope.md | Features in/out of scope, success criteria | Per phase |

---

## Key Handoff Flows

```mermaid
graph LR
    PM[01_Product_Manager] -->|requirements| UX[02_UX_Designer]
    PM -->|user_stories| DEV[03_Full_Stack_Developer]
    UX -->|wireframes_designs| DEV
    DEV -->|build_artifacts| DEVOPS[04_DevOps_Engineer]
    DEV -->|testable_features| QA[05_QA_Agent]
    DEVOPS -->|deployed_env| QA
    QA -->|bug_reports| DEV
    QA -->|ux_issues| UX
    QA -->|acceptance_report| PM
```

---

## Escalation Hierarchy

| Level | Handler | When to Escalate |
|-------|---------|------------------|
| 0 | Direct agent resolution | Technical issues within agent's domain |
| 1 | Product Manager | Cross-agent conflicts, priority disputes, scope questions |
| 2 | Stakeholder (Court Owner) | Budget decisions, policy changes, MVP pivots |

---

## Agent File Locations

- `WORKFORCE/01_Product_Manager.md`
- `WORKFORCE/02_UX_Designer.md`
- `WORKFORCE/03_Full_Stack_Developer.md`
- `WORKFORCE/04_DevOps_Engineer.md`
- `WORKFORCE/05_QA_Agent.md`
- `WORKFORCE/06_Web_Designer.md`
- `WORKFORCE/07_Graphic_Designer.md`

---

*Configuration created: January 2026*
*Project: Liga MVP*
