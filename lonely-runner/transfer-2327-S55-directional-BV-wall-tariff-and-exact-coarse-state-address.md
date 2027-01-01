# Transfer 2327 — mixed-BV obstruction and an exact directional multicluster wall budget

## Source and scope

Read both [codex June20 S55 entries, HYP-2683/2684](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53268-L53330) and the actual wide-address repair script. The first proposes missed-state routing; the second asks to prove global mixed Fourier decay |Hhat(r,s)|≤V_mix/(4π²|rs|) for sector coverage. We show that this proposed mixed-variation estimate is false even for literal sector coverage with a single oblique added label. We then replace it with an exact directional wall bound and prove an explicit hierarchical multicluster aggregation under stated affine hypotheses.

## 1. A physical counterexample to global mixed Fourier decay

Take slow core B={0,1,2,3,4,5} and a fast label at phase x+y, where x,y range independently in the unit torus. Let H(x,y) be the indicator of all seven sectors being occupied (sector0 anchored). The core has six vertices and cannot cover seven sectors by itself. Its six singleton-missing sector masses in exact grid units 1/420 are
```
(q0,q1,...,q6)=(0,12,12,25,22,15,24)/420.
```
These are obtained by the literal wall sweep of B (denominator 7*lcm(1,...,5)=420). They are nonconstant rational numbers, and q0=0 because the anchor is always present.

Change variable z=x+y mod1. Then ∫ H(x,z−x) dx is exactly the step function q_s on sector s of z. Write Fourier coefficients with exponent −2πi(rx+sy). Along r=s=n≡1 mod7, therefore
```
Hhat(n,n)=(1−ζ^(−1))/(2π i n) · Σ_{j=0}^6 q_j ζ^(−j),
ζ=exp(2πi/7).
```
The cyclotomic sum is nonzero: a rational polynomial of degree≤6 vanishing at a primitive seventh root would be a rational multiple of 1+z+...+z^6, contrary to the nonconstant vector q. Thus |Hhat(n,n)|=constant/n for this unbounded subsequence. A finite uniform mixed-BV estimate V_mix/(4π²|rs|) is impossible for this actual coverage function. The issue is the oblique sector wall, not imaginary-vs-real cancellation or the sign of the Fourier coefficient.

This disproves the proposed blanket mixed decay, but it does NOT disprove decay along the particular frequency direction r=−Ms selected by a positive large-scale clock.

## 2. Correct directional Fourier and Abel bound

Let H be a piecewise-constant periodic coverage indicator whose nonvertical y-jump walls consist of J active affine segments, each represented (on the y-circle, with a continuous affine lift) by y=b−q x on x∈I, with constant jump σ of absolute value≤1. Allow vertical jumps without counting them in J (they will cut the other walls where needed). Assume all q≥0 and integer M>0. Fourier transform the distributional y derivative:
```
2π i s Hhat(r,s) = Σ_wall σ exp(−2πi s b)
                                  ∫_I exp(−2πi (r−s q)x) dx, s≠0.
```
Consequently
```
|Hhat(−Ms,s)| ≤ Σ_wall |σ|/[2π²s²(M+q)]
             ≤ J/(2π² M s²).
```
The resonant sum over nonzero s is absolutely convergent. To justify the trace equality, use product Fejér approximants to H. The physical graph y=Mx meets vertical and oblique walls only at finitely many points, because M>0 and wall slopes are nonpositive. At other points the approximants converge to H, and they are uniformly bounded. Their graph integrals select the resonance r+Ms=0 exactly. The preceding summable bound permits passing through the resonant coefficient limit. Hence
```
|∫ H(x,Mx)dx−∫∫H(x,y)dxdy| ≤ J/(6M).
```

There is a stronger **signed Abel** form, directly valid without appealing to Fourier summation. On the one-dimensional circle vary y, keeping x fixed. Let F(t)={t}(1−{t})/2, a continuous periodic function of oscillation1/8. For each affine wall segment, the signed correction between graph sampling and Haar is, up to the choice of jump sign,
```
σ [F((M+q)u−b)−F((M+q)l−b)]/(M+q).
```
This follows by integrating floor(Mx−lower)−floor(Mx−upper) for each active vertical interval; internal endpoints cancel, exactly as the previous affine compiler. The bound is therefore
```
|error| ≤ Σ_wall |σ|/[8(M+q)] ≤ J/(8M).
```
It is valid even when a wall wraps through y=0: the periodic primitive uses its affine lift, and the artificial y=0 and1 boundaries cancel. No extra seam charge is needed.

For slopes of either sign one can use |M+q| in place of M+q provided M+q≠0 for every active wall. Resonant parallel graph/wall cases require a separate phase convention and are not covered by the bound.

## 3. Exact effective torus wall-count tariff

Suppose the labels depending on the selected fast phase y are forms a_i x+b_i y mod1 with integer a_i≥0,b_i≥1. Other labels contribute V distinct vertical sector walls in x∈(0,1). For label i there are exactly 7 b_i wall branches
```
y=(k/7−a_i x)/b_i mod1, 0≤k<7 b_i.
```
At most V cuts on each branch come from vertical walls. Wraps in y do not cut a branch because the preceding primitive and Fourier exponentials are periodic. Two labels with nonparallel normals (a_i,b_i),(a_j,b_j) have exactly 49|a_i b_j−a_j b_i| wall intersections on the whole two-torus: the integer map to their two phase coordinates is a covering of degree equal to the absolute determinant, and the target sector grid has 49 points. Each crossing splits at most two branches. Parallel walls that coincide may be merged; otherwise they do not cross. Counting all crossings independently overcharges multiple intersections safely.

