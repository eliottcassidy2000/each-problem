# Uniform dyadic sparse-unit classification, including the exceptional cubic 16

Chronological sweep 17, [S127 source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session127_gsma_norm_collapse_20261031). The archived result gives the cubic inverse-power classification using a cited global Thue theorem and only finite quartic/quintic inverse-power checks through500. The following elementary dyadic coefficient argument closes the inverse-power gate for **every degree**, and also gives an independent cubic proof. It does not classify arbitrary norm-one elements outside the cyclic source.

For k≥3 set R_k=Z[X]/(X^k−X^(k−1)−…−X−1), write α for X's class; the constant term −1 makes α a unit. Work in the named basis 1,α,…,α^(k−1). Let H denote projection to coefficients at degrees2,…,k−1.

**Theorem.** For every integer m,

* k≥4: H(α^(−m))=0 iff m∈{−1,0,k};
* k=3: H(α^(−m))=0 iff m∈{−1,0,3,16}.

In particular, the positive inverse-power gate closes globally at m=k in every k≥4, not simply through a finite height bound. This theorem is in the monic quotient itself, so it applies to the full named power basis of each irreducible multinacci field (in particular the archived quartic and quintic). No field irreducibility assertion beyond what is needed for that interpretation is required for the ring statement.

## 1. Dyadic staging identities

Put L=k+1, a=α^(-1). Multiplication by a sends coefficients
(c_0,c_1,…,c_(k−1)) to (c_1−c_0,c_2−c_0,…,c_(k−1)−c_0,c_0).
The polynomial relation gives exactly

α^(-k)=2−α,
U=α^(−L)=2a−1,
V=U²=1+4γ, γ=a²−a.

Modulo2, α^L=1, and α^j with 2≤j≤k has some nonzero high coefficient (at j=k use α^k=Σ_{i<k}α^i). Thus a sparse inverse power must have m≡0 or −1 mod L.

For m=L t, U^t≡1+2t(a−1) mod4, including negative integer t. Since a's high coefficient at degree k−1 is 1, t must be even. For the other mod-L branch write m=−1+L t; choose the known sparse base b=−1 if t is even and b=k if t is odd. Consequently in every eligible branch m=b+2L r with b∈{0,−1,k}, integer r. Those three bases are literally sparse, not assumed to be the only roots.

## 2. Exact 2-adic separation for k≥4

Write A≡B modulo an integer if every named coefficient is congruent. The elementary binomial lemma says, for nonzero integer r, with e=v₂(r),

(1+4γ)^r≡1+2^(e+2)γ mod 2^(e+3).

Indeed repeated squaring gives the identity for r=2^e, then raising to the odd signed factor preserves the leading term; inverses also do so. This is valid in every commutative Z₂-algebra.

Modulo2, a=1+α+…+α^(k−1) and the coefficient recurrence above gives a²=α^(k−1). Therefore
γ≡1+α+…+α^(k−2) mod2.
For k≥4 this has a nonzero high coefficient. For b=−1 or k the multiplier α^(−b) reduces to α mod2, and
αγ=a−1,
which also has a nonzero high coefficient. Thus every nonzero r in any of the three branches has a named high coefficient whose exact valuation is e+2, precluding zero. The only sparse powers are the three bases.

**Stronger exact congruence gate.** For every k≥4 and every j≥2, H(α^(-m))≡0 mod 2^j iff
m≡−1,0,k mod L 2^(j−1).
The first failing high bit in each eligible branch is exactly 2+v₂(r). The sparse gate is therefore a complete dyadic address compiler, not a finite search heuristic. In the m≡0 mod L but odd-t branch, the first failure is at valuation1; outside the two mod-L branches it is valuation0.

## 3. Why cubic 16 survives, and why no other power does

For k=3 only, a=[−1,−1,1] and γ=[1,3,−2]. The b=−1 and b=3 branches still separate by the nonzero high coefficient of αγ=a−1 modulo2. In the zero branch m=8r, if r is odd then the high coefficient of V^r is −8r mod16, so it is nonzero. Hence any further candidate is m=16u.

The exact recurrence gives W=α^(-16)=−103+56α=1+8η with η=−13+7α. The high coefficient of η is zero, and the high coefficient of η² is 49 (odd). For an integer u different from 0 and1, expand in the 2-adic completion:
H(W^u)=64 binom(u,2) H(η²)+Σ_{j≥3} 8^j binom(u,j) H(η^j).
Divide by 64 binom(u,2). For j≥3 the relative scalar is

8^(j−2) · [2/(j(j−1))] · binom(u−2,j−2).

The last binomial is integral even for negative integer u. Its relative coefficient has 2-adic valuation at least 3(j−2)+1−v₂(j(j−1))≥1; the valuations tend to infinity, so the series converges and all later terms have even contribution after division. The leading high coefficient 49 is odd. It follows exactly that

v₂(H(W^u))=6+v₂(binom(u,2))=5+v₂(u(u−1)).

Thus no integer u except 0 and1 can have zero high coefficient, and both give literal sparse W powers. This proves the exceptional cubic classification independently of the archived Delone–Nagell citation. It does not replace the cited classification of arbitrary binary cubic norm-one solutions.

The 3→4 distinction here is **one mixed bit**: the high part of γ vanishes mod2 in dimension3 but acquires a nonzero coordinate at every degree≥4. The cubic second correction has two exact roots, u=0 and1. No height cutoff, archimedean approximation, or field embedding between degrees is needed.

## Verification and prior boundaries

Direct modular recurrence checked all mod4 and mod16 exponent classes for k=3,…,100: 51,450 states; the mod16 cubic roots were precisely 0,3,16,31 modulo32. Before finding the uniform dyadic proof, independent odd-prime lifts closed k=4,…,13 (for example k4 mod3 L=26, k5 mod3 L=104, k6 mod5 L=208; all surviving branches have nonzero derivative). These checks corroborate rather than substitute for the proof. The uniform claim is about powers of α and the rank-two additive gate, not all Thue–Mahler solutions or a new complete solution of Fermat primes.

## Three S127 archive bridges

* Lucas47 is a coefficient-difference observation of the exceptional cubic −103+56α; the present proof isolates the source power without classifying every integer pair under the norm.
* The reciprocal recurrence evaluation at56/103 is outside the positive series radius, whereas the dyadic completion permits a different convergent binomial expansion with exact coefficient recovery. Their domains are kept distinct.
* The binary homogeneous norm has finite-area cusps despite the unbounded real norm sublevel. The new dyadic obstruction controls named high coordinates and is independent of the Euclidean area; this is why the norm margin alone could never force sparse collapse.
The source's 3/4/5 distinction is now an all-degree integral gate, with the exact exceptional cubic valuation, and gives a reproducible analogue of the two-lattice mixed direction and Reed-like residue-depth readout.
