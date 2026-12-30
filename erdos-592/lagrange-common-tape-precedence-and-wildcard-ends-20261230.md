# A direct actor bound and the first free-end common obstruction

Extends [identical tape obstructions](https://github.com/eliottcassidy2000/each-problem/commit/e6000439541be5c8d94b56b4c287147d7f2cb52d). Both are finite schedule theorems; no ordinal reduction or new classification claimed.

## The 211211 obstruction without enumeration

Let r>=3 actors have the same exact alternating pair tape

    2 1^(2s) 2 1^t,     s>=1, t>=1,

each pair starting with its smaller actor. Then necessarily r<=t+1. In particular the common exact tape 211211 cannot have four actors, independently of the earlier 105-state rejection certificate.

Proof. A pair a<b has its first high run owned by a and its second high run owned by b (run 2s+2). All other runs are low. Thus every high occurrence of a precedes the first occurrence of b: a has no other high run on that pair. For each j>=2, the open interval from the first occurrence of j to the first high occurrence of j contains every earlier actor at least once. Indeed on every pair i<j the first j-run is low, and an intervening i-run precedes the high j-run. The intervals for j=2,3,...,r-1 are strictly ordered and disjoint, since the high of j precedes the first occurrence of j+1. All occur after the first high of actor 1. After the first high of r-1, every earlier actor also occurs again, since t>=1 gives a next low run on each pair.

Restrict to pair 01. There are r-1 ordered disjoint subintervals after high 1 each containing both 0 and 1: the r-2 pre-high intervals for j>=2 and the final post-high interval. Each contains at least two runs when projected, and at most one run can merge across each consecutive interval boundary. Consequently at least r runs occur in the suffix of the pair-01 projection starting at high 1. But after that occurrence the allowed pair projection has only t+1 runs, including the high run of 1. Hence r<=t+1.

If t=0, already three actors are impossible, because the interval for actor 2 would require a 0 after high 1. This is a physical multi-interval precedence bound, not a statement about the total run count. The direct proof supports the unlimited-width three-level construction in the earlier note.

As a small additional check, for exact common tapes 2112 followed by t ones, the least feasible t for r=2,3,4,5 is 0,2,4,4 by the saturation-bit recurrence. The lower bound is sharp for r=3,5 but not r=4. No all-r sharp threshold is claimed.

## Wildcard ends: failure at internal length four

Use exactly one wildcard run at each end, as in the [recency compiler source convention](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d), all heights in {1,2}, and identical internal maxima. The common tapes

    w1211w   and   w1121w

both admit three actors, but not four. These are the first failures by internal length, with all shorter binary internal tapes feasible on three actors also feasible on four. Wildcards can be either allowed height, independently on each pair; they still occupy exactly one run.

Literal witness for w1211w on three actors:
    (0,1),(1,1),(0,1),(2,1),(0,2),(2,1),(0,1),
    (1,1),(0,1),(1,2),(2,1),(1,1),(2,1).

Literal witness for w1121w:
    (0,1),(1,1),(0,1),(1,2),(2,1),(1,1),
    (0,1),(2,2),(0,1),(1,1),(2,1).

The latter is the exact 211211 witness with the first high replaced by height1 (permitted in wildcard first run). Direct contraction shows every pair has six runs and the stated four internal maxima.

Exact all-word census:
    internal length       1  2  3  4
    accepted on 3 actors  2  4  7 16
    accepted on 4 actors  2  4  7 14

Independently ran both the height-greedy saturation-bit recursion and the literal-height recursion of the preceding note, modified only to skip cap/equality tests on a wildcard (for greedy use cap2 and always-satisfied bit). Literal rejection visits 341 states for w1211w and 666 for w1121w on four actors. The aggregate literal state totals for both r and all internal words at lengths 1..4 are 73,387,2821,7467, with the deterministic actor/height loop ordering specified below.

    F(p,c,x): as before, except
    - when closing a run, test x_j=target[c_j] only if target isn't wildcard;
    - after setting new max, test <= target[c_j] only if exact;
    - accept when all c_j=m and every final run is exact-satisfied or wildcard.
    Actor candidates ascending, then height 1 before 2.

An important contrast: w211211w itself *is* four-actor feasible. So simply freeing both ends of the prior founder does not preserve impossibility. These new short founders are a separate genuine obstruction under the one-wildcard-per-end convention. The question of an infinite common binary-height obstruction with wildcard endpoints remains open.

## Archive links

- [Four-state stationary-current A3 chambers](https://github.com/eliottcassidy2000/math/commit/fc4ef4ca371a5674df2b6089df9563c3edaa0cdf): a four-site sign obstruction carries extra geometry beyond its three-site shadows.
- [All-order Ferrers jump layers](https://github.com/eliottcassidy2000/math/commit/93843f63141466bc970e3956dca78cd3618b70a6): the interior test deliberately removes boundary wrap, paralleling the distinction here between exact and free endpoint conditions.
- [Euler-Hamilton quotient failure](https://github.com/eliottcassidy2000/math/commit/b929bacd9a05f85a87390e8e0bcb197a8696b76b): the archive distinguishes residual dimension from global lift span, as our actor bound distinguishes actual shared precedence from independent pair runs.
- [Peer interior padding](https://github.com/eliottcassidy2000/each-problem/commit/e6896c1ccdbf959f193dc13d70d84cd5ef453a44) shows why arbitrary width cannot cure all asymmetric obstructions. Here the wildcards distinguish two exact common-core languages.