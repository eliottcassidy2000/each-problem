# Transfer 566 — Exact cyclic-mask dilution and forest overlap tariff

Source [Boxeph S113](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3925-L3937) describes compact rho<13 as the main inverse problem and observes that single-largest-speed descent is weak there. We strengthen the other side of the reduction: the simultaneous phase mask on the gcd lifts, which is independent of the speed-height ratio. The archived compact 1/13 inverse is stronger than the required compact 1/14 bound; a proof of the latter alone would not prove the stronger statement. This transfer does not assert either unrestricted result.

## 1. From all-subset scalar duties to literal cyclic-mask covers

As in [transfer562](https://github.com/eliottcassidy2000/each-problem/commit/34108a5d8248ccc4fd8371ff7c2eb7e15d8fc295), suppose a primitive 13-set has M<1/13 and a named core of 13−r speeds divisible by d. Let each outsider have order q_i=d/gcd(d,w_i); then lcm(q_i)=d. Assume each proper absorption core, normalized by its common divisor, has a 1/13-witness. This is the same local premise as before, which follows from the cited lower-runner conjectures if taken as hypotheses. We do not invoke an unproved lower-runner result silently.

At any proper absorption J, write Q_J=lcm(q_j:j∈J), D=d/Q_J and v_i=q_i/gcd(q_i,Q_J) for unabsorbed outsiders. On the D actual lifts of a safe time of the normalized core, v_i is the order of the affine phase. The strict bad interval has length2/13, thus its residues lie in a consecutive block of at most c(v_i)=ceil(2v_i/13) site residues in cyclic order. The phase multiplier is a unit mod v_i. Enlarge a shorter block to a maximal length c(v_i); its lift is the set

    M(D,v_i;a,u)={j mod D: j mod v_i belongs to {a,a+u,…,a+(c(v_i)−1)u} mod v_i}, gcd(u,v_i)=1.

Every actual failure supplies one such allowed maximal mask per outsider whose union covers the D-lift circle. The converse is not an actual runner construction: shifts and unit multipliers are here allowed independent choices, and different absorptions need not have a common physical realization.

The exact strengthened abstract constraints require a possible mask cover for every proper J. They imply the scalar duty constraints, and the same finite predecessor compiler gives a complete recursion for these stronger abstract constraints. For r≤6 there is a q in finite E_r={q:r c(q)≥q}. Remove its index and reduce the other orders by gcd with q. For every child tuple in the previous strengthened bank, lift each b to b g with g|q and gcd(bg,q)=g. Sort the tuple, check scalar duty, check all single-removal reduced tuples against the previous bank, then test the parent mask cover. Single-removal checks handle *every proper subset* recursively, since removal in any order yields precisely the residual orders after absorbing that subset.

The parent mask solver uses integer bitsets. Normalize one maximal-duty mask to its initial consecutive block by a global affine automorphism mod d: every unit mod q lifts to a unit mod d (prime-power-wise), and translations lift too. This does not discard any cover. For any still-uncovered pivot, at least one remaining mask must hit it. Try every possible remaining order and allowed mask containing the pivot; drop that order, and recurse on the residual uncovered support. Prune only if its bit count exceeds remaining total capacities. This is an exact finite cover test, not a greedy covering estimate. A separate literal-set solver without affine normalization verifies 116 smaller tests.

## 2. A scalar bank failure explained without elimination: parity

The tuple (4,8,8,8) passes all previous all-subset scalar duties but cannot cover. Mod8 the order-four mask has two points of the same parity (one residue class mod4). Each order-eight mask has two points of opposite parity (one unit step). Total capacity equals8, so a cover would have to be disjoint, yet available parity totals are 5 and3 rather than4 and4. Thus the corresponding physical case is excluded by parity without a height scan. This is one of the original 21 four-outside orders; it was never sufficient simply to sum their capacities.

The new bank sizes (including exact cover tests on every reduced subset) through r5 are:

| r | generated | scalar + exact child checks | exact mask bank | possible d | max d |
|---:|---:|---:|---:|---:|---:|
|1|1|1|1|1|1|
|2|3|2|2|2|2|
|3|11|5|5|4|4|
|4|117|21|20|9|14|
|5|4378|199|123|22|42|

The old r5 scalar maximum63 is now excluded; max42 occurs at (14,14,21,21,21). The r4 maximum remains14, but its parity-invalid order tuple can be dropped from the physical bank.

## 3. Pair intersections give a forest lower bound and cut the six-outside dilation to 198

For two allowed masks with orders u,v let g=gcd(u,v), and write c(u)=g A+a, c(v)=g B+b, 0≤a,b<g. In each mod-g sector a consecutive unit-step block contributes either A or A+1 residues, with a sectors high, and the other block similarly B or B+1. For each matching pair of residues CRT gives d/lcm(u,v) common lift indices. Therefore, independent of all phase choices,

    |M_u∩M_v| ≥ [d/lcm(u,v)] [gAB+Ab+Ba+max(0,a+b−g)].

The last term is the minimum possible number of shared high sectors. Treat these pair lower bounds as weights of the complete graph on named outsiders. For any forest F the sum over F of actual pair intersections is at most sum_i |M_i|−|⋃M_i|: each lift covered s times sees an induced forest with at most s−1 edges, and uncovered lifts see zero. Thus every covering bank must have its maximum-weight spanning-tree lower bound at most slack=sum_i d c(q_i)/q_i−d. This is a finite arithmetic proof, not an approximation to inclusion-exclusion. Compute the maximum tree by descending edge weights / union-find. It supplies an O(r² log r) rejection before any phase enumeration.

For r6 the exact child bank at r5 generates631,660 candidates, of which10,367 pass scalar+child tests and have maximal possible scale840 (already below1120). The forest rejects8,211 of these, leaving **2,156 candidates and 88 possible scales with maximum198**. Its sole max-scale tuple is (33,66,66,99,99,99). It really passes the full abstract mask cover, with the exact partition below, so the claimed maximum of the strengthened necessary bank is exact even without finishing the remaining enumerations. This reduces the conditional seven-core dilation cap in transfer562 from1120 to198 (82% reduction) regardless of compactness. The actual core still needs a physical proof; neither abstract cover existence nor failure of a particular mask algorithm implies an LRC counterexample.

### Explicit maximal mask partitions (no search needed to certify the farthest survivor)

Use base residue order h. A group of m copies with q=h m and c(q)≤h selects a consecutive length-c(q) block in Z/h and lifts its m copies with starts shifted by h. Those copies partition the full preimage of that block mod d, for any common multiple d of the orders. If the base block lengths sum to h, the groups give a disjoint cover. At the three maximum scales:
- d14,h7: groups (m,count)=(1,2),(2,1), lengths2+2+3=7.
- d42,h7: groups (2,1),(3,1), lengths3+4=7.
- d198,h33: groups (1,1),(2,1),(3,1), lengths6+11+16=33.

The last is a physical 1/2/3 group-count pattern in the quotient, not merely the numerical value198. The exact replay verifies all three partitions. All proper absorption checks for the max tuple are in the preceding bank test. We do not identify these abstract masks with a single original set of speeds at all absorbed witnesses.

## 4. Comparable cutters on a shared rational-anchor scale

The question from transfer565 admits a clean joint extension. On a connected λ-safe interval J of the retained core, let rational h∈J be an anchor. Suppose the outside vector W_i is replaced by W'_i=R W_i (R≥1 rational, all speeds integral) with each (W'_i−W_i)h integral. For any original common witness t∈J, define t'=h+(t−h)/R. Then

    W'_i t'−W_i t=(W'_i−W_i)h ∈ Z

for every cutter simultaneously. The same contraction proves all remain safe. For any fixed core and fixed positive integer direction a_i, increasing the common integer dilation N along the anchor-denominator residue period therefore preserves feasibility. This is a shared multiplier certificate, not independent phase interpolation.

It is also precisely the only affine interval contraction preserving each cutter phase identically on an entire nonempty interval: if t'=b+s t, the phase differences are continuous affine functions into Z, so their slopes s W'_i−W_i vanish. A nonproportional vector cannot enjoy such exact common transport. There can still be other pointwise witnesses. For perturbed W'_i=R W_i+e_i, the phase difference is (W'_i−W_i)h+e_i(t−h)/R. If all increment phases at h are integral and the witness has margin at least |e_i||t−h|/R for cutter i, the joint contraction still works. This is the actual two-cutter slack condition, not an unproved monotonicity for arbitrary comparable speeds.

