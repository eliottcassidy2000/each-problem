# Transfer 2326 — exact decorrelated plateau through width 22 and a complete all-r six-site crossover

## Source and scope

Read [codex June20 S54, HYP-2682/T921](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L53378-L53444) and the attached [decorrelated plateau script](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_decorrelated_plateau_bound_codex_s53.py). The prior finite audit through width14 finds the largest fully decorrelated boundary value at a consecutive base of size k−1 with one independent extra label. The source's physical AP sign atlas is handled in S53; here we extend the complementary independent-label plateau comparison to width22 and find a sharp all-r crossover in the six-site stratum.

The independent extras are truly independent uniform seven-sector labels, not actual high integer speeds asserted to be independent. Denote their number by r. The anchor 0 is always included.

## 1. Universal subset-zeta compiler

Fix maximum positive core speed H. Split x∈[0,1] along walls k/(7a) for every a=1,...,H. The grid denominator is D=7*lcm(1,...,H). For a set S⊆{1,...,6} of sectors, let L_S(x) be the subset of candidate positive speeds that do NOT hit any sector in S at time x. For actual anchored core B={0}∪U, the event that all sectors in S are missing is precisely U⊆L_S.

Group by the number j=|S|. Define integer arrays on subsets L⊆[H]:
```
F_j(L)= Σ_{time cells, S:|S|=j,L_S=L} cell integer length.
A_j(U)= Σ_{L⊇U} F_j(L).
```
The second array is an ordinary superset zeta transform. Compute it in-place for each bit i by A_j(U)+=A_j(U∪{i}) whenever bit i is absent. Then A_j(U)/D is the sum of all j-sector avoidance probabilities for U. A_0(U)=D.

After r independent uniform added labels, the probability that *each of S stays missing* is the old avoidance probability times ((7−j)/7)^r. Inclusion-exclusion gives the exact compiler
```
P_r(B) = [Σ_{j=0}^6 (−1)^j A_j(U)(7−j)^r]/(D 7^r).
```
Only six transforms are needed to evaluate all core sizes and all r. This is the same physical bounded-base boundary value as the source's missed-sector profile formula, but computed without a separate wall integral per subset or separate profile scan per r. The integer histograms are exact, not a Monte Carlo estimate.

For H=22, D=1629547920, 1,050 nonempty universal time cells. There are 2^22 possible subsets; A_j≤binom(6,j)D, so the zeta entries fit exact IEEE-754 integers. In the final numerator sum the worst-case absolute bound D Σ binom(6,j)(7−j)^r is below 2^53 for r≤7; use integer BigInt thereafter and for exact rational comparisons. No denominator rounding is used. Each cell contributes its length to the allowed mask for every one of the 63 nonempty sector subsets, grouped by size; this gives the complete reproducible loop.

## 2. Complete width-22 plateau comparison

Enumerate every U⊆[22] with |U|≤10 and every k=8,...,12 satisfying b=1+|U|<k, r=k−b. This is 3,833,252 exact core/stratum evaluations. Include nonprimitive bases as well; their dilation ties are meaningful and not an obstacle to the comparison. The width20 intermediate independently retained the same maxima over 1,510,966 evaluations.

All 45 stratum maxima are as follows, columns b in increasing order from1 to k−1:
```
k=8:
2880/117649, 2880/117649, 3180/117649, 572/16807,
123/2401, 863/10290, 289/1470
k=9:
47520/823543, 47520/823543, 7260/117649, 8520/117649,
9757/100842, 1973/14406, 1268/5145, 621/1715
k=10:
86400/823543, 86400/823543, 90600/823543, 14500/117649,
17845/117649, 1879/9604, 21409/72030, 14368/36015, 1229/2744
k=11:
6581520/40353607, 6581520/40353607, 973440/5764801, 21576/117649,
150511/705894, 121367/470596, 87932/252105, 36752/84035,
46167/96040, 65599/123480
k=12:
9218880/40353607, 9218880/40353607, 9462780/40353607, 1437396/5764801,
229469/823543, 151359/470596, 1414969/3529470, 841762/1764735,
69177/134456, 68977/123480, 14873/24696
```
Every stratum has exactly one primitive maximizing base. It is the consecutive base 0,...,b−1 except the **six-site** stratum at k=10,11,12, where it is {0,1,2,3,4,6}. All nonprimitive maximizers are exactly the positive dilations of the corresponding primitive winner staying inside [0,22]. Thus there are floor(22/max(normalized core)) ties, with the anchored singleton a separate one-element case. This follows both from the complete tie-count and dilation invariance; all listed dilations attain the maximum so there is no room for extra shapes.

