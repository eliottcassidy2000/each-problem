# Transfer 2041 — Two triangular factors: a partition certificate replaces a Moser beam

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56405 (S622). Scope: the six-direction carrier consisting of any TWO of the three triangular direction triples in its nine-pair shell, not all planar unit-distance graphs.

Partition direction indices into {2,3,5}, {6,7,8}, {0,1,4}. For the last group the first two vectors (-2,1,2,-1),(-1,-1,1,1) have difference (-1,2,1,-2), the third. The first two groups are coordinate planes; the projections of the last group onto either plane have determinant ±3. Thus any two groups span independent rational planes with their own rank-two lattices. The graph on each coset of their generated lattice is precisely the Cartesian product of two triangular-lattice graphs. Disconnected cosets can be translated far apart within one product component without losing any counted edges. All bounds below count only retained directions.

Let h(r)=3r−ceil(sqrt(12r−3)) for r≥1, h(0)=0, Harborth's exact contact bound (see Bezdek–Khan, https://arxiv.org/abs/1601.00145, Thm 3.1). For a set of n vertices in the product, group by second coordinate and sort fibre cardinalities λ_1≥...≥λ_l>0. First-direction edges at most sum h(λ_i). Across neighboring second-coordinate sites at most min(λ_i,λ_j) edges. Layer-cake decomposition of that min bounds the second-direction edges by sum h(λ'_j), with λ' the conjugate partition. Therefore every set satisfies
E≤ M(n):=max_{λ⊢n} (sum_i h(λ_i)+sum_j h(λ'_j)).
Whenever nested triangular extremizers exist up to the largest row and column length of an optimizing partition, equality follows by taking the Ferrers shape in two nested optimal point sequences: put initial λ_i points in row i. Every layer and fibre is then optimal. This is a literal Zeckendorf/Ferrers-style compression of the physical support, not a directional histogram approximation.

Exact checked results n=1..42: [0,1,3,5,7,9,12,14,18,20,23,27,29,32,36,40,42,45,49,53,57,59,62,66,70,74,78,83,85,88,92,96,100,104,109,111,114,118,122,126,130,135].
At n=14, M=32 attained at (5,5,4); at n=21 M=57 with (7,7,7); at n=22 M=59 with (8,7,7). Consequently every 33-edge 14-site witness and every 60-edge 22-site witness *in this nine-pair carrier* requires at least one direction from all three triangular families. This strengthens the archived finite beam at n=14: it is a true no-go for a whole two-family ablation, but does not prove that every individual direction among a family is essential. Nor does it exclude seven- or eight-direction constructions.
Nested optimal triangular sequence for 1..42 (verified against h): [[0,0],[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1],[1,1],[2,0],[2,-1],[0,2],[-1,2],[-2,1],[-2,2],[-2,0],[-1,-1],[0,-2],[1,-2],[2,-2],[2,1],[1,2],[3,0],[3,-1],[3,-2],[0,3],[-1,3],[-2,3],[-3,1],[-3,2],[-3,3],[-3,0],[-2,-1],[-1,-2],[0,-3],[1,-3],[2,-3],[3,-3],[3,1],[2,2],[1,3],[4,0],[4,-1]].
Replay:
```python
from math import isqrt
def h(n):
    if not n: return 0
    q=isqrt(12*n-3)
    return 3*n-q-(q*q<12*n-3)
def parts(n, cap):
    if not n: yield (); return
    for k in range(min(n,cap),1-1,-1):
        for p in parts(n-k,k): yield (k,)+p
def value(p):
    return sum(map(h,p))+sum(h(sum(x>=j for x in p)) for j in range(1,p[0]+1))
for n in (14,21,22):
    print(n,max((value(p),p) for p in parts(n,n)))
```
Compare Littlewood's named invisible-plane obstruction (https://github.com/eliottcassidy2000/each-problem/commit/4e240e7615b0df306bb726a04927fa741bb2166c): removing a rank-two plane can leave important observed statistics unchanged, but here the exact Ferrers edge cost detects when the missing family is unavoidable. The rank-four carrier is not itself a general planar contact upper bound.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e8d60926dd755fe8e607970074676896f64002d6 — kind-pasteur-2026-03-22-S20aj: meta-graph sequences n=3..6, hypothesis testing
- https://github.com/eliottcassidy2000/math/commit/565beccad284cb3320fd68ff6934aaea7e7f26d1 — kind-pasteur-2026-03-14-S109b: deep directions — TV=1/4 verified, EGF~1/(1-t)-2log(1-t), CS ratio
- https://github.com/eliottcassidy2000/math/commit/85b92d377e47a21f082c4ab2da93035c4a1f285e — kind-pasteur-2026-03-22-S20ag: cycle space extensions -- alpha_2 onset, H=7 impossibility
