# Third unshadowed heptagon digit: a first rescue at valuation six

2026-12-30 — Kaczynski. Continue [the second-digit classification](https://github.com/eliottcassidy2000/each-problem/commit/8dd06ce8c5ccba2b967162a5bdb879c0dc6100be) and [the six-digit shadow bound](https://github.com/eliottcassidy2000/each-problem/commit/706334c2c47ee40fe260b81c096516e8080dafd6).

Let x=2^(11k)q−17, k≥1,q≥7, h=v₃(q)≤6, and y the shortcut endpoint of prefix L≤11k with K odd departures. Put v=2^(11k)(q/3^h) mod27. The complete list of smaller positive odd seeds reaching y at **exact odd budget K+h+3** is below. Keep exactly the rows whose h,v and minimum L match. Exponents abc are chronological on the initial three odd departures; n and D mark the negative shadow starting magnitude and excess halving count after those departures.

|h|n|D|abc|v|seed|minimum L|
|---:|---:|---:|:---:|---:|:---|---:|
|0|17|0|111|16|(8x−19)/27|0|
|0|17|0|112|7|(16x−29)/27|0|
|0|17|0|121|10|(16x−23)/27|0|
|3|41|6|111|4|(512x−665)/729|0|
|6|25|10|211|8|(16384x−26923)/19683|0|
|3|21|5|111|4|(256x−697)/729|0|
|3|21|5|112|13|(512x−1151)/729|0|
|3|21|5|121|19|(512x−989)/729|0|
|3|21|5|211|23|(512x−881)/729|0|
|1|23|2|111|19|(32x−65)/81|0|
|1|23|2|112|10|(64x−103)/81|0|
|1|23|2|121|4|(64x−85)/81|0|
|0|33|1|111|16|(16x−11)/27|6|
|1|45|3|111|19|(64x−49)/81|1|

In particular h=2,4,5 still admit no smaller rival through this third unshadowed budget. At h=6,v=8 a genuinely new smaller ancestor appears at x itself, with nine odd departures: (16384x−26923)/19683. This is the first rescue of this class; it is not a global Collatz proof. The h=1,n=45 row also gives a fresh first join at L=1, not at x.

## Proof

Remove the first three odd departures of the prospective rival; their exponents a,b,c≥1 are exact full halving counts unless the endpoint is reached mid-run. The latter exception is impossible because at least K+h remaining odd departures are present, except K=h=0. When that number is zero, take X=y for the partial final exponent; all algebra below still holds. When K+h=0 and any pure even steps remain, absorb them into the last odd exponent. By the negative shadow lemma the remaining path starts at X=A₀(x+17)−n, where A₀=2^D/3^h≥1 and n/A₀<20. Thus

z=A(x+17)−N, A=2^(a+b+c)A₀/27,
N/A = n/A₀ + (2^(b+c)+3·2^c+9)/(2^(a+b+c)A₀) < 20+1/2+3/4+9/8=22.375.

If A>1 then A≥1+3^(−h−3), and x≥2048·3^h−17 implies A(x−5.375)>x. Hence A≤1 (equality impossible unless the denominator power of 3 were zero), so A₀≤27/8 and n<67.5. If the zero remaining word ends at an even phase, its X may itself be even; it is the marked endpoint, which for K=0 is x at L=0. Thus the candidate n is always odd.

For on-cycle shadows use (h,n,D)=(0,17,0),(1,91,4),(2,61,5),(3,41,6),(4,55,8),(5,37,9),(6,25,10). The off-cycle search is finite: iterate odd 3n−1 from each odd n≤67 to one of the three negative cycles. The only extra starting magnitudes entering the 17-cycle are 21,23,31,33,45,49,67; their first entries (t odd steps, E halvings, j zero-based phase) are (3,5,0),(1,2,0),(2,4,0),(5,7,5),(2,4,1),(4,6,5),(1,3,1). For phase exponents F=(0,1,2,3,5,6,7), select h≡t−j mod7 in [0,6], l=(h−t+j)/7, D=E−F[j]+11l. The last entry n=67 has A₀=4, excluded. All paths reach their first cycle phase by L≥F[j] (if l<0 one would also require a whole reference lap; here l≥0). In particular n=49 needs one extra rival lap. These finite paths are checked by direct iteration, not assuming the negative conjecture.

For each remaining entry enumerate a,b,c≥1 with 2^(D+a+b+c)<3^(h+3); a,b,c≤4 suffice since A₀≥1. Write M=2^(D+a+b+c), B=2^(a+b+c)n+2^(b+c)+3·2^c+9. The seed is (M(x+17)−3^h B)/3^(h+3). Its exact integrality is Mv≡B mod27. Require v a unit since h is exact. This produces the displayed fourteen rows. Integrality ensures all intermediate odd inverses are integral (powers of two are units modulo 3), and the endpoints are odd, so the stated exponents are exact. The negative lift is a physical lift: its positive displacement is divisible by the full dyadic clock up to the designated endpoint, because y+m=3^K2^(11k−L)q and the inverse clock multiplies by 2 at each inverse halving. Each seed is positive and smaller since its slope is strictly below one, and the bounded affine adjustment is dominated by x≥2048·3^h−17. Continuing after the first join gives the same exact odd budget for every later prefix. For the n=33 and n=45 rows the earlier L cannot realize that same word since the negative start has not entered the cycle yet.

Exact replay: enumerate the seven on-cycle and seven off-cycle candidates above; require the displayed inequalities and congruence. Direct positive trajectory replay on k=1,2, 7≤q≤20000 gives 133636 matching (seed,prefix) cases. Example first h=6 rescue k=1,q=18225: x=37324783, z=31068903, with z→46603355→69905033→104857550→52428775→78643163→117964745→176947118→88473559→132710339→199065509→298598264→149299132→74649566→37324783. The fresh h=1 example k=1,q=87: z=140767, x=178159, and z→211151→316727→475091→712637→1068956→534478→267239=T(x). Every intermediate after the first step exceeds x.

The next open rung is h∈{2,4,5} and additional unshadowed digits, then unrestricted budget. No asymptotic orbit claim follows.
