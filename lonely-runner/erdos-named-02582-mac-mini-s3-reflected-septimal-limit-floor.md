# S3 — resonant energy grows, but the joint septimal floor has a rational singular limit

Source [mac-mini S3](https://github.com/eliottcassidy2000/math/commit/f69e7ba509c772892d1124ff398ed7a6c787a68b), index 2582. Its projected Fourier-energy equality is valid. The [S2 primitive counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/ebb88c9ee8e0165690c9bd0b3fb764369e58b79b) already refutes its proposed uniform energy criterion. Here the counterfamily has an exact reflected-digit martingale, so **every** Q-bank of at most six speeds in [1,13] nevertheless has a positive joint floor, with a uniform bound independent of depth. The weak limit is singular but its mass on rational intervals is exactly computable.

## 1. Physical reflected digit decoder

At radius δ=1/14 set R_k={1,7,49,...,7^k} and use the normalized lower phase y=14t mod1. The sheet count is N_k(y)=6L_k(y), where L_k∈{0,1,2} counts surviving parity lanes. For y in [0,1) write digits d_i∈{0,...,6} in base seven (ignore null endpoints with two expansions). At level i (heavy speed 7^i) the two lane phases are 7^(i−1)y/2 and that phase plus 1/2. The parity s of the integer part of 7^(i−1)y is the parity of the preceding digit sum. Define the reflected digit e_i=d_i when s=0 and e_i=6−d_i when s=1. Lane 0 is rejected exactly by e_i=0 and lane 1 exactly by e_i=6; all other digits preserve both. Since e_i and d_i have the same parity, the updated state is s+d_i mod2, or equivalently s+e_i mod2. This is a prefix-causal bijection of digit words, not an assumption of independent physical phases.

Let p=6/7. Define F_k(y)=N_k(y)/(12p^k)=L_k/(2p^k). It is a probability density relative to Lebesgue measure. Conditional on any first j reflected digits, each still-live lane survives k−j more uniform digits with probability p^(k−j), so
    E(F_k | first j base-seven digits)=F_j        (k≥j).
Each ordinary depth-j cylinder has the exact F_k-mass L_j/(2·6^j), independently of k. This gives the actual conditional sheet profile, not just its average.

The L² energy relative to mean is the already-verified CV²:
    ||F_j−1||² = ((7/6)^j+(35/36)^j)/2−1.
By orthogonality of martingale differences its increment at level j is exactly
    ||F_j−F_(j−1)||² = (7/6)^(j−1)/12 − (35/36)^(j−1)/72.
Thus resonant energy grows, instead of tending to zero. For k=6 actual m_R=p^7≈0.339917 and super-binomial ratio Var(N)/(14m_R(1−m_R))≈4.92446. The proposed empirical high-density compensation is not a uniform law.

## 2. The limit and exact rational endpoint algorithm

The compatible cylinder masses define a nonatomic limiting probability ν: the balanced mixture of uniform six-choice reflected-digit measures, one omitting 0 and the other omitting 6. The live support consists of 2·6^j−5^j cylinders at depth j, and each cylinder has mass at most 6^−j. Covering by those cylinders bounds Hausdorff dimension by log_7 6. Conversely, an interval of length between 7^(−j−1) and 7^−j meets at most three depth-j cylinders, hence ν(I)≤3·6^−j≤18|I|^(log_7 6). The mass-distribution lower bound gives exact dimension log_7 6, so ν is singular.

For a union U of b intervals, the finite-depth measure μ_k(dy)=F_k(y)dy obeys
    |μ_k(U)−ν(U)| ≤2b·6^−k.
Indeed only boundary-cylinder pieces can differ; the two probabilities have exactly the same total mass on every full depth-k cylinder, at most 6^−k. The same comparison holds between depths j and k for k≥j with 6^−j. Therefore rapidly increasing L² variance is compatible with rapid weak convergence on physical finite interval observables.

For rational x=a/b∈[0,1], compute either lane's CDF as follows. Start remainder a, state s=0. At step i extract d=floor(7 remainder/b), replace remainder by 7 remainder mod b. The forbidden ordinary digit is 0 or 6 depending on lane and s. Add
    (d−1[forbidden<d])/6^i
to the CDF. If d is forbidden, stop; otherwise update s by d mod2 and continue. Stop at remainder zero, or when (remainder,s) repeats; sum the repeating tail as a geometric series in 6^(−period). This algorithm counts all lower words by first differing digit; the equality branch has measure zero. At most 2b states are needed. The average of both CDFs evaluates ν exactly. No sampling of an irrational phase is needed.

## 3. Exact finite set of Q-cores with an unbounded depth proof

Write G_Q={y: ||qy||≥1/14 for all q∈Q}, m_Q=Leb(G_Q). Actual floor for the physical speed bank R_k∪14Q is
    R' = μ_k(G_Q)/m_Q.
This follows by the literal change of variable y=14t and retaining all fourteen lifts. For every six-subset Q of [1,13], we get an exact uniform lower bound for all k≥3, and an exact limit for each Q. Smaller Q can be extended to six members, so their μ_k safe mass is no smaller.

A finite grid certificate: at depth j use L=7^j and cylinders [z/L,(z+1)/L]. Compute L_j∈{0,1,2} by the reflected digit decoder. For each speed q∈[1,13], the entire closed cylinder is safe iff, taking h=floor(qz/L),
    14(qz−hL)≥L and 14(q(z+1)−hL)≤13L.
Assign the live-lane weight L_j to the resulting thirteen-bit safe mask. A subset zeta transform sums weights over all masks containing Q. Divide by 2·6^j. This gives a rigorous lower mass, independent of actual k≥j. The exhaustive minimum over 1716 six-subsets is:

| j | minimum lane weight | mass lower bound | zero certificates |
|---:|---:|---:|---:|
| 1 | 0 | 0 | 1716 |
| 2 | 0 | 0 | 41 |
| 3 | 90 | 5/24 | 0 |
| 4 | 662 | 331/1296 | 0 |
| 5 | 4062 | 2031/7776 | 0 |
| 6 | 24446 | 12223/46656 | 0 |

At j=3 the minimizing subsets are {2,3,5,8,11,13} and {2,5,8,9,11,13}. At j=6 the unique minimizing subset is {3,4,5,9,11,13}. Hence for every Q of size ≤6 in [1,13] the actual floor is at least 5/24 for all k≥3 (using m_Q≤1), without any CV estimate.

For the exact limit, collect the 178 distinct endpoints of the danger combs for q=1,...,13 plus 0,1. Between consecutive endpoints the full safe mask is constant. Evaluate ν by the rational CDF algorithm, attach interval masses to the masks, then aggregate by subset zeta transform. Do the same using interval lengths for m_Q. Exact BigInt arithmetic gives:

* Minimum ν(G_Q)=6162413/23514624≈0.2620672565, uniquely at Q={3,4,5,9,11,13};
* Minimum ν(G_Q)/m_Q=4537395005/6098685696≈0.7439955478, uniquely at Q={2,3,4,5,11,13}.

These are different minimizing Q, so joint mass and normalized floor must not be interchanged. The finite-depth certificate is independent of the CDF limit. Since m_Q≥1−6/7=1/7 by the union bound, and there are at most 2Σq≤126 boundary points, the approximation error of the normalized floor is ≤882/6^k. The limit ratio calculation therefore gives actual R'≥0.725 for k≥6 for every six-subset of [1,13]; smaller sets retain the positive mass bound regardless of ratios.

### Replay specification

For the full grid table, for j=1..6 and z=0..7^j−1 extract the j ordinary base-seven digits with leading zeroes; s=0, lane=3. If (s?6−d:d)=0 clear bit0; if it is6 clear bit1; then s ^= d&1. At each cylinder compute popcount(lane), use the displayed mask inequalities, then sum weights over supersets of Q by the standard 13-stage zeta transform. This is exact integer arithmetic. For the limit, the sorted rational endpoints are (14i±1)/(14q) clipped to [0,1], plus endpoints; in each interval use its exact midpoint for the safe mask, subtract the CDF values of its endpoints, and do the same transform. To evaluate a periodic CDF tail after j digits, if the repeat length is h and its six-base numerator is A, add A/[6^j(6^h−1)]. In the replay there are 1716 subsets, and denominators of all aggregated ν-values divide the lcm of denominators at the 178 endpoints. The table and minima require no finite-height cut, no floating sorting, and no approximation to the limit.

## Sources and scope

[Septimal ancestry endpoint detector](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-2421-all-clock-septimal-ancestry-endpoint-event-detector.md) keeps endpoint events rather than enumerating all branches; our cylinder weights encode an analogous exact phase mass. [Septimal mixed-word fingerprint](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-3092-modular-mixed-word-fingerprint-and-septimal-counterfeit-separation.md) distinguishes abstract period from physical carrier; reflected digits similarly retain lane ownership. [Rational-anchor returns](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/rational_anchor_returns_20261004.md) separates an infinite rational word from an actual certified exit; rational preperiods here give exact endpoint masses, not pointwise orbit claims. The peer's [compressed prime loop dimensions](https://github.com/eliottcassidy2000/each-problem/commit/bc74d64f2c323e3915aaf553cde0a477a16fb2aa) split Hausdorff from box dimensions; our singular limit has equal Hausdorff and box dimension log_7 6 despite the growing resonant energy. The scope is the physical septimal R_k and bounded integer Q-bank. For unbounded, unaligned Q, a conditional lower-phase occupancy theorem remains necessary. No full LRC assertion.
