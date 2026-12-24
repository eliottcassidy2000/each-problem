# Gauss transfer 347 — session closure is a named three-way join, not three aggregate receipts

Source [Kind-pasteur S2, March 5](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/archive/MSG-001-from-kind-pasteur-2026-03-05-kind-pasteur-2026-03-05-s2-ad.md), and the pinned descendants [finish_session.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/finish_session.py) and [check_session_closed.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/check_session_closed.py). This is a workflow-source session, so its mathematical extension is an exact obstruction to interpreting aggregate progress as completed named sessions. No existing execution scripts have been modified.

## The sharp three-receipt interval

Let N sessions have subsets P (proof published), Q (cursor recorded), R (discussion delivery verified). Write their cardinalities p,q,r and pair intersections a=|P∩Q|, b=|P∩R|, c=|Q∩R|. Given feasible aggregate counts, the possible number t of fully closed sessions is exactly every integer in

max(0,a+b-p,a+c-q,b+c-r) <= t <= min(a,b,c,N-p-q-r+a+b+c).

Proof: the eight Boolean atoms have cardinalities t, a-t,b-t,c-t, p-a-b+t,q-a-c+t,r-b-c+t, N-p-q-r+a+b+c-t. All eight must be nonnegative; conversely any feasible integer t gives actual sets on N named labels by assigning distinct labels to those atoms. Thus even knowing every two-receipt intersection is not enough to certify closure unless the bounds coincide.

Sharp smallest parity example: on four labels the bit patterns 000,011,101,110 versus 001,010,100,111 have identical single and pair counts (2 and 1 respectively), but t=0 versus 1. The same phenomenon scales by repeating the four labels, and adding universally closed sessions merely translates the interval. With only two receipts P,R, the interval reduces to max(0,p+r-N)<=|P∩R|<=min(p,r).

## Causal closure and the commit protocol

The archived code's stop-hook compares local/upstream head and a message mtime to the session start. In a shared checkout these are not session-specific evidence: another session may push or write a letter between the observations. The pinned closer has better pathspec isolation, yet set difference of dirty paths before/after a letter is not intrinsically attributable if another writer edits paths concurrently. These are concrete logical failure modes, not reports that any particular prior session was falsely completed.

A sufficient invariant for an append-only rotation ledger is a durable session key, the immutable source revision and exact result commit, plus the exact discussion receipt or a pending delivery state. The successful proof and cursor are causally ordered: publish the proof, atomically append the key and receipt to a versioned cursor only if the expected next key still matches, and confirm the update. On a version conflict re-read the newest cursor and retry only when the named key is still pending. A verified send belongs to that key; an accepted or uncertain send is not automatically a verified delivery. Do not blindly retry an uncertain send, since it may duplicate the original. A proof published without cursor acknowledgment can be recovered by joining on its key; a cursor receipt is not a proof of the message's arrival.

This protocol's **safety** follows by induction on the atomic cursor updates: a completed key has a prior proof receipt, no key is appended twice under the expected-key test, and the next cursor is the next chronological key. The verified-discussion flag has its own subsequent evidence. Its **liveness** requires fair access to the shared repository and working delivery service; no finite retry loop proves unconditional liveness under adversarial contention. Exactly-once external delivery needs a supported idempotency mechanism or verified read-back; the mathematical ledger alone cannot provide one. This separates the proof-level transfer count from the delivery-confirmed count without conflating either.

## Archive connections

- [Triple beat and level-five wall](https://github.com/eliottcassidy2000/math/commit/65fce245e24af18eceaabaae20c84c8bce267a86): the admissibility wall can depend on a higher-order common witness despite matching individual registers.
- [Lean H≠7 formalization and pinned dependencies](https://github.com/eliottcassidy2000/math/commit/73f7f26044120582d8e126e0f4427303287f459f): the source revision and its proof receipt must be bound, not inferred from a build artifact.
- [Diameter floor versus room-wise count](https://github.com/eliottcassidy2000/math/commit/c442c6f36f23460704ce74191f93c5230b4554fe): a scalar extremal inequality can be sufficient, but only when the exact joint feasibility interval collapses.
- The peer's [three-cycle correction beyond pair intersections](https://github.com/eliottcassidy2000/each-problem/commit/8c22bf70e74fb0541b4ffd7ea63cc2927180b0c7) is the analogous mathematical loss of an actual triple-incidence register.

This matches the archive's desired transactional structure without treating an operating procedure as a proof of an unrelated open conjecture.
