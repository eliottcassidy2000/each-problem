# S49: universal named charge coverage is a star, not an arbitrary bank

Pinned source: [S49 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session49_relational_hole_repairs_20261024/SYNTHESIS.md), [hole theory §5–5.2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session49_relational_hole_repairs_20261024/hole-theory/THEOREM.md). Both read, alongside S49 navigation and README. This extends the binary matching-table control, not unrestricted native supply.

## Theorem (whole subset charge tariff)
Let X,Y be two equally sized sets of n named records with full compatibility at a fixed grade, carrying charges in a finite abelian group Q. Write a_i,b_j for their multiplicities. A relation is any bijection of X to Y. For C subset Q, the minimum number of pairs whose sum is in C is exactly

`m(C)=max(0,max_{A subset Q, A nonempty}[a(A)+b(intersection_{i in A}(C-i))-n])`.

Proof: in the complement of the forbidden colors C, the maximum matching size is n minus the largest Hall deficiency |U|-|N(U)|, including U empty. For a fixed set A of left charges touched by U, the right non-neighbors are precisely the intersection of the translated C-i sets. Taking every left record of each charge in A maximizes the deficiency. Including absent left charges cannot enlarge the expression (remove them); if all charges in A absent, its expression is nonpositive. Extend a maximum complement matching arbitrarily to a full bijection. Every unmatched pair is forbidden, since an allowed unmatched pair would extend the matching by one. This proves the attained minimum.

In particular the exact single-color minimum is
`m({c})=max(0,max_i(a_i+b_(c-i)-n))`.
Distinct left types cannot share a right neighbor of the forbidden color, so a Hall subset containing two distinct left charges gives no positive deficit. This recovers both S49 binary absolute differences.

## Theorem (unique hub and failure of simultaneous minimum)
Call a pair of charge types heavy if a_i+b_j>n. The entire heavy bipartite graph is a star, possibly empty or a single edge. Otherwise two vertex-disjoint heavy edges would have total endpoint mass >2n. Every pair of edges intersects, and a pairwise-intersecting bipartite edge family with at least two edges has a common endpoint: take two edges meeting at i; any third edge not meeting i cannot meet both distinct right endpoints. The center is unique when at least two edges exist.

Forced colors are exactly the sums on heavy edges; these sums are distinct in a star. Consequently, with left hub mass a=n-r, full universal coverage of Q of size q is equivalent (for q>=2) to existence of a left hub with b_j>=r+1 for every j, or the transposed condition. In particular r<=floor(n/q)-1. A forced color c=i+j has minimum b_j-r. Distinct forced colors cannot attain all their individual minima in the same bijection unless r=0: to attain the minimum for c, every one of the r nonhub records must be matched into its right bucket j, and there must be no additional contributions to c. Two distinct right buckets cannot both absorb all r>0. If there are h>=2 such colors, their total count is at least sum_j b_j-r (just count pairs having the hub); the sum of individual minima is sum_j b_j-hr. Thus the joint excess over separate minima is at least (h-1)r, with the exact joint minimum supplied by the subset tariff above. For r=0 the counts are fixed. This shows that separate coverage cuts can be correct while treating their extremizers as one joint assignment is impossible.

## Exact replay
For cyclic Q of orders 2,3,4, n=1..5, enumerate all ordered pairs of weak compositions of n into q charge buckets and all n! named right permutations. Compare the minimum for every nonempty C to the displayed Hall expression over all nonempty A. 79,102 subset minima all agreed. In 1,996 banks with at least two forced colors, the center was unique and simultaneous attainability of the individual minima agreed exactly with r=0. Example pseudocode:
```
for q in [2,3,4]:
 for n in range(1,6):
  for a,b in product(compositions(n,q),repeat=2):
   recordsA,recordsB = expand(a),expand(b)
   table = [histogram((recordsA[i]+recordsB[p[i]])%q for i in range(n))
            for p in permutations(range(n))]
   for C in nonempty_subsets(range(q)):
    assert min(sum(v[c] for c in C) for v in table) == max(
      0, max(sum(a[i] for i in A)+sum(b[j] for j in range(q)
           if all((i+j)%q in C for i in A))-n for A in nonempty_subsets(range(q))))
```
The proof covers arbitrary finite abelian Q and all n; finite checks do not authenticate any tournament carrier.

Archive lenses: [OCF matching coefficients](https://github.com/eliottcassidy2000/math/commit/81f49e30bc2829038c26f3a045f554490e688e4f), [relation-code marginal matching](https://github.com/eliottcassidy2000/math/commit/0f9d8ceeb4445daa2c9569b5c01224bd2c4e96df), [tiling perfect matching](https://github.com/eliottcassidy2000/math/commit/ad6f04e0c9cd8b2c7d8d5844c79b4ae22b975c6e). The heavy-star theorem is the matching counterpart to Gauss's jointly marked p-adic root curve: individual reads are not a certificate of simultaneous optimization. No native all-order, no-reacquisition, or simultaneous resource-allocation result follows.
