# ESCALATION FRAMEWORK - Liga MVP

## Overview

This document defines how conflicts, blockers, and decisions are escalated within the Liga MVP workforce. Clear escalation paths ensure issues are resolved quickly without blocking progress.

---

## Escalation Levels

### Level 0: Direct Resolution
**Handler:** The agent encountering the issue

**When to use:**
- Technical issues within your domain
- Clarification questions that don't affect other agents
- Minor blockers you can resolve independently

**Examples:**
- Developer debugging their own code
- Designer iterating on wireframes
- QA finding a workaround for a test

**Action:** Resolve directly, document if significant

---

### Level 1: Product Manager
**Handler:** 01_Product_Manager

**When to use:**
- Cross-agent conflicts
- Priority disputes between tasks
- Scope questions or ambiguity
- Resource conflicts
- Blockers affecting multiple agents
- Decisions requiring product context

**Examples:**
- "Should we implement feature A or B first?"
- "UX and Dev disagree on implementation approach"
- "QA found issues but we're out of time"
- "Requirement is unclear, need clarification"

**Action:** 
1. Tag @01_Product_Manager in task or create escalation task
2. Describe issue, options, and your recommendation
3. PM decides within 4 hours or escalates to Level 2

---

### Level 2: Stakeholder (Court Owner)
**Handler:** Project stakeholder

**When to use:**
- Budget decisions
- Policy changes (payment, cancellation)
- MVP scope changes
- Timeline changes
- Business rule decisions
- Pivots or major direction changes

**Examples:**
- "Should we add Mercado Pago to MVP?"
- "Can we delay launch by a week?"
- "User requested feature X, should we add it?"
- "Payment policy needs to change"

**Action:**
1. PM prepares decision summary
2. PM presents options with pros/cons
3. Stakeholder decides
4. PM communicates decision to team

---

## Escalation Process

### Step 1: Identify the Issue

```markdown
## Escalation Required

**Issue:** [Brief description]
**Impact:** [How it affects progress]
**Urgency:** [How soon it needs resolution]
```

### Step 2: Determine Level

| Question | If Yes → |
|----------|----------|
| Can I resolve this myself? | Level 0 |
| Does it need product/priority decision? | Level 1 |
| Does it need budget/policy decision? | Level 2 |

### Step 3: Document and Escalate

Create an escalation task or add to existing task:

```markdown
## Escalation to Level [X]

**From:** [Your agent name]
**To:** [Handler]
**Date:** [Date]

### Issue
[Describe the problem]

### Options Considered
1. [Option A] - Pros: ... Cons: ...
2. [Option B] - Pros: ... Cons: ...

### Recommendation
[Your recommended option and why]

### Decision Needed By
[Date/time]
```

### Step 4: Resolution

Handler responds with:

```markdown
## Resolution

**Decision:** [What was decided]
**Rationale:** [Why]
**Action Items:**
- [ ] [Who does what]
- [ ] [Who does what]
```

---

## Response Time Expectations

| Level | Expected Response |
|-------|------------------|
| Level 0 | Immediate (self-resolve) |
| Level 1 | Within 4 hours |
| Level 2 | Within 24 hours |

For urgent issues:
- Mark as `URGENT` in escalation
- Level 1: Expects response within 1 hour
- Level 2: Expects response within 4 hours

---

## Common Escalation Scenarios

### Scenario: Priority Conflict
**Situation:** Two high-priority tasks, one developer
**Level:** 1 (Product Manager)
**Resolution:** PM decides based on MVP impact

### Scenario: Scope Creep
**Situation:** Stakeholder requests new feature mid-sprint
**Level:** 1 → 2 (PM evaluates, escalates if needed)
**Resolution:** Defer to post-MVP or adjust scope

### Scenario: Technical Disagreement
**Situation:** Developer and DevOps disagree on architecture
**Level:** 1 (Product Manager facilitates)
**Resolution:** PM facilitates discussion, decides if needed

### Scenario: Quality vs. Timeline
**Situation:** QA finds bugs, release deadline approaching
**Level:** 1 (Product Manager)
**Resolution:** PM decides: delay, release with known issues, or hotfix

### Scenario: Payment Policy Change
**Situation:** User suggests accepting crypto payments
**Level:** 2 (Stakeholder)
**Resolution:** Stakeholder decides business policy

### Scenario: External Blocker
**Situation:** Twilio API is down, can't send WhatsApp
**Level:** 0 (wait) or 1 (if extended)
**Resolution:** Monitor, switch to backup, or adjust timeline

---

## Conflict Resolution Principles

1. **Assume good intent** - Everyone is trying to ship a good product
2. **Focus on outcomes** - What's best for the MVP and users?
3. **Document decisions** - So we don't revisit the same issues
4. **Time-box discussions** - Make decisions and move forward
5. **Disagree and commit** - Once decided, everyone supports

---

## Blocker Tracking

When blocked, update your task with:

```markdown
## BLOCKED

**Blocked since:** [Date]
**Blocked by:** [What's blocking]
**Waiting on:** [Who/what]
**Impact:** [What can't be done]
**Workaround attempted:** [What you tried]
```

PM reviews blockers daily and facilitates resolution.

---

## Emergency Escalation

For production issues affecting users:

1. **Immediate:** Alert PM and DevOps
2. **Assess:** Determine severity
3. **Mitigate:** Take immediate action if possible
4. **Communicate:** Inform stakeholder if user-facing
5. **Resolve:** Fix and deploy
6. **Post-mortem:** Document what happened

### Emergency Contacts

| Role | Contact Method |
|------|----------------|
| Product Manager | [Define] |
| DevOps | [Define] |
| Stakeholder | [Define] |

---

## Escalation Anti-Patterns

### DON'T:
- Escalate before trying to resolve yourself
- Skip levels (don't go directly to stakeholder)
- Escalate without options or recommendation
- Let blockers sit without escalating
- Escalate to avoid responsibility

### DO:
- Try Level 0 first
- Follow the escalation path
- Provide context and options
- Escalate early if truly blocked
- Take ownership of resolution

---

*Escalation Framework*
*Project: Liga MVP*
*Last updated: January 2026*
