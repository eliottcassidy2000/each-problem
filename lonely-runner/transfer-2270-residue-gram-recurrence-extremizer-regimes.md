# Transfer 2270: exact residue-norm recurrence and five extremizer regimes

Source [codex June19 S13, HYP-2615](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54351-L54354), [actual sequence script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_signed_mass_sequence_spine_codex.py) and [output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_signed_mass_sequence_spine_codex.out). The source observed a rapidly decaying normalized support-six coefficient maximum through ambient dimension 13 and nonzero raw residue marginals. We prove an exact all-dimension norm law and classify the maximum for every ambient dimension, including four changes beyond the original short sequence. Use the corrected [THM-538](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/01-canon/theorems/THM-538-lrc-seven-sector-support-6-floor.md); the actual zero-padded kernel has no support-six floor.

## 1. Gram identity and norm recurrence

Let q≥3, 1≤s≤d, h=d−s, ζ=exp(−2πi/q). For T⊆{1,...,q−1}, set μ_T=1−|T|/q, Δ_T(j)=1_T(j)−1_T(j−1) on cyclic residues, and
v_T(r)=(1−ζ^r)Σ_(j∈T)ζ^(rj)=Σ_j Δ_T(j)ζ^(rj).
For residues r_i∈{1,...,q−1}, the reciprocal coefficient of the actual zero-padded Fourier kernel is
C_(d,s)(r)=(-1)^s/(2πi)^s Σ_T (−1)^|T| μ_T^h ∏_(i=1)^s v_T(r_i).
This follows from the literal sector step Fourier coefficient for a nonzero frequency and the factor μ_T for every zero coordinate. Write A=(2πi)^s C, whose modulus simply removes the scalar normalization.

By Parseval, G_TU=Σ_(r=1)^(q−1) v_T(r) overline(v_U(r))=q Σ_j Δ_T(j)Δ_U(j); r0 contributes zero. Hence
N_h=Σ_r |A(r)|² = Σ_(T,U) (−1)^(|T|+|U|) (μ_T μ_U)^h G_TU^s.
This exact exponential-polynomial sequence uses a fixed 2^(2q−2) pair bank independent of h. The raw marginal S(r₂,...,r_s)=Σ_(r₁=1)^(q−1) A(r) has squared norm
M_h=Σ_(T,U) (−1)^(|T|+|U|) (μ_T μ_U)^h q² Δ_T(0)Δ_U(0) G_TU^(s−1),
because Σ_r v_T(r)=qΔ_T(0). Thus the raw marginals need not vanish.

The largest exponential base is (1−1/q)^2 (empty T contributes zero to A); only singleton pairs contribute at this base. Their Gram is 2q on the diagonal, −q for neighboring positive-sector labels, and zero otherwise, since the singleton bank is a path. Therefore
N_h∼q^s[(q−1)2^s+2(q−2)(−1)^s] (1−1/q)^(2h),
M_h∼q²(2q)^(s−1)(1−1/q)^(2h).
The latter leading term is just singleton {q−1}, the sole singleton with Δ_T(0)=-1. For s=1, N_h leading coefficient is 2q, and M_h is q². Both statements concern squared norms of normalized residue tensors, not actual reciprocal hyperplane sums.

For q7,s6 both N_h and M_h have 18 distinct nonzero bases b/49. The integer multipliers in their exact recurrences are as follows:

| b | N multiplier | M multiplier |
|---:|---:|---:|
| 1 | 7529536 | 26353376 |
| 2 | -60706884 | -212474094 |
| 3 | 92236816 | 322828856 |
| 4 | 1926855322 | 3346878752 |
| 5 | 16941456 | 59295096 |
| 6 | -7999661404 | -14064467354 |
| 8 | 5073966072 | 8815204272 |
| 9 | 23033791816 | 28240936556 |
| 10 | -1088488548 | -1734381558 |
| 12 | -40323959452 | -44359320152 |
| 15 | 11610544512 | 8815204272 |
| 16 | 37448147296 | 28240936556 |
| 18 | -373653224 | -220709524 |
| 20 | -21072347688 | -14062820268 |
| 24 | 558126856 | 322828856 |
| 25 | 5791154376 | 3567588276 |
| 30 | -371300244 | -212474094 |
| 36 | 46353706 | 26353376 |

Consequently both scalar sequences have minimal linear recurrence of order18, with characteristic polynomial ∏_b(X−b/49). Minimality follows from linear independence of distinct exponential sequences (Vandermonde) and nonzero coefficients. Independent direct DFT and physical-boundary tensor enumeration checked 48 cases q3..5, s1..4, h0..3 against the Gram formula.

## 2. Exact all-h extremizer phase diagram for q=7, s=6

The coefficient magnitude is permutation-invariant in the six residues, and conjugation exchanges r with 7−r. The archive only checked h0..7. The exact maximizers of |C_(h+6,6)| for EVERY integer h≥0 are:

