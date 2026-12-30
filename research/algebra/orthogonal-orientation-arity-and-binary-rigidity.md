# How many group elements recover the lost orthogonal orientation?

**Scope.** Finite abelian source A, complex SO(2m), characteristic zero. We count simultaneously observed elements, NOT the degree of a multilinear polarization. This extends the [two-generator census, §3](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/papers/47_con_ron_31bit_99gb_crown_jewels_tannakian_and_exceptional_langlands/main.tex#L182-L206) and the [finite wire calculation](https://github.com/ProjectDXAI/math/blob/897e3a53fd001b332306ad39259065e3571e6c1a/lean_bundle/gln_rh_cone_and_arena_capacity/SO6PointwiseVsGlobalConjugacyObstruction.lean). For the general odd invariant and elementwise obstruction see [Weidner, Proposition 4.4](https://arxiv.org/pdf/1809.03644#page=14).

**Theorem.** Suppose two homomorphisms agree in standard trace on every group element, but are not simultaneously SO-conjugate. The least size of a tuple on which they cease to be SO-conjugate is at most floor(log₂(m+1)), sharply for every m. At the first possible size m=2^r−1 for arity r≥2, the obstruction has exactly one shape: the squares of the m character-pair labels are all the nontrivial elements of a rank-r binary character subgroup, once each.

## The tuple test

Equal characters give linear equivalence. For an orthogonal action of a finite abelian group, distinct character spaces pair only with their inverses. A self-inverse character has a nondegenerate symmetric space, so one can reflect in a nonisotropic line. Otherwise the spaces are hyperbolic pairs. This decomposition gives orthogonal equivalence by choosing dual bases and isometric bases for the self-inverse spaces. An odd-determinant orthogonal intertwiner can be corrected to determinant +1 exactly when there is a self-inverse character: without one, every isometry centralizing the action has paired blocks B and B^{-T} and determinant +1.

So a split pair has m labels χ_i up to inversion and repetition, no χ_i² trivial, and the same odd intertwiner on every restriction. A tuple separates iff for each i some g in the tuple has χ_i²(g)≠1. Equivalently, for standard orthogonal coordinates put
`P(t)=Pf(Σ_j t_j (ρ(g_j)−ρ(g_j)^T))`.
One fixed change of basis by congruence reduces this polynomial, up to a nonzero scalar, to the product over i of Σ_j t_j(χ_i(g_j)−χ_i(g_j)^{-1}). It is nonzero precisely on separating tuples and changes sign on the odd twist. This argument allows repeated eigenspaces after restriction.

## Threshold and rigidity

If k labels remain uncovered, a uniform g leaves at most k/2 on average since every kernel has index at least two. For k>0 the identity misses every label, so some g leaves strictly fewer than k/2. Inductively, needing r elements costs at least 2^r−1 labels: after *any* first choice, at least 2^(r−1)−1 must remain. Conversely take A=(Z/4)^r, use one order-four lift per nonzero binary linear form and twist one plane by reflection. Separating is exactly spanning the binary quotient. Duplicate labels to reach any larger m.

For equality let ψ_i=χ_i², m=2^r−1, and
`F(g)=2 Σ_i 1[ψ_i(g)=1]−(m−1)`.
The first-choice lower bound makes F nonnegative. Its mean is at most one. If all ψ_i have order ≥3 then its mean is at most 1−m/3≤0, impossible since F(1)=m+1. Hence one ψ_i has order two. The corresponding normalized Fourier coefficient of F is ≥1: expand each kernel indicator as the average of powers of its character, with no negative contribution away from frequency zero. By nonnegativity this coefficient is ≤mean F. Consequently the mean equals one and *all* ψ_i have order two. Every nonzero occurring Fourier coefficient is one, with no repeated labels. Equality in the mean bound forces F to vanish outside the common kernel. There it equals m+1, so the characters span rank r and exhaust the nonzero members. This proves necessity as well as sufficiency.

## Exact census

Write a=dim_F₂ Â[2] and b=dim_F₂ (2Â)[2] in additive character notation. Each rank-r subspace of (2Â)[2] gives (2^(a−1))^m choices of lifts up to inversion, since squaring has kernel size 2^a. Multiply by the binary Gaussian binomial [b choose r]₂. This counts *unordered pairs* of exceptional SO-classes in a single O-class per choice, with source elements named. For toral homomorphisms from (Z/N)^2 to SO₆ the global minus pointwise orbit count is therefore exactly **8 if 4 divides N, otherwise 0**, not just at levels 4 and 8. Indeed every nontrivial split invisible on singletons must be the r=2 case, and all such pairs are toral. A uniformly chosen ordered r-tuple separates an extremal pair with probability ∏_{j=1}^r(1−2^(−j)).

For the standard rotation labels a,b,a+b the two basis elements give ±8xy(x+y); 96 of 256 ordered pairs separate. The multilinear three-slot coefficient on the same group instead has 384 values of +16 and 384 of −16 among 4096. In rank three the extremal target is SO₁₄. A pair misses a Fano point, whereas 168 of 512 binary triples separate. This does not assert a failure for G₂.

**Small replay (Python 3).** The masks count missed elements and combinations with replacement count orthogonal orbits without labeling their planes.

```python
from itertools import product, combinations_with_replacement
for n in range(2,13):
    G=list(product(range(n),repeat=2))
    chars=[(a,b) for a,b in G if (a,b)<(-a%n,-b%n)]
    masks=[sum(1<<i for i,(x,y) in enumerate(G) if 2*(a*x+b*y)%n==0)
           for a,b in chars]
    t=sum((a|b|c)==(1<<len(G))-1 for a,b,c in combinations_with_replacement(masks,3))
    assert t==8*(n%4==0)
```
