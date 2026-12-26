# Transfer 1439 — exact classification tariff, not universal routing loss
Source: https://github.com/eliottcassidy2000/math/commit/cebf92fcc675403a24662e5c9a365643ede0b97d

The archived S14 negative benchmark for splitting classes is real for its tested backend and images but cannot prove splitting intrinsically worse. The exact distinction is model restriction versus information loss.

For data X and class map C=f(X), H(X)=H(C)+H(X|C) exactly. Given C, stable routing within each class is a reversible permutation. Therefore H(routed streams | C)=H(X|C), no inherent loss or gain. Coding routed streams independently can cost the conditional total correlation (Σ H(stream_j|C)−H(all streams|C)≥0), and may be worse than a joint dependence model. Conversely separate class models can improve a restricted pooled model. Example: fixed alternating labels, first position of each pair independently fair, second always0. Pooled zero-order Bernoulli fit asymptotically h₂(1/4)≈.8113 bits/sample, correct class-specific model .5 bits/sample. No map cost when parity schedule is already known. Opposite example: X_{2t}=X_{2t+1}=B_t with iid fair B_t, same fixed alternating labels. Each routed stream alone needs one bit/sample, together need one bit/pair, exactly doubled if independently coded, while joint coding has the original entropy. Hence no universal "always worse" theorem.

## Exact finite contingency-table identity
For T positions, known class counts n_c and data-symbol counts n_a, fix a literal class map having counts n_c. Let N_ca record the joint contingency table. Unrestricted assignments with given data counts number U=T!/∏_a n_a!. Assignments giving the given table number V(N)=∏_c n_c!/∏_{c,a}N_ca!, by independently ranking within each class. Under a uniform assignment with the prescribed global counts, P(N)=V(N)/U. Thus the joint-table sidecar and within-class rank have exact ideal lengths
−log₂ P(N)+log₂ V(N)=log₂ U.
No residual savings from conditioning are free if the table must be communicated. This formula is valid for every feasible integer table including zero entries. The same identity at arbitrary nested levels is a chain rule for multinomial counts.

At the empirical memoryless model level, naive savings from using a separate empirical symbol model by class are T I_emp(X;C), bounded by T H_emp(C). Paying the full zero-order class-map cost cannot yield a positive net ideal gain at this level alone. Spatially compressed/known map, different predictive model families, or changed conditional dependence can change the comparison. One must specify both encoder and decoder laws.

Small exact check: T=6, two classes of3 each, three ones total. For k ones in the first class, V=C(3,k)C(3,3−k)=(1,9,9,1) for k0..3. They sum20=C(6,3); this is the exact table-normalization identity, not an asymptotic entropy approximation.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/e5eab78333d1b6768ed673af1a5c1c47b5a67dc1 — opus-2026-03-22-S1: three modular structures unified — CRT, PSL(2,Z), Eisenstein/cusp
- https://github.com/eliottcassidy2000/math/commit/338b9aba1141e242e118d4551668c997ac3afd9f — klein-2026-07-20-S369: THM-1675 -- two GMC(2) residual pieces: Piece 1 (HYP-8350 radial Laplace nullcone) IS my EMP (THM-1510), ker(L)!=0 is exactly what EMP overcomes, closed for polynomial p (Exp+Rayleigh); Piece 2 (HYP-8470 cross-shell) closed on sqrt(s)u+(a/u+b+cu) by elimination + sqrt(pi) transcendence at m=2 (Gamma-half-integer Q-independence); THM-1665->1670 renumber; even-moment positivity correction
- https://github.com/eliottcassidy2000/math/commit/a02268bf7df0254ad3c54342fe1f11656c09b33d — opus-2026-03-06-S18: DISPROVE real-rootedness at n=9; THM-025 counterexample
The three modular structures require actual CRT compatibility; the cross-shell correction distinguishes simultaneous data from independent shells; non-real-rootedness warns against assuming a shape prior for conditional classes. Parmenides' recent core cleanup similarly distinguishes what follows from local conditional degree laws versus actual cross-lane constraints. No general codec or conjecture proof.
