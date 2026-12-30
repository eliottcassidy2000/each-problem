# Seven conjugates: exact universal tangent test, including sparse polar supports

Fix a degree-seven field E/Q, a rational projective cubic F with symmetric polarization T and a supplied E-point p with coordinates spanning E. In split coordinates put p_i=σ_i(p), A_ij=T(p_i,p_i,p_j), A_ii=0. Generalize the [quintic tangent test](https://github.com/eliottcassidy2000/proven-conjectures/commit/7184a5ad75e7a427dae09ad1d332a036654c2ad2) to this orbit. There is **no nonvanishing hypothesis on A**.

**Theorem.** The following are equivalent:
1. For every primitive α in E the native map λ ↦ T(p,p,y'_λ(α)) is singular. Here y_λ is the vector of polynomials of degree at most six interpolating λp at α.
2. A is diagonally symmetrizable: there are nonzero w_i with w_i A_ij=w_j A_ji for all i,j.
3. One can rescale p by one element w of E* so that the resulting polar table is symmetric.

In particular, the universal branch is decided by **linear equations**, not by ranging over primitive coordinates. This is not a criterion for existence of *one* exceptional successful α, or for solubility in general.

## Reduction

As in the quintic calculation, interpolation conjugates the split map to M_ij=A_ij/(x_i−x_j), M_ii=0, at x_i=σ_i(α). The primitive elements are Zariski dense in the seven split coordinates: the embedding matrix on a rational basis is invertible and only the rational line has to be excluded. Thus (1) means det M is identically zero. (2) implies this by odd skew symmetry. The equations in (2) are Galois invariant after permutation of the indices. In a rational basis of E write w_i=σ_i(w), equate coefficients in the normal closure, and solve over Q. Indeed the split solution space is defined over Q in basis coordinates (Galois invariance, or uniqueness of row-reduced echelon form), so has a nonzero rational vector if nonzero over the closure. Such w has no zero conjugates. Since scaling multiplies A_ij by w_i²w_j, (2) and (3) agree. These are fixed-degree algebraic operations.

## Necessity and the missing winding test

The transitive Galois action has order divisible by seven, hence contains a seven-cycle. Use its cyclic labeling. **Only the support**, not the weights, is circulant. A mutual step means that both signs occur. Along a mutual edge write r_ij=A_ij/A_ji. A set of disjoint mutual pairs can be removed from an identity det M=0: take the simultaneous double-pole coefficient on their diagonals. Only their transpositions contribute, giving a nonzero factor times the remaining principal determinant. In particular a complementary triple must have equal forward and reverse products.

* Suppose there is a mutual step. Scale labels so it is ±1. No one-way step can coexist with it. After reflection, a one-way step 2 makes the directed triangle 0→2→1→0; a one-way step 3 makes 0→3→6→0. Each lacks a reverse, while the remaining four labels pair by unit steps (3,4;5,6 or 1,2;4,5). Contradiction.
* With all steps mutual the support is empty, C₇, C₇ with its distance-two chords, or complete, up to relabeling. Empty is immediate. Complete follows from all triangle balances. In C₇ the only cycle covers are the two orientations of the circuit. Their cancellation is precisely ∏r_(i,i+1)=1, the condition to propagate w_(i+1)=w_i r_(i,i+1) consistently.
* For two mutual step types, rescale to ±1,±2 (normalize the missing pair to ±3). Every consecutive triangle balances, so a forward two-step has ratio equal to the product along the two unit steps. This alone leaves the winding h=∏r_(i,i+1) free. Remove the mutual pair {0,5}. On the five remaining labels the 2+3 covers cancel by triangle balance (all triangles in this graph are consecutive). The only unoriented Hamilton cycles are 6,1,2,3,4 and 6,1,3,2,4: vertex 6 forces both ends. Oriented as listed both wind once, so each orientation pair contributes a nonzero weight times h−1 divided by its own edge denominator, up to sign. Only the first has the pole x₁=x₂. Hence h=1. This proves (2). For a formal warning, set all forward unit ratios to 2 and forward two-step ratios to 4: every supported triangle balances, but h=128. These rational weights on the split graph illustrate the lost condition; no claim of a field realization is needed.
* With no mutual step and nonempty support, extend the support arbitrarily to an oriented circulant tournament. Each permitted permutation π contributes a nonzero scalar times g_π=∏ᵢ(x_i−x_{π(i)})^(−1); there is at least one, by any single step. In each of the eight tournaments **all** these rational functions are independent. Here is a small reproducible exact certificate. Evaluate x_i=(u+i)^11 modulo 1009. For all eight choices the first as many rows as columns have full rank (24 for ±{1,2,4}, 31 otherwise). This certifies a nonzero rational evaluation minor, hence independence also over the normal closure. Subfamilies inherit it. Consequently det M cannot vanish identically in this case.

```python
from itertools import permutations,product
p=1009
def check(S):
    a=[t for t in permutations(range(7)) if all((j-i)%7 in S for i,j in enumerate(t))]
    piv={}
    for x in range(1,200):
        t=[pow(x+i,11,p) for i in range(7)]
        if len(set(t))<7:continue
        def val(row):
            w=1
            for i,j in enumerate(row):w=w*(t[i]-t[j])%p
            return pow(w,-1,p)
        v=list(map(val,a))
        for i,b in enumerate(v):
            if not b:continue
            if i not in piv:
                piv[i]=[z*pow(b,-1,p)%p for z in v]
                break
            for j in range(i,len(v)):v[j]=(v[j]-b*piv[i][j])%p
        if len(piv)==len(a):break
    print(S,len(a),len(piv),x)
for s in product([1,6],[2,5],[3,4]):check(s)
```

## What passes to the cubic

Whenever the map is singular, use a nonzero **kernel** element λ, not an arbitrary nonzero element. Full span makes the homogenized interpolant a basepoint-free rational normal sextic. Its cubic pullback vanishes twice on the degree-seven orbit, leaving a rational binary quartic (degree 18−14, infinity retained), or vanishes identically. Evaluation in the latter case, or the [reviewed quartic-cycle converter](https://github.com/eliottcassidy2000/proven-conjectures/commit/5fb55302c34ce523eeeec8b905ecc3f1885a920a) in the former, produces a rational projective point by bounded arithmetic. No claim that every marked septimic point supplies a good parameter or that an arbitrary projective witness has the desired affine coordinate.
