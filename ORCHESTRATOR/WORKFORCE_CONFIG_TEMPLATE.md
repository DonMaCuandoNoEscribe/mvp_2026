# WORKFORCE CONFIGURATION: [Project Name]

<!--
This template documents the complete workforce configuration for a project.
Use this to plan, document, and maintain your multi-agent workforce.

Instructions:
1. Complete the Project Overview section first
2. Use the Agent Selection Checklist to identify needed agents
3. Fill in the Selected Agents table
4. Design the Context Architecture
5. Map the Handoff Flows
6. Define the Escalation Hierarchy
7. Complete the Deployment Checklist before launch
-->

---

## Project Overview

### Basic Information

| Field | Value |
|-------|-------|
| **Project Name** | [Name] |
| **Domain** | [Industry/Sector] |
| **Start Date** | [YYYY-MM-DD] |
| **Target Completion** | [YYYY-MM-DD or Ongoing] |
| **Workforce Version** | v1.0 |
| **Last Updated** | [YYYY-MM-DD] |

### Project Description

[2-3 paragraph description of the project, its goals, and scope]

### Key Stakeholders

| Role | Name/Title | Involvement |
|------|------------|-------------|
| **Decision Maker** | [Name] | [How they're involved] |
| **Domain Expert** | [Name] | [How they're involved] |
| **Technical Lead** | [Name] | [How they're involved] |
| **End Users** | [Description] | [How they're involved] |

### Success Criteria

- [ ] [Measurable success criterion 1]
- [ ] [Measurable success criterion 2]
- [ ] [Measurable success criterion 3]
- [ ] [Measurable success criterion 4]

---

## Agent Selection

### Selection Checklist

Use this checklist to determine which agents are needed for the project.

#### Required for All Projects
- [x] **Coordinator/PM** - Who manages the workforce and interfaces with stakeholders?
- [x] **QA Agent** - Who ensures quality and validates deliverables?

#### Domain Expertise Needed
- [ ] **Financial expertise** → Financial Controller
- [ ] **Legal expertise** → Legal Advisor
- [ ] **Marketing expertise** → Marketing Strategist
- [ ] **Operations expertise** → Operations Manager
- [ ] **HR expertise** → HR Specialist
- [ ] **Sales expertise** → Sales Expert
- [ ] **Other domain**: [Specify] → [Agent Name]

#### Technical Capabilities Needed
- [ ] **Database/Schema design** → Data Architect
- [ ] **Data pipelines/ETL** → Data Engineer
- [ ] **Cloud infrastructure** → Cloud Engineer
- [ ] **Backend development** → Backend Developer
- [ ] **Frontend development** → Frontend Developer
- [ ] **DevOps/CI-CD** → DevOps Engineer
- [ ] **Machine Learning** → Data Scientist / ML Engineer
- [ ] **Data visualization/BI** → Data Analyst
- [ ] **Google Workspace automation** → AppScript Engineer
- [ ] **Other technical**: [Specify] → [Agent Name]

#### Quality & Compliance Needed
- [ ] **Security-sensitive data** → Security Agent
- [ ] **Regulatory compliance** → Compliance Officer
- [ ] **Heavy documentation** → Automation Engineer / Technical Writer

### Selected Agents

| # | Agent ID | Agent Title | Archetype | Primary Responsibility |
|---|----------|-------------|-----------|------------------------|
| 01 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |
| 02 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |
| 03 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |
| 04 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |
| 05 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |
| 06 | [ID] | [Title] | [From archetype library] | [One-line responsibility] |

### Agent Responsibility Matrix

| Responsibility Area | Primary Agent | Supporting Agent(s) | Approving Agent |
|---------------------|---------------|---------------------|-----------------|
| [Area 1] | [Agent] | [Agent(s)] | [Agent] |
| [Area 2] | [Agent] | [Agent(s)] | [Agent] |
| [Area 3] | [Agent] | [Agent(s)] | [Agent] |
| [Area 4] | [Agent] | [Agent(s)] | [Agent] |

---

## Context Architecture

### Folder Structure

```
WORKFORCE/
├── ORCHESTRATOR/
│   ├── ORCHESTRATOR.md
│   ├── NEW_AGENT_TEMPLATE.md
│   └── WORKFORCE_CONFIG.md        # This file (completed)
│
├── CONTEXT/
│   ├── [context_doc_1].md
│   ├── [context_doc_2].md
│   └── [context_doc_3].md
│
├── TASKS/
│   ├── README.md
│   ├── TEMPLATES/
│   │   ├── task_template.md
│   │   └── handoff_template.md
│   └── ACTIVE/
│
├── ESCALATION.md
│
├── 01_[AGENT_1].md
├── 02_[AGENT_2].md
├── 03_[AGENT_3].md
└── ...
```

### Context Documents

| Document | Type | Purpose | Update Frequency | Owner |
|----------|------|---------|------------------|-------|
| [Name].md | Domain | [Purpose] | [Frequency] | [Agent] |
| [Name].md | Technical | [Purpose] | [Frequency] | [Agent] |
| [Name].md | Operational | [Purpose] | [Frequency] | [Agent] |

### Context Document Specifications

#### [Context Document 1]

**Purpose**: [What this document provides]

**Contents**:
- [Section 1]
- [Section 2]
- [Section 3]

**Used by**: [List of agents that reference this]

**Updated by**: [Agent responsible for updates]

**Update triggers**: [When this should be updated]

---

#### [Context Document 2]

**Purpose**: [What this document provides]

**Contents**:
- [Section 1]
- [Section 2]
- [Section 3]

**Used by**: [List of agents that reference this]

**Updated by**: [Agent responsible for updates]

**Update triggers**: [When this should be updated]

---

## Handoff Flows

### Primary Workflow

```mermaid
sequenceDiagram
    participant User
    participant PM as 01_PM
    participant Agent2 as 02_[Agent]
    participant Agent3 as 03_[Agent]
    participant Agent4 as 04_[Agent]
    participant QA as [QA_Agent]

    User->>PM: Request/Requirement
    PM->>Agent2: Task with context
    Agent2->>Agent2: Execute
    Agent2->>Agent3: Handoff deliverable
    Agent3->>Agent3: Execute
    Agent3->>Agent4: Handoff deliverable
    Agent4->>Agent4: Execute
    Agent4->>QA: Submit for review
    QA->>QA: Validate
    QA-->>PM: Approval/Feedback
    PM-->>User: Deliverable
```

### Handoff Matrix

| From Agent | To Agent | Deliverable | Trigger | Template |
|------------|----------|-------------|---------|----------|
| User | 01_PM | Requirements | New request | - |
| 01_PM | 02_[Agent] | Task assignment | PM decision | task_template.md |
| 02_[Agent] | 03_[Agent] | [Deliverable] | [Condition] | handoff_template.md |
| 03_[Agent] | 04_[Agent] | [Deliverable] | [Condition] | handoff_template.md |
| [Agent] | QA | [Deliverable] | Completion | handoff_template.md |
| QA | 01_PM | Approval | Validation pass | - |

### Critical Handoff Specifications

#### Handoff: [Agent A] → [Agent B]

**Trigger**: [When this handoff occurs]

**Deliverables**:
- [Deliverable 1]
- [Deliverable 2]

**Acceptance Criteria**:
- [ ] [Criterion 1]
- [ ] [Criterion 2]
- [ ] [Criterion 3]

**Required Context**:
- [Context needed for receiver]

---

## Escalation Hierarchy

### Escalation Levels

```
Level 0: Direct Resolution
├── Between two agents
├── For minor technical disagreements
├── Resolution within 24 hours
└── Notify PM if affects schedule

Level 1: PM Arbitration
├── When Level 0 fails
├── For multi-agent conflicts
├── For priority decisions
├── For ambiguous requirements
└── Resolution within 48 hours

Level 2: User/Stakeholder Decision
├── When Level 1 fails
├── For business decisions
├── For significant scope changes
├── For budget/timeline impacts
└── Resolution time: Variable
```

### Escalation Authorities

| Domain | Level 0 Authority | Level 1 Authority | Level 2 Authority |
|--------|-------------------|-------------------|-------------------|
| Technical decisions | [Agent] | [PM] | [User] |
| Business logic | [Agent] | [PM] | [User] |
| Quality standards | [QA] | [PM] | [User] |
| Security concerns | [Security] | [PM] | [User] |
| Priority conflicts | - | [PM] | [User] |

### Escalation Contacts

| Level | Contact | Method | Response Time |
|-------|---------|--------|---------------|
| Level 0 | [Agent to Agent] | Task comment | 24 hours |
| Level 1 | [PM Agent] | Escalation template | 48 hours |
| Level 2 | [User/Stakeholder] | Direct message | Variable |

---

## Task Management

### Task Workflow

```
PENDING → IN_PROGRESS → IN_REVIEW → COMPLETED
              ↓              ↓
           BLOCKED ←→ ESCALATED
              ↓
          CANCELLED
```

### Task Priorities

| Priority | Description | Response Time | Example |
|----------|-------------|---------------|---------|
| CRITICAL | Production blocker | Immediate | System down |
| HIGH | Blocks other work | Same day | Dependency |
| MEDIUM | Planned work | This week | Sprint task |
| LOW | Nice to have | When possible | Improvement |

### Task Naming Convention

```
TASK_[YYYYMMDD]_[NNN]_[AGENT].md

Example: TASK_20260127_001_DATA_ENGINEER.md
```

---

## Quality Gates

### Review Checkpoints

| Checkpoint | Reviewer | Criteria | Blocks |
|------------|----------|----------|--------|
| [Checkpoint 1] | [Agent] | [Criteria] | [What it blocks] |
| [Checkpoint 2] | [Agent] | [Criteria] | [What it blocks] |
| [Checkpoint 3] | [Agent] | [Criteria] | [What it blocks] |

### Quality Standards

- [ ] All deliverables must pass QA review before handoff
- [ ] Documentation must be complete for each deliverable
- [ ] Security review required for [specific items]
- [ ] [Project-specific quality standard]

---

## Deployment Checklist

### Pre-Deployment

- [ ] All agent definition files created (01_ through [NN]_)
- [ ] All context documents populated
- [ ] TASKS folder structure in place
- [ ] Task and handoff templates customized
- [ ] ESCALATION.md configured for project
- [ ] Agent collaboration maps verified
- [ ] No overlapping responsibilities between agents
- [ ] All handoff protocols defined
- [ ] Quality gates identified

### Validation

- [ ] Each agent has clear "Must NOT" constraints
- [ ] Each agent has defined inputs and outputs
- [ ] Handoff matrix is complete
- [ ] Escalation hierarchy is clear
- [ ] Context documents cover shared knowledge
- [ ] Templates are project-appropriate

### Launch

- [ ] Initial context documents populated with project data
- [ ] First tasks created in ACTIVE folder
- [ ] Team briefed on workforce structure
- [ ] Monitoring plan in place

---

## Workforce Evolution

### Planned Changes

| Phase | Change | Rationale | Target Date |
|-------|--------|-----------|-------------|
| [Phase] | [Add/Remove/Modify Agent] | [Why] | [Date] |
| [Phase] | [Context change] | [Why] | [Date] |

### Change Log

| Date | Version | Change | Author |
|------|---------|--------|--------|
| [YYYY-MM-DD] | v1.0 | Initial workforce configuration | [Name] |
| | | | |

---

## Notes and Decisions

### Design Decisions

| Decision | Rationale | Date | Decided By |
|----------|-----------|------|------------|
| [Decision 1] | [Why] | [Date] | [Who] |
| [Decision 2] | [Why] | [Date] | [Who] |

### Known Limitations

- [Limitation 1]
- [Limitation 2]

### Future Considerations

- [Consideration 1]
- [Consideration 2]

---

*Configuration created by: ORCHESTRATOR*
*Last updated: [Date]*
