# Biased-prefix trimmed critical moments for peak and area

This closes the missing increment estimate in [Euler's biased endpoint cutoff](https://app.slack.com/archives/C0CR5PHT4LR/p1798463905940629), extending [Hadamard's fair trimmed crossover](https://app.slack.com/archives/C0CR5PHT4LR/p1798463874951769) and [the untrimmed fair crossover](https://github.com/eliottcassidy2000/each-problem/commit/f9c4351f98c3c2c8e835166adcfb77fa8590d6af). Biased bits constitute a reweighted finite-prefix model, not natural integer sampling.

Let X be 3/2 with probability beta in (0,log_3 2) and 1/2 otherwise. Let m(q)=E X^q, kappa>0 be the unique positive root m(kappa)=1, p_*=beta(3/2)^kappa, Delta=p_*-beta>0, nu=m'(kappa)>0. Let t→infty, sqrt(t)<<h<<t, and guard E_h={|#odd in first j-beta*j|<=h for every j<=t}. Set q= kappa+c/h (fixed real c). Define W_j=prod X_i, G_t=max_{0<=j<=t} W_j, B_t=sum_{j=0}^t W_j. Then
E[G_t^q 1_Eh]/h -> A_kappa Psi(c)
E[B_t^q 1_Eh]/h -> C_kappa Psi(c)
where
Psi(c)=integral_0^{1/Delta} exp(c nu u) du,
A_kappa=E_{Q_kappa}[(1-exp(-kappa inf_{j>=1} S_j))_+],
C_kappa=E_{Q_kappa}[(1+R)^kappa-R^kappa],
R=sum_{j>=1}prod_{i<=j} X_i^{-1},
S_j=sum_{i<=j}ln X_i,
and Q_q is the q-tilted multiplier law X^q/m(q).
Both constants are finite and strictly positive. The convergence is uniform on compact c intervals. Conditioning by E_h gives the same result, since P(E_h)->1.

At beta=1/2 we recover kappa=1, p_*=3/4, C_kappa=1, Delta=1/4 and the factor integral_0^4. For general beta the endpoint sum alone cannot substitute for C_kappa: the actual area increment has a nontrivial finite correction.

## 1. Uniform integrability of the tilted area increment
Strict convexity of m gives m(s)<1 for 0<s<kappa. Choose r with max(kappa-1,0)<r<kappa. For q near kappa, E_{Q_q} X^{-r}=m(q-r)/m(q)<rho<1. Consequently R_j=sum_{ell=1}^j inverse products has uniformly bounded r-moments under all those Q_q. For r<=1 use subadditivity, for r>1 use the L^r triangle inequality, in each case summing a geometric series. R_j converges almost surely under Q_kappa by positive tilted log drift. The increment g_q(x)=(1+x)^q-x^q is bounded by C(1+x^a) uniformly near kappa for some 0<=a<r (use its integral derivative outside x<=1, and continuity on a compact interval). Thus there exists eta>0 with uniformly bounded (1+eta)-moments of g_q(R_j). Also
lim_{J->infty} limsup_{q->kappa} sup_{j>=J}|E_{Q_q} g_q(R_j)-C_kappa|=0.
Indeed the tail R_j-R_J has uniformly vanishing r-moment as J→infty, by the same geometric estimate; then use compact continuity and uniform integrability. On the limiting law the expectation is positive.

The peak increment a_q=(1-exp(-q min_{1<=ell<=j}S_ell))_+ is bounded by 1 and converges in expectation, uniformly near kappa, to A_kappa as j→infty and q→kappa. For uniformity use any r0 in (0,kappa), for which E_Qq X^{-r0}<rho0<1, to geometrically bound the probability an additional late step changes a positive minimum (which is at most ln(3/2)). Positivity follows from a sufficiently long initial all-up run under the positive-drift tilt followed by no excursion below a fixed small positive level.

## 2. Mixed-law truncation and sharp integral
For the jth increment of the qth power of G or B, factor out W_j^q and reverse the first j multipliers. Under the mixed law Q_q for the first j bits and the original law for the rest, the integrand is respectively a_q or g_q(R_j), evaluated in the reversed first-j sequence, multiplied by 1_Eh in the actual original order. The prefactor is m(q)^j. The increment identity is purely pathwise before the change of measure, so leaving the guard in its original physical order is essential.

For j<=(1-epsilon)h/Delta, the expected excess odds in the mixed law at every prefix has maximum (p_q-beta)j<=(1-epsilon/2)h eventually, where p_q=beta(3/2)^q/m(q)=p_*+O(1/h). The fluctuations about that expected path are independent bounded centered increments. A maximal Hoeffding bound (or maximal variance bound for small probability) shows the full guard occurs with probability 1-o(1) uniformly here, since h>>sqrt(t). Uniform integrability from section 1 allows the guard to be removed inside these increments with error o(1).

For j>=(1+epsilon)h/Delta, at prefix j alone the guard requires deviation below the tilted mean by a fixed fraction of j. A standard binomial Chernoff estimate gives mixed guard probability <= exp(-c_epsilon j), uniformly for q near kappa. By boundedness of the peak increment and Hölder using the uniform (1+eta)-moment for area, the guarded increment is exponentially small in j. The prefactor m(q)^j<=exp(O_C(j/h)) is absorbed, even when c>0 and t/h is large. Summed contribution divided by h tends to zero. The transition band of length O(epsilon h) is controlled by uniformly bounded increment expectation and bounded prefactor there, so costs O(epsilon).

Finally log m(kappa+c/h)=nu*c/h+O_C(h^-2), since m(kappa)=1. Sum the unguarded early increment asymptotics up to (1-epsilon)h/Delta, divide by h, and use the Riemann sum. Fixed initial terms vanish, the guard probability tends to one, and epsilon→0 gives the displayed formulas. The entire argument is uniform for c in compact sets.

For fair bits the earlier relative dyadic residue comparison transfers the exact moments on the physical shortcut early window with t=floor(lambda log2 M), lambda<1, keeping the same guard. For biased bits this requires intentionally reweighting root cylinders, not claiming natural frequencies. No late-window estimate or positive integer convergence is deduced.

## Archive bridges
- [Address-coordinate derivative repair](https://github.com/eliottcassidy2000/math/commit/ebe16aba82372fb40070a562708bd5788bc469c2): the derivative nu is not enough alone; a named inverse-perpetuity increment keeps the missing area register.
- [Sieve/coarse/decorrelation regime split](https://github.com/eliottcassidy2000/math/commit/90e46cf07cd2a804fdeea5a7a49fc228ca6e7f86): the small transition band, uniformly admitted side and exponentially suppressed side need separate bounds.
- [Moment master-series reconstruction](https://github.com/eliottcassidy2000/math/commit/c462b0648af4bc8a1e3a20d1452b637b3328afb8): the generating function near its critical root yields a universal shape only after the true moment increment has been identified. This is a proof-method analogy, not a transfer of the paper's counterexamples.
