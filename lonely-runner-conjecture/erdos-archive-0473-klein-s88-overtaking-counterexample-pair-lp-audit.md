# Final-window overtaking is possible, and the all-pair overlap LP is not a relaxation

Archive receipt 473, index 2755, Klein S88 [source](https://github.com/eliottcassidy2000/math/commit/da04e8573448e354cf6a8a24e365a403f52178a7). S88's tangent-ladder inequality is valid per bank when all actual downward slope jumps are charged. Its hoped-for uniform zero final-window defect is false. The separate final-window AP/GW identity was corrected in [S87 transfer](https://github.com/eliottcassidy2000/each-problem/commit/1abe25045c5ab1a3249080a27b4e3bce1461a947). Here we give a covering counterexample and identify an invalid LP inequality. Neither is a counterexample to Lonely Runner.

## 1. Exact final-window downward jump with genuine covering pins

Let S={6,14,15,16,32,33,35,36,43,45,50,56,65}, 13 distinct speeds, gcd 1. For each q=2,...,14 a multiple belongs to S: respectively 6,6,16,15,6,14,16,36,50,33,36,65,14. Set r*=2/29, strictly between 1/15 and 1/14.

The interval union of D_v(r)={t∈[0,1]: ||vt||<r} has the following exact measure receipts for Λ=1−|∪D_v|:
* Λ(r*)=5069197/40122225.
* Left slope −11057527/2979900.
* Right slope −144708041/38738700.
* Downward jump right minus left = −29/1170.

The two physical contacts are the left boundary of one covered component, changing from (18−r)/65 to (10−r)/36, and its reflection at the corresponding right boundary. They are equal at r*=2/29. The wider derivative of the latter increases covered mass at an extra rate 1/36−1/65, and reflection doubles it. All other exposed endpoints are unchanged across this knot. Thus the final-window defect is at least 29/1170 > 0, even with every covering pin satisfied. This refutes HYP-3841's candidate universal overtaking-emptiness statement, not its valid charged tangent inequality.

The exact replay used r*±10^−6 and the following integer interval union: with L=lcm(S)·q for r=p/q, each danger endpoint for speed v is (kq±p)L/(vq), clipped to [0,L]. Sort intervals, merge, and read the normalized complement. To prove these radii lie in the affine pieces, every potential endpoint-order change has either denominator u+v, |u−v|, or 2v (or an endpoint at 0 or 1), and hence reduced denominator ≤130. A different rational with denominator ≤130 differs from 2/29 by at least 1/(29·130)>10^−6. Thus the two one-sided slopes are exact, not estimated derivatives.

## 2. Why the archived AP/GW test missed its genuine last half-layer

The S88 script's final-window check found the largest sampled nonzero difference at 1/15 and then probed the single midpoint of [1/15,1/14]. This midpoint is 29/420, strictly ABOVE 2/29. The two profiles really do agree there, but differ throughout (1/15,2/29). The source comments assert all midpoints, but the actual final-window code uses only that one midpoint and later candidate knots after the last nonzero probe. A threshold should use the entire sign-preserving affine cell or test a separating interior point before declaring an equality interval. At n=14, the explicit S87 formula gives gap 1/900 at 1/15, and last nonzero interval up to but excluding 2/29. This accounts for the archive's incorrectly worded identity.

## 3. The pair-overlap LP has an independent logical defect

The source L3 cut is total covered mass ≤ sum of all selected single-danger masses minus the sum of all selected small-speed pair overlaps. For general sets this is not valid: inclusion-exclusion gives precisely the opposite Bonferroni inequality when subtracting every pair, and triple membership returns the missing mass. To upper-bound union mass using pair overlaps, choose a forest of overlap edges (then pointwise, edge count on the selected vertices ≤ vertex count−1), or include the appropriate higher-order intersections.

A literal certified failure for the archived L3 cut is the source's own covering set T={1,...,12,182}, at r=1/15. The actual covered mass is 36391/38610; the proposed right-hand side (26r minus all 66 small-speed overlap masses) is −8257/103950! The difference is 230171/225225. At the true integral selected speeds the McCormick conditions require every such pair variable to be ≥1, so the L3 bank would exclude this actual covering set before testing the bound. These are exact integer interval union/intersection calculations using the same L described above. An LP value zero under the invalid added constraint still supplies no proof, and a positive bound from this L3 model cannot be interpreted as a universal physical floor.

## 4. Valid alternative and proof scope

For any fixed forest F on named speeds, use
|∪D_v|≤Σ_v |D_v|−Σ_{uv∈F}|D_u∩D_v|.
Proof at t: let C_t be the set of present dangers. If C_t≠∅, the induced forest on C_t has at most |C_t|−1 edges. If empty, both sides vanish. Integration establishes a valid simultaneous pair correction. A forest may be selected from actual named speeds or encoded by graphic-matroid inequalities. This is the exact extension of the previous three-page incoming-forest mechanism in Erdős #151; using unrestricted pair sums drops precisely the higher intersection information. More sophisticated signed corrections can be independently checked pointwise on the actual active hypergraph. No universal final-window no-overtaking law remains.

The geometric singular-line theorem's [two actual pencil exits](https://github.com/eliottcassidy2000/each-problem/commit/3e90e889dc2751a26f173354932f7324ff712871) is an analogous warning: a root condition alone does not certify exposure or a physical endpoint. The precise down-jump above retains its two named exposed walls.
