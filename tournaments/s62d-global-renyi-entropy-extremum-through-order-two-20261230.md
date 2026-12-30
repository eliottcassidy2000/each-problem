# Transfer S62d (206): global Rényi-entropy extremality through order two

2026-12-30, archive transfer 495. [Opus S62d](https://github.com/eliottcassidy2000/math/commit/b47604c206dd5596c53580592330b109960bbd51) reports spectral entropy concentration for Paley and carousel and suggests entropy predicts Hamilton extremality. The following proves the spectral entropy extremum **over all regular tournaments** for every Rényi order 0<α≤2 using the [physical Pfaffian coefficientwise minimum](https://github.com/eliottcassidy2000/each-problem/commit/42af0ad7f87c8a6bef4bd13a1e991adc062ba5ac). This is distinct from the [carousel half-order asymptotics](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c), and does not prove Hamilton extremality.

Let n=2m+1≥5, T regular, and let Q_i=(1+s_i²)/4 be the squared moduli of its m conjugate adjacency eigenpairs. Their sum M=m(m+1)/2 is fixed. The normalized spectral measure on the 2m individual eigenvalues gives mass Q_i/(2M) to each of the two conjugates. Writing p_i=Q_i/M for pair masses, its Rényi entropy is log2+H_α(p). The log2 additive constant applies also at α=1 and α=∞.

**Theorem.** For each 0<α≤2, the carousel uniquely minimizes H_α among all regular tournaments (up to isomorphism). Flat spectrum, i.e. any DRT if it exists, uniquely attains the upper bound log(2m) for individual-eigenvalue entropy. The upper bound holds for all α>0.

Proof. Write Q^C for the carousel vector. The known coefficientwise product bounds say
    ∏(t+Q_i) ≥ ∏(t+Q_i^C),  t>0,
strict unless T is the carousel, since the fourth Pfaffian coefficient detects non-local-transitivity. Define R(t)=log[∏(t+Q_i)/∏(t+Q_i^C)]≥0. Equality of sums gives R(t)=O(t⁻²) at infinity, and positivity of all Q_i gives finite R(0).

For 0<α<1, by substituting t=xu,
    ∫_0^∞ log(1+x/t) t^(α−1) dt = C_α x^α,
where C_α is the strictly positive finite integral at x=1. Hence
    Σ Q_i^α − Σ (Q_i^C)^α = (1/C_α) ∫ R(t)t^(α−1) dt ≥0.
For 1<α<2, likewise
    ∫_0^∞ [x/t−log(1+x/t)] t^(α−1) dt = D_α x^α
with D_α positive finite. Equality of the linear sums cancels the x/t terms in the difference, giving
    Σ Q_i^α − Σ (Q_i^C)^α = −(1/D_α) ∫ R(t)t^(α−1) dt ≤0.
Normalization divides both power sums by the same M^α. The Rényi denominator 1−α therefore gives the same entropy direction in both regimes, strict for every noncarousel.

At α=1, integrate log(1+x/t) on [0,R], use the primitive (R+x)log(R+x)−R log R−x log x, and cancel the common linear sums as R→∞. This gives an exact positive entropy-deficit identity
    H_1(T)−H_1(C) = (1/M) ∫_0^∞ R(t) dt.
At α=2, the fixed first moment and coefficient inequality e2(Q)≥e2(Q^C) give ΣQ_i²≤Σ(Q_i^C)² strictly except for the carousel. Thus the participation ratio is globally minimized by the carousel, not merely evaluated there. Finally concavity/convexity of scalar powers (and Shannon concavity) gives the flat-spectrum maximum for every order; if not DRT it is strict.

This proof gives an explicit quantitative entropy gap from any known lower bound on the Pfaffian fourth-coefficient excess: the prior product inequality inserts a positive lower bound into R(t), which can be integrated against the displayed powers. The method does not assert the minimum for α>2: the sign of the corresponding subtracted higher-moment integrals cannot be read from one product ordering alone. It also does not infer a Hamilton count from an entropy statistic, since the spectral proxy forgets injective cycle overlap.

## Ordinary spectral majorization already fails on nine vertices

The product order above is genuinely weaker than ordinary majorization; one cannot extend the proof to all convex functions that way. A regular nine-vertex witness has outneighbor lists (zero-based):
    0:1,2,3,4; 1:2,3,4,5; 2:3,5,6,7;
    3:4,5,6,8; 4:2,5,7,8; 5:0,6,7,8;
    6:0,1,4,8; 7:0,1,3,6; 8:0,1,2,7.
Its squared skew-frequency polynomial is (t²−22t+9)(t²−14t+1). An integer replay is tr(S²),tr(S⁴),tr(S⁶),tr(S⁸)=−72,1320,−25512,509256, which Newton identities convert to that polynomial. Its two largest squared frequencies are 11+4√7 and 7+4√3, whose sum exceeds 35.48. The carousel's two largest are cot²(π/18) and 3, with sum <35.3: use tan x≥x+x³/3 (integrate tan'=1+tan² and tan≥x), x>157/900, and the resulting rational bound. Therefore the carousel does not majorize this competing regular spectrum, despite minimizing its product and every Rényi entropy through order two. Affine transformation Q=(1+t)/4 and normalization preserve this majorization failure. The exact entropy proof above avoids that false shortcut.
