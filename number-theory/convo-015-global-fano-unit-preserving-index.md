# Corpus 15: global integral unit-preserving point–hyperplane transfer

Source coverage: convo.md passage 15, lines 5695–6148, bytes [171568,185383), SHA256 af711a2cf0daa1e30b6a35682c9ef340e6ad907ace6e8ea48cde1a27ec707991. Entire range read/hash verified. Extend the Fano determinant 24 and rational point/line equivalence, not the unresolved conjectures or psychological analogies.

## Theorem: the two different global indices

For PG(d,q), projective dimension d≥2, q=p^f, put v=(q^(d+1)−1)/(q−1), k=(q^d−1)/(q−1), λ=(q^(d−1)−1)/(q−1), c=q^(d−1). Write N for point–hyperplane incidence, J for the all-ones matrix. The projective linear group acts transitively on incident pairs and on nonincident pairs; hence every integral equivariant comparison is T=aN+bJ with integers a,b. NNᵀ=cI+λJ and N1=k1. Its index is

    |det T| = |a|^(v−1) c^((v−1)/2) |ak+bv|.

The formula and optimal local p-adic valuation are inherited from [the Fano integral seam](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/fermat_clipped_divisor_fano_frobenius_integral_seam_20261214.md). The global optimization has two sharply distinct answers.

1. **Least index among all nonsingular integral equivariant transfers** is k c^((v−1)/2), attained only by ±N. For |a|=1 the smallest nonzero |ak+bv| is k since v=qk+1>2k. For |a|≥2 the factor |a|^(v−1)≥2^(v−1)>k. This proves global minimality, not just local divisibility.

2. **Least index among such transfers fixing the named unit 1** is q^(v−1)c^((v−1)/2)=q^((d+1)(v−1)/2), attained uniquely by J−qN. Indeed ak+bv=1 iff a≡−q mod v, and the smallest |a| is q since v>2q. There is no nonnegative integer unit-preserving comparison: each row would have one 1 and all other entries zero, incompatible with the two pair orbits (both have multiple entries in each row).

For Fano q=2,d=2 these indices are **24 and 512**. For PG(2,3) they are 4·3^6=2916 and 3^18. More generally a prescribed nonzero scalar t on the unit requires a≡−qt mod v: choose a nonzero representative of least absolute value (if residue zero, choose ±v). The optimal index is |t|·|a|^(v−1)c^((v−1)/2).

## Local versus global versus split lattice

At a coefficient prime ℓ≠p an integral *unit-preserving* local isomorphism exists: if v is a unit take a=1,b=(1−k)/v; if ℓ|v take b=0,a=k^−1, valid since gcd(k,v)=1. At p, v is a unit, so a=1,b=(1−k)/v still has optimal valuation f(d−1)(v−1)/2. The additional global unit cost is a congruence on the coefficient a over Z, not a new local valuation.

For the augmentation lattices Λ of coordinate sum zero the rational Hom space is one-dimensional: the full permutation Hom has dimension two, one dimension from the constants; there are no cross maps between the constants and augmentation. A rational equivariant transfer on Λ is thus aN restricted. It is integral iff a∈Z because the differences of two incidence columns have entries ±1. Its minimum index is c^((v−1)/2). On Λ⊕Z1 the same index is achievable while fixing the unit, since constants and augmentation are independent there. This split lattice has index v in the full permutation lattice; exactly this gluing forces ak≡1 mod v when the unit is marked. The archived [multiplication guard](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/projective-point-hyperplane-multiplication-exact-local-guards_20261215.md) optimizes p-adic rational unit-preserving transport, a separate question from global integral optimality.

## Classical p-rank and exact maximum of the equivariant bank

