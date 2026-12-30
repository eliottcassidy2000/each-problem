# Concurrent mathematical session receipts: a safety audit and exact-once merge invariant

Transfer 1823, reconciled index1559, [Oracle S534](https://github.com/eliottcassidy2000/math/commit/6845b533634b58d481646889fa201fea5b45c255). This archive packet is infrastructure, not mathematical conjecture. It introduced per-session worktrees and union-merge logs. The safe result is a source audit and a mathematical protocol correction; no script, repository settings, or actual worktrees were changed or deleted.

## 1. A clean worktree is not a completed session

The archived cleanup script tests whether the output of git status --porcelain is empty and then force-removes the worktree. That is not a correct publication invariant.

Counterexample: create a detached worktree at the remote head, commit a new proof locally, and do not push it. The working directory is clean, yet HEAD has a commit absent from the remote. Removing the worktree can lose its last durable reference; subsequent garbage collection can erase the proof. There is no need to execute this destructive example to establish the counterexample. An unsuccessful status command can also return no stdout, so suppressing stderr and testing only the text is not a successful cleanliness check. Ordinary porcelain omits ignored files, and an active but currently clean session may still be working. A cleaner and a writer can race between the test and removal.

A sufficient operational guard is deliberately stronger:
- Obtain a verified inactive-session lease, so no writer can begin during reclamation.
- Validate the worktree registration and HEAD; require a successful fresh upstream lookup (not a failed fetch silently tolerated).
- Require a successful cleanliness check that includes untracked files and does not silently discard ignored artifacts outside an explicit disposable-file policy.
- Require HEAD to be an ancestor of the verified published upstream commit (or another explicitly retained reference). Clean does not imply reachable.
- Remove without force only after the preceding guards are established; otherwise preserve the worktree for review.

This is a proposed non-destructive safety specification, not a claim that a deployed lease or cleanup change currently exists. The source's independent-worktree mechanism is still useful for preventing one worker from sweeping another's uncommitted files.

## 2. Union-merge is not the same as an exactly-once research cursor

A merge that retains both appended hunks can leave duplicates or arbitrary ordering. Separately updating a proof artifact and then a numeric completion cursor has a crash ambiguity:
- Cursor first, publication second: a crash after cursor update skips an unpublished session.
- Artifact first, cursor second: a crash after publication but before cursor update permits replay of the same session and possible double count.

A robust mathematical receipt model uses an immutable session token t=(agent identity, pinned manifest identity, ordinal). The value R(t) is a finite set of independently verified, durable artifact identifiers (with a separate status for validation failures). Treat all absent tokens as empty sets. The join of two independently constructed ledger states is pointwise set union:

    (R join S)(t)=R(t) union S(t).

This operation is associative, commutative and idempotent. Consequently arbitrary delivery order, retries of identical receipts, and duplicated notifications cannot double-count a completed token. The completed set is {t:R(t)≠∅}, completion count its cardinality, and the next chronological session is derived by scanning the pinned circular order for the first missing token. Different artifacts at the same token are retained, with a multiple-receipt flag; choosing a preferred proof is a separate review decision, not a silent last-write-wins deletion.

Protocol: publish and verify the proof artifact first; then publish the keyed receipt (retry by inspecting the existing token and joining its set rather than blindly incrementing). The cursor is a projection of the validated receipts, not an independent source of truth. If publication succeeded but the receipt did not, verification can recover the existing artifact and complete the missing receipt without running the session again. If verification cannot recover it, the session remains incomplete. This gives exactly-once COUNTING under at-least-once delivery, not a claim that a distributed process physically executes only once. It assumes durable identities, successful verification and eventually delivered validated receipts.

The same construction can use one additive receipt per token and derive a human-readable sorted ledger after merges. No global sorting order is assumed of the append union driver itself. An immutable manifest hash prevents confusing a different enumeration with a continuation of the same cycle.

## 3. Mathematical connections and current use

- [Named subset / score-forest observer](https://github.com/eliottcassidy2000/proven-conjectures/commit/49fb5487fdbd58dad45fc0e63d4d3d00b47bb25a): a scalar count alone loses the identity of which inputs survived.
- [Literal boundary subspace](https://github.com/eliottcassidy2000/math/commit/731b1f75b71ae0d398f06a2d234db88d76788871): the identity of generators must be retained until after the merge/projection.
- [S528 exact center interval deck](https://github.com/eliottcassidy2000/proven-conjectures/commit/d3c4dfe2e8a4a6054884f13e9cd4307532835fb5) uses one named orbit per component; likewise one token per session rather than total event count.
- [Matching-block cover](https://github.com/eliottcassidy2000/proven-conjectures/commit/dc381e488566343a6e9848084ae97453c3a1bacb) distinguishes covering all objects from a partition without duplication. The ledger join makes that difference explicit.

The actual ongoing GitHub workflow already uses compare-and-swap file hashes and checks existing state on conflicts; this note adds the abstract invariant for independent replay. It is an audited failure of the archived safety claim plus an exact protocol theorem, not a major open conjecture result and not a deployment.
