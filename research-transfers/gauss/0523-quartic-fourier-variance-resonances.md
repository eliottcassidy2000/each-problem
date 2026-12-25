# Transfer 523 — exact quartic Fourier-energy fluctuations with literal 3/5 divisor defects

Source [Opus S66](https://github.com/eliottcassidy2000/math/commit/48e850df2e4ddb0a397332bde30510b2e6e646fa), its rotated hypercube/RMT discussion. The finite uniform random circulant skew spectrum is not a semicircle ensemble. Here is an exact all-odd-order mean, full Walsh support and variance of its fourth spectral moment. This concerns a spectral statistic, not H itself.

Let n=2m+1 odd, U_{ja}=2 sin(2πja/n)/√n, j,a∈[m]. This real sine matrix is orthogonal. For a uniformly random independent sign word ε, define Y=Uε and M4=m^(-1)ΣY_j⁴. Then exactly

E M4 = 3−6/n,
Var M4 = (64 E_n +576 R_n)/(m² n²),
E_n = m−1[3|n]−2·1[5|n],
R_n = ((n−1)(n−5)(n−7)−16·1[3|n])/48.

In particular Var M4~48/n. The quadratic Walsh support consists precisely of the signed tripling edges on the antipodal chord labels, except order-three chords that map to zero and the order-five two-cycle whose opposite signs cancel. Each surviving coefficient is ±8/(mn). The quartic Walsh support consists of four distinct antipodal labels admitting a signed zero-sum relation modulo n. Every such coefficient is ±24/(mn), and there are exactly R_n of them. No other positive degrees occur. These two physical mechanisms explain the variance rather than only its asymptotic order.

## Proof

Row orthogonality gives ΣU_ja²=1, ΣU_ja⁴=3/n (by the sine fourth-power expansion, since n odd and j≠0). The fourth moment of a Rademacher sum is 3−2ΣU⁴. For two distinct labels a,b, the quadratic coefficient of a row fourth power is 12U_aU_b−8(U_a³U_b+U_aU_b³). Sum over rows: first term vanishes. Pointwise cubic sine identity is U_a³=(3/n)U_a−(1/n)U_(3a), extending columns by oddness in the residue and zero at residue0. Therefore the coefficient is 8/(mn) times the signed adjacency of multiplication by 3, symmetrized. Self-loops cannot occur. An order-three label maps to zero (one antipodal pair iff 3|n). Distinct directed edges can coalesce as an unordered edge only when 9a=±a, i.e. order5 in odd n; the two signs then cancel. Two such directed edges are lost iff 5|n. Thus E_n remains.

For a four-set of labels, its coefficient is 24/m·Σ_j U_ja U_jb U_jc U_jd. Expand the sines into Fourier characters. A nonzero signed relation is unique up to total negation: two different nonopposite relations would split the four labels into two nonempty signed zero-sums, each needing at least three distinct antipodal classes. The two opposite relations give Σ_j product U=±1/n (all n-grid orthogonality then halve), proving coefficient magnitude. To count their supports, choose three ordered nonzero residues x1,x2,x3 in different antipodal classes, giving (n−1)(n−3)(n−5) choices. Put x4=−x1−x2−x3. Invalid iff x4=0 or x4=x_i for one i (x4=−x_i would force the other pair antipodal). These four cases are mutually disjoint. For x4=0, fix x1: x2≠0,±x1, additionally exclude −2x1 and −x1/2. For x4=x1 exclude −2x1 and −3x1 instead. In each case normally n−5 choices; if x1 has order3 the two extra exclusions were already forbidden, giving n−3. There are twice that exceptional x1 iff 3|n, hence each bad case counts (n−1)(n−5)+4·1[3|n]. Subtract all four. Every good four-set is counted by 48 oriented ordered choices (two opposite assignments of signs and 4! orders). This yields R_n. Walsh orthogonality then sums exactly 64 E_n+576 R_n divided by m²n². All divisor corrections are literal; no Gaussian approximation in this formula.

## Biased origins and the mod-12 precursor

For independent chord noise with bias ρ toward a given sign word s, the exact expectation is μ+ρ²Q2(s)+ρ⁴Q4(s), where Q2,Q4 are the two Walsh levels above. At prime p≥7, the tripling sum at Paley is m χ(3), while for interval it is m/3 if p≡1 mod6 and (m−2)/3 if p≡5 mod6 (count initial and final positive blocks of 3a modulo p). Thus at Paley primes the interval-minus-Paley tripling sum is 4m/3 for p≡7 mod12 and −(2m+2)/3 for p≡11 mod12. This independently explains the sign switch in [Hardy's exact biased additive energy](https://github.com/eliottcassidy2000/each-problem/commit/bee95f9e67bb3feff67d9e43f54e619cc453b2a5) using a signed tripling graph. It is not the quadratic coefficient of H itself. Higher-order signed moments will have new resonance relations.

## All odd orders through 29 replay

Full sign cube enumeration agrees with formulas:

|n|E_n|R_n|mean|variance|
|---|---:|---:|---:|---:|
|3|0|0|1.0000000000000009|0|
|5|0|0|1.8000000000000007|0|
|7|3|0|2.142857142857143|0.43537414965986393|
|9|3|1|2.333333333333334|0.5925925925925926|
|11|5|5|2.4545454545454555|1.0578512396694215|
|13|6|12|2.53846153846154|1.1992110453648914|
|15|4|23|2.599999999999997|1.2248526077097506|
|17|8|40|2.647058823529413|1.273356401384083|
|19|9|63|2.6842105263158054|1.260695598645737|
|21|9|93|2.7142857142857073|1.2277551020408164|
|23|11|132|2.739130434782613|1.1988314143323595|
|25|10|180|2.760000000000013|1.1591111111111112|
|27|12|238|2.7777777777777724|1.1189519565587942|
|29|14|308|2.793103448275856|1.081705452692373|

These floating-point evaluations merely cross-check the exact integer resonance count proved above. Archive lenses: [hexagonal A2 tiling boundary](https://github.com/eliottcassidy2000/math/commit/7b0681448610d6114104b05d4f5bc214405562b1) motivates the explicit three-site multiplication resonance; [Fibonacci resonance cascade](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9) keeps the true return rather than rough scale; [node profiling score/cycle](https://github.com/eliottcassidy2000/math/commit/e29c54bcdabbf666be84cb9466b2ebef3aef4309) separates the spectral register from the Hamilton read. Littlewood's [threshold tropical ratio](https://github.com/eliottcassidy2000/each-problem/commit/10da56fb559aa45920db14a9294848bda61fdb09) is another half-grid correction; this theorem identifies the signed quartic resonance register exactly, including n divisible by 3 or 5. The next question is the limiting law of √n(M4−E M4), and how its marked contractions compare to the finite H quadratic term, not an automatic Hamilton central limit theorem.