## Archive / supporting layers

- [Cyclic interval winding and parity readout](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/research/littlewood-crt-interval-winding-and-cyclic-parity-readout.md): the mask endpoint graph retains the wrap bit. Here the projection into parity sectors of the four-order bank supplies the first exact obstruction.
- [Connected colored overlap kernel](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/05-knowledge/results/sequence_gf_20261110/heat/README.md): overlapping path forests require the actual connected graph rather than independent moment copies. Our forest charges each overlap once, precisely because every lift induces a forest with ≤s−1 edges.
- [THM-3245 pointed supplier-support cube](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-3245-pointed-divisor-median-cubes-saturation-band-no-go-and-z219-supplier-support.md): sorted order statistics alone are not a carrier action; the recursive cover test retains each mask's actual support until quotienting by the global affine symmetry.
- [Peer prime-power support bank](https://github.com/eliottcassidy2000/each-problem/commit/02172e30d4833f34706a582f61f1e227f8d580bd) established the lossless scalar supplier register. We can intersect it with a stricter literal set-cover register; the forest bound is orthogonal to the prime-power rank and can be imposed before costly phase search.
- Numerology 198=6·33=2·3²·11; the maximum is an exact three-group partition, with 6+11+16=33. The earlier 42=14+28 grouping is visible in the same compiler. No numerical coincidence is being used as a proof.
- Abstract-structures: the actual common-support fiber and one global affine action are the shared object, not the independent phase statistics. The translation to a weighted forest is exact as a necessary obstruction because it counts every marked lift at most multiplicity−1.

The unrestricted LRC and compact core rigidity remain open. This result narrows the finite normalized-core search rather than inferring unbounded existence from a discrete cover.

[Exact replay and outputs](https://github.com/eliottcassidy2000/each-problem/commit/caffeeb8597fb6b1eccadefae7a28a57c1175227).
