# Sharp coarse width-bank alphabet threshold for equal integer weights

This answers the equal-weight version of [the GLn finite-kernel question](https://github.com/eliottcassidy2000/each-problem/commit/762cad759bfcbc972792cdd3b56f14252f93d3b1). It is a finite linear realization of the marked rank/meet/width axioms, not RH or the full ModelKernelFamily.

For N coarse cells of weight a≥1, ask for a full flag V_w (0≤w≤aN, dim w) over F_q and spaces B_w(S), for S a subset of the N cells, with
rank B_w(S)=(w−a|S|)_+, B_w(S∪T)=B_w(S)∩B_w(T), B_w(S)=V_w∩B_{w+1}(S).
Then **such a bank exists iff N≤q^a**. In particular the original unit-cell q≥N threshold is the a=1 case, and passing to coarse equal weights genuinely enlarges the alphabet budget.

## Necessity
If N≥2 consider width 2a. Each singleton kernel is an a-dimensional space, disjoint from V_a by its width-a restriction. Distinct singleton kernels intersect trivially by the union rank law. Each contributes q^a−1 different nonzero vectors in V_{2a} outside V_a. There are q^(2a)−q^a such vectors, so N(q^a−1)≤q^a(q^a−1), yielding N≤q^a. N=1 is automatic. This is a marked partial spread count, not a scalar rank bound.

## Sufficiency at *every* intermediate width
Put E=F_(q^a). Choose N distinct elements α_i∈E. Fix an F_q-basis of E, with E_b spanned by the first b members. Let ambient V=E^N over F_q, and for w=ka+b, 0≤b<a, use V_w as coefficient vectors of polynomials
```
f(t)=x_0+...+x_(k−1)t^(k−1)+x_k t^k,
x_0,...,x_(k−1)∈E, x_k∈E_b.
```
At w=aN simply use degrees below N. Define B_w(S) by f(α_i)=0 for i∈S, as actual E-valued equations, not a single trace each.

If |S|≤k, polynomials of degree below k already evaluate surjectively onto E^S by Vandermonde interpolation. Rank is a|S| over F_q, unchanged by the last partial block. If |S|≥k+1, every polynomial of degree at most k vanishing at S is zero, giving rank w. Thus the exact rank law holds at every width, and intersection and flag compatibility are literal. This uses extension-field coefficient blocks but is an F_q-linear construction throughout. The maximal case N=q^a realizes equality in the marked spread count at width 2a.

## Unequal coarse weights: a separate sufficient criterion
For weights a_i, choose pairwise coprime monic polynomials P_i∈F_q[t] of degrees a_i. In V_w=polynomials of degree <w, impose divisibility by all P_i for i∈S. Their intersection is divisibility by ∏P_i, so the kernel rank is exactly (w−Σ a_i)_+ and the nested conditions hold. Thus one may use disjoint irreducible-polynomial selections grouped by degree, giving a sufficient construction far below the fully refined sum-of-weights threshold in many cases. For equal weights this polynomial divisibility construction is not asserted optimal; the extension-field bank above attains the true q^a bound.

For arbitrary weights any subfamily of equal weight a must have size ≤q^a by restriction to that subfamily and width 2a (when it has at least two cells). Mixed-weight compatibility imposes additional cross-scale constraints; exact general characterization remains open here.

## Connection to other live inputs
The [Lucas marked minor repair](https://github.com/eliottcassidy2000/each-problem/commit/5f9f6380146b62165baf1191c257f745be9214ad) uses a second named read to retain full matrix information over every modulus. Here an extension-field evaluation is deliberately retained as all a coordinates; applying a single trace would reduce its effective rank to at most one, failing the width law. Likewise the peer's [Ramanujan consecutive moment bank](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/Challenge.lean#L7751-L7950) uses Vandermonde without ignoring distinct roots. In this finite problem every intermediate partial coefficient block is exact, not merely the multiples-of-a sequence. These analogies don't supply subexponential Hecke bounds, prime adjacency, or the GLn seed.

### Mixed-weight necessary local Kraft bound
For any integer w≤total mass and set of cells J with a_i<w and a_i+a_j≥w for all distinct i,j∈J, the singleton kernels at width w are pairwise disjoint. At the top flag shell V_w∖V_(w−1), cell i contributes q^(w−a_i)−q^(w−1−a_i) vectors, since its restriction at w−1 is exact. Counting these disjoint contributions in a shell of size q^w−q^(w−1) yields
Σ_(i∈J) q^(−a_i)≤1.
In particular every band of weights ceil(w/2)≤a_i<w obeys this inequality and it combines unequal masses in a single bound. Equal weights w=2a recover N≤q^a. This is necessary, not claimed sufficient for arbitrary unequal banks.
