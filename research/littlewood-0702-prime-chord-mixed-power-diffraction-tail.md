# The genuine Fourier read of the chord: sharp mixed-power denominator tails

Archive transfer 702/5413. Source [Kind-Pasteur S116k3](https://github.com/eliottcassidy2000/math/commit/33be08c15c095050cba1b5268bd27216b8b8928e), extending [the baseline distribution](https://github.com/eliottcassidy2000/each-problem/commit/589fde97b7fe883ddecb653c023e89c4e2cb7c3e). The archive's weighted gap-count bar chart is not diffraction, and its nonzero sample correlations do not establish long-range order of primes. Here is an exact spectral theorem for the arithmetic function itself, with a quantitative tail for *every pair* of integer powers. The first-power Ramanujan series is classical; the contribution here is the mixed-power tail and its application to a reproducible audit.

## 1. Local Fourier register

Put C(n)=∏_{odd p|n}(p−1)/(p−2), F_k(n)=C(n)^k for positive integers k. Set

    b_k(p)=((p−1)/(p−2))^k−1,
    M_k=∏_{p>2}(1+b_k(p)/p),
    r_k(p)=b_k(p)/(p+b_k(p)).

The Cesàro mean is M_k. Every positive integer power has bounded mean, by expanding F_k into the nonnegative squarefree divisor weights b_k(d), with ∑b_k(d)/d finite. For a cutoff y define F_{k,y} using only primes ≤y. Since 1≤F_{k,y}≤F_k,

    mean |F_k−F_{k,y}|² ≤ mean(F_{2k}−F_{2k,y}) → 0.

This establishes convergence in the Cesàro mean-square norm (also on each fixed shift). Each truncated function is periodic on the odd squarefree wheel. CRT factors its discrete Fourier coefficients: the local zero coefficient is 1+b_k(p)/p and every nonzero local character has coefficient b_k(p)/p. Therefore the limit coefficient at a reduced rational a/q is

    A_k(a/q)=M_k ∏_{p|q} r_k(p),  q odd squarefree;
    A_k(a/q)=0 otherwise.

Irrational frequencies vanish by periodic approximation. The zero character is q=1. All allowed rational modes occur; no prime-square mode occurs. This is the generalized [Ramanujan sum](https://ramanujan.sirinudi.org/Volumes/published/ram21.pdf) expansion, so the first-power case uses r_1(p)=1/(p−1)^2. Distinguish this from measuring primes or using their ordinal positions as a time variable.

By Cauchy–Schwarz, finite-wheel mixed correlations converge to the Cesàro correlation B_{k,j}(h)=mean F_k(n)F_j(n+h). Explicitly

    B_{k,j}(h)=M_k M_j ∏_{p>2}[1+r_k(p)r_j(p)c_p(h)],
    c_p(h)=p−1 if p|h, and −1 otherwise.

The local product and the grouped series both converge absolutely uniformly in integer h since r_k(p)r_j(p)=O_{k,j}(p^−4). The mixed spectral measure on the circle is positive pure point, with mass A_k(a/q)A_j(a/q) at each allowed reduced fraction. Its Fourier coefficients are B_{k,j}(h). In particular B_{k,j}(0)=M_{k+j}. A primorial sequence h_y=∏_{3≤p≤y}p has B_{k,j}(h_y)→M_{k+j}; for shifts avoiding every odd p the factor is 1−r_k(p)r_j(p), hence B has genuinely distinct values even at large h (powers of 2 give the minimal value). This recurrence holds for the chord, not for the actual prime gap process.

## 2. Sharp quantitative loss for a denominator cut

Let T_{k,j}(Q) be the total mass of lines with reduced denominator q>Q. Write R=kj and set

    a_p = p³(p−1) r_k(p)r_j(p)  (p>2),
    a(q) = ∏_{p|q}a_p on odd squarefree q, and 0 otherwise,
    H_{k,j} = 2^(−R) ∏_{p>2}(1−1/p)^R (1+a_p/p).

Then, as Q→∞,

    T_{k,j}(Q) ~ [M_k M_j H_{k,j}/(2 (R−1)!)] · (log Q)^(R−1)/Q².

Indeed each denominator contributes φ(q) equal lines, hence the denominator mass is exactly M_k M_j a(q)/q³. The Taylor expansion of b_k(p)=k/p+O_k(p^−2) gives r_k(p)=k/p²+O_k(p^−3) and a_p=R+O_{k,j}(1/p). In particular H is positive and finite. For Re s>1,

    ∑ a(q)q^−s = ζ(s)^R H(s),
    H(s)=(1−2^−s)^R ∏_{p>2}(1−p^−s)^R(1+a_p p^−s).

In each odd local factor the linear coefficient is a_p−R=O(1/p); all other terms have degree at least two, with coefficients uniformly bounded for fixed k,j. Thus the Dirichlet coefficients h(d) of H(s) satisfy ∑ |h(d)|/d^σ<∞ for every σ>1/2. Convolution with the R-fold divisor function d_R yields the mean law

    ∑_{q≤x} a(q) ~ H(1)x(log x)^(R−1)/(R−1)!.

For completeness, the elementary estimate ∑_{n≤z}d_R(n) ~ z(log z)^(R−1)/(R−1)! and the corresponding O_R(z(1+log z)^(R−1)) upper bound follow by induction, summing d_{R−1} over multiples and comparing ∑_{n≤z} log(z/n)^(R−2)/n to its integral; R=1 is floor(z). Applying this to the convolution and dividing by x(log x)^(R−1) permits dominated convergence over d, using ∑ |h(d)|/d<∞. Partial summation over q>Q now gives the asserted 1/2 factor. In detail, if A(x)∼K x(log x)^(R−1), the tail equals −A(Q)/Q³ + 3∫_Q^∞ A(x)x^−4 dx ∼ (K/2)Q^−2(log Q)^(R−1).

Because every spectral weight is positive, truncating the correlation series at q≤Q gives uniform error at most T_{k,j}(Q), and equality at h=0. This is an exact worst-lag sharp law, not just a pointwise heuristic. For k=j=1 the log disappears and the mass is M_1²/φ(q)^3 on each allowed denominator q; for k=1,j=2 there is one log, and for k=j=2 there are three logs. The coordinate-wise prime cutoff instead has a lost mass O_{k,j}(∑_{p>y}p^−3)=O_{k,j}(y^−2), since its relative missing mass is 1−∏_{p>y}(1+(p−1)r_k r_j)^−1. The two cutoffs price different physical banks.

## 3. Archive audit and reproducible checks

The source's odd_prime_factors fails to remove powers of two before odd trial division; e.g. g=4 becomes a fictitious prime 4, returning chord 3/2 instead of 1, while g=6 loses its legitimate factor 3 (the source residual is 6, not 3). Its archived relative prediction error is 165.9%, and next-gap classifier scored 0/17, contradicting its own final summary. The predictor also misuses a prime-pair singular series as a consecutive-gap forecast without charging intermediate primes. The anomaly statistic normalizes a finite gap bank against all gaps without an overflow bin. The seven-tool claim cannot be certified from these outputs.

Recomputed all primes up to the endpoints below, using only adjacent odd primes (exclude 2→3):

| upper endpoint | gap count | corrected mean C | old buggy mean |
|---:|---:|---:|---:|
| 1,000,000 | 78,496 | 1.5003002528 | 1.4905377017 |
| 10,000,000 | 664,577 | 1.5237109268 | 1.5188211192 |

At 1M the corrected weighted gap bars C(g/2)^2×count rank 6,12,18,30,10,24, with values 54196,32020,19636,13610.6667,12584.8889,10728. At 10M they rank 6,12,18,30,24,10. A bright gap-6 bar is an empirical statistic, not a Bragg peak. The weighted gap means do not prove convergence to the uniform-integer M_1 (nor do they disprove it).

A direct integer replay of all 1155 shifts on the 3·5·7·11 wheel for k=j=1,2,3 verifies 3465 correlation values. With integer local weights A_p=(p−1)^k and B_p=(p−2)^k, compare the raw cyclic dot product of the integer product weights against the product of the local dot products, A_p²+(p−1)B_p² for p|h and 2A_pB_p+(p−2)B_p² otherwise. These checks concern finite CRT only; the proof supplies the infinite limit.

## Archive connections and next question

- [Higher sieve polyspectral denominator tails](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/ramanujan-higher-sieve-polyspectra-reduced-denominator-tail.md): joint reduced denominator matters more than individual coordinate heights; the present rank-one chord family gives the full mixed-power constant.
- [Gilbreath radical-frequency readback](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/research/euler-gilbreath-residue-bias-fourier-radical-readback.md): absence of prime-power frequencies is a sharp structural restriction, not a missing numerical experiment.
- [Tournament quasicrystal parity matrix](https://github.com/eliottcassidy2000/math/blob/2ef336a84d496e5f1250702fa461a0099599f538/05-knowledge/results/quasicrystal_tournament_88.out): the finite order-six phase obstruction and the golden-quilt spectrum are examples of separating permitted modes from their actual weights. Here all odd squarefree modes survive and their weights have a sharp summable tail.
- The [peer's moving-lattice killed-height kernel](https://github.com/eliottcassidy2000/each-problem/commit/139fccfb8e9a3ed78427da6aa708fe369e162c74) retains an explicit nonconstant periodic factor rather than replacing it by a constant, an instructive contrast with the arithmetic pure-point law.

Next test: a joint lag-dependent weighting of actual successive prime gaps must retain the named interior composite guards; does an interval-avoidance sieve yield a tractable *conditional* spectral model, and how does it perturb these tail exponents? No assertion of a true prime-gap limit or a proof of Gilbreath follows.
