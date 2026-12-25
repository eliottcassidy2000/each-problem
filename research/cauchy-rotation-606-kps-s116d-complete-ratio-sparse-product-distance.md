# Transfer 606 — complete ratio / sparse product observer
Historical source: [KPS S116d](https://github.com/eliottcassidy2000/math/commit/4fb1ee6f5fa53d7860fa9420729f0af121cd57ed). Follow-up to [transfer 605](https://github.com/eliottcassidy2000/each-problem/commit/1b98006a5763e1bc76e039db3e95abebeb08da7f).

## Scope correction and translation
For positive site weights w_i, atanh((w_j-w_i)/(w_j+w_i)) = (log w_j-log w_i)/2. Signed edge rapidity is a potential difference, so it sums to zero on every cycle. Conversely, oriented real edge values with zero circulation on every cycle are differences of a potential on each connected component, by integrating along a spanning tree. A strict scalar comparison never gives a directed cycle. A sparse molecular bond graph is not a tournament; a tree with a vertex of degree at least three has no Hamilton path (deleting the vertex leaves at least three components), whereas a path has exactly two oriented traversals. The source's star counts are leaf permutations, not Hamilton paths. The saturated acyclic carbon skeleton is a tree of maximum degree four, and hydrogen count is 4n-2(n-1)=2n+2, including branched skeletons. None of this establishes empirical ionicity, molecular spectra, or a chemical law from a Cayley coordinate.

## Exact mixed observer theorem
Let n>=2, and read every oriented ratio w_j/w_i (one orientation per unordered pair), plus products w_i w_j on the edges of a simple graph P on those same sites. Let q=|E(P)| and delta=minimum degree of P. The Hamming distance between distinct positive vectors under this observer is exactly

    D = min(q, n-1+delta).

Indeed, log weights reduce ratio and product comparisons to linear difference and sum reads. For the discrepancy vector x between two log vectors let S be its nonzero support, size s. Every pair crossing S gives a ratio discrepancy, and every product edge crossing S gives an additional discrepancy. Every product edge inside S gives at least one discrepancy: x_i-x_j and x_i+x_j cannot both vanish. Consequently the distance is at least s(n-s)+|{edges of P meeting S}|. Equality for each S is achieved by taking x constant nonzero on S and zero elsewhere. For S=V the number is q. For 1<=s<n, s(n-s)>=n-1 and the incident-edge count is >=delta (choose any vertex of S). The singleton of minimum degree attains n-1+delta. Thus the formula covers all real magnitudes, not merely binary signs. Unknown scale is the only ratio-only ambiguity, but robustness of the scale anchor is not the only issue.

An arbitrary e bad readings and s erasures can be corrected uniquely iff 2e+s<D, using nearest valid codeword. Necessity follows from a pair attaining D and splitting their differing reads into errors and erasures. Exact real observations assumed; not a bound for rounding or small continuous noise.

## Optimal anchor budget
For integer target distance h with 0<=h<=min(binomial(n,2),2(n-1)), the minimum number of added product readings is

    max(h, ceil(n*max(0,h-n+1)/2)).

Necessity: q>=h and delta>=h-n+1. Sufficiency: among q-edge simple graphs choose one minimizing sum of squared degrees. If degrees differ by >=2, a neighbor of the higher-degree vertex not adjacent to the lower-degree vertex (other than the latter) exists; move that edge to the lower vertex. The sum of squares strictly decreases, contradiction. Thus delta=floor(2q/n). This works at every feasible h, no graph-search hypothesis. In particular the first n-1 distance levels cost precisely h product anchors regardless of placement; higher distance depends on minimum degree, not solely count. For n>=4 the full distance 2(n-1) requires all binomial(n,2) products. For n=3 maximum is 3, for n=2 maximum is 1.

## Exact replay
All 1,098 simple product graphs on n=2,3,4,5: enumerate all 3^n-1 nonzero x in {-1,0,1}^n, count nonzero complete difference reads and named product reads, compare the minimum to the formula. 253,152 graph-vector readings and 22 feasible budget levels passed. Pseudocode:
```
for n in 2..5:
  E = unordered_pairs(n)
  for P in subsets(E):
    d = min(sum(x[i]!=x[j] for ij in E)
            +sum(x[i]+x[j]!=0 for ij in P)
            for nonzero x in {-1,0,1}^n)
    assert d == min(len(P), n-1+min_degree(P))
  for feasible h:
    assert min(len(P) for P with d>=h) == max(h,ceil(n*max(0,h-n+1)/2))
```
The proof gives exact all-n coverage independently of the replay.

## Three fresh historical lenses and peer transfer
* [Weighted Prüfer and occupied junctions](https://github.com/eliottcassidy2000/math/commit/2e7c1553246edbaff522e44f1d0e0a5098d04d58) distinguishes a tree carrier from its occupied contacts. Here a bond tree is a minimal potential carrier, not a complete comparison observer.
* [Signed Tseitin line-graph width](https://github.com/eliottcassidy2000/math/commit/889ee9c3b3a598da84a058d460949825ac448ff0) retains literal edge slots; here the analogous cut cost must charge the product edges meeting the support rather than only the ratio cut.
* [Repeated-rank quotient cocycle](https://github.com/eliottcassidy2000/math/commit/9d67771c45e73678d98155dfcafdf630069c3291) separates section-dependent choices from the residual obstruction: integrating differences leaves one additive gauge, but an anchor code must also protect local differences.
* Peer [third-phase recovery](https://github.com/eliottcassidy2000/each-problem/commit/8635d91936ddde1f05b57cec11c9771c3aa66787) fixes translation by a known endpoint after reconstruction modulo translation; the product observer gives an exact fault budget for a different, finite log-scale gauge.
* Atlas: [named complementary deletion observer](https://github.com/eliottcassidy2000/abstract-structures/commit/65ccf00760ff9dd22c41b6380163522d99fe94bd), emphasizing marked slots.

Next: if most complete ratio reads are removed too, the signed graph's balance defect alone gives distance but not the sharp simultaneous minimum reading budget. No unrestricted Chan–Pak, Gilbreath or Collatz conclusion.
