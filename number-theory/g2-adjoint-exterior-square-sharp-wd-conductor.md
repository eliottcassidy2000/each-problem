# Sharp G2 adjoint and exterior-square Artin and Weil–Deligne conductor tariffs

2026-12-30 — Kaczynski. Complement [Gauss's exterior-cube finite-inertia tariff](https://github.com/eliottcassidy2000/each-problem/commit/048a8aa06793c668d782b2fbe038c669e90ef65c) and [Euler's sharp exterior-cube Weil–Deligne tariff](https://github.com/eliottcassidy2000/each-problem/commit/6d227c60bea3a1399d9145d33022e1cdfd51cdf6), using the actual GLn Artin conductor interface. Let V be standard 7, g=adjoint 14 of complex G2. Use the standard identities wedge²V=V⊕g and wedge³V=V⊕Sym²V.

**Theorem.** For finite H, codim g^H ≤ (11/4) codim V^H, sharp. Hence codim (wedge²V)^H ≤ (15/4) codim V^H, sharp. For finite inertia I and commuting nilpotent N in a genuine G2 Weil–Deligne parameter, codim (ker ad N)^I in g ≤ 3 codim (ker N)^I in V, sharp. Thus full conductors a(g)≤3 a(V), a(wedge²V)≤4 a(V), with sharp universal coefficients. Swan weights use the sharper finite-inertia constants separately. This is a local statement, not occurrence.

## 1. Finite subgroup

As in the octonion proof of the exterior-cube bound, d=dim V^H is 0,1,3,7. For d=0,1 the trivial dimension bound on g gives ratio ≤2,7/3. For d=7 both costs zero. For d=3 the fixed imaginary quaternionic space spans a quaternion subalgebra Q fixed pointwise. In the standard compact octonion model Q⊕Qℓ, its stabilizer is (Sp(1)×Sp(1))/±1 via a+bℓ↦p a p⁻¹+(q b p⁻¹)ℓ. H fixes Q pointwise and so lies in the second factor after the central identification. Its centralizer contains the first Sp(1); g^H has dimension ≥3. Thus cost ≤11 and ratio ≤11/4. For Q8 in the second factor, any commuting automorphism preserves its fixed subalgebra Q; its Lie centralizer is exactly the first sp(1) because conjugation on the other imaginary quaternions has no invariant vector. This attains 11/4, hence 15/4 for wedge².

## 2. Classify the possible Jordan types without assuming a nilpotent table

Choose a Jacobson–Morozov SL2 commuting with I (apply Jacobson–Morozov in the reductive Lie algebra centralizer g^I; it contains N, which is nilpotent). Write S_j=Sym^j C². Each size s Jordan block is S_(s−1). Evaluate the identity wedge³V=V⊕Sym²V on the SL2 torus; the weight multisets must agree. The only partitions of 7 satisfying that identity are
    7; 4+3; 3+3+1; 3+2+2; 2+2+1+1+1; 1^7.
An invariant symmetric nondegenerate pairing excludes 4+3 since each even-sized irreducible block is symplectic and must occur with even multiplicity. Here is the entire finite weight replay:
```python
from collections import Counter
from itertools import combinations, combinations_with_replacement
def parts(n,m=None):
    if n==0:yield ();return
    if m is None:m=n
    for a in range(min(m,n),0,-1):
        for p in parts(n-a,a):yield (a,)+p
good=[]
for p in parts(7):
    w=[x for s in p for x in range(1-s,s,2)]
    L=Counter(sum(w[i] for i in t) for t in combinations(range(7),3))
    R=Counter(w)+Counter(w[i]+w[j] for i,j in combinations_with_replacement(range(7),2))
    if L==R and all(p.count(i)%2==0 for i in range(2,8,2)):good.append(p)
assert good==[(7,),(3,3,1),(3,2,2),(2,2,1,1,1),(1,1,1,1,1,1,1)]
```
This only needs necessary types, not their existence. The nonzero-N type with five highest-weight vectors is the known long-root type.

## 3. The Weil–Deligne fixed-space inequality

Put d=dim (ker N)^I. The required lower bound is dim (ker ad N)^I ≥3d−7. For d≤2 trivial. If N=0 Section 1 suffices.

If the Jordan type has exactly three blocks and d=3, I fixes all highest-weight multiplicity spaces, hence all V because it commutes with the chosen SL2. Then I is trivial (faithfulness). For 3+3+1, wedge²V contains 7 irreducible SL2 summands, so g contains 4 after subtracting V. For 3+2+2, wedge²V contains 9, so g contains 6. In both cases ≥2 as required. One-block type has d≤1.

It remains to consider the long-root type, where V=(U⊗S₁)⊕W, dim U=2, dim W=3, S₁ the standard SL2 and W trivial for SL2. Since I preserves the symmetric form, it acts symplectically on U (hence in SL2(U)) and orthogonally on W. Determinant one on V forces action in SO(W). Since finite groups are completely reducible, U^I has dimension either 0 or 2 (a finite SL2 group fixing a nonzero vector is trivial). SO3 finite subgroup fixing two independent vectors fixes all three, by restriction to its nondegenerate fixed subspace. So if d≥4, I acts trivially on both U,W and d=5. The number of wedge² irreducible SL2 summands is 13, leaving 8 in g, giving equality 14−8=6=3(7−5).

For d=3 use the actual SL2×I decomposition of wedge²:
    wedge²V = (wedge²U⊗S₂) ⊕ Sym²U ⊕ (U⊗W⊗S₁) ⊕ wedge²W,
so the joint highest fixed dimension in wedge² equals
    1 + dim(Sym²U)^I + dim(U⊗W)^I + dim(wedge²W)^I.
If dim U^I=2 and dim W^I=1, this is 1+3+2+1=7; subtract d=3 to get 4≥2.
If dim U^I=0 and dim W^I=3, the invariant terms are 1+dim(Sym²U)^I+0+3. We show dim(Sym²U)^I≥1. Otherwise the invariant three-form would be supported only on wedge³W: the SL2-invariant components of wedge³(V*) are wedge³W* and Sym²U*⊗W* (the other pieces have no SL2 invariants, by the same tensor splitting). Since W is fixed by I and (Sym²U)^I=0, the second component would be zero. A three-form supported on W annihilates all U⊗S₁ under contraction, impossible for the stable G2 form. Therefore the joint highest dimension in wedge² is ≥5, leaving ≥2 in g as required.

This completes the WD inequality for all d, including nontrivial I. The example of unramified long-root monodromy attains a(V)=2 and a(g)=6, so a(wedge² V)=8. More generally the Swan part is a nonnegative linear combination of finite ramification subgroup codimensions, and the WD tame term is the codimension of the joint fixed kernel. Summing the proven inequalities yields 
    a(g)≤3 a(V), a(wedge²V)≤4 a(V).
No conclusion about global automorphy or reciprocity.
