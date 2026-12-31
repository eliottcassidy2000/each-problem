# Exact first and second Hamilton rungs given k disjoint directed triangles

Source [oracle S10](https://github.com/eliottcassidy2000/math/commit/3ec4df26f2cf0340882ef17960f5a6e0a8cb4d7c) computes H(C3)=3. We extend to arbitrary named disjoint triangles, using the exact six-board bank already checked in [S2](https://github.com/eliottcassidy2000/each-problem/commit/6c077198661d2919a2c645a66b9099d0bba388db) and the actual tournament odd-cycle formula ([Grinberg–Stanley](https://arxiv.org/html/2307.05569)).

## Theorem
Suppose a tournament T contains k>=1 pairwise disjoint directed triangles. Then
```
H(T)=3^k  OR  H(T)>=5*3^(k-1).
```
The minimum value is 3^k, achieved exactly when all nontrivial SCCs are those k cyclic triangles (with arbitrary ordered singleton padding). If n>=3k+1, the second distinct minimum equals 5*3^(k-1), achieved exactly when the nontrivial SCCs consist of k-1 directed triangles and the unique strong four-vertex tournament. At n=3k that second value is unattainable; no assertion here of the next exact value under the smaller order constraint.

## Proof
The Hamilton path merge inequality from [corrected S7](https://github.com/eliottcassidy2000/each-problem/commit/d6956226b28df1efc6ca1c36499e7a1536c917f0) gives H(T)>=3^k. Equivalently the odd-cycle packing formula counts all packings of subsets of the k triangles, with total weighted count 3^k. If there are no additional directed triangles, the named triangle-overlap SCC criterion from [S1](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711) makes the k triangles precisely the nontrivial SCCs. There are then no other odd cycles and equality holds.

Otherwise take an additional directed triangle D and count how many of the selected named triangles it meets, j<=3.

* j=0: it gives a disjoint (k+1)st triangle. H>=3^(k+1)>5*3^(k-1).
* j=1: the union of D with its intersecting selected triangle is strong and contains at least two odd cycles. Its H>=5 by the odd-cycle formula. Multiplying by the counts 3 of the remaining k-1 disjoint triangles gives H>=5*3^(k-1). Equality on the union requires exactly two odd cycles. The S1 proof shows a strong tournament with exactly two odd cycles is the unique strong four-vertex class: the two triangles must share two sites.
* j=2: if the two selected triangles have nonuniform cross orientation, the S2 independent six-board census gives at least six odd cycles and at least one disjoint pair, hence H>=17>15. If the two triangles are uniformly joined, D necessarily contains one outside site; otherwise no directed triangle could cross between the two shores. This outside site makes a return path of length two from the high shore to the low. The [S3 path-length construction](https://github.com/eliottcassidy2000/each-problem/commit/b2c2f332a4ad2e63854620af26a00819f885bbdb) gives at least five mixed odd cycles, besides the two internal triangles. Hence H>=19 (including their disjoint pair), again >15. Multiply by 3^(k-2) from the untouched triangles to obtain a strict inequality.
* j=3: if any two of the three selected triangles have nonuniform cross-arcs, apply the preceding six-board bound 17 and the other k-2 disjoint triangles. Otherwise their three pairwise uniform cross relations give a quotient directed triangle (because D meets all three). Every choice of one vertex in each yields a directed triangle, making 27 additional triangles besides the three internal ones. Already H>=1+2*30=61>45. Multiply by the other k-3 triangles to obtain a strict inequality.

Thus the only second-rung equality case is j=1 with strong four-vertex union and all other chosen triangles. Partition T into that four-vertex block, the other k-1 triangles, and every remaining singleton. Product equality holds exactly when there is no odd cycle crossing the partition: OCF writes the product as the weighted count of entirely internal packs; any crossing odd cycle gives a positive extra term. Equivalently no nontrivial SCC crosses this partition, by the named triangle-overlap criterion. Therefore the SCC list is exactly the stated one. Conversely the ordered sum of those blocks attains the second count and admits k disjoint triangles.

## Isomorphism class enumeration at the two rungs
For fixed n>=3k, the minimum rung has binom(n-2k,k) classes: choose the positions of the k identical triangular SCCs among n-2k total components. For n>=3k+1, the second has k binom(n-2k-1,k) classes: choose the positions of the k cyclic components among n-2k-1 total, then choose which one is the four-vertex block. All block types are unique and SCC order is intrinsic. These counts are conditional on the existence of k disjoint triangles; e.g. an unrelated strong core may have Hamilton count 3^k without containing such a pack.

## Exact finite check
All labeled n=3..6 tournaments were enumerated, their actual triangle packing number found (at most two at these sizes), and H computed by terminal-vertex subset DP. For every k up to each board's triangle packing number, 48,434 comparisons verified the stated numerical gap. The all-order proof uses only the six-board local census and the explicit triangle-return construction, not an extrapolation of this check.

## Crosswalk
- [S2 physical low-H tuple obstruction](https://github.com/eliottcassidy2000/each-problem/commit/6c077198661d2919a2c645a66b9099d0bba388db) contains the exact nonuniform two-triangle bank.
- [S3 shortest return path](https://github.com/eliottcassidy2000/each-problem/commit/b2c2f332a4ad2e63854620af26a00819f885bbdb) supplies the mixed path lengths when uniform shores have an external return.
- [S1 Turán/SCC equality](https://github.com/eliottcassidy2000/each-problem/commit/06fbf611f6c6c47a05ad5343ee792693fff3f711) determines actual components once cycles are named.
- [Erdos H25 classification](https://github.com/eliottcassidy2000/each-problem/commit/9810030f89575d3b3df420bb3ff7e03aac08aae9) shows why the triangle-pack premise must be explicit rather than deduced solely from a factored H value.

Status: all-order conditional minimum and exact second distinct rung when enough sites exist. Not unrestricted Hamilton-spectrum or Chan-Pak.
