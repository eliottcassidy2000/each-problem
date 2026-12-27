# Transfer 2188 — unbounded cyclotomic witness depth at near-maximal clearance

Source https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55048 (S704). The rationality of an optimum is established; the archive observed but did not prove unbounded minimum denominator. We prove exact unbounded depth, even for primitive consecutive speed banks and with true clearance approaching 1/2.

Define n≥3, m=n−1, q*(V)=least q≥1 admitting some j/q with all ||v j/q||≥1/n. Let Q=p^r≥6(n−2) be any prime power. Let L=lcm(1,...,Q−1). Since v_p(L)=r−1, L/(Q/p) is a p-unit. Choose positive k (arbitrarily large in its residue class mod p) so that kL ≡ floor(p/2)(Q/p) mod Q. Put a=kL and V={a,a+1,...,a+n−2}. gcd(V)=1. Then **q*(V)=Q**.

Proof: for q<Q, q|a and the runner a is zero at every q-grid tick. At t=1/Q the fractional parts are floor(p/2)/p + j/Q, 0≤j≤n−2. The initial value is in [1/3,1/2], terminal is ≤2/3, so all clear 1/n. This proves exact minimum. At the real tick t=1/(2a), all phases are 1/2+j/(2a); hence M(V)≥1/2−(n−2)/(2a)→1/2. Thus the depth wall is not a near-counterexample detector; even very easy positive-clearance families may require an arbitrarily fine rational grid. The same construction at any fixed floor 0<δ<1/2 works for Q=2^r sufficiently large, where all phases at 1/Q lie in [1/2,1/2+(n−2)/Q]. 

Also, for *any* speed bank and δ>0, if q*(V)>Q then there is no winning tick on any denominator≤Q; having one speed divisible by all q≤Q already certifies this. This connects the literal divisibility register to the unseen mixed phases in the peer's separated-root clocks: a congruence obstruction can be arbitrarily strong while the continuous objective has enormous slack. No equivalence to nonsolvable monodromy, unrestricted Lonely Runner proof, or characterization of q* for general banks is claimed.

Exact replay: p in {2,3,5,7,11,13}, Q=p^r≤100, all n≥3 with Q≥6(n−2). Compute L, choose first positive k satisfying target congruence, test n*((a+j) mod Q) in [Q,(n−1)Q]. 52 cases; all pass. Smaller denominators are excluded by divisibility, not by a search.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/8c7f148b9026a480c592c9defcc78f18554c99db — opus-2026-07-08-S153: E_j matched-tuple energies = the relation lattice; E_2 = R2 exact (support-4 additive quadruples; full diff energy = k^2 Poisson + R2); resummed E[W] = sum_{n
- https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e — kind-pasteur-2026-03-14-S110d: N(S)!=0 IFF S is partial Ham path or disjoint path pair
- https://github.com/eliottcassidy2000/math/commit/b5b5f63552ceade2a0f34e074b8820fb157d8f6c — kind-pasteur-2026-03-16-S116n4: cuboid floor analysis — forbidden = z=0 with curvature mismatch
