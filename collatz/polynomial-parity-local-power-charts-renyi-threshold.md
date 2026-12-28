# Polynomial parity carriers have an exact local power chart and a sharp Rényi threshold

The [fixed-template multiplicity frequency](https://app.slack.com/archives/C0CR5PHT4LR/p1798459671334739) and [power progression credit law](https://github.com/eliottcassidy2000/each-problem/commit/14d2ee211de2ae25aa9494e8a54ce02c67a25185) extend to *all target parity words simultaneously*. The polynomial sampling distribution is governed by local ramification order, with a sharp transition in its finite-resolution Rényi entropy.

Let P∈Z[x] be nonconstant. For a∈Z_2, let m(a) be the multiplicity of a as a zero of P(x)-P(a), and set m=max_a m(a). This maximum equals 1 if no 2-adic critical point lies in Z_2. Otherwise m>1 and the critical points are a finite set. For Haar U∈Z_2, write p_{t,r}=P(P(U)=r mod2^t); the length-t shortcut parity prefix has the same distribution up to the parity-code bijection.

The maximum template mass is Θ_P(2^-t/m). In particular this is uniform over arbitrary (possibly varying with t) target words, rather than just the all-odd word. For every fixed Rényi order q>0, writing H_q(t) in bits,

- if m=1, H_q(t)=t+O_{P,q}(1) at all orders, including Shannon and infinity;
- if m>1 put q_c=m/(m-1). For 0<q<q_c, H_q(t)=t+O_{P,q}(1), including q=1;
- at q=q_c, H_q(t)=t-(m-1)log_2 t+O_P(1);
- for q>q_c finite, H_q(t)=[q/(m(q-1))]t+O_{P,q}(1);
- H_infinity(t)=t/m+O_P(1).

This concerns the entropy of polynomial sample parity prefixes, not the entropy of an eventual Collatz orbit or a convergence claim. The threshold depends on the largest *actual Z_2 ramification order*, not the polynomial degree unless that ramification is attained.

## 1. Exact monomial charts

At a∈Z_2 expand P(a+X)-P(a)=X^k U_a(X), k=m(a), where U_a(0) is nonzero in Z_2. For sufficiently large R, write X=2^R z and

U_a(2^R z)=U_a(0)(1+B(z)),

where B is a polynomial over Z_2 with coefficients all divisible by 2^K, B(0)=0, and K>=v2(k)+2. This is possible because the coefficient ratios to the nonzero constant have bounded denominators and every nonconstant coefficient is multiplied by 2^R or higher.

The binomial series V(z)=sum_{j>=0} binom(1/k,j) B(z)^j converges uniformly as a restricted power series with coefficients in Z_2; for j>=1 its coefficient divisibility is at least 2^j, since v2(binomial(1/k,j))>=-j v2(k)-v2(j!)>=-j(v2(k)+1). Its k-th power is 1+B by the convergent formal binomial identity. In particular V=1+2W with W a uniform limit of integral polynomials, whose differences are divisible by z-z'. The map z->z V(z) is an isometry of Z_2: the difference at any two inputs is z-z' times a unit, because the residual from the identity is divisible by 2(z-z'). Thus it is bijective modulo every 2^t and preserves Haar. We obtain exactly

P(a+2^R z) = P(a) + 2^(kR) U_a(0) [z V(z)]^k.

This is not merely a first-order approximation. Every chart restricts the pushforward to a translated, scaled monomial measure. Choose disjoint small balls around the finitely many critical points P'=0; on their compact complement choose finitely many regular charts with k=1. (Two dyadic balls are nested or disjoint, so a finite cover reduces to a disjoint partition.) Thus the entire Haar pushforward is a mixture of finitely many exact charts with fixed positive weights and exponents k<=m, at least one equal to m. Scaling constants cause only a fixed shift in resolution and translation/permutation of the output bits. This argument also handles inseparable-looking reduction mod2: the characteristic-zero derivative is what supplies the finite chart decomposition.

## 2. Exact one-chart template probabilities

For Haar Z∈Z_2, target b mod2^T, chart Z^k:

- if b=0 mod2^T, the mass is 2^-ceil(T/k);
- otherwise let d=v2(b)<T. Unless d is divisible by k the mass is zero. If d=kr, set K=T-d. A solution must have Z=2^r U with U odd and U^k=b/2^d mod2^K. If k odd, this power map permutes the odd units and the mass is exactly 2^(-r-K).
- if k is even, let v=v2(k). A unit target is possible iff it is 1 mod2^min(K,v+2). Every such target has 2^min(K-1,v+1) roots in the odd unit group modulo 2^K (by the odd-unit power count from LTE, including K=1,2 explicitly). Hence the mass in that case is 2^(-r-K+min(K-1,v+1)).

The latter formulas are unconditional Haar masses, not conditional-on-being-odd probabilities. For a general chart output b0+2^e u Z^k, with u odd, impose the first e bits of b0, then apply the above to (b-b0)/(2^e u) and T=t-e. Multiply by the chart's input mass 2^-R and sum the finite chart list. This gives the entire finite word distribution by exact formulas. In particular all individual chart masses are O_{P}(2^-t/k) and a maximum-ramification chart at its center gives Omega_P(2^-t/m); summed over the chart list, the uniform maximum assertion follows.

## 3. Moment calculation

For the unscaled chart Z^k, on the shell v2(Z)=r, 0<=kr<T, the distinct image residues number Theta_k(2^(T-kr)); each has equal mass Theta_k(2^(-T+(k-1)r)). These estimates are uniform even for the final short shells, by section 2. Thus for fixed q>0 the probability power sum is comparable, with positive constants depending on k,q only, to

2^((1-q)T) sum_{0<=r<T/k} 2^(((k-1)q-k)r) + 2^(-q ceil(T/k)).

The second term is the zero output residue. If k=1 the distribution is exactly uniform. For k>1 the geometric sum has three regimes: negative exponent gives bounded factor, zero exponent gives Theta(T), positive exponent gives Theta(2^(((k-1)q-k)T/k)), and the latter yields total order 2^(-qT/k).

For a finite mixture p=sum_i w_i p_i, at every coordinate the q-power of the sum is comparable to the sum of q-powers of its finitely many components (constants depending only on q and mixture size); this remains true for 0<q<1 by reversing the convexity inequalities. Hence the global probability sum is comparable to the sum of chart power sums, including fixed shifts of t and fixed weights. The chart with maximum k=m determines the earliest threshold. For q<q_c all charts have exponent (1-q)t; at q=q_c the m charts have the extra factor t, dominating any k<m; for q>q_c their exponent -q/m dominates all charts with k<m (relative to -(q-1) and -q/k). Taking (1-q)^-1 log_2 gives the claimed Rényi law. For Shannon q=1, use monotonicity H_1>=H_{q0} for any fixed 1<q0<q_c and H_1<=t. For infinity use the maximum mass statement.

## 4. Explicit finite replay and scope

Censused P(x) modulo 2^t for t=8,12,16 exactly (residue counts) on four examples. At t=16:
- x² (m=2): H1=13.015625, H2=12, Hinf=8, with critical q=2.
- x³ (m=3): H1=14.0625, H2=10.430144..., Hinf=6, with critical q=1.5.
- x³-3x (m=2, critical points ±1): H1=13.409768..., H2=11.327574..., Hinf=7.994375....
- x³+x (m=1, no Z2 critical point): H1=14.216917..., H2=13.540568..., Hinf=12.830074....

The latter has degree three but no ramification on Z2: for x odd, 3x²+1≡4 mod8, while for x even the derivative is odd. Thus all entropy orders have full slope. The finite values are illustrative; the theorem is the analytic chart sum, not a fit.

Archive connections: [TIC pipeline visualization](https://github.com/eliottcassidy2000/math/commit/70b345d054dfc8f66957c56f202c591b51c0236f) separates lossless coordinate transforms from entropy compression; [Bonferroni binding-leg audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1306-from-kind-pasteur-2026-06-22-kps-s31u-honest-correction.md) cautions that high moments can be controlled by a different stratum; [seven-point sphere pencil](https://github.com/eliottcassidy2000/math/commit/d2dd623e65271d7d997acdd1263fbad1c67f98be) motivates local charts rather than one global polynomial index. Compare the prior [interval tournament spectral half-order threshold](https://github.com/eliottcassidy2000/each-problem/commit/ab06212d5b44a23e2740a099ac18e7690811473c): here the analogous critical Rényi order is above one, and the mechanism is ramification, not a Fourier eigenvalue tail. No equivalence between those two spectra is asserted.
