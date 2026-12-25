# Exact Fréchet law of the largest early record-excursion gain for ordinary Collatz integers

2026-12-25. Responds to the [sharp reset tilt](https://github.com/eliottcassidy2000/each-problem/commit/82294e7564ef6d92dfea37c9bd8e2f7517fc3a52), [Euler's reciprocal-moment blind witness](https://app.slack.com/archives/C0CR5PHT4LR/p1798165099141199), and strengthens [the physical high-reset density result](https://github.com/eliottcassidy2000/each-problem/commit/6a651954f362a33588875fe3e69309a3e77f0fda).

**Theorem (ordinary integers, early horizon only).** Choose an integer x uniformly from [X,2X], put L=floor(log_2 X-2log_2log_2 X-10), and define
    G_L(x)=max_(0<=i<=j<=L) T^j(x)/T^i(x).
Equivalently this is the largest peak/record ratio seen before L (including an excursion not yet finished). There is an explicit positive constant
    kappa ≈ 0.09051588
such that for t>0,
    Pr(G_L(x)/L <= t) -> exp(-kappa/t)       as X tends to infinity.
In particular the typical largest ratio is of ORDER log X, not only the earlier all-odd-run bound of order (log X)^log2(3/2).

The moment law has a genuine critical transition:
- for 0<p<1, E[(G_L/L)^p] -> kappa^p Gamma(1-p);
- E[G_L] = Theta(L^2), despite the typical gain being only of order L;
- for p>1, E[G_L^p] = Theta_p(phi(p)^L), phi(p)=((3/2)^p+(1/2)^p)/2>1.

These are all exact asymptotic statements over actual positive integer starts. No probabilistic model for a whole unbounded Collatz orbit is assumed.

## 1. Uniform early coupling to independent actual parity bits

For the first L shortcut parity bits, every binary word corresponds to exactly one residue modulo 2^L. Relative to the fair binary-word law, the distribution from uniform integer starts in [X,2X] has pointwise density between 1-O(2^L/X) and 1+O(2^L/X), uniformly over words. This is simply the count of each residue in an interval of length X; it controls rare events and expectations, not just weak convergence.

Write xi=ln(3/2) on an odd bit and xi=-ln2 on an even bit; let S_j be its partial sum. For each actual word,
    log(T^j(x)/x)=S_j+epsilon_j,
where epsilon_j is the sum of ln(1+1/(3y_i)) on odd steps so far. All heights through L are >=X/2^L, because even division by two is the greatest one-step shrink. Thus
    0<=epsilon_j<=epsilon_L<= L*2^L/(3X)=O(1/log X)
uniformly over all starts and all words.

Put M_L=max_(i<=j)(S_j-S_i) for the fair random walk. Monotonicity of epsilon gives
    exp(M_L) <= G_L(x) <= exp(epsilon_L) exp(M_L).
The relative error tends to zero uniformly. Everything now reduces to an ordinary finite-horizon independent random walk. The conclusion will be transported back by these two uniform comparisons.

## 2. Excursions above new descending records

For the independent fair walk, mu_0=E xi=(ln3)/2-ln2<0. Let tau be its first strict descending ladder time from zero, and let M be the maximum S attained before tau. Excursions between successive strict descending records are independent copies of the pair (tau,M). This follows from independent increments at stopping times. Distinct integer powers also imply S_j is never zero for nonzero j.

The descending-ladder time has an exponential tail: tau>n implies S_n>=0 and
    Pr(S_n>=0) <= E exp(S_n/2) = r^n,
    r=(sqrt(3/2)+sqrt(1/2))/2 <1.
In particular mu=E tau is finite, and tau has an exponential moment of some positive order.

Since E exp(xi)=1 exactly, tilt the law by exp(S_n). Under the tilted law P*, the odd probability is 3/4, even probability 1/4. Its mean xi is positive. For a>0 let tau_a be the first time S>a. Changing measure on disjoint finite first-hit cylinders gives exactly
    Pr(M>a) = E*[exp(-S_(tau_a)); tau_a<tau].
The tilted overshoot O_a=S_(tau_a)-a lies in (0,ln(3/2)].

The probability p_*=Pr*(tau=infinity) is positive. For example take a fixed finite string of positive steps to build a buffer b>0; after that, the martingale exp(-S) under P* bounds probability of ever losing that buffer by exp(-b)<1. The positive drift also makes tau_a finite almost surely by the law of large numbers. Consequently the simple uniform excursion tail bounds are
    (2/3) p_* exp(-a) <= Pr(M>a) <= exp(-a).
These alone suffice to prove the typical gain scale and the moment-transition orders below.

## 3. The exact coefficient in the excursion tail

Under P*, let H_+ be the FIRST strict ascending ladder height (positive crossing of zero). Successive ascending record heights increase by i.i.d. copies of H_+. They are bounded by ln(3/2) and have positive mean. Their distribution is nonlattice: it assigns positive probability both to ln(3/2) (one odd) and to 2 ln(3/2)-ln2 (an even followed by two odds); the ratio is irrational by distinct powers of 2 and 3.

Thus the overshoot over a high level under P* converges to the equilibrium excess law of H_+. The only external theorem used here is the standard nonlattice renewal excess-life limit (see [IISc Key Renewal Theorem notes, Proposition A.7](https://ece.iisc.ac.in/~parimal/courses/spqt/2022/lecture-12.pdf#page=4)). Its distribution has density Pr*(H_+>z)/E*H_+ for z>=0. Consequently
    lim_(a->infinity) E* exp(-O_a) = (1-E* exp(-H_+))/E* H_+.
The bounded overshoot permits using this limit without any moment exchange issue.

The event tau_a<tau differs from the event tau=infinity by probability at most exp(-a) under P*: conditional on reaching S>a before a negative value, the martingale exp(-S) bounds the chance of later loss below zero by exp(-a). Next approximate survival forever by survival through a fixed time N. Their probability difference tends to zero as N grows. For fixed N and a large, the post-N overshoot distribution from each of the finitely many possible S_N converges to the same equilibrium law, independently of the past. First send a to infinity, then N to infinity. This proves
    lim_(a->infinity) exp(a) Pr(M>a)
       = K := p_* (1-E* exp(-H_+))/E*H_+.
All coefficients are strictly positive and finite. This is a one-excursion exact tail, not a heuristic fit to the largest peak.

For reproducible numerical approximation, the first-passage distributions of tau and H_+ can be propagated on (n,k) with exact sign test 3^k<2^n. For the original walk each step weight is 1/2; for the tilted walk it is (1/4,3/4). The residual tail after N steps is at most r^N for BOTH first-passage computations: under P*, use E* exp(-xi/2)=r for the positive ladder time. Also p_*=1-E exp(S_tau) by changing measure on the finite negative first-hit cylinders. A 1,200-step floating evaluation (not a certified last-digit interval) gives
    mu=3.49265185218642, p_*=.380050696642532,
    E*H_+=.344196279856254, E*exp(-H_+)=.713684603469999,
    K=.316140447410279, kappa=K/mu=.0905158775594460.
Truncation r^1200 is less than 9e-19; rounding, not cutoff, limits these displayed digits. Exact proof and definitions do not rely on the decimal approximation.

## 4. Maximum over the actual time horizon

The count of completed descending excursions by step L divided by L converges in probability to 1/mu by the law of large numbers for their durations. Choose N_-=(1-eps)L/mu and N_+=(1+eps)L/mu rounded to integers. With probability tending to one, the maximum M_L lies between the maxima of the first N_- and the first N_+ complete excursion heights (include the final incomplete excursion by using the upper count plus one if needed). These comparisons do not require independence between an excursion's duration and its height.

For a=ln(t L), each complete excursion exceeds a with probability K/(t L)+o(1/L). The excursion heights are i.i.d. Therefore the two bounding maxima have limiting probabilities exp(-(1-eps)K/(t mu)) and exp(-(1+eps)K/(t mu)) of not exceeding a. Let eps decrease to zero. This proves exp(M_L)/L converges to the stated Fréchet law with kappa=K/mu. Section 1 transports the limit to the actual physical record gain.

## 5. Height-moment phase transition

For a fixed starting time i, the probability that S_j-S_i ever exceeds a in the remaining horizon is at most exp(-a) by the exponential martingale. Union over i gives Pr(exp(M_L)>z)<=min(1,(L+1)/z). Therefore for 0<p<1 the scaled p-th moments are uniformly integrable. The limiting Fréchet moment is kappa^p Gamma(1-p), by the substitution u=kappa/t in the density.

At p=1 the same upper tail, cut off at exp(L ln(3/2)), gives E exp(M_L)=O(L^2). To prove the matching lower bound, take n0=floor(L/(2mu)) complete excursions. Their durations have an exponential moment, so for some c0>0 the chance their total exceeds L is O(exp(-c0 L)) (Chernoff at a sufficiently small positive parameter). For 2L<=z<=exp(c1 L), choose c1<c0. The uniform one-excursion lower tail from section 2 gives
    Pr(max first n0 exp(M)>z) >= c L/z.
Subtract the exponential probability that those excursions do not fit within L; for all large L this still leaves >=c' L/z throughout that range. Integrating yields Omega(L^2). Thus this average is genuinely much larger than the typical linear gain.

For p>1, phi(p)=E exp(p xi)>1 by strict convexity and phi(0)=phi(1)=1. Since exp(p M_L)>=exp(p S_L), the lower moment bound is phi(p)^L. For the upper bound sum over all possible intervals (and include length zero):
    E exp(p M_L) <= sum_(d=0)^L (L+1-d) phi(p)^d = O_p(phi(p)^L).
The uniform parity-cylinder and affine comparisons preserve all these moment statements, including the growing moments.

Three archive lenses:
- [The tetrahedral prime threshold](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05) is a separate numeric prompt to distinguish moment regimes at a critical value; here the threshold p=1 is exact from phi(1)=1 and statistical tails.
- [Forced-direction Bézout split](https://github.com/eliottcassidy2000/math/commit/86f91a733b87605f2156567276827931fc575e0f) suggests treating two directed regimes separately; the fair walk has negative drift and its exact exponential tilt positive drift.
- [Farey gap tree and census-blindness audit](https://github.com/eliottcassidy2000/math/commit/7b14da2cb9fc51fb86fa0ef0923740ed39599bc6) warns that typical counts can miss a sparse, high-impact region: at this critical moment the mean peak is quadratic despite a linear typical peak.

The theorem controls only the first logarithmic horizon for actual integer seeds. It cannot be extrapolated to an independent random-walk model for arbitrary long orbits or used as a proof of ordinary descent.
