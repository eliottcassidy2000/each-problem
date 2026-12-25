# Sparse mixed Collatz rivals: an all-budget finite root-side compiler

2026-12-25. Extends Kaczynski's [bounded-surplus localization](https://github.com/eliottcassidy2000/each-problem/commit/2fba50ea5886c84af2bededd89d83e3baa5abcc5) and Euler's corrected two-surplus calculation. Every fixed extra-odd budget admits a finite *source residue* bank independent of the length and number of target even letters, under the stated separation guard. It includes genuine joins not coming through the source itself.

## 1. A stronger single-cluster law

Use the shortcut E(x)=x/2, O(x)=(3x+1)/2, shifted coordinate U=x+1. In the notation of the localization lemma, a target with k odds and e evens has distinct increasing exponents c_i, and a rival with k+d odds and e+s evens, 0<=s<=R, has nondecreasing exponents b_i. Assume the cited gap and initial-run fence with C=ceil(log_3((2e+R)2^(e+R))). The lemma proves that each target cluster contains one target, vanishes exactly, and rival-only terms can occur only above the last target cluster.

Suppose one isolated target at index i and exponent c matches r>=1 rival terms, whose first index is i+a (a>=0 is the surplus accumulated in earlier clusters). Thus

    3^c/2^(c+i) = sum_{j=0}^{r-1} 3^b_j/2^(b_j+i+a+j).

The highest denominator exponent on the right is unique since b_j is nondecreasing. Comparing exact 2-adic valuations forces b_(r-1)=c-a-r+1. Consequently the ratio of the right side to the left is at most

    (2/3)^(a+r-1) * 2^(-a) * sum_{j=0}^{r-1}2^(-j).

For a=0, r=1 or 2 the bound is 1; for r>=3 it is at most 7/9 (the successive ratios are strictly less than 1). For a>=1 the maximum is at most 1/3. Equality therefore permits precisely (a,r)=(0,1) with b=c, or (0,2) with both b=c-1. The latter requires c>=1 and increases the surplus to one. It cannot occur before any later target, since that target would have a>=1.

**Normal form:** for arbitrary R, all target terms match, except possibly the very last, which can split into exactly two equal-exponent terms. There can never be a triple split or two successive split clusters. The remaining t=s-lambda rival terms occur after all matched target terms, where lambda=0 or 1 indicates this one split. This strengthens the previous e-s matched-index bound to e-1 for every surplus.

## 2. Exact finite chart

Fix d>=1 and s>=0 with 2^(d+s)<3^d (strict inverse-slope rival). Let lambda be 0 or 1, lambda<=s, t=s-lambda, and write the remaining tail's exponents as b_j=k+z_j, j=1..t. They are nondecreasing, and z_j<=d. Their respective even indices are e+lambda+j. Define C_t as the least nonnegative integer with 3^C_t >= t 2^t, and L=t C_t (L=0 if t=0).
 
Compatibility requires the tail sum to have ternary valuation >=k. Cut the tail at exponent gaps > C_t. In a cluster with endpoints A,B, clear denominators by the largest power of 2 in the cluster and factor out 3^A. The numerator is positive and <= t*2^(t-1)*3^(B-A), hence its valuation is <=B+C_t. A first cluster with B+C_t<k cannot be cancelled by later clusters: their first exponent is > B+C_t. Its span is at most (t-1)C_t. Hence the smallest tail exponent is >=k-L. This yields the fixed finite list

    -L <= z_1 <= ... <= z_t <= d.
    A=2^(d+s),
    B=sum_j 3^z_j * 2^(d+s-z_j-lambda-j).

The exponent of 2 is nonnegative. Retain only lists for which B is an integer (multiply by 3^L to test this exactly). The rival shifted root is

    m+1 = (A(n+1)-B)/3^d.

