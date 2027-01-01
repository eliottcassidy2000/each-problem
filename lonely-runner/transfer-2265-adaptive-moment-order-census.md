# Transfer 2265: adaptive moment order sharply separates the actual sector bank

Source [mac-mini S7-angleA / THM-537](https://github.com/eliottcassidy2000/math/blob/c9d5330a8941904c73cd122f3a57b621bee6eb58/01-canon/theorems/THM-537-lrc-seven-sector-moment-marginal-certificate.md). It independently verified the AP fourth-moment certificate and stated a minimal uniform moment order for this example. The question for each physical shape is more refined: which order is actually needed, and which feasible dual is best? Strong LP duality does not equate a *fixed* dual to the adaptive optimum outside the bank on which optimality was checked. Here are an exact adaptive-order census and explicit adjacent-root selectors at degrees 2 and 3.

Let E⊆Z including 0, and N(t) the number of unhit sectors among {1,...,6} for phases {et mod1}, sector0 anchored. Let p_i=meas{N=i}, S_j=Σ C(i,j)p_i, S_0=1. Let U_r be the optimal upper bound on p_0 among all distributions with S_0,...,S_r fixed. The LP dual is minimize E[g(N)] over polynomials degree≤r with g(0)≥1, g(i)≥0 at i1..6. We may take g(0)=1 by scaling down (all evaluations nonnegative and primal objective nonnegative). The feasible polyhedron has no affine lines: a polynomial direction vanishing on all seven sites is zero. The LP optimum is attained, so some vertex minimizes it. For r≤6, a vertex needs r independent tight constraints at distinct i>0. Thus every needed vertex polynomial is
g_J(t)=∏_{j∈J}(1−t/j), |J|=r,
with roots chosen so g_J(i)≥0 at all lattice sites. Those roots are consecutive pairs, plus terminal root 6 if r odd: at any interior run of negative sign between consecutive roots there must be no interior integer, so pair roots adjacent; if number of roots odd the final negative interval must be empty, requiring last root6. Conversely these shapes are feasible. This gives the complete finite adaptive dual bank without primal LP or floating-point decisions.

## 1. Explicit adaptive adjacent-root selectors

For degree 2, choose j∈{1,...,5} and consecutive roots j,j+1. Then
L_j=1−2S_1/(j+1)+2S_2/[j(j+1)].
Consecutive difference equals 2(j S_1−2S_2)/[j(j+1)(j+2)]. If S_1>0, choose
j=min(5,max(1,ceil(2S_2/S_1))).
At an integer ratio j in [1,4] the next j+1 is also optimal; if S_1=0 all bounds equal 1. This is not a conjecture about which shape minimizes an individual moment.

For degree 3, every feasible root set has a consecutive pair and terminal 6. Multiply the degree-two polynomial by 1−t/6. Apply the same selector on j∈{1,...,4}, now with the effective moments
S'_0=1−S_1/6,
S'_1=(5S_1−2S_2)/6,
S'_2=(4S_2−3S_3)/6.
These are moments of the nonnegative weighted measure (1−t/6)p_t (not necessarily normalized). The selector again depends only on 2S'_2/S'_1 when the denominator is positive. This terminal-root reduction is the upper-bound analogue of the [all-order adaptive adjacent-pair moment technique](https://github.com/eliottcassidy2000/each-problem/commit/330d08ad522ffffff849f626a203280fab903f36). It proves exact adaptive optima using actual moments, not an assumed fixed root pair.

## 2. Complete finite physical bank

Use all anchored subsets of {0,...,14}, not necessarily primitive, with size k=8,…,13. Caps are the source values (2243/5880,1979/4004,55/91,66/91,6/7,1). Compute the least r for which U_r≤cap_k. Counts by least order r=0,1,2,3,4 and actual maxima are:

|k|shapes|min-order histogram 0…4|max U1|max U2|max U3|max U4|
|---|---|---|---|---|---|---|
|8|3432|0,0,3404,26,2|25897/35280|2189/4410|2729/6615|2633/7350|
|9|3003|0,0,2973,30,0|9223/11760|1333/2352|26083/52920|3259/7350|
|10|2002|0,0,1987,15,0|1808/2205|66757/105840|45253/79380|37/70|
|11|1001|0,0,1001,0,0|29737/35280|508/735|14377/22680|26603/44100|
|12|364|0,362,2,0,0|22733/26460|77579/105840|109273/158760|29287/44100|
|13|91|91,0,0,0,0|66529/76440|80291/105840|38167/52920|61529/88200|

Every shape passes by the corresponding source maximum order; none needs degree5 or6. However the highest-degree certificate is rarely necessary. In k=8, only consecutive AP and its doubled copy require degree4: 3404 pass already at degree2, 26 require degree3. For k=9,10 only 30 and15 shapes require degree3. In k=12, 362 of364 shapes meet the cap **with only the first moment**. The two exceptions are {0,2,3,4,5,6,7,8,9,10,12,14} and {0,2,3,4,5,6,7,8,10,12,13,14} (not a reflection pair, consistent with the anchored observer). Both pass at degree2. k=13 meets cap=1 with no moments, but strictly beats it with order1 for all91 shapes. For k8..12 the strict and weak cap tests have identical counts.

The fixed quartic at k=8 (roots1,2,4,5) is optimal for every one of the 3432 shapes, as also seen in [transfer 2254](https://github.com/eliottcassidy2000/each-problem/commit/79ca900ece22598785837582148e239d9d134326). But the fixed cubic and quadratic do NOT remain adaptive optimizers:
- k9 cubic roots(2,3,6) are uniquely optimal for 871 shapes, roots(1,2,6) for 2132.
- k10 corresponding counts 295 and1707.
- k11 quadratic roots(3,4) for27 shapes, roots(2,3) for974.
- k12 corresponding counts73 and291.
There are no ties here. The two-moment AP is not even the adaptive maximum in k11 and12; the maximizer above is primitive {0,2,3,4,5,6,7,8,10,12,14} and for k12 add9. All stated maxima are within the finite anchored bank. Neither the general cap nor unrestricted AP extremality follows from this census.

## 3. Exact replay

Let L=7·lcm(1,...,14)=2,522,520. All sector changes for 0≤e≤14 occur at endpoints hL/(7e), 0≤h≤7e, for positive e; their union partitions [0,L] into 448 open cells. At a cell midpoint (u+v)/(2L), each site sector is floor(7e(u+v)/(2L)) mod7. Set the seven bits, count missing sectors and add v−u to p_i numerator. Endpoints have measure zero. For all feasible polynomials above, 720·g_J(i) is integral (product of distinct root labels divides720). Thus U_r is computed by taking minima of Σ (720·g_J(i))(Lp_i)/(720L). Compare caps by cross-products. Separate exact 448-cell implementation reproduced every histogram, unique adaptive dual count and literal exceptional mask. This is exact integer arithmetic, no floating primal/dual approximations.

Finite moment order is an adaptive resource separate from actual event geometry. The analytic nonnegative trigonometric minorant obstruction in THM-537 remains correct; it does not imply all signed trigonometric product bounds fail. The cap here is for the sector observer alone. See [fixed quartic primal](https://github.com/eliottcassidy2000/each-problem/commit/79ca900ece22598785837582148e239d9d134326), [max-gap compression traps](https://github.com/eliottcassidy2000/each-problem/commit/2dcd2ed5192ba27449f992922e0b91f203fa35ae), [anchored directional tail](https://github.com/eliottcassidy2000/each-problem/commit/5614fac449e057c912176153bf5d3d99b8a8d2e5). No unrestricted LRC conclusion.
