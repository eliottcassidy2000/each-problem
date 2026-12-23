# Sharp stability for n=36 and every n≥38

Chronological sweep 29, [S139 reviewed source](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session139_incidence_moduli_and_stability_20261102). It establishes the global matching-product reserve by its odd-coset tensor proof, and reviews the [strongest archived n≥48 theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/stability_748_guarded_encodings_20261102/STABILITY_48.md). Using that stronger input, and the ordered light-group method from the preceding S138 sweep, we resolve **n=36 and every n≥38**, with the same fair-pair equality. The remaining interval relative to the pinned reviewed results is **10…35 and37**. No independent-agent audit of this new certificate is claimed.

Use previous notation R=floor(n/2), κ=4/R[1−(3/4)^R−[n even](1/4)^R], V total variance, B=EΔ(binary), descending-weight greedy matching mass M, discarded mass D=V−M. Assume a candidate V>0, Δ≤κV, and denote Y=κV−B. We have the accepted inequalities B≥W≥2D²/n and B≤κD, with all equality hypotheses as in the n48 proof.

## 1. Retain the nonlinear correction on discarded edges too

The archived tensor theorem gives
Δ≥B+1−Π_{matching}(1−q_i)−[perfect matching]Π q_i
after rounding outside a matching, discarding their correction. Instead round outside edges first and keep their interpolation charges. With M remaining matching mass, the pair-deletion remainder's multiplicative Pfaffian lower bound is at least exp(−4(M+D_later)), where D_later is the as-yet unrounded outside mass. Sum the charges by the same decreasing integral argument as S138's nonlinear reserve. This pays exactly the lower bound
(e^(−4M)−e^(−4V))/4
before the matching stage. Rounding does not change remaining edge variances or the final independent binary distribution.

Pad matching weights by zeros to R slots and use AM–GM on the factors (1−q_i); the possible full-matching subtraction is at most4^(−R). Consequently

Y ≥ Φ(M,V)=1−(1−M/R)^R−4^(−R)+(e^(−4M)−e^(−4V))/4.       (1)

Φ increases in V, and in M on [0,R/4]: its M-derivative is (1−M/R)^(R−1)−e^(−4M)≥0 because log(1−z)≥−z/(1−z)≥−4z/3 for 0≤z≤1/4. At all tested n, κ<49/200<g(1) where g(V)=(1−e^(−4V))/4; the archived nonlinear reserve and decreasing g(V)/V thus exclude V≤1. Therefore start Y>49/200. If Y>c then V>c/κ and
M>c/κ−nκ/8
by the archived square completion. Together with (1), this permits a monotone rational bootstrap replacing c by any rounded-down bound Φ(max(0,c/κ−nκ/8),c/κ). The strict inequality persists because Φ strictly increases in V.

Unlike the earlier bootstrap using only 1−exp(−M), this pays the actual positive reserve of the outside stage and the finite matching slots jointly.

## 2. Maximum of both group invoices and retained light mass

Put t=4/R, heavy selected weights >t, light ≤t. Let h,L be their counts, Z=R−h≥L, U the actual total light mass. The S138 sweep's exact cross-endpoint local bound for a selected weight w and assigned discarded mass S is
W_g≥ S²/4+wS−(w/2)min(S,2Mw−S),
where M is the number of remaining external vertices at selection. The ordinary selected/discarded wedges also give **W_g≥wS**. Take the maximum of these two valid invoices, not their sum.

Normalize x=w/t and y=S/t. The upper normalized light deficit F for tS−W_g is
min(y(1−x), F_M(x,y)),
with F_M as in the preceding ordered group proof. For M≥2 split the admissible 0≤y≤2Mx into three regions: [0,2x], [2x,Mx], [Mx,2Mx]. The bounds on them are respectively the linear invoice, first quadratic and second quadratic. For M=1 use the linear bound up through y=5x/4, and second quadratic above it. This is a valid slight relaxation of the switch at √5−1, and avoids irrational endpoints. M=0 has zero discarded mass.

**Two** ordered DP banks are now needed: F_Z upper-bounds the sum of normalized deficit F, while P_Z upper-bounds the sum of x+F, retaining the actual light mass in the comparison. Both use the descending bin constraint on x. With J=1024 bins, upper maxima have a closed rational boundary evaluation:
- at a fixed x endpoint, the quadratic vertex in y is clipped to its interval;
- the linear region increases in y, so its top boundary gives a concave quadratic in x;
- for the first quadratic, fixing y makes it decreasing in x; for the second it is convex in x. Thus all remaining candidate maxima lie on bin vertical boundaries or the diagonal switch/boundary lines y=2x,Mx,2Mx (for M=1 the 5x/4 boundary is covered by its linear upper bound). Along these lines the one-variable objective is concave quadratic, evaluated at its clipped rational vertex.

