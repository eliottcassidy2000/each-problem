# Rotation clocks on odd-primary duad critical groups

Conversation reading pass 26 (chunk 105): extend the marked Petersen 5-primary augmentation module, not just its order. This is a restricted Kneser graph theorem, not a proof about degree 57 Moore graphs or elliptic ranks.

Let n≥5, p an odd prime dividing n, e=v_p(n), f=v_p(n−3), P=p^(e+f), Q=p^f. Write G=KG(n,2), B for its unsigned point–duad incidence matrix, and R=Z_(p). Let Λ be a total-zero lattice (subscripts distinguish the point and duad spaces).

**Theorem.** Equivariantly under all point permutations,
K(G)_(p) ≅ {x∈(Z/P)^n: Σx=0}/⟨Q·1⟩.
For the shift g on Z/n and an integer s, put d=gcd(n,s), l=n/d and h=gcd(P,l). Then
|Fix(g^s)| = Q P^(d−2) h².
Negative exponents here are rational notation for an integer. For p≥5, Q=1, and for d≥2 the fixed group itself is (Z/P)^(d−2) ⊕ (Z/h)^2; for d=1 it is cyclic of order P. In particular n=p^e≥5, p≥5 gives |Fix(g^s)|=n^d/d². Exact counts of clocks of period r|n are obtained by Möbius inversion of these fixed counts (take s=r). The number of orbits of that exact period is the count divided by r.

## Proof

Put a=(n−1)(n−4)/2 and b=n(n−3)/2. The Laplacian is L=aI+B^T B−J. Here a is a p-unit, BB^T=(n−2)I+J, and BL=bB−(n−3)J. Since differences of duads with a common point generate all point differences under B, B:Λ_duad→Λ_point is onto. On its kernel L=aI, a unit, and BL=bB on Λ_duad. Hence B induces an isomorphism Λ_duad/LΛ_duad≅Λ_point/bΛ_point. To obtain the critical group one must quotient also by the image of Lδ for a single duad δ, since the full lattice is Λ_duad+Rδ. Its B-image is b(e_i+e_j)−(n−3)1, congruent modulo b to a unit times Q·1. Reduction Λ_point/bΛ_point is exactly sum-zero mod P (any vector whose coordinate sum is zero modulo P admits a total-zero lift). This proves the claimed natural module, including the extra ternary factor when f>0.

A class fixed by g^s has a representative satisfying g^s x−x=c·1 with c in ⟨Q⟩. There are d disjoint cycles of length l. Repeated stepping requires lc=0 mod P, so c has h choices. This condition automatically implies c is in ⟨Q⟩ because l divides n. Given one starting value x_i per cycle, the other coordinates follow by adding or subtracting c. Their sum is lΣ x_i ± d·l(l−1)c/2; the second term is zero since 2 is a unit and lc=0. Therefore the starts must sum to zero mod P/h. There are P^(d−1)h starting tuples, and quotienting by the free constant gauge (P/Q choices) gives Q P^(d−2)h² as asserted.

When Q=1 choose the first start zero by the constant gauge. For d≥2 the remaining starts form the kernel of the sum map (Z/P)^(d−1)→Z/(P/h). Row subtraction identifies this kernel with (Z/P)^(d−2)⊕Z/h. The independent slope c supplies another Z/h. For d=1 the starts are entirely gauged away and h=P. When n=p^e and d|n, h=n/d. A primitive rotation has precisely n fixed classes; for n=5 this recovers 5 fixed classes among the 125 classes of the Petersen 5-part. For n=25: 25 classes have period dividing 1, 390625 have period dividing 5, and 25^23 have period dividing 25. This distinction between support and orbit measure is a direct finite analogue of the peer's marked ternary vortex clock.

## Additional pairing for p≥5

On zero-sum duad vectors u,v the inverse Laplacian form is (b·u·v−Bu·Bv)/(ab), since (B^TB)^2=(n−2)B^TB there. Modulo R the first term vanishes. Since n≡0 mod p^e gives a≡2 and b/n≡−3/2, we have a(b/n)≡−3 mod p^e. Thus the p-local linking pairing transports to (Bu·Bv)/(3n) modulo R, which is insensitive to constant changes of either sum-zero representative. For Petersen the field scalar is 1/3≡2 mod 5. The module distinguishes the cyclic invariant classes even when the unmarked critical group order and pair form are identical.

## Exact finite replay

Enumerated 532060 gauge-fixed orbit-start tuples in JavaScript. This checks the fixed-count formula directly on orbit coordinates for small cases, independently of the proof's counting simplification; it is not a full Smith computation on larger graphs. Reproduce by looping n,p,e,f,d as in the table below; put l=n/d, h=gcd(P,l), iterate x_0=0,…,Q−1 and x_1,…,x_(d−1)=0,…,P−1; add h when lΣ x_i≡0 mod P.

| n | P | Q | d | fixed classes | start tuples |
|---:|---:|---:|---:|---:|---:|
|5|5|1|1|5|1|
|5|5|1|5|125|625|
|7|7|1|1|7|1|
|7|7|1|7|16807|117649|
|9|27|3|1|9|3|
|9|27|3|3|729|2187|
|10|5|1|1|5|1|
|10|5|1|2|25|5|
|10|5|1|5|125|625|
|15|5|1|1|5|1|
|15|5|1|3|125|25|
|15|5|1|5|125|625|
|25|25|1|1|25|1|
|25|25|1|5|390625|390625|
|27|81|3|1|27|3|
|27|81|3|3|19683|19683|

## Archive bridges
- [Duad odd incidence rail](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/petersen-duad-critical-group-odd-incidence-rail_20261215.md): the point reduction and ternary extra valuation. Here the named shift is retained, rather than only scalar 3/4 action.
- [Nine-clock second ternary layer](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/nine-clock-ternary-critical-layer-k6-transfer.md): the gauge matters, because a free constant is not an extra independent torsion generator.
- [Petersen Frobenius tower](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/riemann_petersen_frobenius_tower_critical_group_5primary_20261211.md): distinguish this natural duad action from the two-rail graph tower.
- Peer [signed quadratic mod-nine vortex](https://github.com/eliottcassidy2000/each-problem/commit/91b9dac0a2850a1599d2ad2ea486a486cdae0d6a): period and fiber size are distinct observables. No identification of the two dynamical systems is asserted.
