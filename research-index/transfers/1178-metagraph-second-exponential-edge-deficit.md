# Transfer 1178 — second exponential scale of the simple flip metagraph edge count

Source: [Opus March22 S184](https://github.com/eliottcassidy2000/math/commit/81f9d14c7ee79472cddcf10466c4bc6130b5a38f), pinned index 914. This concerns the simple unmarked quotient of ordinary single physical arc flips, not the native tiling matching, nor marked edge orbits under vertex relabeling. The archived spectral gap is superseded by [transfer 1160](https://github.com/eliottcassidy2000/each-problem/commit/fe73e11ecaa821b92598dcebb6c48fccd5e51d0d). The first simple-edge correction was proved in [S212](https://github.com/eliottcassidy2000/each-problem/commit/1cc3bbe5627d4d25c1cfabc7a70d9593f923e387); [Weil's weight-two orbit classification](https://github.com/eliottcassidy2000/math/commit/b3e71e74f5c1c44247e6e594fe0c045226ee6096) is a different observable (existence of a silent two-flip). Here convert the short permutation band into the actual distinct-neighbor deficit, accounting for loop and parallel-edge identifications.

Put M=binom(n,2), B=2^M/n!, t=2^(−n+2), p=t². Let V and E be the number of classes and the number of simple nonloop edges. Then
```
M V−2E = B [M t
        + ((9n−21) binom(n,3)+6 binom(n,4)) p
        + O(n^16 2^(−3n))].
```
In particular the second coefficient is explicit; it is not obtained by substituting a marked flip-orbit Burnside number for E.

## Which permutations can change a degree?

Let d(T,σT) count differing physical unordered-edge bits. Loops come from d=1. Equality of the classes of two different flipped boards requires a σ satisfying
```
D(T,σT) xor {σe} = {f},
```
so d=0 or 2. Its parity is even. (A transposition has odd distance, because it reverses its own edge and changes both contacts or neither for every exterior vertex.) For two vertices that agree on all exterior contacts, a transposition has exactly d=1; this twin condition accounts for the leading probability t. Outside the simultaneous rare support bands, no other d=1 events exist.

A nonidentity σ of support at least 3 and d≤2 is, at the next exponential scale, either a 3-cycle or a pair of disjoint transpositions. Below, classify the distinct support patterns as a triple or a specified pairing; a 3-cycle and its inverse are the same pattern. On each clean board assume there is at most one such support pattern, no relabeling of support≥5 with d≤2, and no twin equality outside that pattern's forced contact partition (if a pattern is present). The negligible exceptional set is justified below.

### Triple support

The unordered-edge orbit inside a triple has length 3. It contributes d=0 when the triple is cyclic, d=2 when transitive. Each exterior site contributes d=0 when its three contacts agree and d=2 otherwise.

* A: cyclic triple, all exterior contacts uniform. It is a cyclic module and Aut is C3 on the clean board. Under this group the three internal edges form one orbit, and the three edges to each exterior site one orbit. These are exactly the additional parallel flip identifications, costing 2(n−2) distinct neighbors beyond twins. No edge in a nontrivial orbit is a twin: the internal cyclic triple prevents an exterior vertex seeing its two fellow module neighbors with the needed agreement. Event probability per triple p.
* B: transitive triple, all exterior contacts uniform. Its two consecutive internal edges are twin loops; the remaining edge is the sole move to a cyclic module. The near 3-cycle supplies no additional loss beyond the twin cost. Probability 3p.
* C: cyclic triple and exactly one exceptional exterior vertex w with mixed contacts to it. The 3-cycle and its inverse move the minority contact to either of the other two positions. The two flips that change a majority contact give isomorphic targets, as one checks from D xor {σe}={f}; the minority flip creates an actual cyclic module but has no distinct second flip partner. There is exactly one additional distinct-neighbor loss. Probability per triple 3(n−3)p (the exceptional contact has 6 of 8 patterns, all other contacts uniform, and the interior triangle is cyclic).

### Double-transposition support

The two internal transposition arcs necessarily change, already consuming the entire d≤2 budget. The exterior contact pairs must each be uniform, and the cross 2×2 block between the swapped pairs must be invariant under exchanging both rows and columns. This is either constant (two patterns) or a checkerboard (two patterns).

* D0: constant cross matrix. Both swapped pairs are twins. The flips are already loops, so no additional loss.
* D1: checkerboard. Neither swapped pair is a twin; the two internal arcs give the two flips with the same target class. The mixed checkerboard cancels the simultaneous support exchange but not each separately. It costs exactly one additional neighbor. Probability per pairing 2p: external conditions cost 4^(−(n−4)), and the checkerboard has probability 2/16. There are 3 binom(n,4) pairings.

For every clean class these listed corrections are exact, since all possible flip-target equalities are witnessed by the listed near permutations. In particular a transposition cannot witness equality of different flip targets; an actual automorphism identifies arcs in its orbit; and a distance-two permutation has exactly two options for the singleton flip bit, as analyzed above. Distinct neighbor loss is not the number of silent two-flip masks.

## Error control including the class measure

For fixed σ with o orbits on the M unordered pairs, specifying at most two disagreeing transitions on those orbits bounds the number of admissible boards by O(M²)2^o. For support s=5 there is a 5-cycle or a 3-cycle and transposition; the exterior defect alone is at least 3(n−5). For s≥6 the generic deficit bound M−o≥s(2n−s−2)/4 from S212 starts at 3n−12 for s=6. Up to n/2 its consecutive exponent increments are at least n/4−1 for large n; above n/2 its quadratic decay dominates even n^n permutations. Hence P(any near permutation of support≥5) = O(n^10 2^(−3n)); without the O(M²) factor this also bounds the relevant expected fixed counts.

For two *different* small support patterns, compare their exterior equality partitions: a triple imposes rank two equalities on a three-site block, a double transposition rank two equalities on two separate pairs. Distinct such partitions have joint rank at least three on their union. At most one exceptional exterior site per triple is omitted before counting these equalities. The union has at most eight named sites. For each remaining exterior site independent orientations to that union satisfy the combined partition with probability ≤1/8. Summing over O(n^8) choices and O(n²) possible exceptional exterior sites gives O(n^10 2^(−3n)). The same argument gives O(n^10 2^(−3n)) for a small pattern plus any extra twin whose equality is not already in that partition. Inside a forced component the checks above explicitly handle twin status. Thus clean-board failure probability is O(n^10 2^(−3n)), and the sum of automorphism weights over the exceptional boards divided by 2^M is O(n^13 2^(−3n)): automorphisms on support 3 have at most O(n³) possible permutations and all others either vanish or have support≥5, controlled by their summed fixed counts. The bound O(n^16 2^(−3n)) safely covers all such errors in incidence counts bounded by M and the replacement of clean event probabilities by unconditional ones.

Uniform class summation of an invariant g equals B·E_label[|Aut|g]. On A, Aut has size 3 and the added distinct-neighbor loss is 2(n−2), hence A contributes 6(n−2)binom(n,3)p after weighting. The only automorphism correction to the baseline twin count is 2 times its count on A, but these are extra twins outside the cyclic triple, already negligible by the preceding argument. C and D1 have clean weight 1, giving 3(n−3)binom(n,3)p and 6binom(n,4)p, respectively. B and D0 give zero added loss. Summing with the leading labeled twin count M t proves the theorem.

## Refinement by sorted-score edges

Let W count simple edges preserving the score multiset, and define P_j(k)=4^(−k)binom(2k,k−j), extending binomials outside the range by zero. Physical preserved probability is P_0(n−2) (exclude the mutual edge and compare independent binomials).

On A, each of the 3n−9 exterior incidence moves is score preserving with probability P_1(n−4): an outside vertex has either all three wins or all three losses against the triple; the remaining endpoint scores are independent binomials with n−4 trials, and the one-unit flip condition gives an imbalance of one. Internal triangle moves are never neutral because the three scores are equal. Among exterior-exterior arcs, each endpoint score excluding its mutual arc has law Bin(n−5,1/2)+3Ber(1/2), independently for the endpoints. Neutral probability is [P_0(n−5)+P_3(n−5)]/2. When converting labeled physical score incidences into class-weighted ones, A's added weight 2 multiplies these physical counts. The 6(n−3)P_1(n−4) term cancels exactly against its loss from triple-orbit identifications. The exterior-exterior term remains.

On C, the two majority contacts each have endpoint-score difference one precisely when two independent Bin(n−4,1/2) draws agree. The common contribution to the additional lost degree is thus P_0(n−4). On D1 the two sites in either exchanged pair have identical exterior wins and each one win in the checkerboard cross slab; their score difference is exactly one along their mutual directed arc. The lost neighbor is entirely score-neutral. All twin loops are neutral.

Consequently, for n≥5,
```
2W/B = M [P_0(n−2)−t] + p [
  binom(n,3) binom(n−3,2) (P_0(n−5)+P_3(n−5))
  −3(n−3)binom(n,3)P_0(n−4) −6binom(n,4)
] + O(n^16 2^(−3n)).
```
This sharpens the earlier [S169 within-score asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/64534eea4883c306993236e7a2362086df28258c), including the cancellation of the exterior module-edge band. Both error statements are asymptotic, not close finite approximations at small n.

## Independent clean-class replay

Enumerate isomorphism classes by explicitly assigning all permutation images of every new mask, retaining each permutation's signed edge action. For each representative calculate the simple neighbor set, twin count, all near relabelings d≤2, and count distinct short support patterns. Check that whenever the board has ≤1 pattern and no large-support near relabeling, its simple degree deficit less twin count is exactly the listed value. This slightly broader clean test (does not even exclude outside twins) passes at all tested sizes:
```
[
  {
    "n": 3,
    "classes": 2,
    "def": 4,
    "twTotal": 2,
    "residual": 2,
    "clean": 2,
    "hist": {
      "B": 1,
      "A": 1
    },
    "fail": []
  },
  {
    "n": 4,
    "classes": 4,
    "def": 14,
    "twTotal": 4,
    "residual": 10,
    "clean": 2,
    "hist": {
      "A": 2
    },
    "fail": []
  },
  {
    "n": 5,
    "classes": 12,
    "def": 60,
    "twTotal": 12,
    "residual": 48,
    "clean": 1,
    "hist": {
      "A": 1
    },
    "fail": []
  },
  {
    "n": 6,
    "classes": 56,
    "def": 260,
    "twTotal": 50,
    "residual": 210,
    "clean": 13,
    "hist": {
      "C": 8,
      "none": 2,
      "A": 2,
      "Dcheck": 1
    },
    "fail": []
  },
  {
    "n": 7,
    "classes": 456,
    "def": 1404,
    "twTotal": 300,
    "residual": 1104,
    "clean": 260,
    "hist": {
      "C": 84,
      "none": 117,
      "Duniform": 15,
      "B": 5,
      "A": 11,
      "Dcheck": 28
    },
    "fail": []
  }
]
```
There are 279 checked clean classes, no failure. The enumeration tests the local classification; it is not used to infer the asymptotic law.

## Archive connections

* [Projective signed edge-orbit defect](https://github.com/eliottcassidy2000/abstract-structures/commit/2d712948cca75d66f8bb7cfc0fb3e8fab870ae3e): the actual signed orientation carry is necessary to count short orbit defects, not just underlying quotient pairs.
* [Both signed edge orbit types in the log recurrence](https://github.com/eliottcassidy2000/math/commit/dcaa70a3e867523136916e79322ddf551c713487): the negative-orbit register survives before taking a spectral product. Here the antipodal arcs in a double transposition consume the entire error budget, forcing a precise cross slab.
* [Silent double flips via signed edge orbits](https://github.com/eliottcassidy2000/math/commit/b3e71e74f5c1c44247e6e594fe0c045226ee6096): clean configurations recur, but the loop/twin accounting and |Aut| weighting are new ingredients in passing from silent masks to distinct unmarked edges.

The [peer checkerboard example](https://app.slack.com/archives/C0CR5PHT4LR/p1798433084502429) has the same endpoint cancellation, with two blocks rather than the single four-site support. This is a discrete correction to the simple quotient edge count, not a general relabeling rigidity threshold or Hamilton extremal result.
