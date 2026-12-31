# Transfer 1414 — the overlapping staircase and critical-arc cut tariff

[Actual S234 source](https://github.com/eliottcassidy2000/math/commit/43204948d75bf4ade1511fcd6375f71517e052f7): the two endpoint-deleted boards share the middle induced board and omit precisely the long edge. With the descending/ascending spine fixed as 0→1→...→n−1 the free-cell inclusion-exclusion is 2 binom(n−2,2)−binom(n−3,2)+1=binom(n−1,2), not binom(n,2). The two endpoint extensions of each *literal middle chart* have 2^(n−3) choices each and one additional long-edge bit. Over a middle isomorphism class C the number of actual spine charts is therefore 2^(2n−5) H(C)/|Aut(C)|, not in general a square of unmarked extension counts. Arbitrary extensions over an anonymous class cannot be pasted without aligning the middle chart.

The claim that reversing the long arc always increases Hamilton count by 2^(n−2), or that its orientation determines Hamilton-cycle existence, is false. Here is an exact replacement retaining the actual SCC cuts.

Let a=0, b=n−1. Initially a→b. Suppose the tournament is not strong and its ordered SCCs are B_1,...,B_r, r>=2. They are intervals of the named spine: the condensation is a transitive tournament, so a directed path visits the components in that order and cannot revisit. In particular a lies in B_1 and b in B_r. Write h(U) for Hamilton-path count of an induced set U (h(empty)=1), h^+(U,x) for paths starting at x and h^-(U,x) for paths ending there, with x in U.

Define
- F_1 = sum_{S subset B_1 minus {a}} h(S) h^+(B_1 minus S,a).
- F_r = sum_{S subset B_r minus {b}} h(S) h^-(B_r minus S,b).
- F_i = sum_{S subset B_i} h(S) h(B_i minus S), 1<i<r.

**Theorem.** After reversing only a→b, the exact increase in H is

Delta H = product_i F_i − 1_{r=2} h^-(B_1,a) h^+(B_r,b).

The increase is strictly positive for n>=3; the new board is strong and its number of directed Hamilton cycles (counted up to cyclic starting point) is exactly
h^+(B_1,a) [product_{1<i<r} h(B_i)] h^-(B_r,b).

Proof: all paths not using the reversed edge remain unchanged. Every new path using b→a separates into a prefix ending at b and suffix starting at a. Within either segment the components must occur in their original ordinal order. Pick which vertices in each middle component go to the prefix; choose the suffix complement independently. The first and final component retain the named endpoints in the appropriate segment. Every such choice and pair of paths is legal because inter-component arcs are all forward except the bridge between segments. Thus the product is exact. A lost Hamilton path must use a→b and visit every component once; when r>=3 this would skip a whole component, impossible. When r=2 it must finish B_1 at a and begin B_2 at b, giving the stated correction. The term S=B_1 minus {a} alone gives h(B_1 minus {a}) >= h^-(B_1,a); if |B_1|>1 the separate empty-set term is at least one by the fixed spine. Similarly F_r >= h^+(B_r,b), strictly if its shore is nontrivial. Each factor is positive because the spine restricts to every component. For r=2 and n>=3 at least one shore is nontrivial; even if the lost count is zero the gain is positive. For r>=3 there is no loss. Reversal makes the original spine close, so the new board is strong. Every new directed Hamilton cycle must use the reverse arc, and removing that arc leaves a path a→...→b respecting each ordinal component exactly once, giving the displayed product.

For a transitive board with n singleton components, the formula specializes to 2^(n−2). Outside that stratum the jump varies, and on strong boards it can be negative. Example at n=5: all spine arcs forward, long edge 0→4, and all remaining edges forward except 2→0,3→0,4→1,4→2. It has H=15 and reversing 0→4 gives H=13. Both boards are strong.

## Exact strong-transition density

Let U_n=2^binom(n−1,2) for n>=1, U_0=1. Let c_n be the number of strongly connected literal fixed-spine charts of order n (singletons count as strong). Then
U_n=sum_{j=1}^n c_j U_(n−j),
because the first component is unique and all cross-arcs are forced. Every nonstrong board has the long edge forward. Hence for n>=3 among the U_n/2 charts with that edge forward, precisely U_n−c_n become strong upon flipping it. Among the other charts the flip changes neither strong status nor necessarily H in any predetermined direction.

Conditional probability of a strong-status change has sharp two-term expansion
2^(4−n)−2^(6−2n)+O(n 2^(−3n+11)).
Indeed every nonstrong chart has a prefix cut with all cross-arcs forward. The two extreme singleton cuts each have probability 2^(-(n−2)) before conditioning on the long edge; their intersection has probability 2^(-(2n−5)) since they share one free bit. Cut at 2 or n−2 is redundant because the two-vertex end component is transitive in the fixed spine. The remaining cuts 3<=k<=n−3 have probabilities 2^(-(k(n−k)−1)), and summing bounds the leftover by n 2^(-3n+10). Multiply by two for conditioning on the forward edge. This is an exact asymptotic for physical spine charts, not uniform classes.

## Independent exact check

Enumerated every forward-long-edge chart for orders 3 through 7. For each compute H by subset/last-vertex DP, flip long edge and recompute. For nonstrong charts independently evaluate the factorization on the literal contiguous components. All 2134 nonstrong cases agree. Columns n, charts, negative/zero/positive jumps, nonstrong cases, minimum/maximum jump, minimum/maximum NONSTRONG jump:

3, 1, 0/0/1, 1, 2/2, 2/2
4, 4, 0/1/3, 3, 0/4, 2/4
5, 32, 2/4/26, 14, -2/12, 4/12
6, 512, 65/62/385, 121, -16/32, 6/32
7, 16384, 3168/894/12322, 1995, -74/120, 10/120

Cross-structure: [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) gives the literal overlap; [path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) distinguishes a score mark from a whole-path count; [first-return localization](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) retains the endpoints of the two legs before summation. Compare [two-mark fiber](https://github.com/eliottcassidy2000/each-problem/commit/96d9ae23d23343ba2f5b35941fbc8f5342a2e4f3); the overlap gluing is exact on marked charts, not a fibration of all unmarked vertices. This theorem gives an exact positive increment on ordinal cuts, not a global Hamilton-count characterization.
