# Transfer 2245 — vertex-deletion Möbius sieve is exact but not arc-band-limited

Source https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b (mac-mini June15 S3, OPEN-Q-102/HYP-2534). The archive's A+B+C−D−E−F+G is an inclusion-exclusion over deleted vertices. The OCF gives the complete higher-order version; vertex support and arc-Walsh degree must not be confused.

Fix a tournament T on V and a marked subset R. Define
J_T(R;z)=sum_{D⊂R}(-1)^|D| I(Ω(T[V\D]),z).
Each odd-cycle pack P on T survives a deletion iff D misses its union of vertices U(P). Its coefficient in the alternating sum is sum_{D⊂R\U(P)}(-1)^|D|, which is 1 when R⊂U(P), else 0. Thus
J_T(R;z)=sum_{P: U(P)⊃R} z^|P|.
At z=2 this is an exact signed Hamilton count deck recovering weighted coverage; at R=V it selects complete odd-cycle covers. In particular nonnegative coefficients, monotone decreasing as R grows, and for |R|=1,2,3 the same physical interpretation holds. All individual support weights W(U;z)=sum_{P:U(P)=U} z^|P| are recovered by Möbius inversion over supersets of U, or equivalently by alternating sums over all induced boards of U. This proves full odd-support reconstruction without enumerating Hamilton paths on augmented graphs. It is consistent with the peer's stronger cubic named triangle deck but is not a cubic query bound.

**Counterexample to vertex-depth truncation at arc band limit D=2 floor((n−1)/2).** For odd n>=3, every strongly connected tournament having a Hamiltonian cycle gives a complete pack consisting of that odd cycle, so J_T(V;2)>=2 despite |V|=n>D=n−1. An explicit example is B_n=transitive n with only endpoint arc reversed. At even n>=6, take ordinal join C3 and B_(n−3), where n−3 is odd; the two complete odd cycles give J_T(V;2)>=4 despite |V|=n>D=n−2. In fact the full deletion derivative is nonzero on some board at all n>=5 and n=3; at n=1,2,4 no collection of disjoint odd cycle lengths >=3 covers the full set. Thus the literal vertex Möbius hierarchy does not truncate at the arc Fourier band.

**Actual noise relation.** If each arc is independently retained with correlation ρ in [-1,1], the conditional expected Hamilton count given T is
E[H(T_ρ)|T]=2^(-(n−1)) sum_{permutations π} prod_{j=1}^{n−1}(1+ρ S_(π_j,π_(j+1))).
This is the Boolean noise operator pointwise, not the conventional scalar noise stability (which averages f(T) f(T_ρ) over T). Its polynomial coefficients are the homogeneous arc Walsh projections evaluated at T; this provides a separate valid noise perspective without identifying it with the vertex deletion sieve. At ρ=1 it is H(T), at 0 the universal mean, at -1 H(T^op)=H(T). For c3 its exact conditional noise response is E c3=n(n−1)(n−2)/24+ρ²(c3(T)−n(n−1)(n−2)/24) because only degrees0,2 occur. No Arrow or Chan–Pak theorem follows from the formal analogy.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/15dec4252cd889de7b5bdf76e2aaabf4f911dcb5 — kind-pasteur-2026-03-23-S20dh: apex formula + SL(9) + hypotenuse universality
- https://github.com/eliottcassidy2000/math/commit/ba97010b5a19f34e502adbcae4c6e7aafc4b8288 — opus-2026-05-29-S14: extend good-cut formalization
- https://github.com/eliottcassidy2000/math/commit/1c30146188ba6968ab7438022fb8cf2bd9fa2975 — kind-pasteur-2026-03-22-S20bz: n=7 integrated -- E=4086, T/(2E)->1, updated predictions
