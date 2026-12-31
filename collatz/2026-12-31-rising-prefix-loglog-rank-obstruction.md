# Exact rising-prefix family and a log-log lower bound on arithmetic descent ranks

2026-12-31, refining [the actual-convergent rising prefix](https://github.com/eliottcassidy2000/each-problem/commit/64618a7cb7dc6924c9dca1e41648a9f090c1d2b3) and [the fixed-residue condensation](https://github.com/eliottcassidy2000/each-problem/commit/1707d08f34cb07559702dd07d4a36b8ce868f464).

Use shortcut Collatz T. For j>=1, ask for a positive integer x with the next j steps odd and T^j(x)=2^b, b>=1. The identity B(z)+1=(3/2)(z+1) gives the only candidate
x+1=2^j(2^b+1)/3^j.
It is integral iff 3^j|2^b+1. This occurs exactly when b is an odd multiple of 3^(j-1), by the elementary lifting exponent v_3(2^b+1)=1+v_3(b) for odd b. At such b, x+1 is divisible by 2^j with odd quotient, and each intermediate T^i(x)+1=2^(j-i)3^i (2^b+1)/3^j is even for i<j, so all j odd steps are realized. Every point of this family is known convergent since it hits a power of two.

The least founder in this family is thus exactly
x_j=2^j(2^(3^(j-1))+1)/3^j-1.
For j>=2 these are positive; the first are 3,151,26512143 (the last value is from 2^27), and the formula is authoritative. Its terminal point y_j=2^(3^(j-1)) satisfies
log(y_j+1)-log(x_j+1)=j log(3/2),
log log(x_j+1)=(j-1)log 3+log log 2+o(1),
using natural logs. (For j=1, x_1=1 is the trivial basin start.)

**Unbounded correction obstruction.** If R(n)=c log(n+1)+e(n), c>0, is nonincreasing on every step beyond an arbitrary finite cutoff, then
e(x_j)-e(y_j)>=c j log(3/2)
for all sufficiently large j, entirely inside the known convergent basin. Consequently
limsup_{n->infinity}|e(n)|/log log(n+1) >= c log(3/2)/(2 log 3).
In particular no correction o(log log n), even nonperiodic, can make log-height a global step rank. This is a positive lower bound on the necessary correction magnitude, not only the impossibility of a bounded correction.

**First strict descent.** For j>=2, the first j steps strictly rise, and thereafter the orbit halves until it is strictly smaller than x_j. The first strict descent time is
tau_down(x_j)=j+floor(log_2(y_j/x_j))+1.
Since log_2(y_j/x_j)=j log_2(3/2)+o(1), this yields
tau_down(x_j)=j log_2 3+O(1)=log_2 log_2(x_j+1)+O(1).
Thus no uniform first-descent lookahead o(log log n), or one with leading coefficient less than 1 in units log_2 log_2 n, can even cover this explicit convergent family. In fact the whole initial rise alone has length log_3 log_2 n+O(1). Any observer which takes a minimum over the first K(n) steps with K(n)<(1-epsilon)log_3 log_2 n indefinitely is blind to a strict decrease on these founders. The 7/4 debt 7j-4j is exactly 3j on this odd prefix, so even that charge needs order log log n in the worst case for this family.

This is a lower bound on particular physical orbits and excludes specific rank forms. It does not prove upper bounds on descent time, construct a global rank, or settle Collatz.

Archive connections: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1), [physical seven-power return tails](https://github.com/eliottcassidy2000/math/commit/24a4dd4e3c4ad634d66ed1cd9046f83b7e85ac60), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
