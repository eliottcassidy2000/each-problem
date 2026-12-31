# Exact simultaneous interval peel for speeds in ratio 1:2

Continuation of the [full-fastest-period law](https://github.com/eliottcassidy2000/each-problem/commit/12a99217574a23b51272f349f68583b3940c8bd3) and [common-period plateau](https://github.com/eliottcassidy2000/each-problem/commit/501ddae74ad1a67bd950420343911ef57c991328). Normalize the slow period to 1. The slow comb has one tooth of width 2h and the fast comb two teeth each of width h per slow period. Both phases may vary independently, and 0<h<1/6. Let B(u) be the supremum of lengths L achievable by a window every one of whose common-safe pieces has length at most u. The exact minimax guarantee at length L is the smallest u with L≤B(u).

Put s=1/2−h, c=1/2−3h, d=1/2−2h, and e=1/2−3h/2. Then

    B(u) = 3h+3u     for 0 ≤ u < c/2,
           1/2+h+2u  for c/2 ≤ u < d,
           3h+3u     for d ≤ u < e,
           infinity   for u ≥ e.

This recovers the full-fastest-period law, and gives a nontrivial plateau at gap c/2 before the final cap e. At h=1/14, the first plateau extends over L in [9/14,6/7], where the exact guaranteed longest piece is 1/7; the eventual cap is 11/28, attained for L≥39/28. These are physical lengths after normalizing the slow period.

**Proof.** Fix the fast comb. Call a safe gap long if its length is >u. If there is no long gap, every window is admissible. Otherwise the longest admissible window consists of the forward interval between the end of a long gap and the start of its next long gap, plus tips of length u inside each of those two gaps. Taking the maximal such span is both necessary (a window cannot cross a complete long gap) and sufficient.

The slow tooth of length 2h is shorter than a single fast safe gap s. There are three exhaustive placements, including endpoint limits.

1. Entirely in a fast safe gap. The new safe gaps are s,x,c−x, with two fast teeth of size h and the slow of size 2h between them. If u<c/2, at most one of the two smaller gaps fits; choose it of length u to attain span 3h+3u. If u≥c/2 and u<s, make both fit to attain 1−s+2u. A placement with only one small gap does no better: the intervening chain is contained in the entire complement of the long s-gap.
2. Partially overlaps one fast tooth, without containing it. The union has one tooth of length b in [2h,3h] and the opposite fast tooth of length h. The common gaps have lengths s and 1/2−b≥c. For u<c/2 both are long, giving at most 3h+2u. For c/2≤u<e<s, the long s-gap bounds the answer by 1−s+2u.
3. Contains a fast tooth. The remaining gap lengths are s−x and s−(h−x) with x in [0,h], and the tooth lengths are 2h and h. If u<d both gaps are long, giving 2h+2u. For d≤u<e make the smaller gap exactly u, attaining 3h+3u. For u≥e balance both gaps at e, making every L possible.

A tooth cannot meet both fast teeth, since 2h<s. Comparing the three expressions gives the displayed law. The fixed-phase argument also gives an exact finite compiler for any distinct commensurate periods: normalize to a common period, fix one comb phase, and cut the other phase at all endpoint-order changes. The cyclic gaps are affine in the phase on each resulting cell. For a given u cut further at gap=u, evaluate the consecutive-long-gap spans at the cell boundaries (or their one-sided limits), and separately test the no-long-gap cells. This avoids assuming the two phases along a physical core orbit vary independently: their arbitrary relative phase is used only for a universal lower bound. No general runner floor follows.
