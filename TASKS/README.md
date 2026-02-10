# TASK MANAGEMENT - Liga MVP

## Overview

This folder contains all active tasks for the Liga MVP project. Tasks are the primary unit of work assigned to agents.

---

## Folder Structure

```
TASKS/
├── README.md           # This file
├── TEMPLATES/
│   ├── task_template.md
│   └── handoff_template.md
└── ACTIVE/
    └── (active task files)
```

---

## Task Lifecycle

```
Created → Assigned → In Progress → Review → Done
                 ↓
              Blocked → Unblocked → In Progress
```

### Statuses

| Status | Description |
|--------|-------------|
| `created` | Task defined but not yet assigned |
| `assigned` | Agent assigned, not yet started |
| `in_progress` | Actively being worked on |
| `blocked` | Cannot proceed, needs resolution |
| `review` | Work complete, pending approval |
| `done` | Completed and approved |
| `cancelled` | No longer needed |

---

## Creating Tasks

### Who Can Create Tasks
- **Product Manager**: Feature tasks, user stories
- **QA Agent**: Bug reports
- **Any Agent**: Technical tasks within their domain

### Task File Naming
```
[PRIORITY]-[TYPE]-[SHORT_NAME].md

Examples:
P0-FEAT-game-board.md
P1-BUG-join-form-validation.md
P2-TECH-whatsapp-setup.md
```

### Priority Levels

| Priority | Description | Response Time |
|----------|-------------|---------------|
| P0 | Critical - MVP blocker | Same day |
| P1 | High - Important for MVP | 1-2 days |
| P2 | Medium - Should have | This sprint |
| P3 | Low - Nice to have | Backlog |

### Task Types

| Type | Description |
|------|-------------|
| FEAT | New feature |
| BUG | Bug fix |
| TECH | Technical task (setup, refactor) |
| DESIGN | Design task |
| DOC | Documentation |

---

## Working with Tasks

### Starting Work
1. Find your assigned task in `ACTIVE/`
2. Update status to `in_progress`
3. Add start timestamp

### During Work
- Update task with progress notes
- If blocked, update status and describe blocker
- Tag relevant agents if help needed

### Completing Work
1. Update status to `review`
2. Add completion notes
3. Tag reviewer (usually QA or PM)
4. Create handoff if needed

### Handoffs
When passing work to another agent:
1. Create handoff using template
2. Link to original task
3. Tag receiving agent
4. Update original task status

---

## Task Assignment by Agent

| Agent | Receives | Creates |
|-------|----------|---------|
| Product Manager | Stakeholder requests | Feature tasks, clarifications |
| UX Designer | Design tasks | Design deliverables, UX bugs |
| Full-Stack Developer | Feature tasks, bug fixes | Technical tasks |
| DevOps Engineer | Infrastructure tasks | Deployment issues |
| QA Agent | Test tasks | Bug reports |

---

## Task Review

### Reviewers by Type

| Task Type | Primary Reviewer |
|-----------|------------------|
| Features | QA Agent → Product Manager |
| Bugs | QA Agent |
| Design | Product Manager |
| Technical | Product Manager (for scope) |
| Infrastructure | QA Agent (for functionality) |

### Review Checklist
- [ ] Meets acceptance criteria
- [ ] Tested on mobile
- [ ] No regressions
- [ ] Documentation updated (if needed)

---

## ACTIVE Folder

The `ACTIVE/` folder contains current tasks. Completed tasks should:
1. Be marked as `done`
2. Optionally moved to an archive folder (monthly)
3. Referenced in handoffs if relevant

---

## Templates

Use templates in `TEMPLATES/` folder:
- `task_template.md` - For new tasks
- `handoff_template.md` - For agent-to-agent handoffs

---

*Task Management Guide*
*Project: Liga MVP*
*Last updated: January 2026*
