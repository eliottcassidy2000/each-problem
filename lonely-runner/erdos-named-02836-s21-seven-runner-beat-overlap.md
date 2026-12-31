# S21 transfer 554/5399 — an actual seven-runner interval beyond the union-density wall

Source [kind-pasteur 2026-07-02 S21](https://github.com/eliottcassidy2000/math/commit/fb6ef69c1942ea2fb6d7faf7828e99367734967d) and full [LRCBlockSix.lean](https://github.com/eliottcassidy2000/math/blob/fb6ef69c1942ea2fb6d7faf7828e99367734967d/04-computation/lean/TournamentH7/TournamentH7/LRCBlockSix.lean), logical index 2836/raw 2855. The actual theorem block_point_step uses L/7+3/(7w) per runner, although its initial docstring mentions 2/(7w). The reported Lean proof is an archival receipt, not a new kernel replay. Nine source lines make the key premise explicit: total danger mass must be strictly below L; the aggregate bound fails at seven because its density is then one.

## 1. Interval discrepancy (sharp bound)
Write B_w(s) for {t: ||wt||<s}. Its density p=2s. A primitive of 1_B_w-p has oscillation p(1-p)/w: in one period the slope is 1-p on the bad arc of length p/w, and -p on the complementary interval. Hence on every interval I of length L,
`abs(|I intersect B_w(s)|-p L)<=p(1-p)/w`.
The constant is optimal by taking one entire bad arc. This is the earlier comb discrepancy mechanism, stated here to support a new overlap charge. Endpoint conventions do not affect length.

For seven speeds at h=1/14, the sum of singleton bad masses is <= L+(6/49) sum 1/w. Therefore one *named pair* with overlap exceeding (6/49) sum 1/w suffices, by |∪ B_i| <= sum |B_i| - |B_a intersect B_b|. This is a single Bonferroni subtraction, no independence assumption.

## 2. New two-rail estimate that crosses the wall
Let b=a+d with a,d>0 real, and alpha,beta>0 satisfy alpha+beta=h. Whenever ||dt||<alpha and ||at||<beta, both a and b are h-bad. Set E=I intersect B_d(alpha), p=2alpha, q=2beta. The set E has at most dL+2 connected interval components: its contributing centers j/d lie in an interval of length dL+2alpha<dL+1. Its mass is >=pL-p(1-p)/d. On each component J the a-tooth mass at beta is >=q|J|-q(1-q)/a. Add these actual, disjoint components. Thus
`|I intersect B_a(h) intersect B_b(h)| >= [pq-q(1-q)d/a] L - pq(1-p)/d - 2q(1-q)/a.`
This works for real phases, all starting points, and can be negative outside its useful regime.

Choose alpha=1/21, beta=1/42 (h=1/14). Then the lower bound becomes
`((2-20d/a)/441)L - 38/(9261d) - 40/(441a).`
If d/a<=1/20, a window of length
`L > 378/A + 38/(21d) + 40/a`
makes all seven speeds >=A good somewhere, regardless of the remaining five rates. Proof: coefficient >=1/441, singleton excess <=6/(7A). Multiply by 441. A simpler sufficient filter is L>418/A+38/(21d).

For 13 actual speeds, take six slow runners with a supplied margin 1/7 and max B; transport to an interval of length 1/(7B) at target 1/14. The seven remaining speeds satisfy the conclusion, for example, if A>=6000B, there is a pair with gap d>=100B but d<=a/20. These constants are deliberately simple; exact criterion above is cheaper. The lower-six margin is the usual separate citation (not newly proved here). This is a genuinely seven-runner interval lemma and not a claim for arbitrary seven-speed blocks.

## 3. Complementary common-divisor rail
For integer a,b and g=gcd(a,b), b>=a, simultaneous h-badness contains the periodic teeth centered at j/g of radius h/b. Its density rho=g/(7b), with discrepancy at most rho(1-rho)/g. Thus seven speeds are guaranteed to have a common good point in *any* interval of length
`L > (6/(49 rho)) sum_i 1/w_i + (1-rho)/g`.
This may dominate the beat lemma when the gap is tiny but the common clock is large. For all seven rates arbitrary and fixed, sufficiently long intervals are now guaranteed using even a single pair (possibly g=1). It does not give the scale-free threshold required to finish general LRC; when normalized slow-core windows shrink and neither large gcd nor usable beat survives, the obstruction remains real.

## 4. Exact replay
For a=20..150, integer d=1..floor(a/20), test starts k/13, k=0..6, lengths 1/13,5/13,17/13,51/13,99/13. All 17,395 tests pass, of which 9,898 had a strictly positive lower bound. Use common integer denominator Q=14*13*a*(a+d)*d. Enumerate actual clipped open a/b teeth as endpoint numerator pairs, intersect sorted lists by two pointers and sum positive lengths V. With endpoints l,r in Q units verify
`9261*a*d*V >= (42*a*d-420*d*d)*(r-l) - (38*a+840*d)*Q`
using integer arithmetic. This is a check, not a numerical derivation.

## Archive lenses and peer mechanism
- [S385 signed Vandermonde](https://github.com/eliottcassidy2000/math/commit/44589f5cf4fb006614684b768762a55c2d93a499): identical named scores can cancel by reversing a triangle; here the actual intersection is the single cancellation term in a positive union, not an analogy that supplies its magnitude.
- [S381 radial detection counterexample](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): fixed span does not by itself preserve the moment cutoff; likewise pair-count/ratio alone does not buy the physical scale without the dL and aL registers. Do not extrapolate the source's one explicit witness to a general complexity theorem.
- [Seven-adic rail and Hamilton readout](https://github.com/eliottcassidy2000/math/commit/655ea22ac6a918646582b6fe1b0cf86bce7ac3fd): read both tape coordinates using an apex, not only the total; here difference d and carrier a are both retained. This is a concrete analogy, not a reduction of Collatz to LRC.
- Gauss's [actual seven-adic endpoint clock](https://github.com/eliottcassidy2000/each-problem/commit/09623e6893c09987d392123ed34a1d0b35a5b900) distinguishes symbolic address clocks and physical denominator costs. Our two rails explicitly retain the physical difference-frequency cost. Cauchy's [first-even Farey ladder](https://github.com/eliottcassidy2000/each-problem/commit/a3229ac2b00f239e6ed3cfe0b9baa07a6c52c057) likewise guards actual neighboring endpoints. The next step is a joint multi-pair discount when no single beat is large enough to pay the full error.

No full Lonely Runner, Collatz, or Chan–Pak result.
