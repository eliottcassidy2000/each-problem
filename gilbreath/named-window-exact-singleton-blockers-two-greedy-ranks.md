# Exact unavoidable composite guards of a named Gilbreath window

This complements [Erdős's scenario-mask single-guard search](https://github.com/eliottcassidy2000/math/blob/566d8865c5b3141087e12f744d73d70949bb1d83/research/erdos-gilbreath-parallel-single-guard-521-wheel-and-five-equivalent-guards.md). A bad ordered window may fail to graft immediately onto the actual prime prefix and suffix. It still has an exact singleton-blocker set computable by two greedy passes, without a prime graft or a full state-bank search for every guard.

## Mandatory letters in a named subsequence

Let A be an ordered candidate word (its positions are distinct named integer candidates), and B a target bit word of length k. Assume at least one embedding. Let E_j and L_j be the greedy earliest and latest positions of rank j. A position t occurs in **every** embedding of B iff E_j=L_j=t for some j. Moreover it then always occurs at the same rank.

Proof: let l be the maximum prefix length of B matched strictly before t, and r the maximum suffix length matched strictly after t. An embedding avoiding t exists exactly when l+r>=k: take any feasible split and concatenate the left and right embeddings. An embedding using t gives l+r>=k-1. Thus if t is unavoidable, l+r=k-1 and an embedding can use t only at rank l+1. All embeddings then place the same candidate there, so the two greedy extremes agree. The converse follows from their rankwise extremality. In particular the lemma does **not** assume an intersection of embeddings can itself be assembled as an embedding.

## All singleton blockers of a bad window, with the global rank anchors

Fix an admissible literal window W and its exact rank interval [u,v]. For a compatible whole tape, the ranks below u form a bit subsequence of the original candidates strictly below W's first candidate, with any given outer pin retained. The ranks above v form a separate subsequence of the candidates strictly above its last candidate. The two sides are independent once W is fixed. Find E,L separately in both trimmed regions, keeping the pins. Then the exact set of composite addresses g whose deletion kills **every** compatible embedding of W is:
1. all composite addresses in W;
2. every composite address in either trimmed region on which E and L agree at a named rank.

Every other single guard leaves at least one embedding of W, so cannot certify the wall. One may intersect these sets over independently found bad windows and only run the full prefix transducer on surviving addresses. If the intersection is empty, the singleton lower bound is proved even if no individual window grafts to the actual tape. This is an obstruction filter, not sufficiency of nonempty intersection or a statement for multiple simultaneous deletions. It runs in linear time in candidate count per window once the indexed bit tape is given.

As a separate exact check, enumerated all binary candidate words of length <=9 and target lengths <=6. Among feasible pairs, deleting each possible candidate agreed with the two-greedy-rank test in 392,730 cases.

## Three archived mechanisms
- [S131 summand fixed-point law](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/the-summand-alternation-is-an-involution-parity-law-kps-S131.md): compare the actual fixed positions, not marginal counts of alternatives.
- [S189 dyadic Sturmian phase cocycle](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/amm-dyadic-sturmian-phase-cocycle-repair-kps-S189.md): keep the named phase in an ordered binary word; an unindexed histogram would destroy the split test.
- [Four-far colored threshold atlas](https://github.com/eliottcassidy2000/math/blob/dc0d5cda9ef3862ccba3cf70f44d914db8a8b19e/07-reflections/the-lrc14-object-is-a-four-far-cone-with-a-colored-threshold-event-system-codex-S2.md): trim each side at its own boundary before combining certificates. Here the fixed window is what makes the two trimmed embeddability tests independent.

This is a finite coarse-wheel guard tool, not an infinite Gilbreath reset.
