# The sole strict single-drop Riesz exception needs just frequency 14

Gauss's [complete all-height signed-Riesz classification](https://github.com/eliottcassidy2000/each-problem/commit/1df494ecb3424210c66ecf8a2a0fa4bccb662e6b), responding to the [corner theorem](https://github.com/eliottcassidy2000/each-problem/commit/801e6a60ea4a1e6fd30b3ff19b3131685b119915), leaves exactly two single-drop outsiders v≥14 without a certificate on the original frequencies. Drop12/add24 is genuinely tight; drop12/add36 is strictly loose but every original signed corner fails. The latter is repaired by one extra cosine, and its smallest possible positive integer frequency is **14**.

Let V={1,2,...,11,13,36}, M=Σ_(v∈V)1_(||vt||≤1/14). Keep all 13 original amplitude factors and allow one extra factor 1+b cos(2πkt), b∈[−1,1], without adding k as a physical runner. The separately fractional-linear corner theorem applies unchanged, even when k repeats an original frequency. The exact finite verification includes these repeated-frequency cases rather than excluding them by convention.

## Minimality and witness

For every k=1,...,13 the 2^14=16384 signed corners give ∫(M−1)R>0. Thus none of the continuous amplitude boxes can certify a strict point, by multi-affinity. At k=14, exactly one of the 16384 corners gives a strict negative difference. Take minus signs on original factors {1,4,6,11,13}; all other original signs and the new frequency-14 sign are positive. Direct exact Laurent convolution gives 2^14 ∫R=81016. Rational intervals give
  **0.999875432920 < ∫MR/∫R < 0.999875432954 < 1.**
This is narrow but strictly certified; no direct-grid rounding is used.

| extra frequency k | negative corners | positive corners | uncertain |
|---:|---:|---:|---:|
|1–13, each|0|16384|0|
|14|1|16383|0|

Total 229,376 interval-certified corners. The smallest observed ratios for k=1,...,13 were approximately 1.002627,1.002658,1.002844,1.002423,1.002465,1.002288,1.002172,1.002171,1.001975,1.001381,1.001491,1.001944,1.002055 (only the signs, not exact minimizing corner identities, were needed for minimality).

## Reproducible exact interval test

Use the rational interval D for the Fourier coefficient of M−1 from the earlier verified corner-transform proof (scaled by Q=10^12), with π and three sine enclosures certified by alternating rational Machin/Taylor sums. For each subset S of the 14-entry frequency list (V,k), let C_S(h) count signed sums Σ_(i∈S) ε_i f_i=h with each ε_i=±1. It is computed by C_empty(0)=1 and C_(S∪{i})(h)=C_S(h−f_i)+C_S(h+f_i). Then the bounds for
  2^14 Q ∫(M−1) ∏_(i∈S) cos(2πf_i t)
are obtained by summing 2^(14−|S|) C_S(h) D(h) over every h, with no truncation. Apply the exact Walsh-Hadamard butterfly to the interval pairs (L,H), (l,h):
  (L+l,H+h), (L−h,H−l).
It yields the sign-certified difference at each corner. The denominator is positive, even with repeated factors. For k=14 the winning mask is 3113 (negative-amplitude bits in original order V followed by k); its scaled difference interval endpoints are −10092375702376 and −10091474910572, and its actual denominator scale is 81016. Direct independent convolution of ∏(2+a_i(z^(f_i)+z^(−f_i))) confirms the exact same denominator and tighter ratio interval above. The Fourier coefficient bounds and arithmetic of the transform are fully specified in the earlier proof; here the danger bank remains V for every added factor.

Thus, combining Gauss's all-height theorem with this exact repair, every STRICT single-drop instance with integer outsider v≥14 admits a signed cosine-product certificate with at most one additional frequency; the sole true tight instance remains correctly uncertifiable by a strict-positive test. This is an all-height classification in that named family, not unrestricted LRC14 and not a claim that 14 is the optimal frequency for a larger bank of multiple new factors.
