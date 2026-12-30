# Strict heptagons mix an entire 11-adic address through one half-clock
2026-12-30; continuation of the five strict positive-credit 7/4 heptagon family and the newform 21-clock. Let W_i(x)=r x+b_i, r=81/128, b_i=C_i/128, C=(65,73,85,89,101) for words 1111000,1110100,1101100,1110010,1101010. All statements about these uniformly chosen words are a finite-word ensemble, **not** a claim that physical Collatz trajectories choose them independently.

## Exact Fourier mixing
Fix h≥1, M=11^h and L=11^(h−1). The slope has r≡−1 mod11 and v₁₁(r+1)=1; thus −r generates the principal-unit group 1+11Z/M of order L. The offsets modulo11 are c=(3,1,9,8,5), distinct. Choose independently and uniformly one of the five words for each of L consecutive blocks. For every input residue x modM, the resulting endpoint law μ_x satisfies
  2 ||μ_x−Unif||_TV ≤ sqrt(10(7/25)^L + (M−11)·5^(−L)).
More strongly the pointwise relative error is bounded by
  | M μ_x(y)−1 | ≤ 10(7/25)^(L/2) + (M−11)·5^(−L/2).
At h≥2 the right side is strictly below one. Consequently **every input residue can reach every output residue** in L strict blocks, with positive frequency and uniform relative error as displayed. At h=1 two strict blocks suffice by the exact difference bank below.

Proof: write φ(t)=5⁻¹ Σ_i exp(2πi t b_i/M). The endpoint Fourier coefficient after L blocks is a unit phase times Π_{j=0}^{L−1} φ(r^j t), by independence. Since |φ(−u)|=|φ(u)|, |φ(r^j t)|² runs along the orbit of −r. For a character of exact conductor 11^d, d≥2, its orbit length L_d=11^(d−1) divides L, and the averaging over principal-unit multipliers of |φ|² is exactly 1/5. Indeed the diagonal five terms contribute 5/25, while each off-diagonal difference b_i−b_k is an 11-adic unit. A complete additive progression of multiples of 11 in the exponent annihilates its exponential sum. AM–GM bounds the product of squared moduli by 5^(−L). For conductor11, the ordered pair-difference counts of the c-bank are
  (5,1,2,2,3,2,2,3,2,2,1).
Hence for nonzero frequency θ=2πt/11,
  |φ(t)|²=(3+2cos(4θ)−2cosθ)/25 ≤ 7/25.
Fourier inversion and Parseval give the stated bounds. With h=2, L=11, 10(7/25)^(11/2)+110·5^(−11/2)<1 (e.g. bound sqrt(7/25)<3/5, sqrt(1/5)<1/2). For h≥3 the first summand decreases and the second is bounded by M·5^(−L/2)=(11L)·5^(−L/2), decreasing for L≥11. The sum of these coarser bounds at L=11 is <1.

This sharpens a purely modular obstruction: a whole 11-adic clock cannot force exclusion of a target via these strict words, even at arbitrary depth. It does not assert that a prescribed physical starting integer follows any chosen block word.

## Actual finite words
Every finite shortcut parity word of length 7n specifies exactly one initial residue class modulo 2^(7n): prove inductively by lifting one extra input bit, since the current affine numerator has odd slope. CRT with any initial residue modulo 11^h gives positive integers realizing the chosen word and its marked initial residue. For n fixed, these realizations can be arbitrarily large. Thus the modular coverage theorem lifts to actual finite paths with the two freely chosen endpoint marks and some positive starting representative, not necessarily a fixed specified integer. Each strict completed heptagon contracts by the usual ratio at sufficiently large input; the earlier 4/5 first-return theorem addresses the actual height. No infinite escaping word, cycle, or convergence theorem follows from this coverage.

## Much shorter finite coverage
Exact support DP on the affine residues, starting from 0, reaches the whole residue ring at the following **minimal** block counts (other starting residues just translate support by r^n x).
| h | modulus | first complete n | support after each step |
|---:|---:|---:|---|
| 1 | 11 | 2 | 5, 11 |
| 2 | 121 | 4 | 5, 24, 88, 121 |
| 3 | 1331 | 6 | 5, 25, 124, 544, 1248, 1331 |
| 4 | 14641 | 8 | 5, 25, 125, 614, 2874, 9706, 14561, 14641 |
| 5 | 161051 | 9 | 5, 25, 125, 620, 3053, 14617, 61425, 146649, 161051 |
| 6 | 1771561 | 11 | 5, 25, 125, 625, 3118, 15526, 76330, 348972, 1180445, 1765032, 1771561 |
Algorithm: S_0={0}; S_(n+1)={r u+b_i modM : u∈S_n, i∈[5]}. All arithmetic exact; largest modulus 1,771,561 with products below 2^53. In particular the h=1 pair bank covers all 11 differences, while h=2 has 24 distinct two-block translations (one collision) and closes at four blocks. These six finite depths do not establish a linear bound for all h.

Connections: [level-11 conjugate cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f4deedddd05344cc85df72595192cec5db03f50a), [heptagrid and ternary lift](https://github.com/eliottcassidy2000/each-problem/commit/e3a973aff0f86cf6621390d8f75f82ed685d40ef), [strict first-return 4/5](https://github.com/eliottcassidy2000/each-problem/commit/2745835b135f81264859d8f8ee3bbea0751f4998). Three archive roots: [joint seven-adic phase seam](https://github.com/eliottcassidy2000/math/blob/f269760db473b7b86fad1edb769ba7021eb509a5/research/collatz-7-21-63-square-sum-zsigmondy-chan-pak-ladder.md), [prime-power binomial clocks](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/euler-binomial-clock-arbitrary-prime-power.md), [reflection voltage](https://github.com/eliottcassidy2000/math/commit/82cbba7857355729633a1439b2285814eff64ea3).
