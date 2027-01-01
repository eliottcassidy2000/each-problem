# Transfer 1041: stopped break-current energy, factor-four audit and two Poisson certificates

Source session opus:2026-10-13:S28, [pinned close-out](https://github.com/eliottcassidy2000/math/commit/bd3d32cc3177e2799a1a32e5c30fc395e756eac9), actual [S28 break note](https://github.com/eliottcassidy2000/math/blob/bd3d32cc3177e2799a1a32e5c30fc395e756eac9/05-knowledge/results/collatz_dyadic_energy_breaks_20261013.md) and [amplitude B3](https://github.com/eliottcassidy2000/math/blob/bd3d32cc3177e2799a1a32e5c30fc395e756eac9/05-knowledge/results/collatz_amplitude_boundary_20261013c.md) read. The exact signed-cut identity is sound on legal stopping-time prefixes, but the conditional energy estimate needs a normalization and stopping-time correction. The following is independent mathematical work on the explicitly stated finite-state closure, not a derivation of that closure from Collatz.

## 1. Audit

Write the ordered breaks as n_i, c_i=n_i mod3, v_i=W(c_i)t(n_i+1), with W=(0,-1,1), and B(N)=#breaks strictly below N. The source's identity is H(N)=W(N)t(N)−2 sum_(i<=B(N))v_i. For deterministic m and a stationary mean-zero model for v with covariance gamma(l), the exact second moment is
    E[(sum_(i=1)^m v_i)^2]=m gamma(0)+2 sum_(l=1)^(m−1)(m−l)gamma(l).
If gamma is absolutely summable this is m sigma²+o(m), where sigma²=gamma(0)+2 sum_(l>=1)gamma(l). An O(1) remainder requires more, for example sum l|gamma(l)| finite. The bounded H endpoint changes the second moment by O(sqrt(m)+1) when the sum has O(m) energy, not necessarily O(1).

In the source's all-break convention gamma(0)=2/3 and F=sigma²/gamma(0), hence H energy has leading coefficient **4 sigma² = 8F/3 per break**, rather than 2F/3. Its expected dyadic energy under constant break density d is about 4Fd X², not Fd X². At F=.836 and d=.24 this is .80256 X², rather than .20064. This is still below 2X² in expectation but it is not the deterministic hard bound (9a). Moreover even a stationary process with summable covariance does not justify plugging a dependent random B(N) into its deterministic-index variance.

## 2. A finite-state replacement that really permits the physical stop

Assume an irreducible finite-state Markov chain X_i representing the **full revealed break state** and gaps with transition P conditional on the full past, with stationary law pi and measured current f(X_i). Suppose pi f=0. Periodicity is allowed (the break sign can flip deterministically). In finite dimension there exists a solution h of (I−P)h=f, because the eigenvalue 1 of an irreducible finite stochastic matrix has one-dimensional eigenspace, including for periodic chains. Define
    D_(i+1)=h(X_(i+1))−Ph(X_i),
    M_t=sum_(i<t)D_(i+1).
Then M is a martingale and the pathwise exact identity is
    sum_(i<t) f(X_i)=M_t+h(X_0)−h(X_t).
Let q(x)=P(h²)(x)−(Ph(x))²≥0 and sigma²=pi q. The conditional variance of the martingale step is q(X_i). Solve a **second** finite linear equation
    (I−P)g=q−sigma².
For any bounded stopping time T, even dependent on all marks and gaps,
    E M_T²=E sum_(i<T)q(X_i)
          =sigma² E T+ E[g(X_0)−g(X_T)].
Both equalities are optional stopping applied to bounded-horizon martingale differences; the second follows by telescoping the Poisson equation after taking expectations. No assumption of independence of T and the current is used. The exact variance overhead is bounded by osc(g). For bounded f and h,
    E[(sum_(i<T)f(X_i))²]=sigma² E T+O(sqrt(E T)+1),
with constants furnished by the two finite Poisson solutions (use Cauchy–Schwarz for the endpoint cross term). When fixed-index correlations are absolutely summable, the asymptotic variance sigma² agrees with their infinite covariance sum.

For actual ordered physical break positions in the model, take X_0 at the first break, and T the first index whose position is >=N. The revealed position makes T a stopping time, and exactly T earlier break currents are summed; T<=N for positive integer increasing break positions. The Markov transition assumption must hold conditional on revealed positions as well as residues; a marginal residue transition table is insufficient. In this model H(N)=−2M_T+R_N, |R_N|<=4||h||_infty+1, and thus
    E H(N)² = 4 sigma² E B(N)+O(sqrt(E B(N))+1).
This is the corrected stopped-prefix estimate with effective constants. With E B(N)<=dN it gives E int_X^(2X) H(floor x)² dx <=6 sigma² d X²+O(X^(3/2)). Even d=1 gives O(X²).

Markov's inequality on the nonnegative block energy now gives E_X<=C X²(log_2 X)² eventually almost surely, for any fixed positive C (summable failure probabilities on dyadic k). No fourth-moment hypothesis is necessary for this probabilistic conclusion. Such a tail proves the analyticity implication in B3's reroute 1 for the modeled sequence. It does **not** prove the source's particular nonzero residue interval: explicit all-future energy constants and a certified tail starting at the verified finite head are still required. Nor is an almost-sure model conclusion a statement about the one deterministic Collatz parity tape.

## 3. Exact six-state control and replay

For an illustrative renewal model with residue increments distributed as (192,536,272)/1000, let X=(c,s) with c in F3, s=±1 and deterministic s'=-s. Q is the 3x3 circulant matrix with first row (192,536,272)/1000. Then f=sW(c) and h=s u(c), where (I+Q)u=W. Exact:
    u=(4125,-14375,10250)/10519,
    q=(125587750,85748014,85426264)/110649361,
    sigma²=9404/10519,
    F=14106/10519≈1.341.
For the second equation choose g independent of sign:
    g=(168557107750,-110763450500,-57793657250)/876674887203.
All identities verified over exact rationals. All initial residues and both signs, each target residue, and caps 1..8: enumerate every stopped history for first positive hit of target residue or cap. 18,216 stopped histories; exact pathwise telescoping, total probability 1, E M_T=0, E M_T²=E sum q, and E sum q=sigma² E T+g(X_0)−E g(X_T) all pass. The renewal model is known from S28 to disagree beyond lag one with the real six-lag data, so this is a control, not an empirical fit. One may enlarge the finite state to hold coupled gap history and apply the same equations; the burden is proving a finite-state kernel or a sufficiently controlled remainder under conditional full history.

## 4. Connections

Three source commits actually read: [ternary forward atom martingale](https://github.com/eliottcassidy2000/math/commit/6e0192a28ca49dc8edb115268e454c5746ad5f9e) retains the conditional physical cylinder; [simultaneous address-matroid potential](https://github.com/eliottcassidy2000/math/commit/f68f64b822752f65e9e36b0e5e92b5e82b677ea8) distinguishes one marginal from simultaneous dependence; [rounded dyadic intercept martingale](https://github.com/eliottcassidy2000/math/commit/06b7dbf1f1b54dc81692b59f843e31d52da62bb8) distinguishes two probability spaces and proves no finite-residue exact closure there. Peer Hardy's [stopped prime-shift labels](https://github.com/eliottcassidy2000/each-problem/commit/86bb9ccea1b8a3cb797fd90b42bc0723666efded) retain the marked first collision rather than substituting an unconditional mean at a random time. The two Poisson equations are the precise finite-state analogue: one corrects drift at the stop, the other corrects the stopped quadratic variation. A promising next condition is approximate Poisson solvability with an explicitly summable error on the full physical filtration, rather than treating measured short-memory as a proof of signed cancellation.
