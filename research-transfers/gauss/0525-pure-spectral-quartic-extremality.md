# Transfer 525 — strict interval maximum for the pure spectral quartic Walsh layer

Source [Opus S67b](https://github.com/eliottcassidy2000/math/commit/53a2ae41afdbd705d6232117ec14f28be9f3e179), asking whether the degree-four hyperplane positivity extends to all primes. We prove this for the **spectral fourth moment**, not for the Hamilton Walsh polynomial H, whose weights on the same supports can differ. This is an exact all-prime extremal result for a nontrivial pure Walsh layer, and identifies the missing comparison in the archived proof architecture.

Let p=2m+1≥11 be prime, Y=(2/√p)sin matrix times the chord sign word σ, M4=(1/m)ΣY_j⁴. Write its exact Walsh decomposition M4=μ+Q2+Q4 from [523](https://github.com/eliottcassidy2000/each-problem/commit/218064f5521607a2abb07791b6e3328134ce241e). Then Q4 is uniquely maximized up to the multiplier orbit by the interval word. Indeed for every noninterval S,

Q4(I)−Q4(S) ≥ 16(m−4)/(mp) >0.

In contrast p=7 has Q4=0 identically. At Paley primes p≡11 mod12 the same Q4 is uniquely minimized by the Paley word and its complement; p≡7 mod12 need not have unique minima (p19 has 44 words in its minimum stratum).

Proof: the ordinary nontrivial adjacency squared eigenvalue for pair j is (1+pY_j²)/4. By Fourier Parseval, pE(S)=m⁴+2Σ_j[(1+pY_j²)/4]², where E(S)=Σ_d |S∩(S+d)|². With ΣY²=m fixed this gives M4(I)−M4(S)=8(E(I)−E(S))/(mp). The exact [Pollard equality-gap theorem](https://github.com/eliottcassidy2000/each-problem/commit/b4ca65040743526fd1fcd11438bcd2a484e959f1) gives E(I)−E(S)≥4(m−2) outside the interval multiplier orbit. On the other hand Q2=(8/(mp))T(s) where T is the signed sum along the m tripling edges (prime>5), so |Q2(I)−Q2(S)|≤16/p. Subtract to obtain the claimed positive lower bound. On the multiplier orbit Q4 is constant because the real signed coordinate permutation preserves degrees and M4. In particular the spectral quartic hyperplane half-sum has a positive lower bound outside this orbit, without needing positive individual coefficients. This is not an analogous bound on Ĥ, which includes other motifs.

For p≡11 mod12, χ(3)=+1; at Paley every signed tripling product is +1 and Q2 is maximized. Paley also minimizes M4 by fixed squared mass and equality of all skew moduli. Thus Q4=M4−Q2−μ is minimized there. Flatness in a prime circulant forces Paley up to sign: at a primitive Fourier root ζ, the skew Fourier sum must equal ±i√p, hence equals plus/minus the quadratic Gauss sum. Equality of the two polynomials at ζ forces their coefficient difference to be a constant multiple of 1+X+…+X^(p−1), and their constant coefficients are both zero. Therefore the words coincide up to complement. This gives strict minimum uniqueness in this congruence class. The p≡7 mod12 minimum characterization is not asserted here.

## Exact comparison score

Apart from a common constant and positive multiplier 8/(mp), Q4 equals E(S)−T(s). Thus an integer score is sufficient for exact replay. Full sign cubes through prime29:

|p|min score|#min words|max score|#max words|interval score|Paley score if exists|
|---|---:|---:|---:|---:|---:|---:|
|7|18|8|18|8|18|18|
|11|60|2|84|10|84|60|
|13|108|4|144|12|144|—|
|17|270|64|342|16|342|—|
|19|378|44|486|18|486|378|
|23|660|2|888|22|888|660|
|29|1386|4|1830|28|1830|—|

This does not require Hamilton subset DP. The strict gap is useful but not advertised as sharp for Q4 itself (both bounding inequalities need not be attained together). It repairs the spectral version of the archived mixed-sign problem, while H's Walsh coefficients remain independent weights even on resonant supports. An argument based on variance dominance alone is not a pointwise H maximum proof.

Archive lenses: [A000568 divisibility and pair coupling](https://github.com/eliottcassidy2000/math/commit/ae3630748bd1517c8e8b8f6983697ba583a3c18d) separates a modular signal from the physical word; [periodic unit-budget sharpening](https://github.com/eliottcassidy2000/math/commit/b2ee52b3ce4a5bf2b07594fa1b59d55e6685b593) subtracts an explicit bounded residual; [coning double-blind pairs](https://github.com/eliottcassidy2000/math/commit/a07beb5d99f54cc9d35bc1b203bfd4392cc11b1e) warns that one observer can remain blind to the actual structure. Hardy's [finite chord-noise energy switch](https://github.com/eliottcassidy2000/each-problem/commit/bee95f9e67bb3feff67d9e43f54e619cc453b2a5) already locates the mod-12 quadratic sign; using the sharp convex gap instead of a fitted energy establishes the global pure spectral quartic maximum. The next challenge is quantifying the difference between pure spectral and actual Hamilton quartic layers without assuming their coefficients proportional.
