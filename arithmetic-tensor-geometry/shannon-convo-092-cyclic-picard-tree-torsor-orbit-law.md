# Conversation 92 — exact cyclic critical-group/Picard address orbits and equivariant tree obstruction

Read lines 39942–40390 (63/110). The transcript identifies the K5 critical group with the F5 augmentation-ideal quotient (t)/(t⁴), whoseC5 clock has a three-step Jordan ladder, and distinguishes conductor-11 Frobenius actions. We generalize the actual complete-graph divisor torsor and contrast it with the natural tree action; no elliptic-curve identification or Chan–Pak implication is assumed.

For complete graph K_n, n≥2, let Pic^D be degree-D divisors modulo the Laplacian image; Pic^0 is the usual critical group K_n. Cyclic relabeling g acts on every torsor. Since L=nI−J, reducing coordinates modulo n gives the exact equivariant model
`
Pic^D(K_n) ≅ {x∈(Z/n)^n:Σx_i≡D mod n} / <(1,...,1)>.
`
Proof: every prescribed congruence vector lifts to a divisor of exact degree D by changing a coordinate by a multiple of n; two such lifts differing by a constant modulo n have difference in the Laplacian image. Indeed L reduces to constant columns, and any sum-zero difference divisible by n is L applied to its coordinatewise quotient by n. Each torsor has n^(n−2) elements.

## 1. Complete cyclic fixed-point law
For a rotation g^k, put d=gcd(n,k) (d=n for k=0), q=n/d. The fixed points on Pic^D have cardinality
`
if q odd or d even:
    n^d/d²     if D≡0 mod q, else 0;
if q even and d odd:
    n^d/(2d²)  if D≡0 or q/2 mod q, else 0.
`
This is all n, including composite moduli and degree torsors.

Proof: the fixed-class condition is g^k x−x=c1 for some c mod n, unique for each representative, and qc=0. Hence c=d t with t mod q. Choose one initial coordinate a_i per one of the d orbits and propagate by c around the q-cycle. The total coordinate sum is qΣa_i + d c q(q−1)/2. The first contribution ranges exactly over multiples of q, with n^d/d choices of initial values per attainable residue. If q odd or d even, the second contribution is always divisible by q. Otherwise d odd and q even, its residue mod q is 0 when c even and q/2 when c odd; half the allowed c give each. Divide by n for quotienting constants. Obtain exactly the two displayed cases. For any divisor l|n, the number of points of least orbit length l is Σ_(k|l) μ(l/k) Fix(g^k), and the number of orbits of that length is this number divided by l.

In particular prime odd n=p gives p fixed points and (p^(p−2)−p)/p nontrivial length-p orbits on Pic^0. At p=5: five fixed points and 24 length-five orbits, matching the single length-three unipotent block. The degree-one torsor instead has 25 free length-five orbits. For general prime-power factor p^a||n, the reduction of the critical group mod p is the augmentation submodule of F_p[C_n] modulo the norm vector. In the cyclotomic primary decomposition, the trivial-root block is F_p[t]/t^(p^a−2) (omit if exponent length zero); every nontrivial irreducible factor of X^(n/p^a)−1 contributes a full length-p^a primary block over its residue extension. This follows because X^n−1=(X^(n/p^a)−1)^(p^a), with the smaller polynomial separable, and augmentation and norm only affect the factor at X=1. Thus at n=p^a the natural mod-p critical-group action is one block of length p^a−2, not merely a cardinality identity.

## 2. When can Cayley trees be identified equivariantly with a divisor torsor?
The *natural* cyclic action on labeled spanning trees permutes site names. A nonidentity rotation fixes no vertex; an invariant tree's center is either one vertex or an edge. Thus only rotation of order two can fix any tree (its square fixes both center endpoints). When n=2d, invariant trees for the half-turn number exactly n^(d−1): choose the center pair among d pairs, a labeled quotient tree on the d pair-orbits (d^(d−2), with d=1 trivial), and one of two matchings on each of its d−1 edges. These produce a connected tree, and every invariant tree arises this way by contracting orbits.

Consequences for *cyclic-equivariant bijections* (not necessarily canonical):
- For odd n, the tree action is free. By the fixed-point formula Pic^D is free iff gcd(D,n)=1. The two free cyclic sets have the same cardinality, hence an equivariant bijection exists in precisely these degrees. Pic^0 itself never has this property for odd n>1. The five primitive Picard addresses, not their critical-group origin, are the correct free cyclic objects.
- For every even n≥4, **no degree torsor Pic^D can be cyclic-equivariantly bijective with the natural tree action**. For n=2d≥6, the half-turn fixed count of any Pic^D is at most n^d/d² = (2/d)n^(d−1), strictly below the tree count. For n=4 the half-turn count can agree only for D even. But then the order-four rotation has two fixed Picard classes by the displayed formula, while no tree is fixed. For n=2, both sets consist of one point.
- Pure letterwise translation of a Prüfer word is free for n≥3, and is *not* the natural relabeling action on trees (the usual Prüfer algorithm chooses a least leaf). Thus numerical Cayley address equality alone cannot provide an equivariant bridge at even order, nor identify an odd-order critical group with the free tree action.

### Replay
All degrees D mod n and all rotations for n=2,...,7 (139 marked cases) checked by gauge x_0=0, enumerating the first n−1 residues and prescribing the final one by the sum, then testing all normalized coordinate differences equal. Every result matches. The proof is the all-order congruence calculation, not the finite bank.

Connections: [root fusion joint Smith](https://github.com/eliottcassidy2000/each-problem/commit/1e93a95c908a9034719ebb6113805bafd858b1c3), [cyclic norm-defect projection](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09), [prime-field Heisenberg rail clock](https://github.com/eliottcassidy2000/each-problem/commit/8af575567de49e58128fe313335729b6f508ca2b). The peer's [zero-edge symmetry tariff](https://github.com/eliottcassidy2000/each-problem/commit/aea6ee78f7f00aebf16cc1844957b63ceb3b34a9) similarly distinguishes a group order from its genuine permutation action. The odd-order degree-one repair is a true lift of the arithmetic address model but neither supplies missing Chan–Pak children nor equates the elliptic curves.
