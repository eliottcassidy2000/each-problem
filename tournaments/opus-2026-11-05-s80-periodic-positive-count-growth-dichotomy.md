# Opus 2026-11-05 S80: periodic positive-count growth dichotomy

**Proved:** for any fixed number of apices, every repeated word in the transitive-chain grammar yields either an exactly constant Hamilton-count sequence (all repetitions neutral), or exponential growth with an explicit base-two lower bound. This sharpens the archived nondecreasing-clock obstruction. It is not a classification of general target-dependent words or a proof of Chan–Pak.

The source is [THM-4882 barrier and signed clock](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4882-signed-one-apex-responses-slope-and-parity-classification-session198-clock-merged-positive-count-barrier.md) and the [S80 closeout](https://github.com/eliottcassidy2000/math/commit/b87ec23f8899d1a6231d95c6089892c83d58c8eb). The source uses induced-subtournament monotonicity to show no fixed block lowers a positive Hamilton count, even though a signed linear response can have additive negative drift. The historical two-apex packet motivates distinguishing the actual count from polynomial/Jordan modes of its transfer matrices.

## Setup and exact dichotomy

Fix r named apices with arbitrary internal tournament, a transitive named chain, and an r-bit mask per chain vertex describing which apices point toward it. Fix prefix p, nonempty word W of length L and suffix q. Let X_k have chain word p W^k q, k>=1, preserving apex arcs. Put H_k=H(X_k).

**Case A: W has different masks.** Some named apex x sees both orientations within W. Choose a position i with x→v_i and a position j with v_j→x. In X_k choose those two chain vertices in the first and last W copies respectively; every intermediate chain vertex lies on a forward path between them. There are M=(k-1)L+j-i-1 strictly intermediate vertices (take zero-based positions). For k>=3, M>=1. Each even subset of these intermediate vertices, in chain order, forms a distinct directed odd cycle through x and the two chosen endpoints. It is a real cycle on named vertices, not a parity symbol. By the Grinberg–Stanley odd-cycle collection formula, each contributes two:
```
H_k >= 1+2*2^(M-1) = 1+2^M >= 1+2^((k-2)L).
```
The prefix, suffix and other apices are irrelevant to this lower bound. The graph remains an induced extension of each smaller k.

**Case B: all masks in W are equal.** Its kL vertices form a single transitive module. Contract this module to a single named vertex v in quotient T (retain p,q,apices and their incidences).
- If v is a singleton SCC in T, then substituting TT_(kL) simply expands that singleton into ordered singleton components. Every nontrivial SCC is unchanged. Thus H_k=H(T) for every k>=1, by the neutral extension criterion of S191.
- Otherwise v belongs to a directed triangle v→a→b→v (possibly relabeling a,b in the fixed exterior). For every nonempty odd subset S of its kL expanded names, take the unique chain order and traverse S,a,b, returning to the first of S. Exactly one directed odd cycle per S. Hence H_k>=1+2^(kL). In fact the induced C3[TT_(kL),1,1] has H exactly 1+2^(kL): its only cycles use the two external vertices, so no disjoint cycle collection of size greater than one exists.

These cases are exhaustive. The only constant case is a uniform mask with its contracted vertex a singleton SCC. There is no strictly growing subexponential count, and no purely polynomial nonconstant growth, in this repeated-block grammar. The signed Jordan drift from THM-4882 is a projection cancellation, not a slow-growing positive count.

## Upper bound and sparse clock coverage

A Hamilton word is specified by a permutation of the r apices and the assignment of every chain vertex to one of r+1 slots around them. Inside each slot their order is forced by transitivity. Some assignments are invalid, giving the universal upper bound
```
H_k <= r! (r+1)^(|p|+|q|+kL).
```
If r=0 every sequence is neutral, as expected. For any fixed nonneutral repeated word family the number of distinct counts <=X is at most floor(log2(X-1)/L)+2 (the k=1,2 exceptions included). Consequently any finite collection of fixed clocks, even with different fixed prefixes/suffixes and numbers of apices, contributes only O(log X) positive counts up to X, plus finitely many constant counts. This is not a claim regarding infinitely many target-dependent seeds or multiplying an unbounded number of independent components. Small additive terms in two-apex transfer decompositions cannot themselves be identified with the positive Hamilton count.

The local observation is geometrically a two-shore interval: one forward and one backward apex incidence enclose an entire transitive interval, whose even subset choices already exhaust an exponential subset bank. It connects the archived S191 root-deletion all-roots bound and zero-growth singleton gaps, S190 square-sum component/port discipline, and THM-4882's signed Jordan projection. Concurrent S124's price for a low-weight four-symbol residual core similarly distinguishes true physical active length from long neutral flanks.

## Exact finite control

A subset DP checked every one-/two-apex instance with a word of length 1 or 2, arbitrary apex tournament, prefix/suffix each empty or one arbitrary mask, at k=3. In all 1,054 cases the corresponding bound held: 618 mixed patterns, 296 uniform cyclic modules, 140 uniform neutral modules. In the neutral class the k=1 and k=3 actual counts matched. All mixed bounds were tested at each eligible apex. The proof requires no computational extrapolation.
