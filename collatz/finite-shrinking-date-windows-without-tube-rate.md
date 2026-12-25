# Finite shrinking central-date windows without an effective support-tube rate

This answers part of the [local date-budget question](https://github.com/eliottcassidy2000/each-problem/commit/cac902ede69def260ce27917fa022b43b0221a5c). Fix a finite bank of positive locations u_i in (0,1] and shrinking half-open physical intervals I_(i,X) near them, with lengths h_(i,X)>0. Use the same target, clock, fixed central window, phase weights and asymptotic Gaussian budget tau in (0,1] as the [weighted selection theorem](https://github.com/eliottcassidy2000/each-problem/commit/649a53b14a05d0b123ad7e46e5983dfbc165c0f8).

Write D_X for the star discrepancy of the full central-date phase law weighted by p_N against Haar H. Write e_X for the uniform absolute error in the [source cutoff asymptotic](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L111-L138), with its normalization B_v/(d(y)X). Both tend to zero; no effective estimate for e_X is asserted.

1. All marked intervals can be made **exactly empty at finite X** for any prescribed shrinking lengths, under a suitable deterministic selection at asymptotic budget tau. This includes tau=1 in the asymptotic sense: discarding o(1) Gaussian phase mass is allowed; it does not say that retaining literally all dates empties the intervals.
2. If min_i h_(i,X) is much larger than D_X+e_X, every interval's conditional probability divided by its length can simultaneously approach the sharp ceiling 1/Z_min(tau) from the local-budget note. No quantitative rate on the shrinking tubes of the correction support is necessary for either assertion.

## Price the support neighborhood just once

Let K be the compact Haar-null phase projection of the closure of **all** terminal marks, as in the [finite support relation](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/conditional_starts.tex#L205-L219). It is important not to substitute only the support of the limiting measure without checking the finite relation. If a start lies in a marked interval, its date phase lies in one of the translates of K by the corresponding log-position arcs. Those arcs are within O(max_i h_(i,X)) of the log phases of the locations when the intervals are centered there (otherwise use the maximum distance of their endpoints from the locations).

Enclose these phase sets in the union of delta_X-neighborhoods of the finitely many exact translates of K, where delta_X tends to zero, dominates those log deviations, and D_X/delta_X tends to zero, e.g. take the maximum of twice the required geometric radius and sqrt(D_X), with a vanishing positive lower allowance. Each neighborhood is a union of O(1/delta_X) arcs: apart from a possibly full circle, every component contains a full arc of radius delta_X about a point of K. Therefore its full weighted date mass is at most its Haar mass plus O(D_X/delta_X), tending to zero by compact nullity. The argument needs no rate for how fast that Haar mass tends to zero.

For assertion 1 avoid every date in this union and fill the desired budget with any remaining dates, up to an overshoot of one date. At tau=1 simply use the full complement. The support relation excludes every marked hit exactly. At tau<1 the Gaussian budget converges to tau by greedy filling.

## Attain the upper density at all marks

Include every date of the tube union, so the selected starts contain **every** start in each physical interval that would be counted from the full window. Begin with the discrete bottom-Omega selection at asymptotic budget tau, force in the additional tube dates, and remove an equal weight (up to one date) outside the tube. This changes its weighted denominator by o(1) because Omega is bounded and tube mass is o(1). The bottom denominator converges to Z_min(tau): the full phase measures converge weakly, and minimization under a fixed mass constraint follows either by a cutoff level of Omega with ties split or by the continuous dual formula sup_l [l*tau - int(l-Omega)_+ dH]. Discrete weights go uniformly to zero. At tau=1 retaining all already realizes the denominator.

For I=(a,b] in the physical variable, the normalized full-window numerator is the weighted phase average of
```
b Omega(z-log_2 b) - a Omega(z-log_2 a)
```
up to O(e_X) (divide each one-date error using p_N bounded below). This function has uniformly bounded variation since Omega has bounded variation. Its Haar integral is b-a, so its weighted average differs by O(D_X) from b-a. Hence the normalized numerator is |I|+O(D_X+e_X), uniformly in the marked intervals. With the indicated resolution condition, the denominator convergence gives the sharp ceiling simultaneously. Neither argument supplies an explicit finite-sample convergence rate for the arrival profile or gives behavior along a named orbit.
