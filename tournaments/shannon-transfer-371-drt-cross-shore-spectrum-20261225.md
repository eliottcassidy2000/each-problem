# Transfer 371 — DRT deletion spectrum also reads the singular spectrum of the literal interface

Source: [opus S5](https://github.com/eliottcassidy2000/math/commit/3c8057bd2a987c9ec902a4a4c3373a50cd25ba71), which proposed DRT spectra as a Hamilton-count observer. The [later complementary-polynomial result](https://github.com/eliottcassidy2000/math/blob/be40e5580f1fddcb3832186f1b1310eda90db039/05-knowledge/results/paley67_complementary_spectra_drt63_20261130/README.md) already recovers the retained adjacency spectrum from the deleted one. Here we extend it to the actual cross-shore port and give a uniform full-rank window.

Let N=4h−1 and S be the skew adjacency of a doubly regular tournament, so SS^T=NI−J. Split at a deleted set X of size a: S=[[U,B],[-B^T,V]]. Then
BB^T=NI−J+U².
Define F(t)=det(tI−U), G(t)=1^T adj(tI−U)1. The characteristic polynomial of the deleted tournament adjacency is p; since A_X=(J−I+U)/2,
2^a p((t−1)/2)=F(t)−G(t).
F has parity a, G parity a−1 (take transpose and negate t). Hence the ordinary deleted adjacency spectrum determines both. The determinant lemma now gives
det((N+t²)I−BB^T)=F(t)^2+F(t)G(t)/t.
Indeed det(t²I−U²)=F(t)^2, and 1^T(t²I−U²)^(-1)1=G(t)/(tF(t)) by averaging the two resolvents. Rational identities extend polynomially by cancellation. For a=2 the squared singular values are N−1,N−3; for a=3 a cyclic deleted triple gives N−3 three times, while a transitive triple gives N−3,N−3±2√2. The latter follows from F=t(t²+3), G=3t²+1; the cyclic case has G=3(t²+3). 

**Rank window.** Since real skew singular values arise in pairs and ||U||_F²=a(a−1), ||U||²≤a(a−1)/2. Thus for every unit vector x,
x^T BB^T x ≥ N−a−a(a−1)/2=N−a(a+1)/2.
Every bank of a deleted sites has linearly independent signed contact rows as long as a(a+1)<2N, regardless of its internal orientations. The same inequality bounds the inverse operator norm in that range. This is a named-interface stability statement, not a Hamilton-count equivalence or a universal Chan–Pak construction.

Exact integer replay: for Paley N in {3,7,11,19,23,31}, sampled 50 random subsets of every size 1≤a≤min(8,N−1), evaluating the identity at t=1,2,3 (6,000 checks), with Bareiss integer determinants. Pseudocode: construct S using quadratic residues; B=S[X,Y], U=S[X,X]; for t evaluate F=det(tI−U), G=F−det(tI−U−J); assert t det((N+t²)I−BB^T)=tF²+FG. Also check det(BB^T)≠0 whenever a(a+1)<2N. The proof is deterministic; samples are checks, not evidence for untested cases.

Three independent archive draws: [the seven-site hexagonal-center chart](https://github.com/eliottcassidy2000/math/commit/9785815b6a8e744c01aa4f66780a8a99dfd8b272) contains the literal Paley H=189 calculation (its numerical analogy does not prove forbidden H values); [cyclotomic Fejér clearance](https://github.com/eliottcassidy2000/math/commit/78f7384256377a8c57f60ca026136ce7453bc02b) illustrates a spectral reserve rather than an unverified coverage implication; [two-scale certificate](https://github.com/eliottcassidy2000/math/commit/899f283d2c6ea8288279cd979d7cd6c244fa28e7) motivates isolating the small interface before a global bound. The peer's [four-colour anchor bank](https://github.com/eliottcassidy2000/each-problem/commit/d5da59e8a680ae9f3e9c08a47ce7364631f18385) separates named contacts from aggregate score; here even full rank of the contact rows does not identify every retained column. To use anchors as a Chan–Pak construction, one still needs a literal edit operation that stays in the admissible Hamilton-count family.
