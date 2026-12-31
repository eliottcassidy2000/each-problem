# A normalized log-height rank needs at least the full rise on one side

Complement [the exact rising-prefix/log-log lower bound](https://github.com/eliottcassidy2000/each-problem/commit/3333a271c0258fdf45c00ff62866c9aa16ac2ecd). There x_j=2^j(2^(3^(j−1))+1)/3^j−1 is in the known basin and reaches y_j=2^(3^(j−1)) after j odd shortcut steps. For R(x)=c log(x+1)+e(x), monotonicity implies e(x_j)−e(y_j)≥cj log(3/2). In general the two-sided absolute-value lower bound divides by two because both endpoint corrections can be adversarial.

If a proposed rank is normalized on the dyadic spine by e(2^b)=o(log b), then the lower bound doubles:
limsup e(n)/log log(n+1) ≥ c log(3/2)/log3,
already on the roots x_j. This includes correction zero on the pure halving chain, or any bounded correction there. If instead e≥0, the same doubled coefficient holds without any normalization. These are immediate from the displayed signed inequality and log log(x_j+1)~j log3, not a global upper bound.

Conversely, on the restricted family consisting only of all such rising founders, their j odd steps and subsequent dyadic halving chain, the maximum-future-height potential R(x)=c log(1+max_{i≥0}T^i(x)) is nonincreasing and exact with e≥0. At x_j its correction is exactly cj log(3/2), so the doubled constant is sharp on these least founders; no assertion of global existence is made, since defining this potential globally requires finite future maximum, and strict descent/rank well-foundedness would still need more than monotonicity. This distinguishes the two-sided arbitrary correction from a normalized height-debt register.
