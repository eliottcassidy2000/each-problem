# Opus Nov 8 S86: the exact second base block from a unique disjoint odd-cycle pair

The [archived packing-base theorem](https://github.com/eliottcassidy2000/math/commit/9d3191377ce0fe9a0361fc92ced259755e2397e5) classifies the first block via A={alpha1(T): alpha2(T)=0}. Here alpha_k counts unordered packs of k vertex-disjoint directed odd cycles (actual cycles, not distinct supports), and H_b(T)=sum alpha_k b^k for integer b≥2. We extend to the **entire second block** using an all-order classification of B={alpha1(T): alpha2(T)=1}.

The exact spectrum is

    B = {2,6,9,11,12,13,14,16,19,20,26,47}
        union {9·2^j+2, 18·2^j+1, 27·2^j−1 : j≥0}.

The finite exceptional part comes from two triangles with zero or one intermediate vertex; the three rays are the all-order structural part. Consequence: for every b≥2 and 0≤m≤2b,

    1+bm belongs to Spec_b iff m∈A or (m−b)∈B.

Here negative arguments and 0 are absent from B. This determines the second block as an explicit union of the inherited intercyclic spectrum and a logarithmically sparse shifted set; it is not a proof of overall ternary or binary completeness.

## 1. Structural reduction

Suppose exactly one unordered pair of vertex-disjoint odd cycles occurs. Both cycles must be triangles C,D: any longer directed cycle in a tournament contains a directed triangle, and replacing it by that subtriangle would give another disjoint pair. Every triangle other than C,D must meet both, because otherwise it would provide another pair with the disjoint one.

Every vertex outside C∪D is uniform in its orientation to C and to D. If a vertex has mixed incidence with a cyclic triangle, one of the cyclic edges with opposite incidence signs forms a new triangle with that vertex, contradicting uniqueness of the pair. The outside tournament W is transitive: a triangle wholly outside would also give another pair. Order W increasingly. The vertices that dominate C form an initial segment, because if an earlier w beats a later w' but C beats w and loses to w', the triple (c,w,w') is a new triangle disjoint D. The same applies to D.

Thus C and D occupy two cut positions in the same transitive outside word. Delete the outside prefix before both and suffix after both; these are singleton SCCs, contributing no cycles. After exchanging names if necessary, the residual form is

    C -> TT_t -> D,

with arbitrary 3×3 cross orientation between C,D and both cyclic triangles fixed. The label t is the distance between their two cuts, not an arbitrary vertex-insertion parameter.

For t≥2, the reversed cross arcs D→C cannot contain a two-edge matching: combined with two distinct middle vertices the two arcs would give two disjoint triangles, different from C,D. All such reversed arcs therefore form a star (or are absent), because in a bipartite graph pairwise intersecting edges have a common endpoint. Conversely if these reverse arcs form a star, every cross-cycle uses the same star center, and any such cycle meets both C and D, so no other disjoint pair appears. With no reversed cross arc the only odd cycles are C and D. This proves a complete all-order description except the finite t=0,1 interfaces, for which a full 512-chart enumeration per interface is sufficient.

## 2. Count the rays and finite seams

Let s=1,2,3 be the nonzero number of reversed cross arcs in a star. Up to cyclic rotations and converse there is only one star of each size. The six-site base t=0 has respectively 6,9,11 odd cycles (direct finite enumeration below). For each reversed arc, an odd cycle using at least one middle vertex traverses C (a directed internal path of length i∈{0,1,2}), a nonempty selected subset of the t transitive vertices, and D (path length j∈{0,1,2}), then closes across that reversed edge. Because all backward arcs share a vertex, no cycle can traverse two of them. For each endpoint there is exactly one directed internal path of each possible length. The cycle length is i+j+2+number of selected middle vertices; its parity is odd precisely when i+j+number selected is odd.

Five of the nine (i,j) pairs have even sum, four odd. For t≥1 there are 2^(t−1) subsets of each parity; the empty subset is disallowed in the four even-subset cases. This adds 9·2^(t−1)−4 cycles per reversed arc. Hence the three families have alpha1

    s=1: 9·2^(t−1)+2,
    s=2: 18·2^(t−1)+1,
    s=3: 27·2^(t−1)−1.

The finite t=0,1 seams give alpha1 sets

    t=0: {2,6,9,11,12,13,14,16,19,20},
    t=1: {2,11,19,26,47}.

Combining with the rays proves the stated B spectrum (the star families at t=1 are already valid, though the finite t=1 seam has an additional nonstar 47). No omitted size can contribute, by the structural reduction.

## 3. Exact carry and rescue consequences

For m=(H_b−1)/b≤2b, a third packing or higher would force alpha1≥3 and alpha2≥3, hence m≥3+3b+b²>2b; two or more disjoint pairs would also force a positive alpha1, making m>2b. Therefore the only possible cases are alpha2=0 (m∈A) or alpha2=1 (alpha1=m−b∈B). Conversely every listed pair/first-layer count is physically attained. This proves the second-block law uniformly in b, including m=b and m=2b.

In particular if m≥4 is a hole of A, its largest rescuing base is exactly b=m−2: C3=>C3 gives alpha1=2,alpha2=1. No b>m−2 can rescue it because a carry with alpha2≥1 requires alpha1≥2, while no-carry is excluded. If m≥12 is a hole, the **second-largest** rescuing base is exactly m−6: this is in the second block and 6∈B, whereas 3,4,5∉B. The entire rescue set in bases b≥m/2 is exactly {m−d : d∈B, 2≤d≤m/2}. It has O(log m) elements. Thus base variation has a rigid early-rescue staircase rather than an unconstrained interpolation.

As an example the archived 10-hole's maximum rescuing base 8 is the two-triangle product, and the other rescue base 4 lies outside the certified upper half; the second-block theorem agrees without claiming the lower-base part.

## 4. Exact finite table replay

For each t=0,1,2 enumerate all 512 cross masks on the two fixed triangles and the middle chain. Enumerate actual directed odd cycles by their least vertex as unique starting point, preserving distinct cycles on the same support; count their unordered disjoint pairs. The t=2 control gives {2,20,37,53}, matching the star formula. Code:

```python
from itertools import combinations
def board(t,mask):
    n=6+t; A=[set() for _ in range(n)]
    for i in range(3):
        A[i].add((i+1)%3)
        A[t+3+i].add(t+3+(i+1)%3)
    for w in range(3,3+t):
        for i in range(3):A[i].add(w)
        A[w].update(range(w+1,n))
    for i in range(3):
        for j in range(3):
            d=3+t+j
            if mask>>(3*i+j)&1:A[d].add(i)
            else:A[i].add(d)
    return A
def read(A):
    n=len(A); C=[]
    def go(s,p,S):
        if len(p)>=3 and len(p)%2 and s in A[p[-1]]:C.append(S)
        for v in A[p[-1]]:
            if v>s and not (S>>v&1):go(s,p+[v],S|(1<<v))
    for s in range(n):go(s,[s],1<<s)
    return len(C),sum(not(a&b) for a,b in combinations(C,2))
assert [sorted({a for m in range(512) for a,b in [read(board(t,m))] if b==1})
        for t in range(3)]==[[2,6,9,11,12,13,14,16,19,20],[2,11,19,26,47],[2,20,37,53]]
assert [read(board(0,(1<<s)-1)) for s in (1,2,3)]==[(6,1),(9,1),(11,1)]
```

This is 1,536 complete named charts plus three base controls, not a census over a bound on arbitrary tournament order. The omitted-order proof is Section 1, independent of those checks.

## Historical bridges

- [S92k OCF and circle-method lens](https://github.com/eliottcassidy2000/math/commit/884df373076afad8977d902e5b966fa86cdf7700): separate actual packing coefficients before evaluating fugacity; our second layer has an exact combinatorial description, not a transfer of analytic prime bounds.
- [S83 compactness and witness-floor ledger](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50762): a finite proof boundary and the unresolved all-order case are different. Here the two finite seams are complete because the all-order star reduction is proved.
- [S61g toral nullcone / domination split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2622-from-death-star-2026-07-20-death-star-s61g-gmc2-is-com.md): the one-sided transfer and remaining analytic assumption must be separated; here the finite table is paired with an elementary exact all-length formula.
- [S222 diagonal strip](https://github.com/eliottcassidy2000/each-problem/commit/c34fc7a32b2df40f66851db0dfb739ef0f9e740d): both strip formulas require the actual crossing incidence. The unique-pair condition reduces matching number to one, giving the three dyadic rays.