The integer bank rounds each upper maximum upward to the next 2^(-40), then uses the exact recurrence from S138 on the nonincreasing bin index. The two variants differ only by adding x to the objective. If L<Z pad with dummy zero-mass, zero-weight tail groups; the bound remains valid.

Heavy groups have W_g≥t S_g. Disjoint assigned groups therefore give
B ≥ tD−t² F_Z,
B ≥ tD−t² P_Z+tU.
Since t≥κ, V=(Y+B)/κ, and U is the light mass, these imply the exact necessary lower bounds
M > c/κ−t F_Z,
M_h=M−U > c/κ−t P_Z                     (2)
whenever Y>c. We also retain M>c/κ−nκ/8. A lower bound M≥R/4 or M_h≥h/4 in (2) is an immediate contradiction, by strictness.

This is how the actual light mass repairs the overpayment in a coefficient-only tail inequality: the bank is optimizing the joint expression x+F, not independently taking x≤1 and a separate worst F.

## 3. Local bootstrap and scalar elimination

For each possible heavy count h=R−Z (including h=0), use the initial c from Section1 and the exact lower masses in (2), clipped below at zero for computing a reserve. If neither exceeds capacity, the matching product gives two further lower bounds on Y:
1−(1−M_h/h)^h (for positive h and positive lower M_h),
1−(1−M/R)^R−4^(−R).
Round either improving lower bound down to a rational grid and repeat locally. These are actual nonperfect heavy matching vs whole matching reserve comparisons. When h=0, its capacity zero is checked before any division by h.

Additionally the previous S138 retained-matching rearrangement, with exact U instead of tL, gives
c Z < (3/4)^h(h+4D)+4U+4D−RB.
The joint P_Z inequality and degree-square bound independently bound the last expression. Thus any surviving light case must satisfy
c < (3/4)^h(h+2nκ)/Z
      + min{ (16/R)P_Z/Z, 16/R+2n/(RZ) }.                (3)
Here D≤nκ/2. Either a capacity violation or failure of (3) rules out the candidate. The universal lower slot count
h(1−16/R)>4c/κ−nκ/2−16
follows from M>c/κ−nκ/8, U≤tL≤t(R−h), M_h≤h/4. Use zero as lower cutoff if the expression gives no positive bound. This is a finite parameter problem, not an enumeration of real tournament weights.

## 4. Exact certificate

[Replay](s139-stability-n38-replay.js) uses integer arithmetic for the 1024 bins, DP scale, and all rational comparisons. For exp(−x) at the global bootstrap it bounds exp(x) by an integer-scaled positive Taylor sum through96 with directed rounding and geometric tail (x≤49, next ratio≤1/2); reciprocals give directed lower and upper bounds. Candidate c updates round down to a 10⁻⁶ grid and only advance when justified. The maxima in both local banks are rounded UP; no floating inequality is used.

The 185 cases are all eliminated in the following previously unresolved orders (counts include possible zero-heavy cases and are not merely sampled):
| n | global lower c | h cutoff | checked Z cases | extra local advances |
|---:|---:|---:|---:|---:|
|36|488881/500000 |0|18|4|
|38|491799/500000 |0|19|1|
|39|196599/200000 |0|19|2|
|40|246963/250000 |1|19|0|
|41|246859/250000 |0|20|0|
|42|39639/40000 |4|17|0|
|43|198137/200000 |4|17|0|
|44|993279/1000000 |7|15|0|
|45|39723/40000 |7|15|0|
|46|497493/500000 |10|13|0|
|47|497421/500000 |10|13|0|

Thus L>0 is impossible at these orders. L=0 gives every selected w>t≥κ; if D>0 the assigned wedges imply B≥W>κD, contradiction. Hence D=B=0. The accepted matching-support inequality and H=1 classification conclude sharpness and exact equality. The reviewed n≥48 theorem supplies all larger orders.

## Provenance and scope

Prior credit: the full parity tensor lemma already repaired the failed termwise Pfaffian estimate, the matching nonlinear product is inherited, and the n48 two-invoice local bound already uses max rather than adding overlapping wedges. Our additional ingredients are the **discarded-stage nonlinear reserve**, exact cross-endpoint finite group bound, decreasing-weight DP, joint actual light mass and local product bootstrap. The earlier S138 sweep's n238 result is explicitly credited as a weaker-input route superseded by the archival tensor theorem. This proof resolves eleven further orders, not all finite orders.

Three S139 archive hooks: the odd-coset tensor compensates cancelled Pfaffians by a whole companion vector; the arithmetic context-content example creates a new collective factor not visible in either marginal; the five/eleven spectral boundary shows why a scalar trace cannot substitute for the physical marks. Here the product reserve and two joint light banks supply the missing receiver. This is exact weighted stability, not GRH or all-spectrum realization.
