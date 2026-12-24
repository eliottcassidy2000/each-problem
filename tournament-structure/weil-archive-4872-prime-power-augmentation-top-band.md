# Weil transfer 227: mixed prime-power augmentation clocks and the top W layers

Archive index4872: Oct23 S44 [guarded native moves synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session44_guarded_native_moves_20261023/SYNTHESIS.md), §8 exact ternary table index 2(k+r)-1. Extend to arbitrary finite abelian p-groups, including unequal exponents, and identify an entire top band of the ideal filtration. No claim that the formula is new in group-ring theory; the point is an explicit owner-retaining compiler for the archive and the current signed root-transport problem.

Let G=∏_{i=1}^r C_{q_i}, q_i=p^{a_i}, a_i≥1, A=max a_i, W=(p−1)p^{A−1}, R=(Z/p^k)G, I its augmentation ideal, D_i=g_i−1. Define
N=Σ_i(q_i−1)+(k−1)W.
Then I^{N+1}=0, I^N has exactly p elements, and
I^N=F_p · p^{k−1} Σ_{g∈G}g.
Moreover for every integer 0≤s<W with s≤N,
```
I^{N−s} = span_{F_p}{ p^{k−1} ∏ D_i^{q_i−1−δ_i} : 0≤δ_i≤q_i−1, Σδ_i≤s }.
```
**Qualification:** for k=1 this is ordinary truncated polynomial degree filtration (in fact all s≤N). For k>1 and s<W the exponent N−s>0. The top band has exact dimension counted by deficits; successive quotient I^{N−s}/I^{N−s+1} has dimension [x^s]∏(1+x+…+x^{q_i−1}). For s<min(W,min q_i), this is binom(r+s−1,s). In particular when W≥2, I^{N−1} has p^{r+1} elements. The last rank-one operator sends every table to its total mod-p mass replicated on every named cell, multiplied by p^{k−1}.

## Proof

The monomials ∏D_i^{e_i}, 0≤e_i<q_i, are a basis over Z/p^k, by the triangular binomial change of basis from group elements; leading coefficient one. The exact reduction is
D_i^{q_i}=−Σ_{j=1}^{q_i−1} binom(q_i,j) D_i^j.
The valuation v_p(binom(p^a,j))=a−v_p(j) follows from binom(q,j)=q/j binom(q−1,j−1), and the latter factor is a p-unit: (1+X)^{q−1} mod p=(1+X^q)/(1+X)=Σ_{h=0}^{q−1}(−X)^h (including p=2).

Assign weight W to p and weight 1 to each D_i. All reductions preserve or increase weight. Indeed if t=a_i−v_p(j) then Wt+j≥q_i: at t=1, j≥q_i/p and W≥q_i−q_i/p; if t≥2, 2W≥q_i and j>0 makes it strict. Equality can occur only when a_i=A, t=1, j=p^{A−1}. All surviving reduced basis terms have weight at most N, proving I^{N+1}=0. This applies to arbitrary coefficients because multiplication by group algebra elements is a sum of nonnegative powers of D_i. Further, a reduced term of weight ≥N−s>N−W must have p-valuation k−1 and degree ≥Σ(q_i−1)−s. This proves the claimed upper bound for the band.

Choose one index h with a_h=A. For each allowed deficit tuple δ, start with
D_h^{q_h−1−δ_h+(k−1)W} ∏_{i≠h}D_i^{q_i−1−δ_i}.
It lies in I^{N−|δ|}. Its total weight is N−|δ|. At each of the k−1 reductions in the h slot, the unique equal-weight term is the j=p^{A−1} term, with coefficient p times a unit, reducing the exponent by W. There really are k−1 reductions: δ_h≤s<W ensures the penultimate exponent is q_h−1−δ_h+W≥q_h. After exactly k−1 equal-weight reductions the surviving coefficient is p^{k−1} times a unit and the exact prescribed monomial remains. Any other term has strictly greater weight, hence (if nonzero) is in the already established upper span with smaller deficit. Beginning at |δ|=0 and inducting proves every desired basis term belongs to I^{N−|δ|}. This proves both inclusions with no character decomposition and no division by p.

For the top, over F_p, (g−1)^{q−1}=Σ_{j=0}^{q−1} g^j, by the same binomial identity. Multiplying by p^{k−1} and tensoring proves the exact norm generator. Its augmentation is zero mod p^k but its individual cell coefficients are nonzero, so the total-mass operator is not the zero matrix. Faithful regular action attains the index; arbitrary modules only inherit the upper bound. For p=3 and all q_i=3, N+1=2(k+r)−1 as in S44. For C9×C3×C27 over Z/27, N=8+2+26+2·18=72, index73, and the top 18 layers are explicitly counted by deficits. These are ideal-depth results, not claims that homology carries a faithful regular representation.

## Replay
Using regular cyclic arrays (D a)_i=a_{i−1}−a_i, start at delta_0, compute successive powers until N+1 for p=2,3,5,7; a=1,2,3; k=1,2,3,4. All 5,470 checks passed, including uniform nonzero norm at N and first zero at N+1. For q=p², k=3, the first zero exponents are 8,21,65,133. Integer modular arithmetic only. The multivariable and top-band proofs above do not depend on the finite replay.

## Archive/peer dictionary
- S44 §5 shared kernel gluing requires actual owner coordinates, not counts of local lifts. This filtration is similarly indexed by literal D_i rather than independent eigenvalue inventories.
- S44 §7 Jacobsthal continuation transfer I+zQ retains integer displacement erased by phase reduction. Our D_i=g_i−1 records the displacement and carries its exact p-adic tariff.
- S44 §9 universal rectangle guard amplitudes are constrained by marked source-gap valuation. The top band measures coefficient budget before a marked norm disappears.
- Eliott's [first-root split](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) and the tagged teams' integral group-ring transport suggest filtering the **actual** signed first-face boundary by I^j before any Fourier projection. This theorem gives the ambient exact end-of-filtration and surviving norm, but does not show that a particular path H₃ class survives coinvariants, because boundaries need not respect a split of homology. Boxeph's class-energy split is another explicit example of an aggregate spectral measure that should not be substituted for this integral filtration.
