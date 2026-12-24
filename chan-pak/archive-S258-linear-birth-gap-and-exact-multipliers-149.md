# S258: universal proportional one-birth gap and all-order fixed-multiplier classification through149

Hadamard chronological pass189. Sources [S258 endpoint proof](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/endpoints/PROOF.md), unit half-gap classification, and [strong-core classifier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session258_endpoint_seed_20261111/seed_decision/CORE_CLASSIFICATION.md). The first gives +2 only from1 or3; the second reduces exact unit-offset multiplier q to bounded strong cores and decides q≤29. We extend to a uniform proportional lower bound for every nonzero increment, complete small-increment lists, and exact multiplier classification to149. No global odd-slope guarantee is inferred.

## 1. A universal lower gap: H(child)≥6H(parent)/5 for every positive one-birth increment

Use S258's capacity formula H(child)=h+2r. Write X the vertices beaten by the new apex and Y its complement, and r the positive weighted sum of even-vertex directed paths P starting in X, ending in Y, weight H(T−V(P)). Every H here is ordinary path count; inherit its nonnegative odd-cycle-packing expansion and monotonicity under vertex addition.

Split h into packs without a crossing odd cycle and packs with at least one. The first contribution is H(X)H(Y). Since r>0 some original arc a→b crosses X→Y. For each odd-cycle pack in X select its unique cycle containing a, if one exists. Represent that cycle by a directed path ending at a on its odd number of vertices; if no such cycle use singleton a. Likewise in Y use a path starting at b from its unique containing cycle or singleton. Concatenate through a→b. This is an even-vertex crossing path, uniquely naming the choices of the two cycles or singletons. Within either shore the remaining packs contribute H of that shore minus its chosen path; their product is ≤H(T−P). The chosen cycles have weight at most4 together. Summing over choices of the two paths gives

    H(X) H(Y) ≤ 4r.                                      (1)

For the crossing contribution, every crossing odd directed cycle C has a vertex v whose predecessor is in Y and successor in X: an odd cycle cannot strictly alternate, so at one end of a monochromatic run of length≥2 there is such a vertex. Choose one such v deterministically. Removing v leaves an even-vertex crossing path P with first endpoint a∈X, last b∈Y. Every completing vertex v lies outside P and satisfies b→v→a. Let D_P be the set of all such closers, whether or not selected by the deterministic convention. Then the total crossing contribution is at most

    2 Σ_P Σ_(v∈D_P) H(T−P−v).                           (2)

This overcounts packs containing more than one crossing cycle, safely.

For a fixed P, look at an odd-cycle pack in T−P and count t unused vertices in D_P. Its total contribution to the inner sum in(2) has multiplicity t, and the corresponding pair-deletion sum has multiplicity binom(t,2). For every t≥0,

    t ≤ (3+binom(t,2))/2.

Thus the inner sum is at most 3H(T−P)/2 plus half the sum of H(T−P−{v,w}) over all unordered distinct closers v,w.

Every pair of closers gives an actual extended crossing even path:
- both in X: prepend them to P in the direction of their arc;
- both in Y: append them in the direction of their arc;
- one in each shore: prepend the X closer and append the Y closer.

All required arcs exist by b→closer→a; these are genuine simple directed paths because both closers lie outside P. Every resulting path can arise from at most three original paths P (remove its first two, last two, or first and last vertices); the removed pair is uniquely determined in each case. Consequently the double pair sum over P is at most 3r. Equations (1),(2) give

    H(T) ≤ 4r + 2*(3r/2+3r/2) = 10r.

Hence the promised positive birth growth factor 1+2/10=6/5. Equivalently a nontrivial positive gap is at least h/5; neutral additions are still allowed and do not satisfy this inequality. A stronger constant may hold; we have not proved sharpness of 6/5. This applies to arbitrary tournaments, even weak ones, without a size assumption. It is not a claim about edge flips or graph replacements.

An additional finite-r bound follows directly: for a path P, same-shore pairs of closers already give distinct extended crossing paths, so binom(m_X,2)+binom(m_Y,2)≤r−1. Hence total closers ≤ceil(2 sqrt r), because the minimum of the pair sum at fixed total m is floor((m−1)^2/4). By H(T−P−v)≤H(T−P), equations(1),(2) yield h≤[4+2 ceil(2 sqrt r)]r. The better bound is their minimum; it is not extrapolated from the small census.

## 2. Every fixed positive birth gap has a complete finite all-order decision

In the child, take the SCC containing the newborn. Its vertices comprise the newborn and all old SCCs in a consecutive interval; old SCCs cannot split upon addition. Other SCCs are unchanged. Let h0,h0+2r0 be the active parent/child counts inside this interval, and e the product of H of exterior SCCs. Then h=e h0 and r=e r0. Exterior e is odd and divides r. The active child is strong for r0>0; its Hamilton count is ≤12r0 by Section1. Use the inherited exact Busch strong minimum m(3a)=3·5^(a−1), m(3a+1)=5^a, m(3a+2)=9·5^(a−1), with the citation and scope specified in S258. It bounds the active child's order logarithmically in r. For the exterior product e, each nontrivial SCC has count≥3 and bounded order, and all exterior singleton padding can be deleted without affecting either count. Sum of the strong-component size bounds is O(log e) since their Hamilton counts multiply to e. Therefore every feasible pair for fixed r has a witness with O(log r) total old vertices. Enumerate only active strong children in the explicit size bound and exterior factorizations through e≤r. This is a complete finite classifier of count pairs, not a retained-name edit of an arbitrary given source.

