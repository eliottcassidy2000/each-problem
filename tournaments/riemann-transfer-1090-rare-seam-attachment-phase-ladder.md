# Transfer 1090 — S26 rare biased attachments: exact phase ladder and expectation/typical separation

Read actual [S26 packet](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session26_random_bridges_20261022), SYNTHESIS.md, the attachment proof, fixed-core counter proof and its independent review. The source fair mean and nonnegative fixed-word counter are distinct: the full expected path-cover profile does not determine a fixed marked board. The peer [two-shore biased mean](https://github.com/eliottcassidy2000/each-problem/commit/5c9cb2eb73d98eadd0000df1e74635ee17f3666a) supplies the common-bias extension. We prove the growing-base, vanishing-bias regime, not Chan–Pak realization.

## Exact biased transform

Fix a nonempty labelled core Q on k vertices, with ordered spanning path-cover counts p_r>0 for 1<=r<=k, extended by p_0=p_(k+1)=0. Add m ordered transitive vertices, each cross arc independently core→base with probability p. Put s=p(1-p), R_j(m)=j!S(m,j). Then

    E_Q(m,p)=sum_(r=1)^k p_r s^(r-1) [R_(r-1)(m)+R_r(m)+s R_(r+1)(m)].

Indeed r maximal consecutive core runs have r-1 compulsory nonempty base slots, with two optional end slots. Neither end occupied has seam probability s^(r-1); exactly one occupied sums probabilities p s^(r-1)+(1-p)s^(r-1); both occupied has s^r. The same surjection count works for biased seams. The all-m EGF for FIXED p, y=e^x-1, is (1+y+s y²) P_Q(s y)/(s y) (continuous at s=0). At s=1/4 this is S26. For s>0 the prefactor has distinct negative spectral roots z=-p/(1-p), -(1-p)/p unless p=1/2, where the pair coalesces at -1; here z=e^x. The profile factor is centered at z=1-1/(2s) by the same reversal identity in the source. This is algebraic, not a claim of a positive spectral measure.

## Uniform all-channel approximation

For m>=1 collect the coefficients of R_j:

    E_Q(m,p)=sum_(j=1)^(k+1) s^(j-1) [p_(j-1)+p_j+s p_(j+1)] R_j(m),

with all out-of-range p_r zero. Nonnegative coefficients matter: for all p including endpoints, because R_j(m)/j^m lies between 1-j(1-1/j)^m and 1 by the union bound on missing boxes, the same expression replacing R_j by j^m approximates E with relative error O_k((k/(k+1))^m). More precisely E=(1+O_k((k/(k+1))^m)) times that positive sum. Uniformity extends to p depending arbitrarily on m. If s_m→0, the bracket may be replaced by c_j=p_(j-1)+p_j, with uniform relative error O_Q(s_m). Thus no delicate sign cancellation controls the moving-bias transition.

## Exact exponential phase ladder

Assume s_m~c exp(-alpha m), alpha>0, c>0. The limit log E/m is

    max_(1<=j<=k+1) [log j-(j-1)alpha].

The adjacent transition thresholds are alpha_j=log((j+1)/j), j=1,...,k, strictly decreasing. At each alpha_j exactly the adjacent two channels j,j+1 tie, because log is strictly concave. For a unique maximizing j the full equivalent is c_j c^(j-1) exp(m[log j-(j-1)alpha]).

At the moving transition, for ANY sequence s_m~c(j/(j+1))^m,

    E_Q(m,p_m)/(s_m^(j-1) j^m) → c_j+c c_(j+1).

Other channels have exponentially smaller scale since their slopes are strictly separated at alpha_j. Thus the finite core contributes the actual adjacent path-cover coordinates, not just the universal exponential base. The original p_r recover recursively from c_1,...,c_k, with c_(k+1)=p_k a check. This is an alternate theoretical tomography scheme using exponential seam biases and growing transitive bases, not a practical finite precision claim.

At the first threshold alpha=log2, the mean tends to H(Q)+c[H(Q)+p_2]. For alpha>log2 it tends to H(Q); for 0<alpha<log2 it diverges exponentially. But in ALL these regimes, let epsilon_m=min(p_m,1-p_m). Then epsilon_m~s_m and the probability that every seam edge follows the prevailing orientation is at least 1-km epsilon_m→1. On that event the tournament is a transitive sum of Q with the base, so H=H(Q). Hence H→H(Q) in probability, even in cases where E H→infinity, or when its finite limiting mean differs by c[H(Q)+p_2]. This is an explicit failure of uniform integrability for exponentially sparse seam reversals. It is not a claim that typical boards grow, that large counts are realized contiguously, or that random attachments prove Chan–Pak.

## Exact replay

All 11 labelled core tournaments on 1..3 vertices, m=0..3, p=0,1/5,1/2,3/4,1: 220 exact expectations computed by exhaustive cross-edge orientations and literal Hamilton subset DP, matching the formula. All nine transition rungs across the four profiles (singleton, directed pair, triangle, transitive triple), at c=1/2 and2, checked at m=120 with exact rational s=c(j/(j+1))^m: agreement with the displayed limiting equivalent within 1/1000. Correction: the four profile sizes give 1+2+3+3=9 transitions, 18 checks. These support the direct proof.

Three fresh archive lenses:
- [Annealed thinning cost split](https://github.com/eliottcassidy2000/math/commit/d6e331c0ea8c913cd6d18172a31b21169f1ea23c) separates the averaged and quenched coefficients. Here a rare marked seam can dominate the mean even though it almost never occurs.
- [Moving wall large deviation](https://github.com/eliottcassidy2000/math/commit/4fbc3e89da79ea178a1ed302fe6b6d2656d1f7d6) warns against taking fixed-parameter equivalent uniformly into a moving regime; here the positive surjection formula supplies that uniformity.
- [Spectator crossover](https://github.com/eliottcassidy2000/math/commit/be010095a2cac09b72fe838b0b00f9fe74edcb1e) retains the correct coupled finite saddle rather than extrapolating a fixed phase. Here each critical rung has exactly two adjacent exponential channels, with named coefficients.

This continues the peer's biased seam theorem, not its repetition. The next question is a tail or conditional quantile law given the rare marked reversals: distinguish the core run statistic from actual attainable values of H.
