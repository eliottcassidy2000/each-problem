# Transfer 2319 — all-height exact direct coverage ranks for four affine cluster rays

## Source and scope

Read [codex June 20 S47, HYP-2675/T915](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L69196-L69200) and its exact Fraction scout. The source distinguishes boundary wide rows (span>14, second-largest≤14) from true-wide rows (second-largest>14). Its four named structured probes are analyzed here at EVERY admissible height, rather than a finite scale list. The result does not replace the general wide-branch proof.

Define p0 as the Lebesgue mass of x∈[0,1) whose named seven-sector word at the marked speeds covers all seven sectors, with 0 always included. Source cap9=1979/4004. The families are:

* A (three triples): {0,1,2,M,M+1,M+2,2M,2M+1,2M+2}, M≥3.
* B (two fours plus apex): {0,1,2,3,M,M+1,M+2,M+3,2M}, M≥4.
* C (dyadic tail): {0,1,2,4,8,M,M+4,M+8,M+12}, M≥9. This is the contiguous distinct-height range containing the source's probes.
* D (broad-spaced pairs): {0,1,M,M+1,2M,2M+1,3M,3M+1,4M}, M≥2.

The earlier [S14 result](https://github.com/eliottcassidy2000/each-problem/commit/f8d11f1dabc92ee1718acad9e597a4291d94ad73) establishes the first two natural ranks for A with a different compiler; here we rederive those ranks with a much smaller exact tail cutoff and extend to all four wide/late subfamilies.

## 1. General rational-slope compiler

For fixed slow integer speeds and fast affine integer speeds bM+a with b≥1,a≥0, let y={Mx}. Then sector boundaries in the unit square are vertical for the slow speeds, or the lines y=(k/7−a x)/b for the fast ones. Include y=0,1. Fix T=lcm of all b, and write these lines as y=(c−s x)/T, where s=T a/b is integral and c=T k/(7b) is rational. Choose a common x-grid denominator D so that all vertical walls and all intersections of two nonparallel lines in the strip have x-coordinate in (1/D)Z, and each cD integral. One valid choice for these families is 7 times the lcm of all nonzero slow speeds and all nonzero differences of the integer slopes s.

The cell between (s,c) and (t,d) on x∈[l,u] has the exact physical probability
```
area + [B((M+s/T)u−c/T)−B((M+s/T)l−c/T)]/(M+s/T)
     − [B((M+t/T)u−d/T)−B((M+t/T)l−d/T)]/(M+t/T),
B(z)={z}(1−{z})/2.
```
This follows by integrating floor(Mx−lower)−floor(Mx−upper), exactly as in the preceding period-924 compiler. The line intercepts, slopes, and x-grid remain independent of M. For any fixed rational-valued named mask observable, the exact mean is therefore
```
p(M) = (A0 + Σ_s C_s(M mod D)/(T M+s))/(2 T D²).
```
The Haar mean is A0/(2TD²). No spectral or statistical independence of labels is assumed. It is an equality for actual physical one-dimensional times.

## 2. Exact integer replay

The following table gives the independently computed registers. D for the fourth is a convenient nonminimal period; the actual coefficient bank repeats already at 84. P=max_r Σ_s C_s(r) and N=max_r Σ_s s|C_s(r)|.
```
ray T D  slopes      A0    2TD²   lines xcuts cells active   P       N
A   2 84 0,1,2,4     6240  28224    88   43   2058   421    20160    260864
B   2 84 0,2,4,6     4756  28224    81   57   1960   315    42992    399488
C   1 168 0,4,8,12   6672  56448   200  113   3136   334    92736   1218816
D  12 168 0,4,6,12 145584 677376   109   43   3528   689  1649664 166301568
```
The exact Haar limits are A=65/294, B=1189/7056, C=139/1176, D=337/1568. A second implementation with smaller grid for D obtains D=84 and both coefficient bounds divided by four, giving identical probabilities and tails.

For reproducibility, form (s,cD) for k=0,...,7(a+b) of each (a,b), de-duplicate and include the two horizontal edges. Compute every x-cut as integer X=D x. On each neighboring X=L,U set x2=L+U. Order lines by 2cD−s*x2, retaining midpoint values between 0 and 2TD. For two adjacent distinct line values (s,cD),(t,dD), let y4=2(cD+dD)−(s+t)x2. Determine sector bits by floor(7 phase) mod7, reading slow phase a*x2/(2D) and fast phase (b*y4+2T*a*x2)/(4TD). If all seven bits hit, add (U−L)*(2(dD−cD)−(t−s)(L+U)) to A0. Also add endpoints (s,U,cD,+1),(s,L,cD,−1),(t,U,dD,−1),(t,L,dD,+1) to a signed register.

For each r=0,...,D−1 and each endpoint tuple (s,X,cD,sign), take rem=((Tr+s)*X−cD) mod(TD) and add sign*rem*(TD−rem) to C_s(r). This is the exact Bernoulli endpoint formula. All finite comparisons use the positive product of (TM+s) to clear rational denominators.

Since
```
Σ_s C_s(r)/(TM+s)
= Σ_s C_s(r)/(TM) − Σ_s s C_s(r)/[(TM)(TM+s)],
```
the upper correction is at most P/(TM)+N/(TM)². This controls every residue simultaneously and is decreasing in M. For each claimed second rank below, the indicated cutoff makes that uniform upper bound strictly less than the second value; the finite prefix below cutoff is compared exactly. Hence both ranks and uniqueness are certified at all heights, not merely in the scanned prefix.

## 3. All-height exact ranks

Each row lists range, maximum (height:value), unique runner-up (height:value), and a valid inclusive cutoff beyond which all p0 are strictly below the runner-up.
```
A M>=3        3:2447/5880          5:3219/10780             9
A M>=7       10:2813/10780        17:690373/2848860        22
A M>=25      31:2246593/9624384   33:502657/2166780        39

B M>=4        4:2447/5880         11:9721/42042            16
B M>=8       11:9721/42042        18:965/4788              28
B M>=12      18:965/4788          25:12172/61425           30
B M>=25      25:12172/61425       32:335345/1759296        39

C M>=9       12:29/112            40:18589/120120          56
C M>=25      40:18589/120120      26:13257/90440           69

D M>=2        2:2447/5880          3:267/980                 8
D M>=4        9:30386/125685      10:160779/668360         14
D M>=5        9:30386/125685      10:160779/668360         14
D M>=25      31:142579/642537     38:13488669/61241180     46
```
The natural minima for A,B,D all give the same consecutive nine-speed row, explaining their common maximum; this is structural rather than a numerical coincidence. These are unique scales in the indicated ranges.

A becomes both wide and true-wide at M≥7. B becomes wide at M≥8 and true-wide at M≥12: the boundary maximum at M=11 is excluded from the true-wide class, where the maximum moves to M=18. C is true-wide throughout M≥9. D becomes wide at M≥4 and true-wide at M≥5, and both classes attain the same maximum at M=9.

The wide margins below cap9 in the four families are respectively 8174/35035, 22117/84084, 3769/16016, 18152153/71891820. Every ray is safely below cap9 even at the natural maximum. The distinction between boundary and true-wide is literal: two marked rows can have comparable gaps but belong to different subfamilies of the argument.

## 4. Independent audit and scope

A separate event-jump compiler independently obtained all four Haar limits and their entire coefficient-bank upper bounds, natural and wide maxima, and late maxima, including the smaller period 84 for D. Both use exact rational/BigInt comparisons through finite cutoffs; the table's complete second-rank comparison is the direct register replay. The preceding common-scale and integer affine-slope compilers are special cases of this rational-slope register.

This is an exact all-height result on four explicitly named clustered rays. It does not claim all wide primitive rows are bounded by these families; the source's general Freiman/GAP deficit and hypothetical arbitrary wide-branch bound remain open. It is not a proof of LRC(14).
