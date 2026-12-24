# Exact link homology, multipartite projective wedges, and sharp seven-vertex cross-carrier alias

Source: [S210 projective-cycle carrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/projective-cycle-carrier/PROOF.md) and [cross-carrier boundary](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session210/cross-carrier-boundary/PROOF.md). Write K for the simplicial complex of disjoint directed odd cycles, X for its signed octahedralization, Q=X/(global antipodal). Recall f_{r−1}(Q)=2^{r−1}c_r, and H(T)=I_K(2) by the inherited odd-cycle collection theorem. This continuation retains the entire link complex, not merely its face polynomial.

## 1. All-order odd-primary homology

For a finite simplicial complex K, including the empty face, and nonempty X, there are direct-sum isomorphisms of reduced homology groups

    H~_i(X;Z) ≅ ⊕_{S∈K} H~_{i−|S|}(link_K S;Z),
    H~_i(Q;R) ≅ ⊕_{S∈K, |S| even} H~_{i−|S|}(link_K S;R),

where R is any commutative coefficient ring with 2 invertible. The complex {empty face} has augmented homology R in degree −1, not zero. Thus the second formula holds for Q, for every odd finite field and for Z localized at any odd prime. It specifies torsion as well as ranks at odd primes, and does not assert that the 2-primary part is split.

Proof: orient each signed simplex by the underlying vertex order. Its augmented chain group over a fixed face F is the tensor of rank-two sign modules, each with augmentation e+→1,e−→1. Over Z use the unimodular basis u=e+, v=e−−e+. Then ε(u)=1, ε(v)=0. Group tensor basis elements by the subset S of vertices using v. The boundary deletes only u vertices; the allowed remaining subsets are exactly link_K S, with degree shift |S|. The sign on deletion differs from link orientation by the number of S elements preceding the deleted vertex, eliminated by multiplying each basis vector by the shuffle sign that orders S before the remaining elements. This is an integral chain direct sum and proves the first formula.

After inverting 2, choose instead u=(e++e−)/2, v=e+−e−. The determinant of the basis change is a unit, and each summand now has antipodal eigenvalue (−1)^|S|. The augmented cellular chain complex of Q identifies with the invariant subcomplex of X: each nonempty quotient cell lifts to the half-sum of its two signed cells, while the augmented empty cell is unchanged. Its boundary respects this pairing, including the degree-zero augmentation. Only even S survive. This proves the second formula by chain isomorphism, not by a dimension heuristic. Direct rank tests over F3 on 700 random flag complexes with up to seven vertices agreed, including empty links. These controls are not the proof.

## 2. Full integral homotopy type for collision-only SCC factors

Suppose T is an ordinal join of r nonacyclic factors in each of which all odd cycles intersect pairwise (packing number one), with optional acyclic padding. Let c_j be the count of odd cycles in factor j, H_j=1+2c_j, r≥1. In particular every cyclic SCC of size 3,4,5 qualifies (not necessarily every larger SCC). Then K is the join D_{c1}*...*D_{cr} of discrete vertex sets with those sizes. The exact homotopy type is

    Q ≃ RP^{r−1} ∨ wedge^{(∏_j(2c_j−1)−1)/2} S^{r−1}
      = RP^{r−1} ∨ wedge^{(∏_j(H_j−2)−1)/2} S^{r−1}.

For r=1 interpret wedge of S0 as extra isolated points. For r≥2, begin with one vertex in each part: Q=RP^{r−1}. Add one cycle vertex to a part already nonempty. Its link in K is the join of the other parts, and independently of the old vertices in its own part, the new projective carrier is obtained by attaching a cone on the signed octahedralization of that link, along the map to the old Q. This is exactly the cone attachment in the source, since one can make the new cycle's sign positive and the boundary then identifies simultaneous reversal. The attaching map is nullhomotopic: any old vertex in the same part already supplies an entire cone on the same link via the identical attaching map. Thus the new carrier is homotopy equivalent to the old Q wedge the suspension of that signed link. This link is the join of r−1 discrete nonempty sets of sizes 2c_i; iterated join of discrete sets is a wedge of ∏_{i≠j}(2c_i−1) spheres of dimension r−2 (follows by simple cone attachments, or by join-suspension of based finite discrete spaces). Therefore all additions wedge spheres only in top dimension. The total count telescopes: increasing c_j by one increases the product ∏(2c_i−1) by 2∏_{i≠j}(2c_i−1). Starts at product1. This gives the asserted number including r=2, where the suspended finite set yields circles.

All integral homology and homotopy type in this family are now determined: projective-space homology plus free top-dimensional spheres. The source's one S4 center has c=2, others c=1, giving exactly one top sphere. For r cyclic C5's, each H_j=15, carrier has H=15^r but (13^r−1)/2 extra spheres. More generally a single H=15 cyclic block among arbitrary triangle factors creates six extra spheres in top dimension. This is a structural role for 13 vs 15 (H−2), not a claim that every H=15^r carrier has that topology. Acyclic padding and SCC order remain invisible. The stronger general cone lemma for arbitrary K with X_K nonempty is Q_{K*D_m}≃Q_{K*D_1}∨(m−1)ΣX_K; the first summand is the mapping cone of X_K→Q_K, not generally a projective space.

