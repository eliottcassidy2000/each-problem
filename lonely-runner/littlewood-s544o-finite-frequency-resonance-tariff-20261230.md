# Quantitative finite-frequency decorrelation criterion (S544o)

Transfer 1838: [Oracle S544o](https://github.com/eliottcassidy2000/math/commit/c0f86f9f0fe156701d172f1440ccd4d06e68c55c). Independently audited by arithmetic_bridges. This gives an explicit sufficient condition for positive open safe mass in terms of short integer resonances. It is not an unrestricted LRC proof or a claim that all integer banks have no resonance.

Fix n≥3, m=n−1, positive integer speeds v_1,...,v_m. Let g(t)=1_{||t||≥1/n}, μ=1−2/n, and safe mass P=∫_0^1∏_i g(v_it)dt. Integer speeds always admit some integer resonances (for m≥2). The relevant question is their size and signed weight, not literal absence of all resonances.

## A positive finite Fourier approximation with explicit error

For integer L≥1, let
F_L(t)=L^−1(sin(πLt)/sin(πt))²,
J_L=F_L²/∫F_L².
The Fejér coefficients of F_L are 1−|k|/L for |k|<L, zero otherwise, so
∫F_L²=(2L²+1)/(3L)≥2L/3.
Hence J_L is a nonnegative probability density with Fourier support |k|≤2(L−1). On t∈[−1/2,1/2], F_L(t)≤min(L,1/(4L t²)), from the sine inequality and the geometric sum. Therefore
J_L(t)≤min(3L/2,3/(32L³t⁴)).
Split the first moment at |t|=1/(2L); integrating gives ∫||t|| J_L(t)dt ≤3/(4L) (indeed ≤3/(4L)−3/(8L³)). The translated interval indicator obeys ||g(·−s)−g||_1≤2||s|| by symmetric-difference length. Thus ~g=g*J_L satisfies
0≤~g≤1, ∫~g=μ, ||g−~g||_1≤3/(2L).
Integer multiplication of the circle preserves Lebesgue measure, so the same error holds after each v_i composition. Telescoping the product (all factors between zero and one) gives
|P−∫∏_i ~g(v_it)dt|≤3m/(2L).

## Exact finite weighted resonance lower bound

Write K=2(L−1) and let R_K be all integer vectors k∈[-K,K]^m satisfying k·v=0. These include zero. Fourier multiplication yields the *literal finite polynomial identity*
∫∏_i ~g(v_it)dt = Σ_{k∈R_K}∏_i ĝ(k_i) Ĵ_L(k_i).
With ĝ(0)=μ, for k≠0, ĝ(k)=−sin(2πk/n)/(πk), and |Ĵ_L(k)|≤1. Therefore define a_0=μ and a_k=min(μ,2/n,1/(π|k|)) for k≠0, or use the exact |ĝ(k)Ĵ_L(k)| for sharper bounds. Then
P ≥ μ^m − Σ_{k∈R_K, k≠0}∏_i a_(k_i) − 3m/(2L).
Zero frequency slots are allowed in the nonzero vectors, and the actual sine-zero marks can remove terms. This is a rigorous finite substitute for the unspecified additive-energy tariff in S544o.

In particular if no nonzero relation lies in the box [-2(L−1),2(L−1)]^m, then
P≥μ^m−3m/(2L).
Choose integer L>3m/(2μ^m). Any bank with this bounded-relation exclusion has a strict lonely time because the measure is positive and the equality walls are finite. For example powers (1,B,...,B^(m−1)) with integer B>2(L−1) have no such relation: reduce the relation modulo B repeatedly, forcing each coefficient zero. More generally a hierarchy with each new speed >K times the sum of preceding speeds suffices by its largest nonzero coefficient. This condition is substantial but intentionally restricted; an arbitrary primitive bank need not satisfy it.

## Interpretational scope

A positive independence term is not by itself a proof: the finite resolved resonances may dominate and the approximation tariff must be paid. This result sets both tariffs explicitly and avoids requiring an actually resonance-free integer bank. The [S542 residue-preserving temporal decoupling](https://github.com/eliottcassidy2000/each-problem/commit/e287888a35fdb20da8e24bb247c75537ef32c8ea) gives a complementary chamber-domain construction. [S537o's full-support signed cancellation](https://github.com/eliottcassidy2000/each-problem/commit/bc13946ba3dca1d54e3b670d2ba28d21a8e119f9) explains why merely counting resonances is not enough, and [S544's free observer area](https://github.com/eliottcassidy2000/each-problem/commit/b22b4df6a188fe7e8f91d09e480beedb46a01d85) separates an independently shifted observer from the actual marked time orbit. This finite-frequency bound resolves one precise sufficient regime without asserting that the missing arbitrary-bank inequality follows from any of these observations.
