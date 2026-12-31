# Sharp rational ballot layer in the physical 7/4 inverse/forward registers

2026-12-31. Extension of [the inverse-versus-forward entropy obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798738677093629). It supplies the exact first-crossing layer and its polynomial prefactor, not any conclusion on arbitrary Collatz orbits.

Assign inverse E weight +4, O weight -3. Let D_m count nonnegative balanced words with 3m E and 4m O, including D_0=1. A first negative crossing ending with exactly q=4m+1 O and e=3m E has last letter O, and just before it the balance is zero. Hence the frontier layer is exactly D_m, by appending O. No approximation by all words is needed.

**Exact generating series (rational excursion identity).**
D(z)=sum_{m>=0} D_m z^m = exp(sum_{m>=1} binom(7m,3m) z^m/(7m)).
Proof: a nonnegative balanced word uniquely concatenates primitive positive excursions between consecutive visits to zero. Let E(z) count these, so D=1/(1-E) and log D=sum_{s>=1} E^s/s. Partition all balanced words of length 7m into rotation orbits. In such an orbit, exactly the rotations into positions of minimum partial sum are the nonnegative words. If the cyclic word consists of t equal repetitions of its minimal cyclic period, the orbit contains 7m/t distinct words. Let k be its number of cyclic minimum positions counted in the full length. Each nonnegative rotation has k primitive excursions, and there are k/t distinct such rotations. Consequently this orbit contributes (k/t)/k=1/t to log D, exactly its contribution to binom(7m,3m)/(7m). Summing orbits proves the series. It gives the integral recurrence m D_m=(1/7) sum_{j=1}^m binom(7j,3j) D_(m-j), with D_0=1.

**Sharp asymptotics, including the constant.**
Let rho=3^3*4^4/7^7 and A=sum_{j>=1} binom(7j,3j) rho^j/(7j), which converges. Then
D_m ~ exp(A) * binom(7m,3m)/(7m) ~ C rho^(-m) m^(-3/2),
C=exp(A)*sqrt(7/(24 pi))/7.
For a direct proof put b_j=binom(7j,3j)rho^j/(7j), so b_j~c j^(-3/2) by Stirling and sum b_j=A. In the power series exponential, coefficient at m is sum_{s>=1} (b^{*s})_m/s!. For fixed s, (b^{*s})_m/b_m -> s A^(s-1): one coordinate is at least m/s; contributions with another growing coordinate are bounded by O_s(m^-3/2) times the summable tail of b, while for all other coordinates fixed the large-coordinate ratio tends to 1. Letting the cutoff grow proves the limit. Uniformly in s, choose a coordinate at least m/s, bound its b by C' s^(3/2)m^-3/2, and sum all others to get (b^{*s})_m<=C' s^(5/2) A^(s-1) m^-3/2. The factorial denominator permits dominated summation, giving exp(A) b_m.

**Two actual measures.** In the inverse-endpoint register each word with q odds has one ternary endpoint cylinder of mass 3^-q. Thus summed mass on this layer is
D_m/3^(4m+1) ~ (C/3) m^-3/2 [7^7/(3^7*4^4)]^m.
It grows exponentially with base 1.4709487..., and by pigeonhole some endpoint residue has at least this many words. This is a multiplicity count of cylinders, not the measure of their union. For forward starting parity words each reversed word instead has disjoint dyadic cylinder mass 2^-(q+e), so the layer has measure
D_m/2^(7m+1) ~ (C/2) m^-3/2 [7^7/(3^3*4^4*2^7)]^m,
which decays with base .9308347... . Its positive tail from m>=M is asymptotic to the first term divided by 1-.9308347... . This exactly retains the polynomial m^-3/2 loss neglected by a pure entropy base.

More generally for coprime positive a,b, E weight +b and O weight -a, balanced counts e=am,q=bm give D(z)=exp(sum binom((a+b)m,am)z^m/((a+b)m)), same proof and m^-3/2 entropy prefactor. Appending O gives the corresponding exact first-negative layer at q=bm+1. This says nothing about the other congruence classes or arbitrary high-length orbit tails. In particular a forward finite-cylinder mass estimate cannot be transported unchanged to the inverse endpoint measure.

Three archive lenses: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [clopen address language](https://github.com/eliottcassidy2000/math/commit/99e248d4d6170348b7a75073f947f61f5ac64352), [adaptive dyadic prefix budgets](https://github.com/eliottcassidy2000/math/commit/2740869ed302e3f80dadca6478485fa51a6f2b51).