## 3. Sharp joint alias at order seven: even the complete graded polynomial and gate bank fail

The two labelled seven-vertex masks below use bit 1 to mean lower label beats higher, lex unordered-pair indexing (the complement of S210's stated bit convention; explicitly fixed here). Each has

- 12 directed triangles, 27 directed 5-cycles and 11 directed 7-cycles;
- eight unordered disjoint cycle pairs, necessarily triangle/triangle, no triples;
- hence the identical complete size- AND length-refined packing polynomial 1+12u3+27u5+11u7+8u3², I(z)=1+50z+8z²;
- H=133, 66 projective cells (50 vertices and 16 edges);
- identical adjacent-forward histogram (133,564,1107,1432,1107,564,133). By the S210 invertible transforms, all nested gate counts, ordered path-cover polynomial and dimension-aggregated face/sink polynomial agree.

Nevertheless the disjointness complex has different components: mask 1562716 has a seven-cycle plus an isolated edge plus 41 isolated vertices, while mask 405802 has a length-eight path plus 41 isolated vertices. (Odd cycle vertices on equal supports are distinct when their cyclic words differ; only triangles can be incident to a disjointness edge here, so the displayed triangle-support labels are unique.) In Q double each graph edge, keeping its vertices. Thus mask 1562716 has (b0,b1)=(43,9), and mask 405802 has (42,8). Homology differs integrally and in every field. This is stronger than the original S210 same-gate counterexample that compared different packing polynomials.

Minimal order seven: below six no disjoint cycles; at six any disjoint pair must be complementary triangles. Each triangle can be incident to at most one edge because a fixed 3-set gives at most one cyclic triangle. Hence K is a matching and isolated vertices, Q is a disjoint union of circles and points, completely determined by the packing polynomial. The exhibited seven-vertex pair proves sharpness even for the joint observer. It shows the link register captures information not in all three graded counts. It is not a new Chan–Pak count.

### Standalone exact witness verifier (Python)

```python
from itertools import combinations, permutations
from collections import Counter
n=7
pairs=list(combinations(range(n),2))
def audit(mask):
    A=[[False]*n for _ in range(n)]
    for k,(i,j) in enumerate(pairs):
        A[i][j]=bool(mask>>k&1)
        A[j][i]=not A[i][j]
    C=[]
    for k in (3,5,7):
        for S in combinations(range(n),k):
            for tail in permutations(S[1:]):
                p=(S[0],)+tail
                if all(A[p[i]][p[(i+1)%k]] for i in range(k)):
                    C.append((k,sum(1<<v for v in p)))
    E=[(i,j) for i,j in combinations(range(len(C)),2) if not C[i][1]&C[j][1]]
    adj=[[] for _ in C]
    for i,j in E:
        adj[i].append(j);adj[j].append(i)
    seen=set();parts=[]
    for i in range(len(C)):
        if i in seen:continue
        Q=[i];seen.add(i)
        for j in Q:
            for k in adj[j]:
                if k not in seen:seen.add(k);Q.append(k)
        parts.append((len(Q),sum(len(adj[j]) for j in Q)//2))
    f=Counter(sum(A[i][j] for i,j in zip(p,p[1:])) for p in permutations(range(n)))
    assert Counter(k for k,s in C)=={3:12,5:27,7:11}
    assert len(E)==8 and [f[i] for i in range(n)]==[133,564,1107,1432,1107,564,133]
    return Counter(parts),(len(parts),2*len(E)-len(C)+len(parts))
assert audit(1562716)==(Counter({(1,0):41,(7,7):1,(2,1):1}),(43,9))
assert audit(405802)==(Counter({(1,0):41,(9,8):1}),(42,8))
```

## Historical and current connections

[March22 S20bv](https://github.com/eliottcassidy2000/math/commit/5739227635e184a649b6168e5eb08ce55bb7ebd0) explicitly distinguishes edge orbits from distinct quotient neighbors: here the projective quotient keeps two physical edges for every disjointness edge, not merely an adjacency bit. [July2 S37](https://github.com/eliottcassidy2000/math/commit/9824672df93b913436a1dc05bc86ccaaa69c728f) separates certificate geometry from arithmetic box parameters: our chain decomposition similarly separates face-local sign choice from link topology. [July13 S294](https://github.com/eliottcassidy2000/math/commit/3cac2e27d8546e3addabc0e8f34caf834cf30562) studies loss of pairwise decorrelation under window restriction: even the exact number of compatible pairs does not remember their component wiring. No LRC theorem is assumed.

The active return-seam H3 discussion has independently demonstrated that even two endpoint marginals can erase a signed checkerboard. The current carrier result is a different homology theory (ordinary cellular homology of a packing complex), but the same methodological distinction is literal: full refined packing counts, gate data, and all local artifact counts fail to detect the actual links of cycles. Keeping those links is sufficient for odd-primary homology, and the explicit multipartite theorem covers a substantial integral special case. No identification with directed path homology or full absolute shtuka is claimed.