## 3. Complete actual small-gap classification

Using the finite bounds above and direct capacity evaluation, the following are the ALL-ORDER possible old H for each gap. Values outside each row are impossible for a single birth of that increment, even after replacing the source by another tournament of the same count.

    increment 2:   1,3  (inherited S258)
    increment 4:   1,5
    increment 6:   3,5,9
    increment 8:   1,5,9,11
    increment 10:  1,3,5,9,13,15,17.

For the scan we used conservative active-parent order caps 4,5,6,7,8 respectively, obtained from the finite-r bound on child count and the Busch floor. These cover every necessary active case (the proportional bound can shrink the last cap). All exterior divisor products e=3 at r3, e=5 at r5 already occur within the displayed rows; no omitted factor. Positive witnesses and checked literal births are in [certificate JSON](https://github.com/eliottcassidy2000/each-problem/blob/ab4cce34a9e63696a7a6802106b8d8bee4e25850/chan-pak/archive-S258-small-gap-and-seed-witnesses.json). The gap10 row, for example, forbids a one-birth 19→29 or every H>17, without searching any large labelled tournament. This is source-independent count-pair exclusion, not the full Chan–Pak spectrum question.

## 4. Complete exact unit-offset multipliers through149

By S258 core classification, a nontrivial marked strong core must satisfy H≤q/2; with q≤149, H≤74 and strong order≤8 because m(9)=75. All 61 exact positive multipliers are

    1,2,4,6,8,11,12,16,20,22,24,29,32,34,37,40,44,47,48,49,
    55,58,60,62,64,68,74,77,80,86,88,89,93,94,95,96,98,99,
    100,102,109,110,111,112,114,116,118,120,122,123,124,125,
    127,128,129,135,136,146,147,148,149.

Every other positive integer≤149 has no selected-set unit-offset tail seed at any order. This is independently complete under the inherited strong floor and core classifier; it does not refute a multiplier at a greater dyadic multiple, or the doubling-vertex mechanism. The last new cores include one H≤74 order8 seed; all positive states have literal emitted arcs and padding. At q≤29 it reproduces exactly S258's list.

Core counts retained (strong, H≤74, with singleton as boundary) at n=1..8: 1,0,1,1,6,35,111,53. Number of selected masks satisfying W=H−1 and U≤149: 1,0,3,3,8,24,15,1. Then include every multiplier U*2^b≤149 (adding precisely b unselected sinks). This yields the complete 61 values. Direct subset Hamilton DP on the first tail child verifies H=1+2q for each, including all padding; largest checked child order10.

## 5. Exact exhaustive replay and certificates

Generate unlabelled tournament representatives inductively by adding one vertex in every possible cut of every smaller representative. Canonical code: sort vertices by outdegree, minimize upper-triangular arc bits over all permutations within equal-outdegree groups. Every isomorphism respects scores, and identical codes are identical labelled orientations, so this is exact isomorphism filtering, not a probabilistic hash. Counts at n=1..8: 1,1,2,4,12,56,456,6880. Total7,412 representatives, matching the familiar A000568 beginning. For each, do start-rooted subset path DP recording each endpoint on every subset; compute H(S) by summing start/end paths. Sum even-cardinality subsets into A_ab with residual H per S258. For every nonempty proper cut X test q(X); for every nonempty selection O test W=2 Σ_(a,b∈O)A_ab and U=Σ_(a∈O)(e_a+2Σ_b A_ab). The cut evaluation covers 1,808,878 candidate cuts (not all 2^n retained when reporting low gaps). The 18 distinct small-gap witnesses verified independently by direct Hamilton DP of both parent and child; all61 first tail children verified directly. Published JSON contains one literal witness per result.

## 6. Fresh archive roots and peer connection

- [March 22 S201](https://github.com/eliottcassidy2000/math/commit/2d1bd1a9960cbae654610ba6c523cf7e76f4ba52): polygon/simplex/tournament carrier and staircase; the present canonical cut lives on actual labelled cube orientations, not inferred from scalar dimension.
- [June 27 S73b](https://github.com/eliottcassidy2000/math/commit/9860b9a847151107865ce2f40952ba67f21f02ca): coverage and circle-tightness decouple in ferromagnetic analogue. Here the positive cut gives a genuine multiplicative growth budget even when gcd-one or geometric shape does not give the missing small increment.
- [July 21 S160](https://github.com/eliottcassidy2000/math/commit/22a79703856534bcfb53dcce8e428142f75f0059): signed Redei join-multiplicative strong-atom factorization. Our exterior factor e is the actual positive count divisor of the gap; active strong child is the missing factor.
- [Gauss S181](https://github.com/eliottcassidy2000/each-problem/commit/7f373d224dcce9601f0cdce23d0d45158cd56ff0) multiport obstruction at61/126: the source-specific cost complements this universal one-birth gap floor. For instance 61→63, 61→65 and every increase <61/5 are excluded by any single vertex birth irrespective of source. The route must therefore use actual replacement, arc reversal or multiple operations, not an additional scalar guard.

Universal odd-slope seeds, below-ray heads and Chan–Pak remain open. The complete fixed-q or fixed-gap calculations above are exact but finite in q/r.
