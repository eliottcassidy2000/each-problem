# Exact drift-conditioned corridor entropy, and a typicality constraint on long physical Collatz paths

2026-12-25. Extends [sharp drift and multiscale homogenization](https://github.com/eliottcassidy2000/each-problem/commit/e2496d74989682454130dd09d63337c14d1fb20a), [Euler's local occupation inverse](https://app.slack.com/archives/C0CR5PHT4LR/p1798163146775899), and the earlier exact [two-sheet population exponent](https://github.com/eliottcassidy2000/each-problem/commit/6d9d712bf880a421ccfb14d2f846d0d0c82ebaf1).

**Theorem.** Fix 3<C<9, rho=log_3 C-1, E=E(rho). Let S be the actual average scaled reciprocal height X/y_j over a confined window. There is a strictly concave entropy curve Q_C(s) for s in the interior of
    [2/(C ln3), 2/(3 ln3)]
such that the number of distinct integer starts in [X,CX] staying there for h=floor(log_2 X-2log_2log_2 X-10) steps with S in any fixed closed nondegenerate interval J inside this range is
    X^(max_(s in J) Q_C(s)+o(1)).
The same is an upper bound at the full dyadic horizon L=floor(log_2 X). In particular Q has a unique maximum E at one specific mean s*. A physical nonrepeating confined orbit whose duration has exponent E must spend asymptotically all its short windows near s*, and its macroscopic subwindows have that same reciprocal mean. Thus near-maximal duration forces a specific typicality constraint; not every sharp window population can support a near-maximal orbit.

## 1. Weighted entropy of the independent flexible runs

Use the ideal phase theta_j in [0,1), with legal sheet eta_j in {0,1}, and eta_j=1 only where theta_j<=rho. Define per-site ideal reciprocal
    g(theta,eta)=3^(-theta-eta).
The full scale-normalized reciprocal sum on a literal h-step confined path differs from sum_j g(theta_j,eta_j) by O(h^2/X) when the ideal log formula is based at its start. This follows from the positive logarithmic correction <=h/(3 X ln3) and bounded derivatives of the reciprocal on the corridor. For full-horizon upper counting use the shifted lower wall u+epsilon (and slightly increased rho) as in the previous note; the same difference bound holds.

For each phase at the start of a flexible run of length r, let W(theta) be its finite set of legal internal sheet paths. Since rho<1, r is bounded uniformly by R(C). Both singleton neighbors impose no restriction, so these runs are exactly independent for path counting. Write
    Z_theta(t) = sum_(w in W(theta)) 2^(t G_theta(w)),
    G_theta(w)=sum_(j in run) 3^(-theta_j-eta_j(w)).
Here t is a real tilting parameter, not a time. Define the base-two pressure
    P(t) = t integral_(rho,1) 3^-theta dtheta
        + integral_(run-start phases) log_2 Z_theta(t) dtheta.
The first term accounts for forced sites, the second for complete flexible runs; together they count EVERY original time. For finite length h, the full weighted path sum is a product of the corresponding forced factors and run factors. At most two partial runs at the ends cost bounded factors on any fixed t interval. The initial sheet is prescribed to be 0 for the physical constructions. The run lengths are bounded, and the relevant functions are piecewise continuous on finitely many phase intervals at fixed C. Uniform irrational equidistribution therefore gives the limit h^(-1) log_2(weighted path sum)=P(t), uniformly in initial phase, with no random phase assumption.

The limit P is twice continuously differentiable (indeed real analytic) by uniform boundedness of the finite sums on compact t intervals. Its first derivative is the weighted mean reciprocal per step and its second derivative is ln2 times the integral of the run variance under those same finite exponential weights. In every flexible run both all-zero and all-one paths are legal and yield different G. Run-start phases have positive measure for rho>0. Hence P''(t)>0 for every finite real t. Also P(0)=E. As t tends to minus or plus infinity its derivative converges to, respectively, the minimum or maximum envelope integral, because each finite run can choose all-one or all-zero and the forced sites are identical for all choices. These endpoints are exactly the sharp drift envelope already proved.

Thus for each interior s there is a unique finite t_s with P'(t_s)=s. Set
    Q_C(s) = P(t_s)-t_s s.
This is strictly concave, with derivatives Q'(s)=-t_s, Q''(s)=-1/P''(t_s). It has unique maximum E at s*=P'(0). The definition is entirely finite-run and phase integration; no uncontrolled thermodynamic limit is assumed.

## 2. Sharp population rate under prescribed drift

For a word whose normalized reciprocal average is in [s-eps,s+eps], exponential tilting gives an upper count at most 2^(h(P(t)-ts+|t|eps+o(1))). Use t_s, and cover a compact closed interval J by finitely many such neighborhoods to get the upper exponent max_J Q. This also bounds one-sided deviations away from s* using any small positive or negative t: for each fixed eps>0 there is kappa_C(eps)>0 such that the number of words with |S-s*|>=eps is at most 2^(h(E-kappa+o(1))). The strict sign follows from differentiability at t=0, not an assumption about the actual distribution of integers.

Lower bound: fix s interior to J and tilt each complete flexible run independently by its weights at t_s. The resulting product measure has mean normalized sum tending to s uniformly in phase (differentiate the finite integral, or use the same uniform renewal average for the bounded derivative functions). Its variance in the TOTAL reciprocal sum is O_C(h) because runs are independent under this CONSTRUCTED measure and each G is bounded. Forced sites and endpoint choices add no unbounded variance. Chebyshev gives tilted probability 1-o(1) of lying within any fixed small neighborhood of s. Converting that probability to unweighted count yields at least 2^(h(Q_C(s)-|t_s|eps+o(1))). Let eps tend to zero and take the supremum over interior s of J.

For actual upper counting, enlarge rho to any rho'>rho, still <1, to cover the positive physical correction. The pressure is continuous in rho at fixed t: restricting new flexible sites to zero yields old legal words because singleton neighbors impose no restriction. Each newly flexible coordinate adds at most a factor 2 in multiplicity and changes its reciprocal weight by at most 2/3. Old words embed in the new family. Thus
    0<=P_(rho')(t)-P_rho(t)<=(1+2|t|/3)(rho'-rho).
After using phase cells and the cylinder bound at L or h, send rho' down to rho. The O(h^2/X) physical reciprocal error is negligible in the average.

For the actual lower count choose a middle subinterval of a largest wall chamber as before, with phase width Theta(1/h) and margin Omega(1/h). The allowed words are constant over that chamber. Their reciprocal averages vary by O(1/h) across the chosen subinterval, uniformly in the word (each g is locally Lipschitz and no wall is crossed). Its physical start interval exceeds 2^h, so every distinct legal word with the desired average is realized at a distinct integer in its own cylinder. All actual heights stay in the corridor with reciprocal errors o(1) in the average. The fixed interior margin of s within J protects the desired average, and continuity of Q handles maxima at endpoints of J. This proves the actual stated exponent.

## 3. Consequence for one long actual orbit

On a nonrepeating confined segment of H steps, every contained L-window gives a distinct physical starting integer. The preceding bound shows:
    number of windows with reciprocal average outside [s*-eps,s*+eps]
        <= X^(E-kappa_C(eps)+o(1)).
This is a deterministic counting inequality on a SINGLE orbit, not an assertion that its short words are sampled from the tilted measure.

If H=X^(E+o(1)), the fraction of atypical windows tends to zero for every fixed eps>0. On any subinterval of time of length >=lambda H for fixed lambda>0, the same bound is uniform, because its atypical count cannot exceed the whole segment's count. The average of the moving L-window averages differs from the average of X/y at actual times by O_C(L/(lambda H)): each interior site is counted L times and only endpoint multiplicities differ. Therefore every such macroscopic subwindow has mean reciprocal s*+o(1), and by reciprocal telescoping its scaled logarithmic correction per step is s*/(4 ln3)+o(1). More generally the same holds for any family of subwindows whose lengths greatly exceed the appropriate atypical count at each fixed eps.

This is a new near-extremal necessary condition, independently of whether the common Farey endpoints are balanced. The earlier homogenization result allowed an unknown common mean or an unbalanced-cell alternative. Here an orbit attaining the population exponent must have a PARTICULAR mean given by the finite Gibbs sum. It remains open to exclude that mean's physical realization by one orbit, or to show duration exponent strictly below E.

## 4. Explicit narrow-corridor formula and all feasible limiting profiles

For 0<rho<=1-beta the flexible sites are isolated (apart from measure-zero endpoints at equality), so every upper/lower choice there is independent in the legal WORD bank. The pressure simplifies to
    P(t) = [2t/(3 ln3)] + integral_0^rho log_2(1+2^(-2t 3^-theta/3)) dtheta.
Hence
    s* = (1+3^-rho)/(3 ln3),
    P''(0) = (ln2)/(18 ln3) * (1-3^(-2rho)).
In this regime there is also an exact characterization of all limiting full reciprocal occupation measures on growing confined windows with d=o(X), in the sense that each measure described below is attainable already at the shortened logarithmic horizon. Let theta be uniform modulo one. Take any measurable f:[0,rho]->[0,1], with f=0 off that arc. At theta the reciprocal is 3^-theta with probability 1-f(theta) and 3^(-theta-1) with probability f(theta). This is the entire family.

Necessity: phase occupation tends uniformly to Lebesgue, and only the flexible arc can carry the second sheet (discard wall-threshold neighborhoods, then shrink them). Thus its upper-sheet subprobability has density f between 0 and 1 relative to phase Lebesgue. Sufficiency: approximate f by a simple function on finitely many phase intervals. At each interval choose its prescribed fraction among the visits in a long ideal word; all choices on isolated flexible sites are legal. Equidistribution gives the required counts. Choose the phase chamber and integer-cylinder representative as before, with ideal occupation changed by o(1). Diagonal approximation of the simple functions yields any prescribed measurable f. Euler's local alternating-measure inversion then uniquely gives its odd submeasure.

In particular even matching the sharp drift does not generally identify the profile: choose two disjoint subarcs of the flexible interval having equal integral of 3^-theta, but different integral of 3^-2theta (for example adjacent small intervals with the second adjusted in length to equal the first weighted mass). The two indicator f's have exactly the same mean reciprocal in the limit, but distinct second moments, and both are physically realized. One needs a stronger constraint than the first reciprocal moment alone to certify an arbitrary occupation profile. At near-maximal duration, however, the weighted count argument selects the Gibbs mean, which is more restrictive than merely being an admissible measure.

Three archive lenses:
- [Independent chamber butterflies](https://github.com/eliottcassidy2000/math/commit/5e58849ecd43b2d0aa5ddb8baf2db9e61ae75df7) is a conceptual prompt to check independence before multiplying counts; here removing the forced returns proves it rather than assuming all sheet choices independent.
- [Far-peel refactor and true component count](https://github.com/eliottcassidy2000/math/commit/052c336b4722f6fa84ec5e1f045c11fc9098da19) uses the actual finite pieces instead of a crude larger bound; the finite run pressure likewise counts literal components, not one free bit per site.
- [First-return localization](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f) separates primitive blocks before composing a global moment profile. The exact pressure here is multiplicative over those named runs, while overlapping physical windows are handled by counting distinct integer starts.

No global Collatz proof is claimed. The next test is whether the physical order/reciprocal constraints forbid the canonical near-maximal occupation law or allow a stronger duration exponent to be derived from its additional moments.
