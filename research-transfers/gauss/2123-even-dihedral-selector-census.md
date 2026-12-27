# Transfer 2123 — even-dihedral outside-selector census

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55762 (S673b). Complete the odd-order formula in transfer 2122. Let n>=4 be even. A selectable subset A of the n-cycle under D_n must be aperiodic, because any nontrivial rotation in its stabilizer has no fixed vertex. An aperiodic word has at most one reflection symmetry. For an edge-axis reflection, all fixed words are bad (no fixed vertices). For a vertex-axis reflection, fixed words are bad iff both fixed vertices are in A.

Write C(n)=sum_{d|n} mu(d)2^{n/d}, and m=n/d. For the edge reflection i↦1−i, the number of primitive invariant words is E(n)=sum_{d|n} mu(d)2^{ceil(m/2)}, because a period dividing m yields a reflection on the quotient with zero fixed sites when m is even and one when m is odd. For the vertex reflection i↦−i, count primitive invariant words with both original fixed vertices 0,n/2 occupied. In the quotient of size m there are f=2 fixed sites if m even and f=1 otherwise. The original two fixed vertices collapse to one site iff d is even. Thus V(n)=sum_{d|n} mu(d)2^{(m+f)/2−r}, where r=1 if d even and r=2 if d odd. Since d odd entails m even, exponents are always nonnegative.

There are n/2 reflections of each type, and the primitive bad sets cannot be counted twice. The exact selectable census is therefore C(n)−(n/2)(E(n)+V(n)). The leading loss is (n/2)(2^{n/2}+2^{n/2−1})=(3n/4)2^{n/2} plus O(n tau(n)2^{n/4+1}), together with the periodic loss O(tau(n)2^{n/2}). In particular the selectable proportion is 1−(3n/4+O(1))2^{−n/2}, whereas the odd loss has different leading constant. Both approach one although two anchors remain necessary in the worst case. This is not an infinite Borel-selector claim.

Exhaustive binary word replay through n=14 (n,C,E,V,selectable): [[4,12,2,0,8],[6,54,4,2,36],[8,240,12,4,176],[10,990,24,12,810],[12,4020,54,24,3552],[14,16254,112,56,15078]].

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/315f56f05dbec5b3533afe1c62cb7e88b735daab — codex-2026-06-02-S562: checkpoint - recursive multi-tier CRT sieve
- https://github.com/eliottcassidy2000/math/commit/7c0f70c854fee4974b0d9de19702583bcb21c1fa — opus-2026-03-23-S235c: BLUE subgraph is sparse skeleton (avg_deg 3-4), NOT approaching completeness
- https://github.com/eliottcassidy2000/math/commit/36a8654829d73dbb8f07f0f7fee004b1340a816d — oracle-2026-05-31-S9: H_transitive_5_eq_one PROVED via decide
