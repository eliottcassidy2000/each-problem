# Archive S8: Paley extension uniqueness and full cycle deck

Source [Opus S8](https://github.com/eliottcassidy2000/math/commit/52bf123639ae9c6a9c58fce9c62a5ba9f07f3050). Let P be Paley7 (steps 1,2,4), T=P+x. A self-converse anti-automorphism cannot fix x: its outdegree would equal its indegree in an even-order tournament. Thus it sends x to some v∈P, and T−v is regular because T−x is regular. For every i∈P−v, deg_{T−v}(i)=3+1[i→x]−1[i→v], so x duplicates v's interface to every other vertex. Conversely any such twin extension is self-converse. Use i↦2v−i on the other six vertices and swap x,v. The old Paley reflection reverses arcs, the twin interface makes all new adjacencies correct, and swap reverses the inner edge. Transitivity of Paley translations and swapping twin labels make all 14 extensions one isomorphism class. Hence the archived OQ-A is settled.

Full odd-cycle multiplicities for that unique tournament:
length 3:20; length 5:84; length 7:114.
Disjoint pairs: 31 pairs of triangles, 24 triangle–pentagon pairs. Thus the actual full conflict polynomial is 1+218z+55z², with evaluation 657 at z=2. The archived 76 vertices (20+48+8) counted one cycle per support, not all directed cycles. The 3-cycle-only value is 165=1+40+124. The claimed uniform D_v=54 uses a truncated complement; for actual D_v=sum_{directed triples C∋v} H(T−C) it is 78 at the two twins and 70 at the six others. Double check: sum D=576, equal to 3 sum_C H(T−C)=3(20+2(2·31+24)).

Exact enumeration: for all 128 masks giving x's outneighbors in P, enumerate permutations of all nonempty subsets S. Count paths H[S] if each consecutive arc is legal; count cycles cyc[S] by fixing the least vertex first and checking all arcs including closure. For each unordered disjoint pair of odd supports S,T add cyc[S]cyc[T]. Test anti-automorphism against every permutation of 8 sites. Fourteen masks pass (the affine orbits of decimal masks 11 and 23), and all have H=657 and the full counts above. The two affine orbits become isomorphic by changing the marked Paley deletion. Pseudocode:
```
A[i,j] = ((j-i)%7 in {1,2,4}) for i,j<7
A[7,j] = (mask>>j)&1; A[j,7]=1-A[7,j]
for S in nonempty_subsets(8):
    H[S] = sum(legal consecutive arcs for p in permutations(S))
    cyc[S] = sum(legal cyclic arcs for p in permutations(S)
                 if p[0]==min(S)) if len(S) odd and >=3 else 0
anti = any(all(A[i,j]==A[p[j],p[i]] for i,j) for p in permutations(range(8)))
```
No universal characterization of all equal-weighted tournament decks is asserted; the theorem is for extensions of Paley7. It complements the [marked cycle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117): first retain individual occurrences sharing a support, then impose physical disjointness.
