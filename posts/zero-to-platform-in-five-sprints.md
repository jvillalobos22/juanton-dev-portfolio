---
title: Zero to Platform in Five Sprints
date: 2026-12-15T12:00:00Z
tags:
  - Case Study
  - Agentic Engineering
  - Team Leadership
  - Terraform
  - Platform
summary: How I took a new engineering squad from an empty backlog to a live cloud platform by making agentic development the team's default way of working.
author: Juan Villalobos
banner: zero-to-platform-in-five-sprints.svg
caseStudy:
  role: Dev Lead
  team: Grew to 6 developers, plus architects, data architects, designers and research
  timeline: Five sprints, 2026
  stack: React, Node, MS SQL, OpenShift, Terraform, IBM Cloud, AI coding agents
  results:
    - value: "5 sprints"
      label: Empty backlog to a live development environment
    - value: "~4 days"
      label: Backlog setup, vs. an estimated 1–2 weeks
    - value: "Weeks"
      label: Not months, to infrastructure as code
    - value: "3 → 6"
      label: Developers, all on shared agentic standards
---

*How I took a new engineering squad from an empty backlog to a live cloud platform by making agentic development the team's default way of working.*

## The Challenge

A state healthcare agency needed two new systems: a provider data hub to serve as the single source of truth, and a gateway for identity, delegated administration and single sign-on. When I joined, there was early business analysis and a few design thinking workshops. There were no user stories, no architecture diagrams and no code.

This squad was also one of the first in the program allowed to use agentic AI tools. On my previous team, client data rules had kept those tools out entirely. The opportunity was clear, and so was the pressure: the deadlines were real, and nobody had a playbook yet.

## The Approach

### 1. Turn ambiguity into a backlog, together

I pushed for an inception workshop with the team. We spent real time working through the requirements and design knowledge gathered so far, and I brought in "grilling" sessions, where an agent questions a plan relentlessly until the gaps show. We ran them as a group, testing our assumptions until we agreed on **about 21 MVP statements**. Since I was still new to the domain, the sessions also helped me catch up fast.

Grilling was the creative part of the inception. It pushed a group of people to sharpen ideas they had only half formed. The time savings came afterward, when I used agents to groom those MVP statements into user stories for our backlog, applying a story-prefixing convention and drafting descriptions. **That took about 4 days instead of an estimated 1 to 2 weeks**, and it brought the blocking research forward so we could plan the first sprint.

### 2. Design for agents from day one

We built the entire development environment on our own cloud and source control, separate from client systems and real user data. That kept agentic tools safely in bounds. We also defined all infrastructure as code, partly because declarative, versioned infrastructure is much easier for agents to reason about and change.

### 3. Learn a new tool with an agent as a pair

Neither my co-lead nor I had used Terraform before. Working with an AI coding agent, we built a Terraform repository that provisions the full cloud environment: **about 1.5 weeks for the data hub on OpenShift and about 1 week for the gateway**, with its React and Node application and containerized SQL database. I estimate the same result would have taken 1 to 2 months without agents, mostly spent learning the tool from scratch.

### 4. Make good practice inherited, not optional

- **Shared skills.** I started with my own story-writing and acceptance-criteria skills, then adopted an open source spec-driven skill set. The team chose the core set together in a workshop: grilling, spec writing, spec implementation, TDD, code review, code planning and bug diagnosis.
- **Standards repositories.** I led the creation of two template repositories that bundle the skills, team standards and an Architecture Decision Record process. Every new service starts from them, so each repo comes with the same practices already in place.
- **A workflow guide.** I built a small site showing how to combine skills for stories of different sizes.
- **Beyond engineering.** I packaged skills like grilling into a zip file that designers and researchers can import into their AI workspace without technical setup. They now use it for research, design and brainstorming.

### 5. Grow the people, too

A new graduate on the team had no professional coding experience, and at first there was no feature work to give him. I gave him ownership of our full-stack starter: React and Node, linting, formatting, pnpm builds and Docker for local and cloud environments. With agentic tools he delivered it in about two days, and it ran the first time. After a few concise review comments, it shipped in Sprint 1. A few years ago that scope would have been too big for a junior engineer.

I also mentored our incoming squad lead and coached everyone, including designers, architects and data engineers, to write and own their own stories and acceptance criteria so the team didn't depend on me.

## The Hardest Part

Contract delays held up hiring for weeks. When the team finally arrived, the scope was still taking shape, most early stories were setup and discovery, and half the team was new to the domain. I couldn't wait for the scope to settle, so I used agents to stand up the codebase and practices quickly, pushed the backlog into shape alongside the product owner, and spent a lot of time unblocking people across every discipline.

## Results

- **Five sprints** from an empty backlog to a live development environment
- A place for developers to start the real work of building and delivering each MVP: the data hub running on OpenShift and the gateway infrastructure fully defined in Terraform
- First API delivered to system integration testing, meeting an early goal for the client's provider enrollment transition
- **About 21 MVP statements** agreed by the team in one inception
- Backlog setup **about 3x faster**, and infrastructure in **weeks instead of months**
- Team doubled from **3 to 6 developers**, all working from shared agentic standards
- Agentic skills adopted by non-technical teammates as well as engineers
- Positive feedback from the client's product owner as gateway demos begin

## What I Learned

Agentic tools don't scale a team by themselves. Shared standards do. The biggest gain came from making the skills, decision records and templates something every repo and every teammate inherits automatically, so the whole team, not just one engineer, gets faster.
