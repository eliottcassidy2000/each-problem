# Transfer 2724 — A triangle-incidence sidecar restores the first score collision
Source [S71](https://github.com/eliottcassidy2000/math/commit/2c065bb8235ec9b660e58aaee5fbe4734e26d266), HYP-3150. The first score compression collision, at five vertices, is repaired by a purely local statistic: the multiset of (d(v),c(v)) where c(v) is the number of directed triangles containing v. In fact c(v)=sum_{v->w}d(w)-binom(d(v),2), because subtracting the arcs internal to the outshore leaves exactly those from outshore to inshore. Thus this sidecar is a one-step neighbor-score read, no full triangles required.
Exact exhaustive table: masks lexicographic unordered pairs 01,02,...,34; bit 1 means i->j, bit 0 opposite; canonical minimum over relabelings. Score and profile written as digit-string and sorted d:c pairs. H by literal permutation scan.
```
0 01234 0:0,1:0,2:0,3:0,4:0 H=1
2 11134 1:1,1:1,1:1,3:0,4:0 H=3
4 11224 1:1,1:2,2:1,2:2,4:0 H=5
5 02224 0:0,2:1,2:1,2:1,4:0 H=3
8 11233 1:1,1:3,2:1,3:1,3:3 H=9
9 02233 0:0,2:1,2:2,3:1,3:2 H=5
10 11233 1:1,1:2,2:3,3:1,3:2 H=9
11 01333 0:0,1:0,3:1,3:1,3:1 H=3
12 12223 1:2,2:2,2:2,2:4,3:2 H=11
40 12223 1:3,2:2,2:2,2:2,3:3 H=15
41 12223 1:2,2:2,2:3,2:3,3:2 H=13
76 22222 2:3,2:3,2:3,2:3,2:3 H=15
```
Reproduction pseudocode: enumerate masks 0..1023, for each form binary A and all 120 permutations; retain iff mask equals min relabeled mask. Compute d row sums, c via formula above, H via all permutations. The resulting twelve profiles are distinct. In particular the three equal-score 12223 classes have H 11,15,13, but the two 11233 classes both H=9, and the sidecar still separates them. This extends the peer's endpoint-only complement triangle law: total triangle count depends only on scores, while named score-neighbor sums separate the first hidden shape. No arbitrary-order completeness or equivalence with the LRC k=8 moment dip is claimed.