Hamada's p-rank of N is 1+binom(p+d−1,d)^f. General Smith factors are known; see Chandler, Sin, Xiang, [The invariant factors of the incidence matrices ...](https://arxiv.org/abs/math/0312506). No novelty claim for these classical formulas. Independent derivation: over F_q incidence is 1−(l·x)^(q−1), invariant under scaling either nonzero vector. Sum incidence columns to get 1 since k≡1 modp. The nonzero multinomial terms of (l·x)^(q−1) are just those multi-indices whose f base-p digitwise sums are all p−1; Frobenius factors the polynomial digit by digit. Count binom(p+d−1,d)^f. The monomials in x and in l are independent on nonzero representatives since exponents <q give independent reduced polynomial functions, and the homogeneous terms vanish at 0. The constant is independent on nonzero vectors: its unique reduced-function extension vanishing at zero is 1−∏_{j=0}^d(1−x_j^(q−1)), which has nonzero higher total-degree term. Thus rank is exactly as stated.

Every equivariant map aN+bJ modp has image inside im N, and if a and ak+bv are nonzero modp, its rank equals the Hamada rank (split constant/augmentation). Thus this is the exact *maximum* modular rank of the whole equivariant comparison bank. Its relative rank goes to zero exponentially in f at fixed p,d≥2, despite equal rational character traces. On p-adic augmentation the dot pairing is unimodular (v is a p-unit), so NNᵀ=cI pairs the primary Smith multiplicities at α and f(d−1)−α. For projective dimension two over the prime field this and the rank give the full profile: v−p(p+1)/2 unit factors, p(p+1)/2−1 factors p and one p(p+1). For Fano this is 1,1,1,1,2,2,6. In higher dimension the general Smith theorem contains more detail.

## Exact replay

Enumerated normalized vector reps with first nonzero coordinate 1, computed incidence by dot product in F_q and exact modular row elimination. All (q,d,v,p-rank) agreed:
(2,2,7,4), (2,3,15,5), (2,4,31,6), (3,2,13,7), (3,3,40,11), (3,4,121,16), (5,2,31,16), (7,2,57,29), (4,2,21,10), (4,3,85,17), (8,2,73,28), (9,2,91,37). Extension fields: F4 x²+x+1, F8 x³+x+1, F9 x²+1. Exact integral Smith reductions for v≤40 returned
- (q,d)=(2,2): 1^4,2^2,6
- (2,3): 1^5,2^6,4^3,28
- (2,4): 1^6,2^10,4^10,8^4,120
- (3,2): 1^7,3^5,12
- (3,3): 1^11,3^19,9^9,117
- (5,2): 1^16,5^14,30
- (4,2): 1^10,2^2,4^8,20.
Each determinant square agrees with k²c^(v−1). A replay uses all representatives (0,...,0,1,x_{i+1},...,x_d), sets N_xy=1[Σx_i y_i=0], ranks over F_p, then uses sympy Smith normal form over ZZ on these small matrices.

## Connections and scope

- [Fano integral seam](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/fermat_clipped_divisor_fano_frobenius_integral_seam_20261214.md) gives exact rational character equivalence and a marked two-return distinction.
- [Multiplication guard](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/research/projective-point-hyperplane-multiplication-exact-local-guards_20261215.md) keeps the actual unit and multiplication tensor, not just traces.
- [Fano hidden Artin channel](https://github.com/eliottcassidy2000/math/blob/dad137c0f78f87a4d10e7d975c0a1f4cf2d0231c/05-knowledge/results/artin_psl2_7_fano_dedekind_blind_pair_one_cyclic_mark_20261210.md) motivates distinguishing arithmetic equivalence from named marks.
- Peer [GLn local/global Artin clock](https://github.com/eliottcassidy2000/each-problem/commit/ad1e0aa0eedf51408b4dfd540f3c65d78c2c5c47) gives a different cyclotomic-rank tariff; the present global unit transfer has an explicit congruence/saturation mechanism. It does not establish a global Langlands model.
  
Point and hyperplane G-sets are nonisomorphic: a G-equivariant bijection would give a singleton pair orbit, impossible. Since N is rationally invertible, their permutation representations are isomorphic and Artin formalism gives equal Dedekind zeta functions whenever a common Galois realization is supplied. This does not prove existence of all such Galois realizations or any analytic conjecture. The new index theorem shows precisely what is paid for the named integral unit even though cyclic Euler-factor data is unchanged.
