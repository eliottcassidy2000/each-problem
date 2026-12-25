# S319: equal-clock Collatz pair gate without a height scan

**Theorem.** Fix a finite bank of M positive valuation words of equal clock (r,s), r>=1 and s>=r. All closed actual concatenations of these words can be detected using at most M² named intermediate candidates, with an exact pairwise CRT test and no scan over the height interval. Each ordered pair of blocks identifies at most one legal odd intermediate point in the fixed-point hull, automatically at every clock. No presumption that the individual words have integral fixed points is needed.

This strengthens the [S319 weighted hull and bounded native inverse](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session319_arc_usage_and_signed_cycles_20261113/SIGNED_CLOCK_RESERVOIR.md). It also applies to ALL words at one fixed clock, though the bank size then equals a binomial coefficient. Different clock types along a trajectory are not covered.

## 1. Clock and height interval

For a block w=(a_1,...,a_r) with a_i>=1 and sum s, set p=3^r,q=2^s and B_w=Σ_(i=1)^r 3^(r−i)2^(a_1+...+a_(i−1)). The formal native map is F_w(x)=(px+B_w)/q. The q−p denominator is a nonzero integer. S319 proves that for any closed concatenation, all intermediate block endpoints lie in I=[min B_w/(q−p),max B_w/(q−p)]. This is because the fixed-point formula for a repeated block sequence is a positive weighted average of the individual rational fixed points; rotate the sequence to read any endpoint.

Here is the additional uniform width bound:
```
B_w/q = Σ_i 3^(r−i)/2^(a_i+...+a_r)
       <= (1/2) Σ_(k=0)^(r−1)(3/2)^k
       = (3/2)^r−1 < p.
```
Thus all B_w are positive and strictly below pq. The width D=diam(I) is <pq/|q−p|≤pq. This means the forthcoming CRT modulus always exceeds the whole height hull, not merely on the known cycles.

For the full composition bank let d=s−r. The exact extreme carries are
```
B_min = 3^r−2^r
B_max = 3^(r−1)+2^(d+1)(3^(r−1)−2^(r−1)).
```
Every prefix exponent is between its value with all d excess twos at the last step and its value with all d at the first step. Both extreme words exist, so the geometric sums give exact endpoints. This is a fast full-bank hull computation.

## 2. Native CRT for two neighboring blocks

If block i precedes block j at an odd intermediate y, then
```
q y ≡ B_i    (mod p),  y odd,
p y ≡ q−B_j (mod 2q).
```
These are exactly the requirements that x=(qy−B_i)/p and z=(py+B_j)/q be odd integers. The first congruence determines a unique odd residue modulo 2p; the second determines a unique odd residue modulo 2q. Their common gcd is 2 and they agree there, so they merge into a unique residue modulo 2pq. The interval I has width <pq, hence at most one odd representative. In fact if the hull contains only integers in [L,U], it is obtained by a single ceiling division:
```
y = rho + 2pq ceil((L−rho)/(2pq)).
```
Reject y>U, x or z outside [L,U], and keep the actual pair of edges otherwise.

The endpoint congruences also certify the entire valuation word, not merely its affine image. Lemma: for a given word w, if x is an odd integer and (px+B_w)/q is odd integral then each advertised a_i is the exact valuation along the accelerated Collatz map. Reduce modulo 2^(a_1+1): the first carry term is 3^(r−1), the second (when r>=2) is 3^(r−2)·2^a_1, and later terms vanish. For r>=2 the total numerator is divisible by 2^(a_1+1), so 3x+1≡2^a_1 mod2^(a_1+1). This makes the first valuation exact. At r=1 odd integrality is exactly the condition. Peel off the first step and repeat on the shorter suffix, whose affine image is the original odd endpoint. The argument is valid on both signed rails for 3x+1; x cannot be zero because it is odd.

Now form the directed graph on the retained intermediate labels y from all ordered pairs. From each such y use the unique actual next block to its computed endpoint z if z is itself in the retained bank with consistent continuation. Odd accelerated dynamics is deterministic. Every closed bank trajectory is present by choosing its neighboring words; every graph cycle is a native Collatz cycle. The graph has at most M² vertices, independent of the number of allowed concatenations. For M=1 this reduces to one formal fixed point.

## 3. Exact controls and scope

40 complete composition-bank clocks (r=1,...,5 and s=r,...,10) checked every CRT-produced two-block triple against direct scanning of the hull. The pair-gate count agreed in all cases (14 retained triples). Additional full-hull controls:
```
(r,s)  integer hull     retained one-block edges   cycle vertices
(2,3)  [-7,-5]          2                          -7,-5
(7,11) [-158,-15]       9                          -91,-61,-55,-41,-37,-25,-17
(12,19)[-6291,-74]      189                        none
(17,27)[26,17344]       325                        none
```
The last three rows refer to direct actual fixed-clock maps with the explicit extreme hull; they are not claims of having enumerated every possible two-block word pair at those clocks. The theorem does not need a height scan and bounds the pair-bank work by the number of candidate words, which may itself be enormous. It does not bound possible clocks of an arbitrary counterexample or trajectories mixing clocks, and supplies no proof of global convergence.

## 4. Archive bridges and next problem

* [Wiggly-line redundancy and isotropy](https://github.com/eliottcassidy2000/math/commit/989259693ba4f75c8790a6bc978e7319b1981836): the two endpoint observations are jointly sufficient within the hull even if an unmarked scalar seems redundant.
* [Floor gatekeeper](https://github.com/eliottcassidy2000/math/commit/ad4f6d40b982969f10126b9fa563a0850c71b049): identify the actual admissible interval before judging a residue representative, rather than using a uniform variance assumption.
* [Sedenion slice and A5 pilot](https://github.com/eliottcassidy2000/math/commit/ddd5c65872ef95149302a85c6805da1f1677743f): use a named local slice instead of conflating the full group or mixed operation with its scalar moment.
* The peer [clipped two-sided CRT moving corridors](https://github.com/eliottcassidy2000/each-problem/commit/4804db9612607f819764d644bf92bbd29c56d00a) retains the same type of literal intersection. Here the equal-clock fixed-point hull supplies an automatic unique CRT lift. The [sparse Hamilton polynomial frontier](https://github.com/eliottcassidy2000/each-problem/commit/bff0acd9781f9850b1de8d515ea7fa00462ec2a1) likewise eliminates irrelevant histories after their final named contact. These are compatible proof moves, not equivalences between the two open conjectures.

Next test: for variable clocks retain a common endpoint-height envelope while eliminating impossible adjacent word pairs before any product of survival rates. This requires more than the equal-clock invariant.

Pinned source S319 7aa86d85a019c1b5744e217af7c38e608234b470.
