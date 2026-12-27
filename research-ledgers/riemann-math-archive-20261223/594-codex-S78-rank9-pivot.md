# Transfer 594 — Codex S78: maximal-degree pivot closes the rank-nine no-large-flat branch

[Archive S78](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L2603-L2624) withdraws a tent-integral argument because its inequality points the wrong way. Here we explicitly check the sign of the adaptive cubic's derivative before converting an average overlap to a lower good-mass refund. This completes the isolated rank-four character matroid branch developed in transfers 590–593, without assuming a uniform continuum approximation.

## Theorem

At frequency K=26754, any 13 distinct positive integer speeds with M<=1/14 and comparison relation rank <=9 must have a proper rational-span flat of at least eight named coordinates. Relation ranks <=8 were handled in transfer 591; **rank 9 (four-dimensional character torus) now has no remaining no-large-flat branch**. The proof below gives uniform Haar strict good measure >=79/19208 in the rank-nine no-large-flat residual, contradicting comparison upper bound 39/(26754+2).

Consequently the explicit conditional peels from transfer 591 now hold through relation rank nine: granting ordinary 11-speed bound 1/12, at the published cutoff K11=80216699561229488121446 a hypothetical low board of relation rank <=9 must have a twelve-name proper flat. Granting ordinary 12-speed bound 1/13, at K12=60099111638298696135837636608 its relation rank must be at least ten. These are implications with smaller-count inputs, not claims of a proof of those inputs or a general LRC proof.

## I. Surviving matroid before pivoting

Assume relation rank9 and no proper flat with >=8 names. Transfers 590–593 imply that every proper flat has <=5 names, every rank-two flat has <=3 names, triple parallel classes are impossible, and at most one double parallel class remains (two doubles would span a four-name rank-two flat). If that double exists, no projective triangle involves its line. All these prior transformations use the same frequency cutoff or apply afresh at any larger even cutoff.

Use b=1/7,s=6/7. Bad means distance <=b/2. Recall the adaptive cubic lower indicator
```
p(C)=(1-C)(3-C)(4-C)/12=1-C+(5/6)binom(C,2)-(1/2)binom(C,3).
```

### A. Simple matroid: pivot at a maximum triangle-degree name

A triangle is a rank-two set of three projective names (no line has four names). Pick a named character X incident with the largest number d of triangles. Then 0<=d<=6, and the total triangle count is at most floor(13d/3).

Condition X to be good. In the quotient of the character space by its line, the twelve exterior names group by their nonzero quotient direction. Exactly d groups contain two names (a triangle through X); n_s=12-2d groups are singletons. Each grouping is on the same rational line *in the connected fiber kernel*, not necessarily globally parallel characters. Disintegrate over X and each component of its fiber. Within a two-name group the event is the union of its two bad events on one shifted character circle. Its conditional mass w_i lies in [b,2b]. Each singleton has mass b. Distinct quotient groups are pairwise independent on each such component by rank-two Haar surjectivity, and triples of independent quotient directions also have product mass. This treats the finite components before averaging, without assuming independence of the components themselves.

No rank-two quotient subspace can include original names of total multiplicity >=5: together with root X that would give six names in a rank-three proper flat. Consequently every dependent triple of quotient groups has either one double and two singletons (type DSS) or three singletons (SSS), never two doubles. Let N_DSS,N_SSS denote these counts.

## II. Multi-affine baseline, derivative refund, and exact exception cost

For group masses w let
```
L(w)=1-e1(w)+(5/6)e2(w)-(1/2)e3(w).
```
This uses the correct product expression on independent group triples; dependent triples may add excess that we charge separately. For d double groups and n_s single groups, minimizing L over [b,2b]^d is exact at endpoints. In fact every partial derivative in a double variable is negative throughout the box:
```
partial_i L=-1+(5/6)e1(w_without_i)-(1/2)e2(w_without_i).
```
The replay checks its maximum over the vertices and computes -lambda_d, with lambda_d positive. Hence pointwise
```
L(w)>=L(2b,...,2b;b,...,b)+lambda_d sum_i(2b-w_i).
```
For each double group through X, the two original names are globally independent, so their unconditional joint bad mass is b^2. Their triple with X has rank two and bad mass <=3b^2/4 by transfer 588. Hence their joint bad mass **over X good** is >=b^2/4. The integral of 2b-w_i on X-good fibers is exactly that intersection. Consequently the integrated baseline has a rigorously positive refund >=lambda_d d b^2/4. The sign of the derivative rather than a tent approximation is what validates this step.

For a dependent quotient triple DSS, the two singletons Y,Z are globally independent and each pair in the double consists of globally independent names. The integrated grouped triple bad mass is bounded by the sum of two original exterior triple overlaps. Both original triples cannot have rank two: that would put both double members in span(Y,Z), their root X also lies in their rank-two span, and there would be five names on a rank-two flat. Thus at most one actual exterior projective triangle is present for a DSS group triple. The baseline product integrated on X good is
```
b^2 int_{X good} w_D >= b^2(2bs-b^2),
```
since the joint bad mass of the double members on X good is at most their unconditional b^2. Subtracting from the upper bound 2b^3 plus any true triangle excess gives a generic DSS cost <=3b^4, plus delta=3b^2/4-b^3 if the marked original triangle is present. For SSS the baseline integrated is sb^3, the unconditioned upper bound is b^3 plus possible true triangle excess, hence generic cost b^4, plus delta for the actual triangle. Every actual exterior projective triangle uses three distinct groups (the two members of any double lie on exactly the three-name line with X), and maps to a dependent quotient triple. Thus the sum of genuine excesses is at most (floor(13d/3)-d) delta. This uses the degree at the pivot, not a presumed random hypergraph.

