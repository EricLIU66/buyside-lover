# Product Roadmap

## Purpose

This roadmap describes the intended progression beyond v1 without prematurely locking exact implementation details that still require confirmation.

## Phase 1 - shipped in v1

- static-first company research site
- 24 curated company profiles
- homepage, company directory, and company detail pages
- SEO, trust, and accessibility foundations
- Docker + Compose deployment shape for 1Panel

## Phase 2 - structured content expansion

Primary goal:
- deepen firm coverage without changing the site's static-first contract too early

Likely additions:
- more firms and richer company notes
- broader category coverage if the taxonomy changes with user approval
- possibly API-backed read access while keeping page UX stable

Confirm later:
- whether content should remain code-curated or move toward an editorial workflow

## Phase 3 - jobs and news ingestion

Primary goal:
- move from static company research into more timely career and market-intelligence surfaces

Potential additions:
- crawler-assisted jobs ingestion
- crawler-assisted news ingestion
- freshness metadata
- source attribution improvements

Confirm later:
- exact crawler implementation
- exact storage model
- exact scheduling/orchestration model

## Phase 4 - user accounts and subscription paths

Primary goal:
- support gated value without rewriting the public research foundation

Potential additions:
- login
- account preferences
- subscription tiers
- premium interview-prep or learning materials

Confirm later:
- exact auth provider
- exact payment flow
- exact entitlement model

## Phase 5 - multilingual expansion

Primary goal:
- add language support while preserving centralized copy management and route coherence

Potential additions:
- language switcher
- locale-specific copy
- translated content for major pages

Confirm later:
- exact translation workflow
- routing strategy for locales
- translation management process

## Roadmap rule

Each future phase should be implemented by extending documented seams, not by breaking the current source-of-truth contracts unless those contracts are intentionally revised and documented.
