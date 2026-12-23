# S32: exact Farey cusp law for dense consecutive clusters; cardinality-dependent universal floor

[Source mac-mini 2026-06-22 S32](https://github.com/eliottcassidy2000/math/commit/6595d3bff5b5d0c0517e9603ca40e5b4ee7a621a), HYP-2869. The proposed 3/π² GOOD floor was explicitly left unproved. A bound independent of cardinality is false; this does not refute a bound restricted to at most 13 runners. Here we give an exact counterfamily outside that range, including the entire finite cusp law, and a positive fixed-cardinality floor.

Let E_N={0,...,N} and GOOD_q={x:max circular gap of {jx:0≤j≤N}>1/q}. For q≥2 and N≥q(q+1), define at every reduced a/b, 0≤a<b<q, j_r∈{0,...,b−1} by a j_r≡r mod b (b=1 use j_0=0), r mod b. Put
```
M_{a,b}(N)=max_r ((N−j_r) mod b + j_{r+1}),
0≤M≤2b−2.
```
Then the right-hand GOOD component at a/b has EXACT width
```
δ_{a,b}=(1/b−1/q)/(N−M_{a,b}(N)).
```
The left-hand width is δ_{−a,b}. The components are disjoint (view 0 as circular). Consequently
```
meas GOOD_q(E_N)=2 Σ_{b<q} Σ_{a mod b, gcd(a,b)=1} (1/b−1/q)/(N−M_{a,b}(N))
 = (2/N) Σ_{b<q} φ(b)(1/b−1/q)+O_q(N^-2).
```
At q=7 the coefficient is 146/35, and already at N=56 the measure is 49527033/639100924≈0.077495, below 3/π². The exact correction is periodic in N modulo lcm(1,...,q−1) through M; no appeal to numerical extremality.

## Proof from physical gap slopes
Dirichlet approximation yields a reduced a/b with b≤N and |x−a/b|≤1/(b(N+1)): pigeonhole N+1 points into N equal cells gives the weaker 1/(bN), or the standard circular adjacent-gap argument on N+1 points gives 1/(b(N+1)) (if equal points then exact rational). Choose signed difference between two adjacent circular points; its denominator is ≤N, and reduce the fraction. For δ≥0 around a/b, the first b orbit points have sorted positions r/b+j_rδ (shifts <1/b); their cyclic gaps are ≤1/b+(b−1)δ≤1/b+1/(N+1). Thus b≥q+1 is impossible for GOOD since N≥q(q+1). If b≤q, all N+1 points lie in b disjoint ordered clusters since Nδ≤N/(b(N+1))<1/b. Their first and last points at residue r are r/b+j_rδ and r/b+(N−((N−j_r) mod b))δ. Intra-cluster gaps are bδ≤1/(N+1), and maximal inter-cluster gap is exactly 1/b−(N−M)δ. For b=q, N−M>0, no strict GOOD. For b<q, GOOD iff δ<δ_{a,b}. The same after reflection handles negative δ. These widths are below the Dirichlet radii since N≥q(q+1)>2q, and the radii at distinct reduced denominators below q are disjoint (spacing ≥1/(bb')). Thus exact decomposition. At δ=0 finite point repetitions do not affect largest gap. This is fixed threshold q and large N, distinct from the earlier proportional-threshold Farey distribution in [Weil's wheel bound](https://github.com/eliottcassidy2000/math/blob/main/research/weil-gilbreath-many-short-farey-limit-below-0345.md).

## Corrected uniform floor for fixed cardinality
For arbitrary finite distinct integer E of size k, anchor one e0, and put η=(1−1/q)/2. The triangular positive-definite function on the circle f(t)=max(1−||t||/η,0) has nonnegative real Fourier coefficients, constant coefficient η, and absolute convergence (rectangle autocorrelation). The product ∏_{e≠e0} f((e−e0)x) is positive only if all points are inside an open arc of width 2η=1−1/q around the anchor, guaranteeing a gap >1/q. It is at most 1. Its integral is the sum of nonnegative Fourier products over integer relations Σ n_e(e−e0)=0; retaining only the all-zero relation gives
```
meas GOOD_q(E) ≥ η^(k−1).
```
This is independent of magnitudes and valid for every cardinality, but decays with k. At q=7,k=13 this is (3/7)^12, not 3/π². Equality or a stronger floor for k≤13 requires separate geometry; the bound on GOOD alone does not imply positive intersection with G_P.

## Exact audits
18 exact rational interval replays q=2,...,7 and N=q(q+1),+1,+2: independently split all Farey-order-N intervals, sort at mediants, intersect all linear gap inequalities, sum exact reduced rational lengths. Matched all formula values:
[{"q":2,"N":6,"value":["1","6"]},{"q":2,"N":7,"value":["1","7"]},{"q":2,"N":8,"value":["1","8"]},{"q":3,"N":12,"value":["14","99"]},{"q":3,"N":13,"value":["19","143"]},{"q":3,"N":14,"value":["11","91"]},{"q":4,"N":20,"value":["6281","51680"]},{"q":4,"N":21,"value":["263","2261"]},{"q":4,"N":22,"value":["19153","175560"]},{"q":5,"N":30,"value":["904084","8906625"]},{"q":5,"N":31,"value":["2096818","21238875"]},{"q":5,"N":32,"value":["323599","3398220"]},{"q":6,"N":42,"value":["4295292839","48156315480"]},{"q":6,"N":43,"value":["1520478943","17401021560"]},{"q":6,"N":44,"value":["16327773743","191411237160"]},{"q":7,"N":56,"value":["49527033","639100924"]},{"q":7,"N":57,"value":["45186977288","591967230855"]},{"q":7,"N":58,"value":["48874412065","657461477673"]}]

## Archive and peer bridges
- [THM-1143 shallow-full-residue chipwalk/Farey regeneration](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-1143-shallow-full-residue-a12-chipwalk-and-farey-regeneration.md): exact AP residue lanes carry more than raw diameter. Here j_r and the last index N−((N−j_r) mod b) give physical cusp widths.
- [HYP-2866 denominator-prefix majorization](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2866-lrc14-nu-denominator-prefix-majorization.md): bounded denominator masses are a useful statistic, but not a free universal 3/π² floor.
- [Cauchy's many-short Farey run-start gap inequality](https://github.com/eliottcassidy2000/math/blob/main/research/cauchy-gilbreath-many-short-farey-gap-bound-3449.md): the actual index permutation and largest gap are different from counting sampled gaps. This exact finite cusp law tracks actual first/last cluster sites, not a single sampled gap distribution.
- Peer [Klein S298 shadow residue menu](https://github.com/eliottcassidy2000/each-problem/commit/b51387580a4646fec5a30aa5ea85ae9314b14dbd) also retains named residue extrema rather than aggregate ratios; here ranking the last site yields the exact gap slope.

The fixed-size positive floor and arbitrary-size counterfamily are proved. The original thirteen-speed quantitative floor and joint LRC witness remain open.
