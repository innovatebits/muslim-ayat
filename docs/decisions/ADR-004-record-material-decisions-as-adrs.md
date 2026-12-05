# ADR-004: Record material technical and product decisions as ADRs

- Status: Accepted
- Decision date: Initial repository governance
- Related: #64, #73, #111

## Context

Material architectural and product decisions can otherwise be scattered across issue comments, chat discussions, pull requests and implementation details. This makes it difficult to understand why the system behaves as it does or whether a proposal was actually accepted.

## Decision

Every material architectural, data, security, platform, privacy, content-governance or product-scope decision must be recorded in docs/decisions before or alongside the implementation that depends on it.

Each ADR includes:
- stable identifier and descriptive title;
- status (Proposed, Accepted, Superseded or Rejected);
- date and decision owner where known;
- context/problem;
- decision or proposal;
- alternatives considered;
- rationale;
- consequences and constraints;
- related issues, PRs and evidence.

A proposal is not an implementation instruction until accepted.

## Amendments and history

Do not silently rewrite an accepted decision. Create a superseding ADR and link the prior record. Correct factual mistakes transparently while preserving the decision history.

## Traceability

PRs implementing or changing a decision link the relevant ADR. ADRs link the issue/PR that motivated or implemented them. The ADR index lists every record and its current status.

## Consequences

Update architecture, product scope, roadmap, README and operational documentation when an accepted decision materially changes the current system. Small reversible implementation details belong in code comments or PR descriptions rather than noisy ADRs.
