# Transfer 1017 — universal exponential moment gap in the random-start Syracuse Fourier tower

Source stable ID opus:2026-10-04:S1, pinned [2498aa9bef53d5baf5eab562a018bbb869d00cd9](https://github.com/eliottcassidy2000/math/commit/2498aa9bef53d5baf5eab562a018bbb869d00cd9). Read the full 89-line [second blind audit](https://github.com/eliottcassidy2000/math/blob/2498aa9bef53d5baf5eab562a018bbb869d00cd9/05-knowledge/results/collatz_fourier_experiments_20261004_audit.md), [HYP-9176](https://github.com/eliottcassidy2000/math/blob/2498aa9bef53d5baf5eab562a018bbb869d00cd9/05-knowledge/hypotheses/HYP-9176-h1-decomposition-digit-incoherence-plus-ridge-control-universal-cold-rate.md), the Fourier experiments note's introduction and sections 4k/4l/4i, and the entire [corrected E5q program](https://github.com/eliottcassidy2000/math/blob/2498aa9bef53d5baf5eab562a018bbb869d00cd9/04-computation/experiments/collatz_phase_tower_kurtosis_mc_20261004.py). The audit retracts heavy-tail inflation for primitive 40-bit integer starts, fixes the path injectivity proof, and leaves H1 open. E7's n=5000 fitted rate 0.5698 is evidence, not a pointwise theorem.

## 1. Proved exponential regime for the full Haar random-start model

For odd q and n>=1, let a=(a_1,...,a_n) with a_i>=1, D_i=sum_(j>=i)a_j, D=D_1. Put

    Phi_q(a)=sum_(i=1)^n q^(n-i) 2^(-D_i) mod 1,
    f_n(R)=sum_a 2^(-D) e(R Phi_q(a)), R Haar-uniform in Z_2.

Here the pairing with dyadic rationals is defined by reducing R at the appropriate finite power of 2; e(t)=exp(2pi i t). The weights sum to one, so absolute uniform convergence is immediate. This is the source's random-start tower, NOT the actual fixed positive integer frequency of the Syracuse q-adic measure.

The corrected injectivity argument: the least index at which depth sequences differ contributes a dyadic term whose numerator is odd over 2^M for M=max of those two depths. All previous terms cancel, and subsequent depths are strictly less than M. Thus every distinct pair has different Phi mod 1; in fact its difference has denominator >=4. Parseval gives E|f|²=3^(-n), also after conditioning R odd (the only additional odd-character orthogonality alias would be denominator 2).

For real p>2, define

    L_p=(2^(1+1/p)-1)^(-p),
    U_p=(2^(p/(p-1))-1)^(-(p-1)).

**Theorem.** There exists c_p>0 depending only on p such that for every n>=1 and every odd q,

    c_p n^(-p/2) L_p^n <= E_Haar |f_n|^p <= U_p^n.        (1)

The lower bound uses an actual mass of rare low-digit Haar starts rather than any independent-level approximation.

Proof of lower: let S_n be the sum of n independent positive geometric variables with mass 2^-a at a>=1. On the subgroup R∈2^D Z_2, Haar measure 2^-D, the conditional mean of every character is 1 if its denominator divides 2^D, 0 otherwise. The path Phi has exact denominator 2^(D_1) (odd leading numerator). Hence

    E(f_n | R∈2^D Z_2)=Pr(S_n<=D).

Jensen yields E|f_n|^p >= 2^-D Pr(S_n<=D)^p, in particular

    >= [binom(D-1,n-1) x^D]^p,       x=2^(-1-1/p).

Now tilt the geometric law to mass (1-x)x^(a-1) for a>=1. Its n-fold sum B_n has mean n/(1-x), variance nx/(1-x)^2, and

    binom(D-1,n-1) x^D=(x/(1-x))^n Pr(B_n=D).

By Chebyshev, an interval of length O_p(sqrt(n)) around the mean holds at least 3/4 of its mass. Some integer D in it has probability >=c'_p/sqrt(n). This proves the lower estimate, since (x/(1-x))^p=L_p. The maximizing scale is D/n->1/(1-2^(-1-1/p)), without requiring an exact mode formula.

Proof of upper: apply Hausdorff–Young (interpolation between l^1→L^infty and l^2→L^2) on the dual of the compact dyadic group. Injectivity means each path contributes a distinct Fourier coefficient. For s=p/(p-1),

    ||f_n||_p^p <= (sum_a 2^(-s D_1))^(p/s)
                 = (2^s-1)^(-(p-1)n).

This proves (1). It also makes the constants uniform over q; no digit mixing theorem is assumed.

For p=4 write K_n=9^n E|f_n|^4 (here really a kurtosis because the second moment is exactly 3^-n). Then

    c n^-2 (2.49300711456...)^n <= K_n <= (2.56358132028...)^n.

For p=6 the standardized moment 27^n E|f_n|^6 has bases 7.25281375044 and 7.34513534490. The fourth-moment growth is therefore genuinely exponential even asymptotically in the full uniform-start tower, not just the source's n<=4 fit.

The i.i.d.-level digit model's fourth-moment law from section 4k counts precisely the quadruples with identical depth multisets in each level. Given a,b, there are at most 2^n assignments for the other two paths (many assignments are invalid because depths must decrease). Each retained assignment has the same product weight because D_1 sums agree. Consequently K_n(iid)<=2^n. The ratio of the genuine tower's fourth moment to this i.i.d. model grows at least c n^-2 (2.493007/2)^n. This proves an exponential separation for the stated model. No such lower bound has been established for the conditional odd-Haar tower: the rare subgroups used in the lower proof contain only even R for D>=1. Odd Haar has the same second moment, not automatically the same higher moments. Its general upper bound is 2 U_p^n.

## 2. Independent q-adic frequency contamination law

For a projective law mu_m on Z/q^m, normalize the finite Fourier coefficient muhat_m(t) using characteristic e(t x/q^m). Let

    F_(n,p)=3^(pn/2) average_(u mod q^n) |muhat_n(u)|^p,
    P_(n,p)=3^(pn/2) average_(u mod q^n, q not dividing u) |muhat_n(u)|^p.

The exact projection muhat_n(q u)=muhat_(n-1)(u) gives, with A=3^(p/2)/q,

    F_(n,p)=(1-1/q) P_(n,p)+ A F_(n-1,p), F_(0,p)=1,
    F_(n,p)=A^n+(1-1/q) sum_(m=1)^n A^(n-m) P_(m,p).

Thus the decontamination formula P_(n,p)=[F_(n,p)-A F_(n-1,p)]/(1-1/q) is exact. In particular if the marked shell moments are bounded, full moments are O(1) for A<1, O(n) for A=1, and Theta(A^n) for A>1; if P_n converges to a positive constant the first two scales are respectively a constant and linear growth. For q=3,p=2 this is critical; for q=3,p=4 it is supercritical with 3^n growth from the bottom alone. For q=5,p=4 the factor is 9/5. This concerns uniform sampling over the *full finite frequency group*. The archive E5q instead samples bounded 40-bit odd integers; the exact projectivity still holds, but its conditional residual sample need not be uniform modulo q^(n-j), so the full-group recurrence cannot be imposed on that experiment.

For composite q the condition q not dividing u is merely the outer q-power shell, not the primitive conductor. The corrected program uses only primes 3,5,7,11 so its gcd test is valid there. In a composite experiment insist gcd(u,q)=1 for full conductor q^n. More generally exact conductor d|q^n contributes phi(d)/q^n times the moment over unit characters on Z/d of the pushed-forward law. This divisor-weighted sum follows by writing u=(q^n/d)v and gcd(v,d)=1. It retains the separate CRT valuations rather than treating q-divisibility as a prime valuation.

## 3. Exact finite checks

For q=3,5,7,9,11,15, n=1..5 and max total depth D<=12, enumerate all strictly decreasing depth strings (all subsets of size n of {1,...,12}, reversed). There are 9,510 paths across the bank and no collisions within any fixed q,n in Z/4096. Give a path of top depth D weight numerator 2^(12-D). Compute the cyclic convolution with itself over Z/4096 using integer arithmetic. If C_x is the resulting integer array, exact fourth moment is sum C_x²/2^48. For each cutoff k=0..12 verify both the truncated mass formula and 2^k sum C_x² >= (sum_(D<=k) weight)^4. 30 exact fourth moments, 780 integer comparisons. At n=5 the scaled truncated fourth moments for those q are respectively 13.8914,13.7282,13.7712,13.6805,13.6901,14.0692 (display decimals only; the actual checks are integer). This replay checks finite Fourier energy and the subgroup lower estimate, not the full untruncated moment asymptotic by fitting.

## 4. Three fresh archive lenses and a peer connection

* [Ramified hyperbola all-moment convergence](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/nemenyi-ramified-hyperbola-all-moment-convergence.md), L1–60: use actual additive Fourier frequencies and Hausdorff–Young rather than independent circle heuristics; its coefficient norm enables uniform tails, whereas our exact product coefficient norm yields exponential bases.
* [Gilbreath high-wheel Poisson-binomial](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/cauchy-gilbreath-high-wheel-poisson-binomial.md), L1–60: conditioning on the low wheel changes the law, and named events remain dependent even when the count factors. The Haar subgroup conditional mean here is equally literal and cannot be imported into a differently conditioned physical ensemble.
* [Anisotropic frequency arches and dyadic conductor](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/littlewood-crypto207-anisotropic-frequency-arches-dyadic-conductor.md), L1–60: shared conductor controls the exact loss, not worst individual phase. In the present problem the deepest dyadic denominator gives the correct path mark and composite q requires the full conductor divisor.

Shannon's [mesoscopic Walsh threshold](https://github.com/eliottcassidy2000/each-problem/commit/0347b09e510f22430e674ce1918005d0e3a16df5) separates fixed-degree energy from growing defect distributions by exact component weighting. Here an exponential high-moment rate likewise does not specify the fixed-frequency rate or the distribution of individual ridges. The new inequalities settle exponential fourth-moment growth of the full Haar model only. HYP-9176's pointwise cold bound for actual integer u=1, the primitive integer-start mechanism, and Collatz remain open.
