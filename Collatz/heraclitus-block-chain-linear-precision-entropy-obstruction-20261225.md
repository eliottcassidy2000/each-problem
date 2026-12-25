# Plasma block chain: linear-bit entropy obstruction for growing central count windows

Actual source read [joint_digits.tex L1501–1828, EOF](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p03_long_parity_words/joint_digits.tex#L1501-L1828). Finished the adaptive-stage count and count-local binomial sandwich, stationarity common-prefix estimate, two-continuation collision Cauchy–Schwarz, clock Fourier recovery, and the final fixed-width obstruction. Entire file now read. Next actual input in [contents.tex](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/contents.tex) is reflected_words.tex L1.

The source's final proposition obstructs Haar offset mixing at fixed count width for a chosen initial 2-adic clock. It can be strengthened to a linear precision obstruction for *growing* width, and a full conditional entropy estimate. We use the source's proved point/count and suffix-moment conclusions; not an independent proof of the whole chain theorem.

Fix σ≥2, N=σn, k=floor(N/2), width L=L_N→∞ with L=o(√N). Let I=[k,k+L)∩Z and start the sparse-bit block chain with clock a_0=−k and ordinary nonnegative integer offset r satisfying r≤2^N/3^k. Write D=d_N, R=R_n, E=E_N. Given D∈I, the affine formula reads R=(3^D r+3^(D−k)K_N)/2^N+E, and its numerator before division by 2^N is an ordinary nonnegative integer (since D−k≥0 and C_N≥0). As R is 2-adic integral, R is an ordinary nonnegative integer. Since K_N<2^N,
                       0≤R<2·3^(D−k)+E.
This is a named exact count vs ordinary-height constraint, not a statement that a general 2-adic state can be read as a positive integer.

## Uniform conditional carry moment

Take α>0 from block_chain_error. The first block of each suffix of i blocks has conditional α-moment contribution Oσ(e^(−cσ i)) to E^α (reduce α≤1); this is the source's suffix proof. For the final count to lie in I, the earlier count at the beginning of this suffix must lie in [k−σ i,k+L). For i≤n/2 its probability is Oσ((L+σ i)/√N) by summing the uniform point bound. The late i>n/2 terms are exponentially small by their moment bound alone. Sum the α-powers by subadditivity. Thus E[E^α 1_{D∈I}] ≪σ (L+1)/√N. The source's count-binomial comparison, with H=L, gives Pr(D∈I)∼Pr(S_N∈I)∼√(2/π) L/√N. Consequently
                        E[E^α | D∈I]=Oσ(1)
uniformly in the displayed ordinary-offset range. The distribution of (D−k)/L conditional on I converges to Unif[0,1] by applying the same count-binomial estimate separately to any interval of length proportional to L. In particular its conditional mean tends to 1/2.

## Offset entropy has a linear ceiling even conditioned on the exact count

For a fixed d∈I set A_d=2·3^(d−k). The integer reference law on x≥0 proportional to (1+x/A_d)^(−1−α) has normalization Z_d≪α A_d, by monotone integral comparison. Nonnegativity of relative entropy gives H₂(R|D=d)≤log₂ Z_d+(1+α)E[log₂(1+R/A_d)|D=d]. The entropy may first be truncated, with the finite reference cross-entropy bounding its limit. By R<A_d+E and log(2+x)≪α 1+x^α, averaging over d∈I yields
    H₂(R | D, D∈I) ≤ E[D−k | D∈I] log₂ 3+Oσ(1)
                     = (½ log₂ 3+o(1)) L.
The exact count is kept in the conditioning; replacing it by a coarse interval label would miss the factor 1/2. In particular the same upper bound holds for H₂(R mod2^j | D,D∈I) for all j. The normalized conditional entropy defect against a uniform independent j-bit offset is at least j−(½ log₂3+o(1))L. This is a ceiling, not an asserted matching lower entropy bound.

## Joint total-variation obstruction at linear precision

Suppose j/L→ρ∈(0,∞). Let P_N be the conditional law of (D, R mod2^j) given D∈I. Let Q_N be the actual conditional law of D times independent Haar at j bits. For b=b_N→∞ with b=o(L), choose event
  D−k ≤ min(L−1, floor((j−2b−2)/log₂3)),
  R mod2^j ≥ 2^(j−b).
Under Q_N its probability tends to min(1,ρ/log₂3), since the offset upper set has probability 1−2^−b and conditional D is asymptotically uniform on its width. Under P_N the count restriction gives A_D≤2^(j−2b−1); since R is a nonnegative integer, the residue restriction forces R≥2^(j−b), and hence E≥2^(j−b−1) for large b. The conditional carry moment and Markov give probability O(2^(−α(j−b)))→0. Therefore
    **liminf TV(P_N,Q_N) ≥ min(1,ρ/log₂3).**
For ρ≥log₂3 the TV tends to one. This shows that uniform mixing over arbitrary starts cannot extend anywhere near a fixed positive fraction of the count-window width in bit precision. The source's actual admissible precisions are only O(log L); this obstruction is compatible with its theorem, and leaves the intermediate scales between log L and L unresolved.

Crosswalk: [irregular sparse-offset test](https://github.com/eliottcassidy2000/each-problem/commit/55d8437976c02bd19f6a82fef70940506f82ed43) is a lower-information smoothing criterion; the present theorem is an upper-information ordinary-integer obstruction. Shannon's [product-bank failure under fixed terminal shadow](https://github.com/eliottcassidy2000/each-problem/commit/c784c3b5c4232cf4a4b8e97f677c42605ee81c61) and Lagrange's [logarithmic independent-position limit](https://github.com/eliottcassidy2000/math/blob/ff460040e4066aec23e3a5a9732d25e8381a24dc/research/lagrange-logarithmic-independent-shadow-positions-20261225.md) similarly distinguish an actual restricted integer register from an unconditioned digital bank. This neither proves convergence nor rules out high entropy at other starting clocks.
