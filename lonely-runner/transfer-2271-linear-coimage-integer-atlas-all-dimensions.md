# Transfer 2271: the exact coimage atlas collapses to 35 exponential polynomials

Source [codex S14, HYP-2617](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L54346-L54349), [actual code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_support6_coimage_fiber_codex_s14.py), [actual output](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/results/lrc14_support6_coimage_fiber_codex_s14.out) formed a table of 159 projective six-speed residue classes and computed complex-valued coimage sums numerically. We give a finite integer character projector, every exact null count and maximum for all dimensions, and the precise rebound after d=13.

## 1. The linear residue coimage is an integer boundary contraction

Use the notation of [transfer 2270](https://github.com/eliottcassidy2000/each-problem/commit/894d47a551f60ed3d8439a9749221859b7591f2d): Δ_T(j)=1_T(j)−1_T(j−1), v_T(r)=Σ_jΔ_T(j)ζ^(jr), μ_T=1−|T|/q, ζ=exp(−2πi/q), h=d−s≥0. Let a=(a₁,...,a_s)∈(Z/q)^s record actual speed residues, including zeros. For the source normalized reciprocal coefficient C_(d,s)(r), define
S_h(a)=Σ_(r_i≠0, a·r=0 mod q) C_(h+s,s)(r).

Insert the exact finite-character projector q^−1Σ_l ζ^(l a·r). Because v_T(0)=0, the sum over each r≠0 may be extended to every residue. Then Σ_r v_T(r)ζ^(l a_i r)=q Δ_T(−l a_i). Thus
S_h(a)=(-1)^s q^(s−1)/(2πi)^s Σ_(T,l) (−1)^|T| μ_T^h ∏_i Δ_T(−l a_i).
Define integer coefficients
b_z(a)=Σ_(T: q−|T|=z) (−1)^|T| Σ_l ∏_i Δ_T(−l a_i), 1≤z≤q−1.
The empty set contributes zero. Then
S_h(a)=(-1)^s q^(s−1)/(2πi)^s q^−h P_a(h),   P_a(h)=Σ_(z=1)^(q−1) b_z(a) z^h.
This exact linear contraction is much smaller than the original loop over all Fourier residues. It does not assume any approximation of the reciprocal denominator or assert that the actual support sum is zero. The Gram norm of transfer 2270 and this signed linear sum are different observers.

There is a simple general permanent-null mechanism: if all m nonzero a_i coincide and m is odd, the product at a given l is Δ_T(0)^(s−m) Δ_T(−l a)^m. For prime q, summing l gives Δ_T(0)^(s−m) Σ_j Δ_T(j)=0 because Δ takes values −1,0,1. This includes the three exact permanent nulls in the six-site seven-sector atlas.

## 2. Exact projective class counts and 35 coefficient vectors

For prime q, discard the all-zero residue vector and quotient by permutations and common nonzero multiplication. The number of classes with exactly z zero coordinates, m=s−z>0, is the multiset-necklace count
(1/(q−1)) Σ_(d|gcd(m,q−1)) φ(d) binom(m/d+(q−1)/d−1,(q−1)/d−1).
Indeed a multiplier of order d has (q−1)/d cycles on the nonzero residue labels, and an invariant multiplicity vector must be constant on each cycle. Burnside gives the formula. For q7,s6 it gives {0:80,1:42,2:22,3:10,4:4,5:1}, the 159 classes of S14.

The number of ordered nonzero Fourier residues in the fiber for a with z zeros depends ONLY on m:
(q−1)^z [(q−1)^m+(q−1)(−1)^m]/q.
To see it, take the same character projector without the v-weights. A nontrivial character sums to −1 over nonzero residues. Thus the cardinality is a much coarser read than the signed coimage.

The 159 projective rows have only **35 distinct coefficient vectors** (b₁,...,b₆). Exactly three classes are identically zero: 000001,000111,011111. Exact null counts (not thresholded numerical zeros) are:

| h=d−6 | projective classes | unscaled multisets | ordered nonzero vectors |
|---:|---:|---:|---:|
| 0 | 142 | 826 | 94788 |
| 1 | 113 | 661 | 49698 |
| 2 | 80 | 470 | 37188 |
| 3 | 43 | 248 | 21348 |
| 4 | 34 | 197 | 20862 |
| ≥5 | 3 | 18 | 192 |

Here the last column counts a-vectors, not Fourier r-vectors; totals are 7^6−1. If the all-zero speed direction is explicitly included, its coefficient vector is 7 times the fifth finite difference (b_z=7(−1)^(7−z) binom(5,6−z)), hence null exactly for h<5. It is not a projective nonzero direction.

## 3. All-dimension maximum and exact rebound

For q7,s6, the common physical magnitude prefactor is 7^(5−h)/(2π)^6, and the sign is negative of the polynomial P_a. The exact maximizers of |P_a(h)| (digits sorted, smallest scalar representative) for all integer h≥0 are

| h | max class(es) | absolute integer P at first h |
|---|---|---:|
| 0 | 112233,112234 | 8 |
| 1..3 | 112233 | 36 |
| 4..5 | 111122,111144 | 2448 |
| 6 | 112244 | 95424 |
| ≥7 | 111111 | 635040 |

The last maximizing class has the magnitude polynomial
Pmax(h)=12·6^h−50·5^h+80·4^h−60·3^h+20·2^h−2.
The signed sequence for that class has the opposite coefficient vector, as expected from the common factor.

Exact proof/replay: generate the 924 length-six multisets of seven labels, discard all zeros, reduce each by lexicographic minimum over the six scalars, and form its six integer coefficients using the 63 T sets and seven l-values in the formula of §1. Compare P and −P lexicographically in descending base order (6,...,1). The leading candidate above has the largest vector. For each competing signed vector, take the coefficient difference D_z with maximal nonzero index j. The precise dominance test is
D_j j^H > Σ_(z<j)|D_z| z^H.
For H=10 all 318 signed comparisons with nonidentical coefficient vectors pass, hence hold for every later h by decreasing ratios z/j. For each nonzero vector, the analogous leading absolute coefficient test passes by H=16, ensuring no further nulls. Direct exact integer evaluation h=0..16 gives the tables; ties are literal identical magnitudes, not tolerance artifacts. Independent implementation confirms the three permanent zero rows, 35 distinct vectors, phase transitions and entire eventual interval.

The maximum first decreases h=0..7, rebounds through h=11, then strictly decreases forever. To certify this last claim, multiply the difference between successive normalized maxima by 7^(h+1); for h≥7 the sign is the sign of
−12·6^h+100·5^h−240·4^h+240·3^h−100·2^h+12.
At h=7,8,9,10 it is positive, at 11 and 12 negative; leading-term dominance holds from h=13 onward. Thus the rebound peak occurs at h=11 (ambient d=17), with |S|≈.30904437, after the h7 local minimum .210632698. Source S14/S15's short apparent decay or rebound is not a global monotonicity law. Eventually max |S|∼12·7^5/(2π)^6·(6/7)^h.

## 4. An exactly null residue fiber can still have nonzero physical signed sum

The named S12/S14 values, expressed in the integer projection before multiplying by the common physical signed factor, are

| class | h | exact P_a(h) | S_h approximate |
|---|---:|---:|---:|
| 123456 | 1 | 24 | -0.936535387 |
| 012345 | 1 | 3 | -0.117066923 |
| 112456 | 2 | 39 | -0.217410000 |
| 011124 | 3 | 0 | 0.000000000 |

In particular the last named wall (1,2,4,7,8,22), class 011124, is EXACTLY coimage-null at h=3, not just numerically small. Yet its actual six-support sum is 8241/36235892≠0 by [transfer 2269](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9). This directly refutes eliminating a named reciprocal relation layer simply because its unweighted residue sum vanishes. The archimedean reciprocal weights are missing from the linear contraction.

Archive lenses: [cyclic-difference Gram and restricted norm](https://github.com/eliottcassidy2000/each-problem/commit/894d47a551f60ed3d8439a9749221859b7591f2d), [actual support integrals](https://github.com/eliottcassidy2000/each-problem/commit/ac30014edcfb536c81f4f2619f736f591ecd9889), [named reciprocal support-six values](https://github.com/eliottcassidy2000/each-problem/commit/82ddf19bbb780e46dc80acc5ac1e7210a3dcadd9). This is an all-dimension exact finite coimage atlas, not a uniform reciprocal-tail estimate or unrestricted Lonely Runner theorem.
