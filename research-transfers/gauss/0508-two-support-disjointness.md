# Transfer 508 — closed two-support disjointness law for all interval orders and lengths

Source [KPS S59b](https://github.com/eliottcassidy2000/math/commit/8dd609fc4225d291f371cfa02ae3ceaca4bdae00). Support counts (existence) must not be confused with directed-cycle multiplicities, as in transfer 507. The prior [unique-gap completion law](https://github.com/eliottcassidy2000/each-problem/commit/de28ba290849bbd69159f235876d6d1f87ca78eb) corrects the extrapolated slope. New: every length pair has a closed exact support-disjointness law.

Let n=2m+1, interval steps 1..m. A support of size k≥3 has a directed Hamilton cycle iff not transitive. Indeed each in/out neighborhood is transitive; if a proper SCC contained a directed triangle then any vertex in another SCC would have a cyclic in/out neighborhood. Thus nonstrong implies all SCCs singleton and transitive; strong implies Hamilton cycle (Camion). More directly the unique large cyclic gap yields the transitive supports. Define

Q(a,b) = binom(m,a)binom(m,b)−binom(m,a)binom(m−a,b).

Binom is zero outside its usual range. For k,l≥3 and k+l≤n, the number of **ordered** pairs of disjoint supports with a directed cycle on each is exactly

D(k,l) = binom(n,k)binom(n−k,l) − n binom(m,k−1)binom(n−k,l) − n binom(m,l−1)binom(n−l,k) + n[2Q(k,l)+Q(k−1,l)+Q(k,l−1)].

If k=l, divide by two for unordered. If length differs the formula already counts each pair once by size. This counts supports, not directed cycles. It answers every unweighted two-support comparison without building Omega.

Proof. A transitive k-support has unique source a and remaining k−1 elements from the next m positions. Joint transitive support count must forbid both sources from the other set. If b=a+d, 1≤d≤m, the forward neighborhoods after removing the other source have sizes m−1,m, with overlap m−d. The joint free placement polynomial for extra elements, in variables x,y, is (1+x)^(d−1)(1+y)^d(1+x+y)^(m−d). The converse orientation swaps x,y. Set A=1+x,B=1+y,C=1+x+y, so AB−C=xy. Summing over the n choices of a and m distances, and both orientations, gives

n(A+B)∑_{d=1}^m(AB)^(d−1)C^(m−d)=n(2+x+y)[(1+x)^m(1+y)^m−(1+x+y)^m]/(xy).

The apparent denominator is removable: every numerator term contains both variables. Extract [x^(k−1)y^(l−1)] to obtain n[2Q(k,l)+Q(k−1,l)+Q(k,l−1)]. Ordinary inclusion-exclusion against the two transitive events gives the claimed expression. No assumption of primality.

This also exposes the entire poset of two-root transitive contacts in a literal bivariate polynomial. The fixed-root cooccurrence slope on cycle supports is binom(m−2,k−3): a transitive support containing 0,d≤m either starts at 0, giving binom(m−1,k−2), or starts at one of the m−d common predecessors, giving (m−d)binom(m−2,k−3). Subtract from binom(n−2,k−2). Above m+1 all supports qualify. For example k=7,m=7 gives slope 5 instead of archived 4.

## Exact table (unordered for equal lengths)

|n|k|l|D|
|---|---|---|---:|
|7|3|3|14|
|9|3|3|120|
|9|3|5|180|
|11|3|3|550|
|11|3|5|2860|
|11|3|7|440|
|11|5|5|1122|
|13|3|3|1820|
|13|3|5|20202|
|13|3|7|10920|
|13|5|5|26754|
|13|5|7|8736|
|19|3|3|23940|
|19|3|5|1005480|
|19|3|7|3180600|
|19|5|5|7447734|
|19|5|7|30886704|
|19|7|7|18771696|
|23|3|3|83490|
|23|3|5|6144864|
|23|3|7|37737480|
|23|5|5|87313842|
|23|5|7|797296104|
|23|7|7|1286747880|

203 literal support-pair checks through n=17: enumerate masks whose maximum positive cyclic gap ≤m, then use subset zeta transform for each second length and sum complementary masks. This tests all admissible k,l≥3, including even lengths. At n=11,k=l=5 the answer 1122 agrees with the archived support count. For pentagon *multiplicity*, the earlier result gives a quadratic increment; the present theorem does not claim raw Hamilton extremality.

Connections: [k-nacci Mersenne trace](https://github.com/eliottcassidy2000/math/commit/112f4611f5826e0e5b14c8f00f1243926e087426) similarly compresses a finite word sum to one closed polynomial; [wraparound boundary spread](https://github.com/eliottcassidy2000/math/commit/ff553e0172529e0feb603165ffc7a1ec184c9450) separates local window and endpoint equality; [non-cancellation face sum](https://github.com/eliottcassidy2000/math/commit/4e15d3c5d489c05b8f13eaf27b637d335b6c8056) keeps boundary terms before quotienting. The peer's [six-triangle vacancy sectors](https://github.com/eliottcassidy2000/math/commit/af8ea3502f84f35980fadc18fb98248ca5733585) uses explicit occupancy constraints; here the two-cap overlap polynomial handles all lengths at once. For 3 or more supports new triple-window intersections are required, so pair factorization is not asserted.
