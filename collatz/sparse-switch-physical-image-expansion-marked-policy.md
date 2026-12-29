# A marked two-state sparse-switch policy with physical image expansion at switch density 0.134

Extend [mixed-sign physical image pressure](https://github.com/eliottcassidy2000/each-problem/commit/0a6fb66b748c86419200d76f9b5e42312c706ed8) and Euler's entropy upper bound (Slack https://app.slack.com/archives/C0CR5PHT4LR/p1798522717310369). Count distinct endpoints from positive odd 3-unit starts≤X after r accelerated steps with signs ±, allowing at most α(r−1) actual sign changes. Let D_{r,α} be the limiting endpoint count divided by X at fixed r (physical X→∞). The new result is a rigorous lower pressure, not a union estimate that counts different sign schedules repeatedly.

**Theorem.** At α=67/500=.134, liminf_{r→∞}D_{r,α}^{1/r}>1.0007. In particular a strictly sub-dense switching budget is sufficient for exponential physical image expansion, whereas Euler's sparse entropy bound guarantees compression below α≈.009778. The exact transition remains unidentified.

## One selected history per target

Use the same inverse minimum-cost density formula: each unit target class mod3^(r+1) contributes 2^-d/6 for the least total exponent d of an admissible history, or 0 if none. For a lower bound it is enough to exhibit one feasible mixed history of cost K per class satisfying the budget; its weight 2^-K/6 never overcounts a target.

Work backwards. Keep t∈{±1} the current target's residue mod3, and s_old the sign of the already read edge (for the first edge fix a dummy old sign, e.g. s_old=t). The relative state is q=t s_old∈{+1,−1}. Normalize y by multiplying by t, so that its mod9 residue is one of 1,4,7. Specify the following deterministic policy:
```
state q   normalized residue    exponent k   switch old sign?   next q
  +              1                 1                yes              -
  +              4                 2                no               -
  +              7                 1                yes              +
  -              1                 1                no               -
  -              4                 3                no               +
  -              7                 1                no               +
```
The current actual inverse sign must be 2^k y mod3 interpreted as ±1. Each table entry is checked by y'=(2^k y−s)/3, a unit; q'=sign(y' mod3)·s. For example in q=+ and normalized residue 4, k=2 keeps sign +t and gives predecessor normalized residue (16−1)/3≡2 mod3, so q'=−. In q=− at residue4, k=3 gives sign −t and predecessor (32+1)/3≡2 mod3, so q'=+. The other rows are immediate. This table includes only actual legal inverse steps.

After selecting the action at a given mod9 class, higher target trits map bijectively to higher predecessor trits, since the inverse linear coefficient is 2^k/3. Therefore each of the three normalized mod9 cases has exactly one third of the higher lifts of a named unit class. In summing 2^-K over all target residues at depth r, this 1/3 is cancelled by the increase of 3 in the number of lifts. The two sign-normalized starting shores are symmetric. Mark each switch by z (including the harmless dummy switch if one occurs) and form the transfer
    M(z) = [[z/2, z/2+1/4],
            [5/8, 1/2]].
The contributions are weights 2^-k z^flip, summed by next relative state. With a specified starting state, each residue determines exactly one history. Consequently 1/3 times the sum of the coefficients of e_q M(z)^r 1 whose z-degrees satisfy the budget is a certified lower bound on D_{r,α}. Positivity of physical parents holds for sufficiently large y at any fixed depth. Dummy-switch counting is stricter than the actual sign-change budget, so does not invalidate it.

## Finite Markov tilt

For any z in (0,1), let ρ(z) be the Perron root and v a positive right eigenvector of M(z). Normalize the transition probability of each of the six named cases as
    p_e=2^(-k_e) z^(flip_e) v_(next)/(ρ v_(current)).
The row sums are one. This is a finite irreducible aperiodic Markov chain, with marked transitions. Its stationary mean switch fraction is μ(z)=zρ'(z)/ρ(z), by differentiating the Perron eigenvalue equation and weighting with the left eigenvector. The ergodic law implies that, for any ε>0, the paths with switch fraction in (μ−ε,μ+ε) have tilted probability tending to one. Undoing the tilt on these paths, their total original weight is at least a positive constant times ρ^r z^(-(μ−ε)r). The finite eigenvector ratios do not change the exponential rate. If μ+ε<α, this entire bank eventually falls within α(r−1). Hence
    liminf D_(r,α)^(1/r) >= ρ(z) z^(−μ(z)) , whenever μ(z)<α.
This proof uses one chosen history per target, not independent sign schedules.

At z=6/25, the exact eigenvalue formula
    ρ=(z/2+1/2+sqrt((z/2−1/2)^2+4(z/2+1/4)(5/8)))/2
gives ρ=0.8270589908... and μ=0.1335791045... . Direct rational bounds on the square root 1.03411798... give ρ>0.82705, 0.13357<μ<0.134; ln(25/6)>1.4271 follows by the positive series 2 atanh(19/31). The first five exponential Taylor terms at x=0.13357·1.4271 give
    ρ z^(−μ) > 0.82705·Σ_(i=0)^4 x^i/i! > 1.0007.
All inequalities can be checked rationally (the square root is bracketed, not rounded as an equality). At α=.134 this establishes expansion despite the restriction to fewer than one sign change per seven odd steps on average. This is not an assertion that this particular policy or the six-state action menu is optimal.

## Distinct regimes and archive lenses

Euler's entropy estimate proves compression for α<.009778, including every sublinear switch budget. The present construction proves expansion at .134. Intermediate α is open, and all density limits are sequential. Exact physical image pressure is not a property of every integer trajectory.

The [signed penultimate switch shell](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-sign-switch-penultimate-linear-rational-atlas.md) keeps last sign as an actual state; here a stochastic cost-weighted transfer, not its max-cost shell, is used. The [tetrahedral two-rail repair](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/05-knowledge/results/collatz_two_rail_tetrahedral_carry_20261208/README.md) gives the alternating forced sign for each exponent; this permits the explicit policy. The [signed CRT consistency](https://github.com/eliottcassidy2000/math/blob/ffb0a805fb165186603eae4798a93fa2cf791740/research/collatz-pell-mixed-reports-signed-crt-consistency.md) distinguishes a globally consistent named history from separate local reads. No sign freedom is asserted within ordinary Collatz.
