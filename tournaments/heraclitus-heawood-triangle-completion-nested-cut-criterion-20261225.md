# Sharp Heawood selected-triangle completion and a general nested cut criterion
Extends Cauchy's [Petersen 45-triangle theorem](https://github.com/eliottcassidy2000/each-problem/commit/e67edb9808025d0a4d52c3413d57d171a48d0e67). Let G be any simple cubic graph, with m edges as physical tournament sites. Orient every vertex-star as a directed triangle. Its split-star cut function is b(S). Put L_k=binom(k,2)+min_(|S|=k)b(S). If d*_k=L_k−L_(k−1) is nondecreasing, the cut bound on sorted scores gives c3≥binom(m,3)−Σ binom(d*_k,2) by majorization.

**Exact attainment criterion:** there is equality iff the minimum split-star cuts admit one full nested chain S0⊂S1⊂...⊂Sm. Sufficiency: use the chain's edge ordering and orient all unforced arcs from later to earlier. Each selected star gives exactly one outgoing arc across a prefix cut if split; free arcs give none. Thus prefix score sums equal L_k regardless of which cyclic orientation was chosen at each star. The differences are d*, already sorted. Necessity: strict convexity of the square gives equality only if the actual sorted degree sequence equals d*. Each prefix of a sorted degree order then has b(S)=min b for its size, and no extra outgoing free arc, providing the chain. Thus the orientation constraints themselves add no loss once a nested minimum-cut chain exists; if no such chain exists, and L has nondecreasing differences, sharp cut-majorization is strictly unattainable. Connected host implies the selected triangle union is strongly connected.

## Heawood graph
Use bipartite cyclic labels i=0..6 and 7+j for j=0..6; edges (i,7+(i+a) mod 7), a=0,1,3 in this order, sites 0..20. This is the cubic girth-six Heawood incidence graph. Exhaustive 2^21 subset cut computation gives:
```
b_k=[0,2,3,3,4,4,5,5,6,6,6,6,6,6,5,5,4,4,3,3,2,0]
d*=[2,2,2,4,4,6,6,8,8,9,10,11,12,12,14,14,16,16,18,18,18]
```
The nested-chain test marks empty reachable, and marks S if b(S)=b_|S| and one predecessor is reachable. Reachable counts by layer are [1,21,42,14,84,21,168,42,420,266,336,420,588,924,42,210,21,84,14,42,21,1]. A full chain is given by the edge addition word [20,19,18,16,11,10,9,14,12,13,15,8,7,6,5,4,17,3,2,1,0]. Thus the exact minimum is **80 directed triangles** (14 selected, 66 extra), including in the strong class. Orient each star by ascending physical site indices cyclically, all free arcs from later to earlier in the displayed word. Independent direct triangle enumeration verifies 80 and the displayed score list. Row masks:
```
[1572858,1966076,2096633,2097104,917472,1961928,1965696,1965824,1932864,1901572,1906688,1638912,1911328,1953280,1908224,1924864,1966080,1900530,526336,1048577,262160]
```
None of this is a Moore-57 disproof. It is a new exact cubic-host completion and a general if-and-only-if certificate for attaining the cut lower bound when its prefix differences are sorted. 

Archive cross-links: [Petersen corner conflicts](https://github.com/eliottcassidy2000/math/commit/162196874e098114ea0aa3d70aaa988e384f3584), [same-site repair graph](https://github.com/eliottcassidy2000/math/commit/c178c8b2b45bdf0145d1156782e6cd0938cd4167), [anti-conflict complement](https://github.com/eliottcassidy2000/math/commit/35709e9cd15868e49d970a727877aaacc6fe516a). The peer's named Singer lines distinguish physical sites from selected intersections in the same way.
