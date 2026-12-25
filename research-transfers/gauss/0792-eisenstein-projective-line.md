# Transfer 792 — Eisenstein matrix centralizer and projective fixed-line failure

Source 7a84521cb023192a10b420d1c0a0e8255c7d7ed6 (S116n22) juxtaposes inert/split/ramified and real/complex/Jordan forms. Those are not the same classification for general matrices, but one Eisenstein matrix gives a precise literal bridge over each finite local ring.

Let R=Z/p^e and C=[[0,-1],[1,-1]], representing multiplication by ω in R[ω]. C³=I and C is nonscalar at every prime. Its characteristic polynomial t²+t+1 classifies its actual module. A commuting matrix is uniquely of form aI+bC: e1 and Ce1=e2 form a basis, and a commuting matrix is determined by its image of e1. Hence its integral centralizer ring is exactly R[t]/(t²+t+1). Its invertible centralizer has order:
 split p≡1 mod3: (p−1)² p^{2e−2};
 inert p≡2 mod3: (p²−1)p^{2e−2};
 ramified p=3: 2·3^{2e−1}.
Split follows from the two distinct residue roots and Hensel+CRT; inert from the unique maximal ideal p and residue field F_(p²); ramified from the maximal ideal (1−ω) with residue field F3 (length2e). No additional commutants enter at the ramified place, since the cyclic basis remains unimodular.

On projective free rank-one direct summands of R² the action of C has exact fixed points:
 2 if p≡1 mod3;
 0 if p≡2 mod3;
 1 if p=3,e=1;
 0 if p=3,e≥2.
Indeed a fixed primitive vector (x,y) obeys C(x,y)=λ(x,y) for a unit λ. Then y=−λ x, so x must be a unit. Its line is uniquely represented by (1,−λ), and the remaining equation is exactly λ²+λ+1=0. In the ramified case λ=1+3u on its sole residue class, and λ²+λ+1=3(1+3u+3u²) always has valuation exactly one. Thus the Jordan eigenline modulo 3 has NO fixed-line lift even to mod9; no choice of higher coefficients repairs it. Since |P¹(R)|=p^e+p^{e−1} (primitive pair count divided by |R^×|), all remaining projective orbits have size3. The exact orbit count is (p^e+p^{e−1}+2F)/3, F the fixed count above.

The ramified matrix behavior is therefore not a vague dynamical collapse: its centralizer persists as a rank-two ring, while the projective fixed line vanishes after the first precision. This is a literal prime-depth loss appropriate for local reconstruction questions; it does not construct the global arithmetic shtuka or prove a biological interpretation of Jordan blocks.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/b1d3070ef0158b8a99bbc669a8172583bb938a85 — mac-mini-2026-06-30-S43: HYP-3702 -- TAXONOMY of covering-set special cases. EASY (provable): non-covering (q-witness), SHIFTED CONSECUTIVE BLOCKS m>=2 (renormalization flow, M>=1/8>>1/14 at n=14, margin grows w/ m), spread (M~0.3-0.46). CUSP: even-heavy/full-residue (existence/units). HARD CORE: '{1}+block+outlier' near-construction (2/(2n-1) n<=6 / n/Phi_6 n>=7, transition n=7). Hardness axis=LOWNESS (small speeds). Novel: {1}+AP(three-distance), Beatty, Sidon, lacunary, divisor-closed. Proof decomposes to ONE family + ONE tool (hexagonal-Kershner + three-distance)
- https://github.com/eliottcassidy2000/math/commit/11b2d8e8b0507f4986ed5ba9d8c67d5a047d2c67 — kind-pasteur-2026-03-16-S116j3: {2,3,5} vs {2,3,7} — tournaments are spherical, 42 is hyperbolic
- https://github.com/eliottcassidy2000/math/commit/4b33d303e5975e669ddb895e7e50c92069aef456 — opus-2026-03-16-S90az: {2,3,7} the forbidden triple — Hurwitz, Mersenne chain, spherical-to-hyperbolic transition