Hence the number J of active signed jump segments is bounded by the explicit, shape-sensitive integer
```
J ≤ 7(1+V) Σ_i b_i + 98 Σ_{i<j}|a_i b_j−a_j b_i|.
```
The jump across an actual merged wall is at most one for an indicator; inactive wall branches only reduce J. This replaces the unavailable mixed-variation budget with physical vertical wall counts and actual pair determinants, not merely the sum of speeds. Notice the marked slope difference: coincident-ratio families do not create intersection charges.

## 4. Hierarchically separated multicluster theorem

Now take fixed slow integer labels a x (a≥0) and r fast groups j=1,...,r. Within group j each form is a_i x+b_i y_j, with a_i≥0,b_i≥1 integers. The actual phases are y_j=M_j x, M_j positive integers. The comparison model keeps the common x but makes y_1,...,y_r independent uniform circles. In particular it does NOT make the fixed x phases independent.

Replace the highest-index actual clock by its independent phase, then the next, and so on. At step j condition all already decorrelated later phases y_k (k>j). The earlier clocks remain literal, with vertical frequencies a_i+b_i M_k. All fixed slow labels give at most 7a vertical interior walls each; each later fixed-phase label contributes at most 7a_i+1 walls (zero-frequency labels may be harmless constants). Thus a uniform bound for vertical wall count at this step is
```
V_j = Σ_slow 7a + Σ_{k<j} Σ_{i∈k}7(a_i+b_i M_k)
                 + Σ_{k>j} Σ_{i∈k}(7a_i+1).
```
Only group j occupies the selected y coordinate. Use
```
J_j^* = 7(1+V_j) Σ_{i∈j} b_i
                    +98 Σ_{i<i'∈j}|a_i b_i'−a_i' b_i|.
```
The one-clock result applies uniformly for every conditioned later tuple. Integrate over those tuples and telescope the successive expectations:
```
|P_physical−P_shared-x-independent-anchors|
 ≤ Σ_{j=1}^r J_j^*/(8M_j).
```
No pairwise statistical assumption or invalid iteration of the single-outsider p1 tax is used. This is a genuine multicluster error aggregation for the specified single-cluster-affine-form architecture. In particular for fixed shape coefficients and M_j/M_{j−1}→∞ (M_1→∞), its right side tends to zero, with an explicit O(Σ(1+M_{j−1})/M_j) bound for fixed r. The result also gives finite separation choices whenever the *actual shared-x reference value* has a known margin below the desired cap. One must establish that margin in the relevant shape family; an independent-x convolution is not a substitute.

For more general affine forms mixing several different fast phases in one label, or actual integer speed sets not represented with controlled shape/successive ratios, this particular tariff does not assert a bound. It therefore closes a hierarchical subclass of the source's aggregation problem, not the entire true-wide branch.

## 5. The address scout: entropy is not required for its finite separation

The source's state_mass key contains state support divided into bins of four, entropy binned at quarter units, and the first three nonzero missed-count masses in bins of 1/30. Its no-mixed-bucket claim was tested only on 513 selected rows. We remove entropy entirely and check the full bank.

Use the exact universal wall grid D=1629547920 for speeds1..20 (896 cells), fixed k=9, anchored core0 plus eight speeds, primitive, second-largest>14. At each cell accumulate the integer missing-mask histogram. Define an exact coarse address
```
(floor(number of occupied missing-mask states /4),
 floor(30p1), floor(30p2), floor(30p3)).
```
All mass floors are integer division of 30 times an integer numerator by D. No entropy or floating logarithms enter this key. There are 125970 raw subsets, 102333 true-wide primitive cases, 10 high cases p0≥3/10 and 102177 low cases p0≤1/4. The full exact bank yields 1056 distinct keys and ZERO keys containing both a high and low case. This preserves the source's empirical finite separation with much stronger compression, and makes it an exact finite statement rather than one dependent on logarithmic rounding or a chosen sample.

The support coordinate is genuinely necessary for this coarsening. Drop it and keep only the three p_j bins: an independent exact replay gives 275 keys and exactly ONE mixed key (7,6,4). Its high and low witnesses are respectively E={0,10,11,12,13,14,15,16,17}, p0=4555079/14294280, support57, and E={0,3,6,7,10,13,14,17,20}, p0=72307/324870, support50. Their support bins are14 and12, which split this mixed key. Both literal wall profiles were checked directly.

Crucially the criteria are finite and coarse: separation of these rare high rows is not itself a bound of p0 in arbitrary width and not a universal entropy–risk monotonicity theorem. The useful analysis is still the actual named wall count on the physical clock.

## 6. Independent audit and scope

The literal singleton masses, Fourier counterexample, Fejér justification, sharper periodic wall intersection tariff, and sequential aggregation were independently checked. The full 102,333-row missed-state census and both variants of the key were independently checked, using exact integer arithmetic. These results repair the nonresonant analytic route for the stated hierarchical affine architecture and strengthen one finite routing test; they do not establish general LRC(14).
