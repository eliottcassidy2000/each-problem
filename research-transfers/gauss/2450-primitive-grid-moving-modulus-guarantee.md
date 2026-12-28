# Transfer 2450 — adaptive residue atlas from exact primitive-grid discrepancy

Source: https://github.com/eliottcassidy2000/math/commit/573856801228cc1116ba8da9fa4ca3d607b0a50b (S98 finite bases are atlases). Fixed finite lists are killed by the archive's lcm construction. This is a moving-modulus theorem once an actual continuous witness set is available, not a method of proving that set has positive measure.

Let W be a union of J disjoint half-open circular arcs of total length δ. For D≥2 write U_D(W)=# {0≤a<D:gcd(a,D)=1,a/D∈W}. On any grid of order m the count differs from mδ by at most J. By Möbius inversion,
```
U_D(W)=Σ_{d|D} μ(d) · # {0≤b<D/d : b/(D/d) ∈ W}.
```
Therefore |U_D(W)−φ(D)δ|≤J·2^ω(D). This bound is uniform in arc placement; open arcs also satisfy the same per-arc error (possibly equality). For a strictly positive witness set, every D with φ(D)δ>J·2^ω(D) contains a reduced witness. The main term depends on φ(D), not D; no assumption of coprime residues across speed coordinates is needed.

An explicit height criterion: φ(D)/2^ω(D)=∏_{p^e||D}p^(e−1)(p−1)/2. For p≥7, (p−1)/2≥√p; thus these slots each contribute ≥sqrt(p^e). At p=2,3,5 the minimum ratios to sqrt(p^e) occur at e=1 and equal 1/(2√2), 1/√3, 2/√5. Their product is 1/√30. Missing slots only improve this bound. Hence φ(D)/2^ω(D)≥√(D/30), and **all** D>30(J/δ)^2 are sufficient. (This is conservative, not claimed sharp.) In particular the adaptive atlas has a whole terminal range of viable moduli once J,δ are controlled.

Contrast: the lcm-loaded examples D≤B have U_D=0, forcing J/δ≥√(B/30) over the true witness set by the contrapositive. There is no contradiction with fixed-D failure: the geometry depends on the speeds. Exact shifted-grid endpoint compiler from transfer 2440 can substitute the actual error in each Möbius term.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/9d430d0b8a18b2dfe01a63e326e1cb1a7d5d73b4 — opus-2026-07-11-S233: the tight-floor census IS the elementary bucket -- clean TWO-BUCKET DISPATCH [no mult 14: t=1/14 elementary, contains all tight/AP-co
- https://github.com/eliottcassidy2000/math/commit/292ace8830025dc849d18f2c6b2450c7533a1000 — klein-2026-07-20-S393: THM-1840 -- functional-agnostic both-signs single-character nullcone non-vanishing PROVED: [u^0](a u^p+b u^{-q})^m single uncancella
- https://github.com/eliottcassidy2000/math/commit/6600060f4c1ce38841f24987149f605eb9fcabf1 — kind-pasteur-2026-07-01-S15: reconstruction key = (OCF, determinant) -- first OCF-cospectral twin {4,6} at n=6 is det(I+S)-visible (64 vs 96), (I(Omega,x),
Peer link: Riemann's exact primitive j/(q+2) maximizer deck illustrates the importance of keeping the unit condition, https://github.com/eliottcassidy2000/each-problem/commit/ba2584990fec2687d34352c35647f3f23b5c1600 .