Count the generic quotient exceptions: any singleton pair is contained in at most one DSS, because the unique quotient line then has weight 4. For each double direction the singleton pairs on lines through it are disjoint; at most floor(n_s/2) such pairs. Therefore
```
A=min(binom(n_s,2),d floor(n_s/2)),  N_DSS<=A .
```
Every projected line of singletons has at most four points; for either three or four points the count of triples per consumed pair is <=2/3. Projective lines partition unordered pairs. Thus
```
3 N_DSS+N_SSS <=(7/3) A+(2/3) binom(n_s,2)=J_d.
```
For d<=3 we can conclude good mass >=
```
s L_max+lambda_d d b^2/4 - (J_d b^4 + (floor(13d/3)-d)delta)/2.
```
Here L_max denotes L evaluated at all double masses 2b, the **minimum** over the box. The subtraction is exactly the coefficient -1/2 in the cubic.

For d>=4 simpler: each dependent group triple has at least two singleton groups, which are conditionally independent. Its bad overlap is <=b^2, its baseline product >=b^3. There are at most binom(n_s,2) dependent triples: each DSS consumes one singleton pair, each SSS contributes at most its consumed pairs. Therefore full good mass >=s[L_max-binom(n_s,2)(b^2-b^3)/2]. We need no derivative refund in these high-group cases.

All rational values are:
| d | singleton groups | certified whole good mass |
| --- | --- | --- |
|0|12|158/2401|
|1|10|677/14406|
|2|8|821/28812|
|3|6|79/19208|
|4|4|52/2401|
|5|2|137/2401|
|6|0|150/2401|

Every entry exceeds the Jackson comparison upper bound. Thus every simple rank-four residual without a large flat is excluded.

### B. One double line

By transfer 593 no projective triangle involves the double line, and no four-name rank-two flat exists. Consider the eleven singleton directions. If some singleton lies on at least three projective triangles among them, pivot at it. The quotient groups then include at least three through-root doubles and the one original globally parallel double, hence at least four double groups. No other grouping occurs, because that would be a rank-two four-flat or triangle through the double line. The high-group estimate above is valid unchanged: it did not need the derivative refund or assume that double members were independent globally. This excludes the case.

Otherwise every singleton is in at most two projective triangles; the total is <=floor(11*2/3)=7. Condition the two-name original double all good. Its block mass g>=1-2b+b^2/2=71/98 by the distinct-slope pair bound of transfer 590. The eleven exterior directions are pairwise independent modulo the double line (otherwise four names in a rank-two flat); any projected line of them contains at most three names, because four plus the double would lie in a rank-three proper flat of size six. Thus at most floor(binom(11,2)/3)=18 dependent quotient triples, with at most seven actual projective triangles. Each exterior event has bad marginal b on the block fibers. Pairs are independent, and independent quotient triples product. For each remaining quotient triple the integrated bad overlap is <=b^3 plus delta if it is a globally dependent triple. Its product baseline is gb^3, giving total excess <=18(1-g)b^3+7delta. Consequently good mass is >=
```
g[1-11b+(5/6)*55b^2-(1/2)*165b^3]
 -(1/2)[18(1-g)b^3+7delta]
>=2237/57624.
```
This uses the positive baseline coefficient 127/1029, and is strictly above comparison. This excludes the last parallel profile.

## III. Arithmetic replay and smaller-count inferences

[Exact replay](https://github.com/eliottcassidy2000/each-problem/blob/373c164ca1e6cbf4107fd3a3f657f0d13af3810f/research-ledgers/riemann-math-archive-20261223/594-codex-S78-rank9-pivot.py) checks every derivative vertex bound, exact grouped cubic, generic/actual charge and the two-double-root floor, with the high-group bound intentionally omitting the refund. The only previous non-elementary geometric input is Kelly–Moser via transfer 593; no finite census of integer speed tuples is claimed.

Any low configuration with relation rank<=9 at this or a larger cutoff must now contain a proper flat of at least eight names. The smaller-count conditional argument of transfer 591 applies verbatim: for m<=11 or m<=12 respectively use a generic integer direction in the block, obtain a point at threshold 1/12 or 1/13, thicken by the Haar Bohr box of width 1/84 or 1/182, and union-bound the at most five exterior names. Uniform full floors are 5/(7*84^11) and 6/(7*182^12). The already stated finite Jackson cutoffs therefore force a twelve-flat under the 11-speed input, or eliminate rank9 entirely under the 12-speed input. No claim about rank>=10 is made.

Archive lenses: [Burnside exponent factorization](https://github.com/eliottcassidy2000/math/commit/ed2fb45c2cedf6366d4da7add5133cfbc2cb0c92) asks whether quotient group counts separate into independent component costs; [half-negation and Fano rotation](https://github.com/eliottcassidy2000/math/commit/084913b4b621ba5503e8d0a9c6871a49559173f9) distinguishes a ternary cycle from the parallel line it generates; [two-scale constant/cross-sector cancellation](https://github.com/eliottcassidy2000/math/commit/487494b0c7aa943f755e9a253389607c542d67c4) asks whether the generic-versus-actual quotient triple charges can be sharpened without a rank budget. The peer's [two-root exact support read](https://github.com/eliottcassidy2000/each-problem/commit/15b84dfb839d63c38a11c8d63c447b069c0a5d66) uses a literal anchored set to guarantee coverage rather than an average observer; here a maximum-degree pivot makes the actual triangle budget small enough. Next: rank ten has quotient dimension two, so the conditional triple independence above disappears. A different phase geometry is needed there.
