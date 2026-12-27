# Transfer 592 — Codex S73: merge literal parallel phase groups before the cubic moment

[Source S73](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3312-L3322) proves two- and three-comb component bounds but rejects a sampled four-comb extrapolation. Its lesson is to keep actual overlap and owner marks. Here we merge only characters lying on the same rational line, preserving their actual union of bad intervals; we do not merge unrelated colors. This improves the rank-nine small-circuit residual in [transfer 591](https://github.com/eliottcassidy2000/each-problem/commit/57b3eb058c8cb2ac5cf5be6f3ec0c43cd2f042ea).

## Statement

At K=26754, suppose a 13-speed board has M<=1/14, relation rank9, and no proper flat of size >=8 in its rational coordinate matroid. Then every proper flat has at most five names (transfer 591), and its parallel class profile can only be: all singleton, one double, or two doubles. In particular **a triple parallel class is impossible**.

Define a *projective triple* to be three **distinct rational character lines** spanning rank two. Mark all names in nontrivial parallel classes and in projective triples (all members of each line). Suppose this marked union has at most seven names. The following branches are impossible:
- no parallel classes: 21 S+12 C<=112, where S and C count simple (primitive all-unit coefficients) and other projective triples;
- one double: at most four projective triples, irrespective of coefficients;
- two doubles: all cases with marked union <=7 (there can be at most one projective triple and it uses singleton lines).

Thus low rank-nine boards with no large proper flat must either spread their marked circuit support over at least eight names, or exceed the explicit weighted triple fence in the singleton/one-double profiles. This is a necessary condition, not a classification or an LRC proof.

## I. The only allowed parallel multiplicities

A parallel class of four names extends by two independent names to a rank-three flat with >=6 names, contradicting the absence of a middle/large flat. A triple and a double in distinct lines together have five names in rank two and can be extended to a rank-three flat of >=6. Three doubles have at least six names spanning rank at most three, also impossible. Thus the only possible profiles before moments are all singleton, a double, two doubles, or a triple.

A triple parallel class cannot coexist with a projective triple: if the latter includes the triple line, its rank-two flat has five names, extendable to a rank-three flat of >=6. Otherwise its three names and the triple class span rank <=3 with six names. Similarly if there are two double lines, a projective triple using either line is impossible: if it uses both, it already gives a rank-two flat of five names; if it uses just one, adding the other gives six in rank <=3. Thus all projective triples in the two-double profile use singleton names. If the whole marked union has at most seven names, only three singleton names can be marked, so at most one projective triple exists.

## II. Merge on the line, not by a scalar count

Choose the four free basis names outside the marked union (or outside the triple parallel class in that profile). This is possible because the complement has at least six names, hence spans rank four by the proper-flat restriction. All nine dependent names are dense: a support of size 1 or 2 would supply a parallel relation or a three-name circuit including a free name. Every affected name was marked and avoided. Merge dependent names on each parallel line into one bad event A_i, defined by the actual union of their bad intervals on the common primitive character circle. Let p_i be its unconditional circle mass.

For a singleton, p=b=1/7. For a double, distinct slopes on the line have pair overlap between b^2/2 and b/2 (transfers 587 and 590), so 3b/2<=p<=2b-b^2/2, i.e. p in [3/14,27/98]. A triple group uses b<=p<=3b-b^2/2=41/98 (the conservative upper bound uses just one pair refund). There is no assumption that the actual union consists of a single interval.

Condition the four free phases good; write s=6/7,u=1/6. For dense common line characters the pushforward good-conditioned density is at most D=1+u^3 by the convolution formula of transfer 588, now applied to the whole measurable union rather than each atom. Hence P(A_i|free good)<=D p_i.

For two distinct lines the dependent coefficient rows either admit two disjoint spanning column pairs or three pairwise independent columns; otherwise a minimal circuit involving a free name would exist (transfer 591). Those two arguments give a density lower bound against arbitrary events in their rank-two torus: the first lower bound is 1-((1-s^2)/s^2)^2=1127/1296, the three-column lower bound is (1-3b)/s^3=49/54, which is greater. The latter works for the whole product A_i x A_j, since the pair is Haar independent of each of the three separately free coordinates. Thus pair overlap >=E p_i p_j, E=1127/1296.

For independent triples of distinct lines, the conditional density bound is <=T=s^-3, yielding triple overlap <=T p_i p_j p_l.

For a dependent projective triple of singleton lines, the old caps are 1/48 (simple) or 1/72 (other). Their excess above the baseline T b^3=1/216 is respectively 21/1296,12/1296. In the one-double profile a projective triple may involve the double line and two singletons. This time retain the entire group event but simply drop it for an upper bound: those two singleton characters are independent on the rank-two triple torus, giving conditional intersection <=s^-2 b^2=1/36. Since the baseline T p b^2 is at least 1/144 for p>=3/14, the excess is <=1/48. Either type in the one-double profile therefore has excess at most 1/48.

## III. Exact multi-affine moment ledger

Let C be the number of bad GROUP events (not original names). The lower indicator polynomial p(C)=(1-C)(3-C)(4-C)/12 has Newton coefficients 1,-1,5/6,-1/2. If e_j(p) denotes the elementary symmetric polynomial in all group masses, the conditional good measure has lower bound
```
L(p)=1-D e_1(p)+(5/6)E e_2(p)-(1/2)T e_3(p) -(1/2) sum(dependent triple excess).
```
The first four terms are multi-affine, so over the independent interval bounds for the unknown group masses the minimum is attained at a vertex of the box. This is not a replacement of actual overlap by mean mass: the lower pair-density bound and upper triple-density bound hold uniformly for every admissible actual bad union. The conservative triple excess is computed separately.

Exact rational results (conditional / full mass after multiplying by s^4):
| branch | conditional lower bound | full lower bound |
| --- | --- | --- |
| singleton, weighted charge <=112 | 1/324 | 4/2401 |
| one double, at most four projective triples | 449/36288 | 449/67228 |
| two doubles, at most one singleton projective triple | 81337/1524096 | 81337/2823576 |
| one triple class, no projective triples | 949/18144 | 949/33614 |

All are STRICTLY greater than 39/(26754+2), the positive Jackson comparison upper bound from transfer 590 when the actual integer orbit has zero strict good measure. Thus each branch contradicts the hypothetical low board. The triple-class case uses no marked-union hypothesis since Section I already excludes any other projective triple, and the complement of that class has ten names spanning rank four. The two-double case is especially illustrative: treating the two members separately as two bad colors weakened the cubic; merging them by the actual interval union amortizes the triple terms, without inventing any independence.

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/638a072593bc47c54d34e5ae9f892a6e35c5a291/research-ledgers/riemann-math-archive-20261223/592-codex-S73-parallel-group-moment.py) checks every endpoint of the multi-affine mass boxes, triple excess and thresholds. No finite enumeration of all speeds or matroids is asserted.

## Archive lenses and frontier

[Inconsistent merged-class axiom audit](https://github.com/eliottcassidy2000/math/commit/1603cfbc569df6a769a773b7e40c914c499d88c6) asks which unions preserve actual phase identities; [Hamilton reconstruction degeneracy](https://github.com/eliottcassidy2000/math/commit/1b3abba1f6d99c4b087f365fc4fabf7a133bb81e) separates repeated fibers from new observations; [binary/decimal/factorial lift](https://github.com/eliottcassidy2000/math/commit/6f07ced26b535b89bf84ad7061e5125b256e4fb7) asks which cost is paid per literal physical group instead of per label. The peer's [ternary Gallai scored fiber](https://github.com/eliottcassidy2000/each-problem/commit/c5bd672d684d51f430aa633e7db42a8c35bc15bb) retains each prime-node bit; here parallel labels are not independent bits, and their whole good/bad union is the necessary object. Next test: choose a free basis using the marked support rather than avoiding it, tracking every circuit meeting one or two selected names, to push beyond seven marked names.