In each k the b=1 and b=2 values coincide exactly: a single nonzero actual speed has uniform sector distribution, hence supplies one more independent label relative to an otherwise anchored base. Thereafter the ladder is strictly increasing through b=k−1. (A tournament tie-break makes a total order but does not make the first comparison strict.)

Consequently for every bounded core with at least one independent outsider, k=8..12:
```
max P_r = 289/1470, 621/1715, 1229/2744, 65599/123480, 14873/24696
```
respectively. The unique primitive global base is consecutive, r=1, exactly as at width14, but now over a much larger bank. All remain strictly below the archived caps 2243/5880, 1979/4004, 55/91, 66/91, 6/7 respectively. Nothing in this calculation licenses decorrelation for arbitrary actual integer speeds.

## 3. Six core sites: exact crossover for EVERY r≥1 (within width22)

The six-site exception has a permanent sharp threshold even if the number r of independent new labels is arbitrarily large. For consecutive A={0,1,2,3,4,5} and one-gap G={0,1,2,3,4,6}, direct missing-count profiles in common units 1/420 are
```
A: [0,110,148,72,48,30,12]
G: [0,105,165,65,45,30,10].
```
Take the j-sector avoidance difference and apply alternating signs. The exact G−A numerator with denominator 420*7^r is
```
F(r)=16·6^r−52·5^r+59·4^r−33·3^r+12·2^r−2.
```
F(1),F(2),F(3)=−5,−31,−65; F(4),F(5),F(6)=857,14695,152369. For r≥7 the first grouped pair is positive because (6/5)^7>13/4, and the other two grouped pairs are positive already for r≥1. Thus these two cores cross exactly once, at r=4.

More strongly, the complete width22 six-site bank contains binom(22,5)=26,334 core sets and 25,851 distinct exact missing profiles. Write the signed avoidance vector a_j=(−1)^j A_j for j=1,...,6; the common leading A_0 term cancels between cores. Lexicographically maximize the vector, reading j=1 first (the coefficient of 6^r), then j=2 (5^r), etc. The winning profile is exactly G, with only its three allowable dilations. For every competing profile, let d_j be the difference between G's a_j and the competing a_j, and let ℓ be the first index with d_ℓ≠0. Then d_ℓ>0. The complete exact all-profile scan checks
```
d_ℓ (7−ℓ)^8 > Σ_{j>ℓ,d_j<0} |d_j|(7−j)^8.
```
Since every base on the right is smaller than the base on the left, the strict dominance persists for all r≥8. (At r=7 the sufficient envelope need not pass, e.g. competing core {0,2,3,4,6,12}; this is not an actual defeat of G.) Exact prefix replay r=1,...,7 shows that A wins for r=1,2,3 and G for r=4,5,6,7, with only their appropriate dilations tied.

Therefore for EVERY positive integer r, the six-site width22 independent-label maximizer is A for 1≤r≤3 and G for r≥4, unique up to the allowed core dilation, including arbitrarily many added labels. This does not assume or prove that the same two profiles exhaust the unbounded-width problem.

For reproducibility, G's signed avoidance vector in common integer grid units D is
```
−3957473520,4190266080,−2890507620,1338557220,−349188840,38798760.
```
A's vector is
```
−4019551536,4392019632,−3119420304,1466593128,−395747352,46558512.
```
A direct alternative to the generic zeta transform computes the missing-count histogram of each 5-subset of speeds at the universal wall grid (only 26,334·1050 cells), then A_j=Σ_t binom(t,j) times the integer missing-count mass. The exact dominance test and the finite prefix use integer powers of 6,5,...,1.

## 4. Scope and audit

A separate exact superset-zeta implementation independently repeated the complete width14,20,22 comparison, including all 45 maxima and tie counts, and independently checked the exponential-polynomial two-core crossover. A separate direct physical-wall profile scan independently reproduced all 26,334 six-site rows, 25,851 distinct profiles, the lexicographic winner, the exact all-profile dominance inequalities at r=8, and the finite r=1..7 winners. The r=7 sufficient-envelope failure is exactly one profile, with the displayed core; it does not change the actual winner.

This increases the finite plateau comparison width and isolates one genuine support-shape regime change at r=4. No assumption of independent far labels is asserted for actual linked integer phases; the Weyl/decorrelation remainder and arbitrary-width physical coverage are still open. No general LRC(14) proof follows.