Indeed the matched terms of the forward affine residue cancel exactly, so this formula follows by solving equality at the endpoint. This is a necessary and sufficient test for a positive smaller root once the indicated word is legal: take exactly the original exponents, replacing c_e by (c_e-1,c_e-1) when lambda=1, and append k+z_j. The target guard has k-c_e>(R+2)C>=L, so the appended exponents are above c_e. The split is legal because the guarded chart is assumed c_e>=1 (if c_e=0, omit lambda=1). All intermediate parity conditions follow automatically by inversion from the integer endpoint: E^{-1}(y)=2y and O^{-1}(y)=(2y-1)/3. Once any inverse step creates a denominator divisible by 3, no later inverse step clears it; thus an integer final m forces every intermediate inverse to be integral and of the prescribed parity. The positive forward orbit then agrees at the endpoint. B>=0, so m<n by the strict slope. For all n+1>3(3/2)^D and d<=D, positivity is automatic: B/A<= (3/2)^d sum_{j>=1}2^(-lambda-j)<=(3/2)^d and A/3^d >=(2/3)^d. 

Thus the exact union for d<=D is a union of residue classes

    n = B*(A^{-1} mod 3^d) - 1 (mod 3^d),

with the finite positivity exceptions handled by the formula itself. For e>=1, c_e>=1, take R=floor(D log_2(3/2)). In particular the bank is independent of the guarded target's total height, and is valid on every sufficiently large lift of every such cylinder.

## 3. Exact new strata

Enumeration uses integer arithmetic only. The successive newly covered classes modulo 3^d (not previously covered by any smaller d) are:

- d=1: 2; 1 admissible parameter patterns; cumulative 2187/6561 on the common 3^8 grid.
- d=2: 4; 5 admissible parameter patterns; cumulative 2916/6561 on the common 3^8 grid.
- d=3: none; 6 admissible parameter patterns; cumulative 2916/6561 on the common 3^8 grid.
- d=4: 10, 60; 28 admissible parameter patterns; cumulative 3078/6561 on the common 3^8 grid.
- d=5: none; 36 admissible parameter patterns; cumulative 3078/6561 on the common 3^8 grid.
- d=6: 45, 159, 273, 330, 433, 592, 604; 165 admissible parameter patterns; cumulative 3141/6561 on the common 3^8 grid.
- d=7: 30, 34, 51, 111, 136, 205, 325, 444, 645, 666, 717, 726, 816, 897, 919, 991, 1000, 1090, 1171, 1213, 1260, 1341, 1623, 1674, 1807, 1845, 1888, 1896, 2118, 2170; 715 admissible parameter patterns; cumulative 3231/6561 on the common 3^8 grid.
- d=8: none; 1001 admissible parameter patterns; cumulative 3231/6561 on the common 3^8 grid.

The first five strata independently recover Euler's corrected union: n=2 mod3, 4 mod9, 10 or 60 mod81, covering 38/81. The sixth adds seven classes modulo 729, the seventh thirty modulo 2187, the eighth no new class. Through d=8, the exact surviving fraction is 3330/6561=370/729, still strictly more than one half.

For replay, enumerate d=1..8, s=0 while 2^(d+s)<3^d, lambda=0..min(1,s). Compute t,C_t,L as above, iterate all nondecreasing t-tuples on [-L,d], compute B_num=sum_j 3^(z_j+L)2^(d+s-z_j-lambda-j), and accept iff B_num divisible by 3^L. Mark the residue (B_num/3^L)*inverse_mod(2^(d+s),3^d)-1 mod 3^d on the grid 0..6560. The aggregate pattern count is 1957. As an independent witness replay, used exact integers on a guarded target k=81, e=2, c=1,44, C=6, R=4. For each accepted tuple, CRT chose a root in its target parity cylinder and new ternary class (raised one full period for positivity); constructed rival m and verified actual parity, m<n, and equal endpoints for all 1957 patterns. No floating comparisons.

## Three archive roots

