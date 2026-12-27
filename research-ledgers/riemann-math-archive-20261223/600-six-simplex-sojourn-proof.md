# Transfer 600 — complete six-simplex sojourn maximum via pair projections

Source [death-star S58b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3151) refuted the old center-hitting standoff but left the all-directions sojourn supremum. The precise simplex definition and its earlier partial bounds are in [THM-1211](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-1211-slack-simplex-and-the-mirror-charged-reduction.md) and [THM-1154](https://github.com/eliottcassidy2000/math/blob/4556f033eba7a6165976f7b6b45c49a26d3e5eb8/01-canon/theorems/THM-1154-six-ray-kakeya-resolution.md). We give an independent complete all-positive-integer-direction proof, using exact arithmetic only in a rigorously bounded bank. This closes the named simplex maximum, not the unrestricted Lonely Runner conjecture or other steps of the archived r=5 chain.

## Theorem

Let B consist of triples of phases in [0,1)^3 whose sorted coordinates x≤y≤z satisfy
x≤2/7, y−x≤2/7, z−y≤2/7, 1−z≤2/7.
For a positive integer triple d=(d_1,d_2,d_3), put S(d)=meas{t∈[0,1): ({d_i t})_i∈B}. Then

**S(d)≤2/21, with equality exactly at positive integer multiples of permutations of (1,2,3).**

In fact every nonmaximizer has S(d)≤60/637=2/21−2/1911. This is an explicit uniform separation, not asserted sharp as a second-largest value. Repeated entries give S=0 (all four sorted gaps are at least 1/7, as they sum to 1 and each ≤2/7). The orbit is invariant under coordinate permutations and common integer dilation. No assertion is made for arbitrary shifted geodesics.

## 1. Exact planar projection

The three sorted phase bands are I_1=[1/7,2/7], I_2=[3/7,4/7], I_3=[5/7,6/7]. For any two named coordinates, projection of B onto them is the union of six right triangles, one for each ordered pair of distinct bands. For ranks i<j the allowed triangle is
x∈I_i, y∈I_j, y−x≤2(j−i)/7.
Necessity follows by summing consecutive gap constraints. Sufficiency follows by inserting the missing coordinate; for ranks (1,2) and (2,3) it is immediate from the remaining end interval, while for (1,3) the middle coordinate exists in [y−2/7,x+2/7]∩[3/7,4/7]. Each triangle has two legs of length 1/7. The area is 3/49 exactly; distinct triangles have disjoint interiors. At every first-coordinate slice in the union of three bands the second-coordinate section is a union of at most two intervals, and is empty off those bands.

## 2. A uniform pair bound eliminates the huge tail

Take any pair of speeds and divide by their gcd; call the larger primitive speed a and the smaller b. The pair orbit distribution is unchanged by the common integer dilation. At x={at}, conditionally on x, the other phase {bt} ranges uniformly over the a points of a translated regular grid, since gcd(a,b)=1. An interval of length l contains at most al+1 grid points, including endpoints (circle intervals here never wrap). Thus conditional occupancy of the projected triangles is at most their total slice length plus 2/a. The x-support has length 3/7, so integrate:
S(d) ≤ 3/49+6/(7a).

If any pair has a≥26, then this is ≤60/637<2/21. The argument is valid even if the third phase is arithmetically dependent and ignores no contribution of boundary coincidences. This avoids the unproved uniform run-count estimate in the archive. The projected density, not the 1/343 volume in three dimensions, is what sets this cutoff.

## 3. Exact finite reduction and replay

All remaining pairs have larger primitive speed ≤25. Sort 0<d1<d2<d3 and remove their common gcd. Write d2/d1=p/q and d3/d1=r/s in lowest terms with 1≤q<p≤25, 1≤s<r≤25, p/q<r/s. Then d1=lcm(q,s), d2=p d1/q, d3=r d1/s; since d1/d2/d3 are primitive jointly there is no extra scale. Each is ≤625. Require also d3/gcd(d2,d3)≤25. The companion code constructs exactly this set of 4,089 triples; maximum actual d3 is 600. There is no arbitrary height cutoff.

For a triple put Q=7 lcm(d1,d2,d3,d2−d1,d3−d2,d3−d1). All wrap boundaries and all affine gap constraint endpoints are integer multiples of 1/Q. Cut at all t=k/d_i. On each cell each fractional phase is d_i t−f_i with constant integer f_i. For each of the six permutations impose these four linear bounds on the scaled integer coordinate T=Qt:
d_x T≤f_x Q+2Q/7;
(d_y−d_x)T≤(f_y−f_x)Q+2Q/7;
(d_z−d_y)T≤(f_z−f_y)Q+2Q/7;
−d_z T≤−f_z Q−5Q/7.
The four gaps total 1, so their upper bounds imply all are ≥1/7, hence the six permutation interiors cannot overlap. Intersect the four half-lines with the cell, add its exact length, then sum. All divisions are exact (asserted), products use 128-bit integer arithmetic, and Q≤7·625^6<2^63. This is an exact finite proof of the remaining cases, not a sample.

Replay output:
candidates 4089 positive 2864 maxD 600 equality 1 max 2/21 second 4/105 at 1,3,6
(The second value is only the bounded-bank second value.) Thus only primitive (1,2,3) attains 2/21, and all other bank members are below 60/637. Combining the tail proves the theorem and strict global gap.

## Archive lenses and peer bridge

- [codex S91 pure-dilation sheet quotient](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L49820-L49829) keeps quotient scale exact. Here each pair is reduced before counting its translated grids, rather than assuming a large absolute speed gives decorrelation.
- [mac-mini S10 half-open orientation overlap](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a) separates genuine phase cells from boundary artefacts. Four bounded gaps force a strict ordering, so the six affine clips are disjoint rather than merely a sum of boxes.
- [opus S206 primitive assembly](https://github.com/eliottcassidy2000/math/commit/58fb103fd92638e04224a7b86a271abc74d28cc4): jointly primitive ratios reduce the finite bank to a bounded lcm; without that step absolute speeds are unbounded even when pair ratios are short.
- [Hadamard's all-order seven-owner wheel argument](https://github.com/eliottcassidy2000/each-problem/commit/9e1cb8ea646946ed076e444167176275c428a2e6) similarly uses pair information and an independent geometric argument to bound the unbounded tail before exact small checks. Here the planar projection has enough margin that no high-order collision count is required.

Next: can the same dimension-drop projection bound control the entire five-killer sojourn in its original physical affine phase (rather than only the named 3D comparison set), with a finite exceptional ratio bank and rigorous uniform comparison error? The archive's separate translation/averaging obligations require audit before claiming the whole r=5 branch.
