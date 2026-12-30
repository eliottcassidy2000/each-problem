# A short relation-lattice gap forces the entire lonely-runner mask near independence

Source [claude S604, HYP-2154](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L68933-L68938). Its relation-poor decorrelation idea admits a quantitative, all-mask result without an unqualified Fourier series exchange or any assertion of NP-hardness.

Let v_1,...,v_k be distinct positive integer speeds, θ between0 and1/2, f(x)=1[||x||>=θ] as a periodic indicator, μ=1−2θ. Let L(V)={c∈Z^k:sum c_i v_i=0}. Suppose no nonzero c∈L(V) has all |c_i|<=N−1, where N>=2.

**Theorem.** The total variation distance between the entire named Boolean mask (f(v_i t))_(i=1)^k for Haar-uniform t and k independent Bernoulli(μ) variables is at most
\[
\frac{k(2+\log(N/2))}{N}
\le\frac{k(2+\log N)}N.
\]
Consequently the strict lonely measure differs from μ^k by at most the same amount. The bound is uniform in the actual speed heights; only the marked relation shortness is used.

Proof. Let K_N(x)=(1/N)(sin(πNx)/sin(πx))² be the normalized nonnegative Fejér kernel, trigonometric degree N−1. Put P=f*K_N. Then 0<=P<=1, mean μ, and P has frequencies only |c|<N. Since f is an arc indicator, ||f(·−t)−f||_1<=2||t||. Thus
\[
\|P-f\|_1\le \int_{-1/2}^{1/2}2|t|K_N(t)dt
 \le 2/N+\log(N/2)/N.
\]
The last inequality uses K_N<=N on [0,1/N], and K_N<=1/(4Nt²) on [1/N,1/2] from sin(πt)>=2t; integrate with symmetry. At fixed t generate independent binary variables X_i with probabilities P(v_i t). Their conditional disagreement with the deterministic named mask is at most sum_i |P(v_i t)−f(v_i t)|; integration and integer-speed Haar invariance bound the coupling error by k||P−f||_1.

The unconditional law of X is exactly the product Bernoulli law: for any pattern its probability is the integral of a product of k factors P(v_i t) or 1−P(v_i t). Each factor has frequencies c_i v_i with |c_i|<N. By the relation-gap hypothesis only the all-zero frequency tuple survives averaging. Hence the integral is the product of the respective means, exactly. The coupling proves the full named-mask TV bound (no factor 2^k is incurred). The event all ones gives the safe-measure statement; finite threshold endpoints have measure zero.

**Explicit natural-threshold corollary.** For k>=2, θ=1/(k+1), choose
\[
N=64k\lceil\log_2(2k)\rceil.
\]
Then any such relation gap yields strict lonely measure >0. Indeed μ^k=((k−1)/(k+1))^k>=1/9, from monotonicity of -2 sum_(j>=0) k^(-2j)/(2j+1)=k log((k−1)/(k+1)). Writing l=ceil(log₂(2k))>=2, use ln k<=l ln2, ln l<=l/2; the error is at most [(2+ln64)/2+ln2+1/2]/64 < .067 <1/9. Thus a floor-tight or hypothetical below-floor tuple must carry a nonzero relation with |c_i|<64k ceil(log₂(2k)). This is a finite quantitative inverse statement about actual integer speeds, not a characterization by an arbitrary short vector.

The same total-variation control applies to covering-depth histograms by taking their pushforward. It connects the previous [actual periodic independence compiler](https://github.com/eliottcassidy2000/proven-conjectures/commit/40a071d25220f71e89bf264fcb163063573fac27) (exact block independence) with the archived relation lattice (approximate full-mask independence), and avoids the [entropy counterexample](https://github.com/eliottcassidy2000/proven-conjectures/commit/7d8572242a1cb7ccf6abc75ca180a03f2e13eab5) by bounding the actual zero-cell probability rather than its entropy.

A short relation is not by itself evidence of lack of a lonely time, and the theorem does not settle relation-rich tuples, hardness reductions, or general LRC. No claim that identifying short relations solves the original problem.


**Sharper constant (independent review).** Retaining the exact log(N/2) error gives N=27k l with l=ceil(log₂(2k)). If l=2 then k=2, and the bound (2+ln54)/54<1/9 since ln54<4. For l>=3 use ln k<=(l−1)ln2 and ln l<=l/2, giving error <=[(2+ln(27/4))/l+ln2+1/2]/27 <[(4/3)+.7+.5]/27<1/9. Thus the relation threshold can be sharpened from 64 to the literal constant 27, without a numerical or asymptotic premise. The independent reviewer checked the Fejér integral, exact finite polynomial averaging and coupling argument.