| h | sorted residue multisets (all permutations included) |
|---|---|
| 0–10 | 333333, 444444 |
| 11–13 | 333444 |
| 14–19 | 144444, 333336 |
| 20–27 | 234444, 333345 |
| ≥28 | 333444 |

This is not an extrapolation. For h≤41, enumerate the 462 multisets. Use cyclic integer polynomials modulo X^7−1 for the step products, add their 63 nonempty T contributions with integer weights (−1)^|T| (7−|T|)^h, and compute squared modulus by multiplication by the reversed coefficient polynomial. The coefficients of this product are symmetric. If they are c_j, the value at ζ is
(c0−2c2+c3)+(c1−c3)x+(c2−c3)x²,
where x=2cos(2π/7) is the unique root in (1,2) of x³+x²−2x−1. Overall common factor 7^(−2h)(2π)^−12 does not affect comparisons. A rational isolating interval with denominator 10^50 and lower numerator 124697960371746706105000976800847962126454946179280, upper numerator one larger, is certified by opposite signs of the cubic. Compare each quadratic difference by exact interval arithmetic; identical zero polynomials give ties. All 19,362 comparisons through h41 resolve (no uncertain sign). This reproduces the archived first eight numerical maxima without taking a floating-point root. An independent cyclic-convolution replay certified all 462 multisets in all 42 height rows and every listed maximizer.

For the infinite tail, put P=|1−ζ³|^6. After dividing the coefficient normalization by (6/7)^h, the magnitude of the singleton term is (q−1)∏|1−ζ^r| if Σr≡0 mod7, and ∏|1−ζ^r| otherwise. The unique sorted tuple with all r∈{3,4} and sum≡0 is 333444. Its leading magnitude is 6P; every other tuple is at most 5P. Indeed if sum≠0 it is at most P, while if sum=0 and some residue differs from 3 or4, one factor loses at least the ratio |1−ζ²|/|1−ζ³|<5/6. Squaring gives (4−x²)/(1+x+x²)<25/36, already implied by x>1.24. The sum of all higher-cardinality T contributions has normalized absolute error at most
P Σ_(t=2)^6 binom(6,t) min(t,7−t)^6 ((7−t)/6)^h.
Here |Σ_(j∈T) ζ^(rj)|≤min(t,7−t) by complement symmetry. The exact integer inequality
2Σ_(t=2)^6 binom(6,t) min(t,7−t)^6 (7−t)^42 < 6^42
holds (ratio exactly 13660046739824945352213896246977/15038431356199200826318701723648≈.908343), and every summand decreases thereafter. Thus no other residue multiset catches the 6P leader for h≥42. Combined with the exact bank this proves the table all the way to infinity. In particular max|C|∼6P/(2π)^6 · (6/7)^h, with a nonzero raw-marginal tensor. The early roughly geometrical ratios cannot be used as the ultimate decay rate.

## 3. Residue-addressed hyperplane norm before actual reciprocal weighting

For a named primitive support e=(e₁,...,e_s), retain residues satisfying Σe_i r_i≡0 modq. The exact normalized squared norm on that set is obtained by replacing G_TU^s in the norm law with
(1/q) Σ_(l=0)^(q−1) ∏_(i=1)^s G_TU(l e_i),
G_TU(a)=qΣ_j Δ_T(j)Δ_U(j+a).
Proof: insert the finite-character projector (1/q)Σ_l ζ^(lΣ e_i r_i), then use shifted Parseval in every coordinate. There is no approximate independence. This is exact residue conditioning; it is not the reciprocal lattice weight 1/(n₁...n_s).

For the five named support-six examples in S12/S13 (h=d−6), the exact restricted/full norm ratios are

| support | h | ratio |
|---|---:|---:|
| 1,2,3,4,5,6 | 1 | 83947/293160 |
| 1,2,3,4,5,21 | 1 | 11243/97720 |
| 2,3,4,5,6,211 | 1 | 83947/293160 |
| 2,3,4,5,6,68 | 2 | 6109771/49604100 |
| 1,2,4,7,8,22 | 3 | 681773/5987940 |

An independent literal enumeration of all 46,656 ordered residue tuples confirmed the five ratios and cancellation of the nonconstant real-cyclotomic coefficients. The first and third have precisely the same residue multiset mod7 and h, so the residue norm is identical. Their actual signed support sums differ dramatically, 4166/117649≈.03541 versus10999/49647878≈.000222, from [transfer 2269](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9). Thus even the exact entire residue coimage cannot replace the physical archimedean reciprocal relation weighting. The source's finite-shell ratios do not establish a uniform tail.

Archive lenses: [exact signed support compiler](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [all-support absolute convergence](https://github.com/eliottcassidy2000/each-problem/commit/7a43c6cbfa720f27a30d7d0996d03f4400e8d0c5), [all-height and exact six-support limits](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9). This establishes residue-norm and extremizer laws, not a uniform signed hyperplane tail or unrestricted Lonely Runner proof.
