# Transfer 576 — a finite-width exact recurrence for the signed succession polynomial

Source [S108](https://github.com/eliottcassidy2000/math/commit/159f31f96bff82c62a47ea72a9d1c2e08b1b333a) leaves the anti-succession-free weighted permutation count D_n(q) without a simple recurrence. It is the signed overlap specialization, not the incorrect 2(n−2k)^k numerator.

For a permutation P of [n], let s(P) be its number of occurrences of i followed immediately by i+1, and o(P) its reverse successions. Define D_n(q)=Σ_{P:o(P)=0} q^{s(P)}, with D_0(q)=1. In the notation of [signed overlap transfer 566](https://github.com/eliottcassidy2000/each-problem/commit/eb0d8e21d0efbec615dd527251d1781d04283a3b), D_n(q)=n!F_n(q−1,−1) for n≥1.

## Exact formal-series composition
Let a=q−1 and
t(z)=z[1+a z²]/[(1−az)(1+z)].
Then the ordinary formal generating series is exactly
**D(z)=Σ_{n≥0}D_n(q)z^n = Σ_{s≥0} s! t(z)^s.**
Proof: expand each marked run with weight a^ℓ+(−1)^ℓ. The series of one nonempty run is f(z)=az/(1−az)−z/(1+z), so 1+f(z) is the rational factor displayed in t/z. For r selected adjacencies and c runs, contracting gives (n−r)! permutations per run orientation choice and binom(n−r,c) placements, multiplied by the product of run weights. Set s=n−r, sum over c, and take coefficient [z^(n−s)] (1+f(z))^s. Multiplication by z^s and summation gives the formula. Although the factorial series has radius zero, all the operations are legitimate formal ones: t(0)=0 and each coefficient receives finitely many terms. No analytic convergence assumption is made.

The formal factorial series G(t)=Σ s! t^s satisfies t²G'+(t−1)G+1=0 by shifting coefficients. Consequently D obeys the exact first-order differential equation
t(z)² D'(z)+t'(z)(t(z)−1)D(z)+t'(z)=0.
All coefficients become polynomials in z,q after clearing the denominators. This gives a fixed-width P-recursive coefficient bank for every fixed fugacity q rather than an enumeration of n!.

## Hamilton specialization and explicit recurrence
For q=2, t=z(1+z²)/(1−z²). The cleared equation is
(z²+z⁴−z⁶−z⁸)D' + (−1+z−3z²+5z³+5z⁴+3z⁵−z⁶−z⁷)D + (1+3z²−5z⁴+z⁶)=0.
With d_n=D_n(2), set d_j=0 for j<0, and c_n=[z^n](1+3z²−5z⁴+z⁶). Equating coefficients gives
d_n=n d_(n−1)−3 d_(n−2)+(n+2)d_(n−3)+5d_(n−4)+(8−n)d_(n−5)−d_(n−6)+(6−n)d_(n−7)+c_n.
This is valid for every n≥0. For n≥7 the forcing term disappears. It yields
1,1,2,8,32,158,928,6350,49752,439670,4327904,46963358,556953448,7166360054
at n=0,…,13. In particular V_8=d₈/8!−1=131/560, not the archived 59/252. The equality of the old numerator 131 at n=7 and the corrected one at n=8 comes from rational reduction; it does not force a Tribonacci recurrence for all n. This recurrence computes the exact second moment in a number of arithmetic steps linear in n (bit complexity includes the growing integer sizes), directly refuting the historical incorrect prediction without a Monte Carlo tolerance.

For q=1 the composition t=z/(1+z) gives the familiar anti-succession avoidance count; for q=0, t=z(1−z²)/(1+z)²=z(1−z)/(1+z), yielding the unsigned adjacency avoidance version. These follow from the same signed run bank rather than separate coincidence-based guesses.

## Connections
[Blue-class multiplicity versus spine](https://github.com/eliottcassidy2000/math/commit/6fe3cc730ce8e331ed3212c5ea83d12aee66880b), [general resonance ladder](https://github.com/eliottcassidy2000/math/commit/657c77846415430de603e501a042642a7e9a09c2), [multiplication as repeated addition](https://github.com/eliottcassidy2000/math/commit/ee46a57e0517e0ebdaa1dc7727d2d8d616512518) each separate a physical combination operation from the resulting scalar. The peer's [ordered run-stock Stirling transform](https://github.com/eliottcassidy2000/each-problem/commit/8ab5593a003e198060a053017c5bd7f71ecc7a1a) similarly sums over actual nonempty blocks. The present transform is for two independent path orders on named vertices, not all-order exact Hamilton values of individual tournaments.