- [Half-circle confinement versus equivariant matching](https://github.com/eliottcassidy2000/math/commit/1ef6fb726bcfb75b9826e41bd1b04c61a49182b4): the unique large gap in the cyclic tournament makes confinement an exact named chart; equal counts alone do not produce matching. Here the unique greatest denominator forces a literal split, not merely a mass comparison.
- [Relation-lattice deficit frame](https://github.com/eliottcassidy2000/math/commit/ada4b759a38c2f4422550dbb3e6e66c523cf67c4): pair terms have no deficit in the stated LRC Fourier model, and higher relation ranks carry the remaining obstruction. Here no second split can carry a defect; extra compatible terms must move to one named tail.
- [Jacobsthal path-versus-cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13): different boundary types change weighted recurrence closure. The single-split flag is precisely a boundary mark needed even when the interior target exponents cancel.

**Scope:** all fixed bounded mixed budgets on sufficiently separated target words, not all parity words, not unrestricted d, and not ordinary Collatz convergence. The next concrete question is whether the exact finite-bank survivor fractions have a positive limiting lower bound as D grows, or shrink to zero. The separation guard also grows with D, so even a zero limit would not settle unbounded trajectories.

## 4. New extension beyond the simultaneous independent compiler: valuation-pruned search and exact plateaux

Kaczynski independently obtained the normal form and compiler through D=9 in [this concurrent proof](https://github.com/eliottcassidy2000/each-problem/commit/449039e8d00e7daf7a40b0cc0f5d58fc5b596728). The following additional results go beyond that census.

**Exact plateau:** Let s_d=floor(d log_2(3/2)). If s_d=s_(d-1), no new source class occurs at d. Given an eligible tuple at d, drop every tail exponent z=d (these are its final terms). They contribute zero modulo 3^(d-1) to the normalized A_tail=sum_j 3^z_j / 2^(z_j+lambda+j); the earlier terms retain their exact indices. The truncated tuple has s'<=s_d=s_(d-1), and has integral ternary value (discarded terms are ternary integers). The same first-cluster valuation proof implies the lower bound -t'C_(t') with its shortened tail length t'. Thus it belongs to the earlier d-1 chart, and covers the original candidate's reduction. This proves the plateau both with and without a split. A rise in surplus budget is necessary, though not sufficient in general, for a new residue.

**Pruned exact enumeration.** In the earlier integer test, let S be the partial sum of B_num of the chosen tuple, and suppose the next exponent index is i=z+L. Every later term has numerator divisible by 3^i, so if S is not divisible by 3^min(i,L), reject the current choice and every larger i. This rejects enormous numbers of tuples without altering even one accepted list. At leaves retain S divisible by 3^L. For each d, lift both prior residue masks by factor 3, then update both masks using the accepted residue, with the no-split mask updated only for lambda=0. This is a strictly stronger replay than unpruned tuple loops.

Exact results, verified by a BigInt search (visits count partial DFS states, including leaves):
|d| split allowed | no split | split allowed, 3 divides n | no split, 3 divides n | visits | accepted tuples |
|--:|--:|--:|--:|--:|--:|--:|
|1|1|1|0|0|1|1|
|2|4|4|0|0|7|5|
|3|12|12|0|0|8|6|
|4|38|37|1|0|45|28|
|5|114|111|3|0|54|36|
|6|349|337|13|1|270|165|
|7|1077|1028|56|8|1177|715|
|8|3231|3084|168|24|1541|1001|
|9|9803|9316|566|93|6675|4369|
|10|29409|27948|1698|279|9055|6189|
|11|88732|84140|5381|940|39935|27147|
|12|268711|253906|17581|3358|173220|116416|
|13|806133|761718|52743|10074|247851|170697|
|14|2429089|2291497|164378|32596|1087812|736613|
|15|7287267|6874491|493134|97788|1568722|1082907|

All the first nine entries independently match Kaczynski's counts. **The full bank first crosses one-half at d=11:** 88,732/177,147 > 1/2; its d=15 coverage is 7,287,267/14,348,907, about 50.786%. Among these, 493,134 residues are divisible by 3, with no smaller ordinary ancestor at any depth. The no-split bank still stays under one half through d=15. The plateau at 10, 13 and 15 is exact for all guarded words. Neither convergence nor a positive limiting uncovered fraction follows from this finite census.

For a self-contained implementation of the pruning, replace the tuple enumeration in section 3 by the following pseudocode, with integer arithmetic:
```
q[i] = 3^i for i=0..L+d
term[j,i] = q[i]*2^(d+s-(i-L)-lambda-j) for j=1..t
visit(j,last,S):
    if j>t:
        if S mod q[L] == 0:
            r = ((S/q[L])*invmod(2^(d+s),3^d)-1) mod 3^d
            mark(r,lambda)
        return
    for i=last..L+d:
        if S mod q[min(i,L)] != 0: break
        visit(j+1,i,S+term[j,i])
visit(1,0,0)
```
This keeps the literal ternary carry, rather than assuming the high/low observations are independent.
