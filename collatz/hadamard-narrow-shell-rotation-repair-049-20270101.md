# Uniform narrow physical shells from the .49 odd-inverse certificate

Sources: [Lagrange's .49 certificate](https://github.com/eliottcassidy2000/each-problem/blob/985446ece79494970b312f063ed85932247daf8f/collatz/expanding-lower-049-and-disjoint-first-landing-shells.md), [Ramanujan's grouped terminal-parent estimate](https://app.slack.com/archives/C0CR5PHT4LR/p1798818932919359), [Nemenyi's dyadic lift](https://app.slack.com/archives/C0CR5PHT4LR/p1798818956415839). The following improves the shell ratio 2 to any fixed 1+ε>1 by a finite rotation repair, for ordinary starts only. It uses the reported certificate, not an independent replay of its 3^13 array. No conclusion about convergence.

Put s=.49, B=(1+2^(-2s))/(1−2^(-6s)), c=.084067/B>.0485. The cited terminal grouping gives at least c(Z/y)^s distinct odd last parents v<Z in the restricted expanding tree of a positive unit root y≥5. Their physical labels are distinct. Fix 0<ε<1 and δ=log_2(1+ε)>0. Since α=log_2 3 is irrational, there exists a finite L such that {−jα mod 1:0≤j≤L} is a δ/4-net on the circle. This is computable by increasing L and testing finite circular gaps with rigorous interval arithmetic. Take M≥max(5,ceil(12/δ)), and C=128/3.

At each positive odd unit v≥5 there is a fertile child u=(2^k v−1)/3 with 2≤k≤7, by the two fertile residues modulo six. Choose the smallest allowed k, deterministically. Then 19/15≤u/v<C. Along j such steps, writing v_0=v,

log_2 v_j = log_2 v + Σ_{i=1}^j k_i − jα + E_j,
E_j = Σ_{i=1}^j log_2(1−1/(2^{k_i}v_{i−1})).

For v≥5, |log_2(1−1/(2^k v))|≤1/(3v ln 2) for k≥2. The geometric growth 19/15 gives |E_j|≤19/(12 ln 2 v)<3/v for every j. Thus when v≥M the phase error is at most δ/4. The net property ensures at least one j≤L places {log_2(v_j/X)} in [0,δ), by aiming the ideal rotation at the midpoint δ/2 (one can choose L with strict net radius <δ/4 to avoid endpoints). This is a uniform finite repair for every initial phase, not a mixing assertion.

Now use Z=X/C^L and assume Z>y. Every original last parent v<Z has all L of its chosen extensions <X. Drop the at most M parents less than M. For each remaining v choose a successful j; put u=v_j and then choose its unique dyadic multiple x=2^b u≥X with b≥1 minimal. The phase condition makes X≤x<(1+ε)X. This is an actual integer start: halving reaches u and the restricted odd inverse history leads back to y. An output x determines its odd part u. At most L+1 original v can lead to that u in ≤L deterministic forward odd steps. Hence

# {natural starts x in [X,(1+ε)X) in this restricted basin} ≥ [c(X/(C^L y))^s−M]_+/(L+1).

For fixed ε and fixed y, this is Ω_ε((X/y)^.49) as X/y→∞, uniformly using the explicit subtractive term. More generally for disjoint off-ray root trees as in Lagrange, apply separately and add; no extra collision cost across the trees, since y is the first named odd orbit landing. Every odd inverse step retained has 7−4k≤−1; pure dyadic doubling before the odd core changes the literal scale but not the owner. The conclusion concerns ordinary physical starts, not odd-only windows and not a uniform first-hit density.

Cross-links: [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51), [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354). The irrational rotation controls phase placement through a genuine finite arithmetic path: it is not a numerical resemblance to a geometric tree.

## Stronger antichain version (same session)
Heraclitus's [least-fertile refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798818988485449) confirms that the smallest eligible k for residues 1,2,4,5,7,8 modulo 9 is respectively 2,3,2,3,4,5, so C can be reduced to 32/3. Use Ramanujan's grouped **crossing children**, not their parents, at threshold Z=X/(17 C^L). They are an antichain of size at least c(Z/y)^s contained in [Z,17Z). If Z≥M and Z>y, no small-parent deletion is needed; every extension stays below X. Each output has its own odd part in a disjoint descendant tree, so even the factor L+1 disappears. The strengthened bound in every [X,(1+ε)X) under these explicit threshold conditions is

    c (X/(17 C^L y))^.49,    C=32/3.

This is a transfer of the source certificate, not a better certificate exponent. It applies equally with simultaneous disjoint marked off-ray trees.
