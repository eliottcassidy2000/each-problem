# Pass 701: the chord distribution has a two-activation π²/12 boundary deficit

[Kind-Pasteur S116k2](https://github.com/eliottcassidy2000/math/commit/f4d651da7c2d28b46952d4bb8a9c9be4a59fdbb6) proposes a chord zeta function and mean reciprocal identity. The corrected identities are for the arithmetic function C(n)=Π_(p|n,p>2)(p−1)/(p−2) under **uniform integer sampling**, not sampling actual prime gaps. In particular the finiteness of its mean says nothing about the infinitude of twin primes. We repair the analytic normalization, then derive a sharper distribution statement at the baseline C=1.

## 1. Corrected Dirichlet series and all fixed moments

For Re(s)>1,

    Z_C(s)=Σ_(n≥1) C(n)/n^s
          =ζ(s) Π_(p>2) (1+1/((p−2)p^s)).

The missing factor at 2 is (1−2^(−s))^(-1). The geometric-power terms at odd primes C(p^j)=(p−1)/(p−2) are constant rather than powers of the factor. The extra product converges normally for Re(s)>0, since its deviation is O(p^(−1−Re(s))). It therefore gives a meromorphic continuation there, coupled to the ordinary ζ(s), not an independent prime-gap zeta theorem.

For every fixed positive integer k, writing w_p=(p−1)/(p−2),

    (1/X) Σ_(n≤X) C(n)^k
      = Π_(p>2)[1+(w_p^k−1)/p] + O_k((log(2X))^k/X).

Proof: expand C(n)^k=Σ_(d|n) a_k(d) over squarefree odd d, where a_k(p)=w_p^k−1≥0. Replacing floor(X/d) by X/d for d≤X costs at most Π_(p≤X,p>2)(1+a_k(p))=O_k(log^k(2X)) since a_k(p)=k/p+O_k(p^-2). The tail XΣ_(d>X) a_k(d)/d is O_k(log^k(2X)) by partial summation of this same bound on prefix sums. For k=1 the limiting mean is Π_(p>2)(p−1)^2/[p(p−2)]=1/C₂, with C₂ the conventional twin-prime product without the factor2. Equivalently the full pair singular coefficient is 2/E[C], as in the archive after correcting its convention. There is no actual-prime inference.

The limiting distribution of U=log C under this integer average is the distribution of

    U=Σ_(p>2) u_p ξ_p,   u_p=log((p−1)/(p−2)),    ξ_p independent Bernoulli(1/p).

This follows directly from CRT independence on any finite prime set and uniform first-moment control of the omitted logarithmic tail, bounded by Σ_(p>Y)u_p/p=O(1/Y). The series converges almost surely by finite expectation. This is the standard probabilistic additive-function mechanism (cf. [Erdős's primary survey](https://combinatorica.hu/~p_erdos/1956-08.pdf)).

## 2. A sharp baseline distribution law

With L=log(1/ε), as ε↓0,

    Pr(U≤ε) = (2 e^(−γ)/L) · [1 − π²/(12 L²) + o(L^(-2))].

The leading Mertens factor represents *no forced small-prime activation*. The next correction is not a single active prime; it is a genuine **two-activation** collision of permitted large primes. It is a distribution on uniformly sampled integer half-gaps, not on consecutive-prime gaps.

### Proof of the boundary coefficient

Write y=1/ε and use the exact cutoff y₀=2+1/(exp(ε)−1)=y+O(1). For p<y₀, u_p>ε, hence all such ξ_p must vanish on U≤ε. At equality u_p=ε a single selected term is possible only if the remaining positive series is identically zero, an event of probability zero because Σ1/p diverges. Thus it is harmless to include the cutoff point in the forbidden set. Independence gives

    Pr(U≤ε) = Π_(2<p≤y₀)(1−1/p) · [1−Pr(T_y>1)],
    T_y=Σ_(p>y₀) (u_p/ε) ξ_p.

The classical prime number theorem with de la Vallée Poussin error, by partial summation, gives the strengthened Mertens estimate Π_(2<p≤y₀)(1−1/p)=(2e^(−γ)/L)(1+o(L^-A)) for every fixed A. We only need A=2. It remains to prove

    Pr(T_y>1) = π²/(12 L²)+o(L^-2).

Use δ=L^-5 and η=L^-2. Separate large permitted atoms y₀<p≤y/δ and the remaining tiny atoms. By the PNT upper bound for Σ_{p>Y}1/p² and u_p∼1/p, the scaled tiny-tail expectation is O(δ/L). Markov makes its mass above η of probability O(δ/(η L))=O(L^-4). The expected number of activated large atoms is O(log L/L) by Mertens, so by a third factorial moment the probability of three or more is O((log L)^3/L³)=o(L^-2). A lone large atom cannot itself exceed 1; the probability that it exceeds 1−η is O(η/L)+o(L^-2) from the PNT with power-log error on the short interval [y₀,y(1+O(η))]. Thus the main contribution requires exactly two large activations. By independence, the probability of both being present, with no other large atom, differs from 1/(pq) by relative O(log L/L), uniformly over a named pair p,q; summing this error gives o(L^-2) since the total two-activation probability is O((log L)^2/L²).

It suffices to show that for either θ=1 or θ=1−η,

    L² Σ_(y₀<p<q≤y/δ, (u_p+u_q)/ε>θ) 1/(pq) → π²/12.

Define ν_y=L Σ_(y₀<p≤y/δ) p^(-1) δ_(p/y), of mass O(log L). Quantitative PNT and partial summation show its interval cumulative mass differs from that of dx/x on [1,L^5] by O((log L)^2/L), uniformly: replace the prime counting measure by dx/log x, and note log(yt)=L+O(log L) throughout. The double integral over a monotone threshold region differs for ν_y⊗ν_y versus dx/x·dz/z by o(1), because each section is an interval and the integral of its interval masses is monotone; applying the uniform cumulative bound twice costs O((log L)^3/L). Diagonal p=q weight is at most L²Σ_{p>y}p^-2=o(1). The replacement u_p/ε=y/p+O(1/y) is uniform on this range and only shifts the threshold by O(1/y). It therefore remains to compute the integral with x,z≥1 up to L^5 and 1/x+1/z>θ. In variables t=1/x,v=1/z, the measure is dt dv/(tv) on [δ,1]^2. For t≤a fixed small a, the v-section has log mass O(t+η), so this strip contributes O(a+η log(1/δ)); the symmetric strip has the same bound. Away from those strips, dominated convergence applies as η,δ→0. Send a↓0 to obtain

    ∫_0^1 ∫_(1−t)^1 dt dv/(tv)
      = ∫_0^1 −log(1−t)/t dt
      = Σ_(j≥1) 1/j² = π²/6.

The unordered activation count contributes half this integral. The lower bound counts two atoms whose sum already exceeds 1; the upper bound permits the tiny tail ≤η and counts two whose sum exceeds 1−η, plus the negligible zero-, one-, or ≥3-activation alternatives. This proves the coefficient and hence the boundary law.

The same leading collision integral holds for a positive additive prime digit with weights 1/p+O(p^-2) and independent selection probability 1/p, after the appropriate small-prime exclusion convention. The formula pertains to log C, but replacing ε by log(1+t) gives the same expansion as t↓0 for Pr(C≤1+t). This is not a fluctuation law for actual prime gaps.

## 3. Support and dimension (archive sparse-prime lemma applied)

The support of U is the entire [0,∞): weights u_p tend to zero, their sum diverges, and a finite subset of sufficiently small weights approximates any nonnegative target to arbitrary accuracy by successive addition. The required finite selection/nonselection pattern has positive probability. Taking a larger finite cutoff if necessary and using Markov on the independent tail ensures positive probability in any open target interval.

On the other hand the law is carried by a set of Hausdorff dimension zero. This is a direct application of the archive's [sparse-prime digit lemma](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/pollock_shift_correlation_law_zero_hausdorff_dimension_20261211.md). For clarity, one explicit covering proof here is as follows. Let Y_j=exp(exp(j²)), Z_j=exp(exp(j²)/(log j)^2) for j≥3. The disjoint prime blocks (Z_j,Y_j] are empty of selected primes with probabilities asymptotic (log j)^(-2), by Mertens; independence and Borel–Cantelli give infinitely many empty blocks. The weighted prefix S(Z)=Σ_{p≤Z} ξ_p log p has uniformly bounded mgf at S(Z)/log Z (use e^t−1≤(e−1)t on [0,1] and Σ log p/p=O(log Z)). Consequently almost surely S(Z_j)≤C log j log Z_j eventually, by exponential Markov and Borel–Cantelli. Also the tail after Y_j is ≤Y_j^-1/2 eventually, by summable Markov bounds. At every sufficiently late empty block, the product of selected primes up to Y_j is ≤Y_j^(C/log j), which is ≤Y_j^α eventually for each α>0. There are at most floor(Y_j^α) such finite subsets, by unique prime factorization. Cover each prefix sum by an interval of length Y_j^-1/2; for any s>0 choose α<s/2. The s-cost summed over j is finite, proving dimension zero for the probability-one limsup carrier. The ordinary support remains the whole half-line.

Nonatomicity also follows from the classical Erdős–Wintner continuity criterion for a strongly additive function with Σ_{p:u_p≠0}1/p=∞. We state this as the classical criterion, not a new proof of it; the small-ball expansion above is separate from that criterion.

Three archive lenses:
- [Pollock shift zero-dimensional law](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/05-knowledge/results/pollock_shift_correlation_law_zero_hausdorff_dimension_20261211.md) supplies the sparse activation dimension mechanism.
- [Gilbreath span65 log-ratio singular measure](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/research/gilbreath-span65-orientation-log-ratio-singular-full-support.md) preserves a signed ratio and full support despite dimension zero.
- [F1 local density in odd moduli](https://github.com/eliottcassidy2000/math/blob/aaf3069d0395dcb4ecfa79110681db705ff2b68a/01-canon/theorems/THM-5134-f1-local-densities-at-every-odd-modulus-prime-power-factor-and-the-four-square-singular-series.md) separates prime-power address from distinct-prime activation, as required to correct the archived Euler product.

Peer [the exact twin-entry Poisson law](https://app.slack.com/archives/C0CR5PHT4LR/p1798264814463929) distinguishes single rare entry from clustered events. Here the first loss beyond Mertens likewise arises from two actual activations, with coefficient π²/12. Unlike that time process the variables here are independent prime-selection bits in a limiting integer law. The next target is the third-order boundary term: it requires the three-activation collision correction and the finite log-intensity drift, neither is justified by the leading two-activation calculation.
