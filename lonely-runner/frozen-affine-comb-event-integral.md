# Affine combs: integrate the actual endpoint order, not a subset-sum bank

This answers the order question from the [named subset-sum fence](https://github.com/eliottcassidy2000/each-problem/commit/816413c1593cbe49270b19dca806c80bfdc60bf3) for the affine-comb setting of the [frozen sweep](https://github.com/eliottcassidy2000/each-problem/commit/3ef1e78f0baf13e97c97d6c924084851ededd30d). With k combs, positive integers A_i and rational B_i, let Delta(t) be the circle mass not covered by any ||A_i s+B_i t|| < 1/(2k). Use a rational time interval [a,b], W=b-a. This calculation concerns the frozen mean; it is not an unrestricted Lonely Runner theorem.

## A pairwise event grid suffices for the exact integral

For comb i the start and end trains have offsets c_i^±=±1/(2k A_i), velocities v_i=-B_i/A_i, and grid spacing 1/A_i on the circle. For trains from different combs, their meeting times are precisely
```
(c_i^eps - c_j^eta) + (v_i-v_j)t ∈ (1/lcm(A_i,A_j)) Z.
```
If the relative velocity vanishes, coincident trains or endpoints remain coincident throughout and do not cause order changes. Otherwise for this sign pair there are at most 1+W |A_j B_i-A_i B_j|/gcd(A_i,A_j) event times in the interval. This is a pairwise spacing, not the global length LCM. The g=gcd(A_i,A_j) simultaneous spatial intersections at any of these times can be grouped into the same time batch. Endpoints belonging to a single comb never change order.

Between consecutive distinct event times the order of all endpoint labels, with permanent ties grouped, is fixed up to cyclic shift. Each oriented gap between adjacent endpoints has affine length and constant coverage depth. Consequently Delta is affine on that interval. It is continuous at the events: shifting a finite set of arcs by a small amount changes their union in arbitrarily small measure. Enumerate the events, evaluate the actual uncovered length at each time (including a,b), and sum the exact trapezoids. This evaluates Delta even in high-defect chambers; unlike a start-only bank it does not require a no-containment condition. The original named start pair fence remains useful if evaluating all events would be too expensive.

## Local kink formula avoids repeated full sorts in the simple case

At an isolated crossing in space with exactly two endpoints, count how many *other* arc interiors cover the site. If that background depth is positive, the derivative of Delta has no jump there. If background depth is zero, and the endpoints are from velocities v_i,v_j, the derivative jump is +|v_i-v_j| for one start and one end, and -|v_i-v_j| for two starts or two ends.

Proof: in a fixed small neighborhood of the crossing and with empty background, two starts leave an uncovered interval ending at their minimum position; two ends leave an uncovered interval beginning at their maximum position. For opposite labels the uncovered interval has length max(0,start-end). The indicated derivative jumps follow. When several events share a time, sum these signed jumps across distinct spatial crossing sites. If three or more endpoints meet at a site, sort the local slopes in increasing order just to the right, decreasing just to the left, and compare the local zero-depth gaps; alternatively apply the exact trapezoid procedure above. Therefore for interior times tau and total jump J_tau,
```
Integral Delta = W Delta(a) + W^2 Delta'_+(a)/2 + sum_tau J_tau (b-tau)^2/2.
```
One initial endpoint sweep supplies the starting data. In the simple case the background test at a crossing is a direct phase test on the other combs, not a new global endpoint sort.

## Exact small example

Take k=2, A=(1,3), B=(0,3). In 0<t<1/6 the event order is fixed and Delta(t)=1/6+t: at t=0 the arc overlap is 1/6, and at t=1/6 both length-1/6 components centered at +/-1/6 lie entirely inside the stationary half-circle, giving overlap 1/3. Uncovered mass equals overlap since the two combs each have measure 1/2. On [0,1/12] the exact integral is 5/288. The named-grid fence of step 1/6 has all start-pair offsets on the grid at zero, relative speed 1, so every cross-comb pair yields distance t on this interval and integral 1/288. The exact order integration is five times the grid certificate in this example. Insert the exact integral in the frozen-to-physical comparison when testing a proposed affine covering window.
