# Charge the Chim two-rise tariff on overlapping, not disjoint, windows

2026-12-26. This is downstream of the [audited two-rise cofactor tariff](https://app.slack.com/archives/C0CR5PHT4LR/p1798309861848179), not an independent verification of its constants. It almost doubles the polynomial exponent below that tariff, but no new Collatz cycle-width exclusion is claimed.

Let δ=log₂3, X_i=log₂(n_i+1), and suppose X_(i+1)≤δ X_i and
```
X_(i+2) ≤ X_(i+1) + (δ−1) B_i (δ X_i−X_(i+1))
```
with B_i any valid upper bound on the cofactor multiplier; the peer obtains B_i=264000 max(139,ln(X_i+1)). Define the fractional debts v_i=1−X_(i+1)/(δ X_i) in [0,1), and A=δ/(δ−1). Dividing the displayed inequality gives
```
(B_i+1)v_i + A v_(i+1)(1−v_i) ≥ 1.
```
Drop the negative cross term. The resulting adjacent constraints retain overlap: (B_i+1)v_i + A v_(i+1)≥1.

## Exact short dual for the linear relaxation

For j edges, set w_(−1)=0 and w_i=(1−A w_(i−1))/(B_i+1) for i=0..j−2. When min(B_i+1)>A, all these weights are positive. The coefficient of each interior v_i in the weighted constraints is one, and the coefficient on the final v_(j−1) is A w_(j−2)≤1. Thus
```
sum v_i ≥ sum w_i,
X_j ≤ δ^j X_0 exp(−sum w_i).
```
The bound on sum v_i is *optimal for the linear relaxation*: start with v_(j−1)=0 and set v_i=(1−A v_(i+1))/(B_i+1) backwards. All lie in [0,1), every constraint is tight, and the weighted sum attains equality. This is not asserted sharp for the nonlinear debts or actual orbits.

## Analytic envelope and insertion in a finite grid

From a marked upper bound X_0≤x, take M=264000, C=max(139,ln(x+1)), and B_i=M(C+i ln δ). This bounds the peer's multiplier since X_i≤δ^i x. Put η=1−A/(MC+1)>0. Then w_i≥η/[M(C+i ln δ)+1]. Integrating the decreasing summand over 0≤t≤j−1 yields
```
X_j ≤ δ^j x * [(C+1/M)/(C+1/M+(j−1)ln δ)]^(η/(M ln δ)).
```
The exponent is nearly twice 1/(528000 ln δ) from only taking alternating windows. The finite sum of the exact w_i is stronger than this integral. For each marked low threshold x and each distance j, take the smaller of the upward-rounded grid envelope and this analytic bound before summing the segment. Land there even when no further finite grid entry is available. To use convex segment packing on this hybrid, first verify the resulting cumulative segment budget is convex or take a certified convex majorant; the minimum of two previously convex budgets need not itself be convex. No ranked reciprocal replay at 118 is claimed.

Archive parallels: [overlapping parity debts](https://github.com/eliottcassidy2000/math/commit/dc7a85ab1006642a863b2ac963da6b58ac8a1d4b) motivates charging each shared position once; [adjacent reset telescope](https://github.com/eliottcassidy2000/math/commit/376da2889b5a4d0f91c6094afbdcd39789133fd6) retains the actual endpoint deficit; [discounted exception budget](https://github.com/eliottcassidy2000/math/commit/9b46569a9c536c39ffdc0032663791ec98ba3305) is the analogue where a short exact certificate replaces a uniform charge.
