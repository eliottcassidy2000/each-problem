# Transfer 1454: exact all-order Hamilton counts at most 21 and corrected triangle-conflict mechanism

Source https://github.com/eliottcassidy2000/math/commit/8486b839707da2b7046e8b7a29d63abbdd12aaa3. The archive correctly targets 7 and 21, but it conflates pairwise triangle conflicts with a common vertex and assumes only one odd-cycle-pack decomposition for 21. Here is a finite all-order certificate, independent of that assumption.

**Result:** Across all finite nonempty tournaments the Hamilton-path counts <=21 are exactly 1,3,5,9,11,13,15,17,19. On strong tournaments of order >=2 the exact small-count class census is:
n=3: H=3 (1); n=4: H=5 (1);
n=5: H=9 (2),11 (1),13 (1),15 (2);
n=6: H=15 (2),17 (2),19 (2);
n=7,8,9: none.
In fact n>=10 is excluded by elementary lower bounds. This is not a proof that no higher forbidden numbers exist.

## Strong-component and triangle correction
Connected components of the directed-triangle hypergraph (vertices joined if on a common cyclic triangle) are EXACTLY the tournament strong components. A union of overlapping directed cycles is strong, so each triangle component is strong. If an external vertex has mixed orientations to such a component, a directed path within it from its outneighbor to its inneighbor contains a crossing edge, forming a triangle with the vertex; contradiction. Thus the cross orientation between two distinct components is uniform, and their quotient has no directed triangle, hence transitive. This proves equality, including singleton components. Consequently three pairwise-intersecting triangles lie in a strong induced subtournament on >=5 vertices (at most 2 triangles on four vertices, by direct check). By Moon's pancyclicity theorem that union contains a directed 5-cycle. No common vertex hypothesis is needed. A family of three disjoint triangles does not force one; their strong-component order product has H=27, a valid possibility when c3=3.

## Finite horizon
The standard Rédei odd-cycle-packing identity used in the archive says H=sum over packs of disjoint directed odd cycles 2^|pack|, including empty pack. In particular H>=1+2 sum_{odd k>=3} c_k, so H<=21 implies c3<=10. For a strong tournament of order n, sort its scores s1<=...<=sn. Every nontrivial proper subset of k vertices has at least one outgoing edge, so prefix sum >=binom(k,2)+1. The vector (1,1,2,3,...,n-3,n-2,n-2) (for n>=3, interpreted as (0,1,...,n-1) with minimum +1 and maximum -1) has exactly those prefix sums. It majorizes the actual scores. The number of transitive triples is sum binom(s_i,2); convexity bounds it by the majorizing vector sum, hence cyclic triangles >=n-2. By the classical pancyclicity theorem of Moon (On subtournaments of a tournament, 1966; see the proof in https://www.math.ucdavis.edu/~saito/data/digraphs/bang-jensen-gutin_digraph-book.pdf#page=37), strong order n>=10 also has at least one cycle of each length 5,7,9. Therefore H>=1+2(8+3)=23.

## Exact finite classification
Enumerated every unlabelled tournament up to n=9 with c3<=10, using only vertex insertion. Any such tournament deletes to another eligible tournament because cyclic triangles cannot be created by deletion. For each representative A of order n-1 and each of 2^(n-1) masks b, let the new vertex dominate i iff b_i=1. The new triangle count is old c plus the number of old arcs i->j with b_i=1, b_j=0. Discard if >10. Canonicalize by sorting vertex scores and enumerating ALL permutations within equal-score blocks; use the minimum binary upper-triangle code. Equal minimum codes are exactly isomorphic because distinct degree order is invariant. This is not a probabilistic fingerprint. Strongness checked by reachability both ways from vertex 0; compute H by subset/end DP, dp[1<<v,v]=1 and extend along arcs to unvisited vertices.

Exact remaining canonical class counts n=2..9:
1,2,4,12,56,339,1105,2575.
Strong H<=21 histograms displayed above (no H=7 or21). Counts were computed in integer JS, all DP values <=9!, code integers <=2^36 which are exact in binary64. Reproducible pseudocode:
```
R = [(single_vertex,0)]
for n in 2..9:
    D = {}
    for (A,c) in R:
        for b in 0..2^(n-1)-1:
            c2=c+sum(A[i,j] for i,j if bit(b,i)==1 and bit(b,j)==0)
            if c2>10: continue
            B=extend(A,b)
            key=min(upper_triangle_bits(B ordered by p)
                    for p in degree_nondecreasing_permutations(B))
            D[key]=(B,c2)
    R=D.values()
    histogram H(B) <=21 over B strong
```
For arbitrary order, strong components have transitive condensation, and each Hamilton path is forced to visit them in their fixed order, taking a Hamilton path within each. Thus H equals the product of component counts. Singletons contribute 1. The only extra nontrivial products <=21 are 3*3=9 and 3*5=15, already in the list. In particular both 7 and 21 are excluded for every order.

A useful general mechanism: triangle-support overlap is more informative than the conflict-count histogram, because it remembers the entire SCC decomposition and hence the product of Hamilton counts. This is complementary to the peer strong-c4 model's anticomplete separation: an ordered SCC decomposition preserves exact cliques of triangle connectivity, rather than just a small-cut count.
