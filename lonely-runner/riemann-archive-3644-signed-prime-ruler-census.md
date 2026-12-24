# S230: signed prime rulers beyond the clean condition

Rotation 80/5047; chronological index 3644, [Opus 2026-07-11 S230](https://github.com/eliottcassidy2000/math/commit/25872952c76120bb65880fb446a7ce54f431a737). All new work belongs here. The source's one-fold criterion at 17,19,23 is correct; its proposed universal bounded clean ruler is disproved by the preceding [pass 79](https://github.com/eliottcassidy2000/each-problem/commit/4edb544faef6962793bc45c52422a49756a5b278) (commit 4edb544faef6962793bc45c52422a49756a5b278). Below we replace the zero-penalty requirement by the actual fifth Bonferroni ledger. This is a rigorous improvement to the prime certificate, not a proof of the unrestricted LRC14.

## Signed count

Let N_q(t) be the number of the 13 speeds with ||tv_i/q||<1/14. Put F(n)=sum_{j=0}^5 (-1)^j binom(n,j). Thus F(0)=1, F(1..5)=0, F(n)=-binom(n-1,5) for n>=6. Write B5(q)=sum_{t=1}^{q-1} F(N_q(t)). A positive B5 certifies a good closed-band point. For prime p, if any speed is 0 modulo p, B5 cannot be positive. Otherwise fold the nonzero residue classes modulo sign into h=(p-1)/2 cells with occupancies c_i. At p=17,19,23, N_p(t)=c_[t^-1]; at p=29,31,37,41 it is c_[t^-1]+c_[2t^-1]. Each folded index is visited twice. Write e(n)=(1[n=0],binom(n-1,5)1[n>=6]), with the binomial defined as zero for smaller n. Summing e over the cells or edges gives (Z,P), and B5=2(Z-P). Clean means Z>0,P=0; positive means Z>P, permitting deep windows. In particular any sevenfold window costs six, whereas an eightfold window costs 21 and precludes positivity throughout this prime range. The two-cell graph consists of cycles of lengths 14, 5+5+5, 18, 10+10 respectively. This is the signed extension of the earlier clean folded-cycle census.

## Exact labelled transfer

For one cycle length L>=2 fix its first occupancy a. Start D[(a,a,0,0)]=1 at one cell. A state (u,b,z,w) records assigned total u, last occupancy b, empty-edge count z, and tariff w. Append c<=13-u, replace by (u+c,c,z+e_0(b+c),w+e_1(b+c)), and multiply its count by binom(u+c,c). Close with e(b+a) and aggregate over all first occupancies. Singleton graph cells use e(a) (not e(2a)). Combine component tables with binom(u+a,a) to choose labels between components. All counts discard w>h safely: no later negative tariff and Z<=h. At total u=13 select z>w; multiply by 2^13 to restore individual signs. The clean subset additionally has w=0. Induction: each occupancy vector carries exactly 13!/prod c_i!, hence counts the entire named residue vector, not orbit representatives. No independence of adjacent two-cell windows is assumed.

p | clean labelled vectors | B5-positive vectors | positive but not clean
---|---:|---:|---:
17 | 3769356147228672 | 3849484749766656 | 80128602537984
19 | 19452466400919552 | 19712665315639296 | 260198914719744
23 | 280301952652001280 | 281858677452718080 | 1556724800716800
29 | 5249199793699749888 | 5603983669995110400 | 354783876295360512
31 | 14026230922165862400 | 14755110943065292800 | 728880020899430400
37 | 164972628841581969408 | 169211418763192565760 | 4238789921610596352
41 | 659111728574319820800 | 670349316096424673280 | 11237587522104852480

The transfer occupied 144997 state cells, with independent weak-composition comparisons at six labelled speeds: 1716+3003+8008+27132+38760+100947+177100=356666 compositions, exact agreement. The transfer cell counts by prime are 588,710,965,45520,3152,71875,22187. For six labels the same F is used, not a changed target strip.

For primitive positive vectors, CRT makes the local banks at distinct primes independent under limiting density; per-prime denominator p^13-1 excludes only the all-zero vector. This follows from the standard gcd Möbius count, with tail bounded by sum_{d>D} d^-13. At p<=13 positive iff every residue nonzero, count (p-1)^13. Multiplying complementary proportions over primes <=41 gives exact rational residual density about 0.0010647923213854835 for clean, 0.0008076025249924804 for signed-positive, ratio 0.758460132339841. Thus ~24.15% of the previously unresolved density in this bank is newly covered. This is a density of certificates, not of true counterexamples. A literal p=17 witness (6,3,2,2,0,0,0,0) has Z=4,P=1, B5=6. It may be realized by distinct positive speeds via separate multiples of p.

## An infinite separation: no clean ruler at any q, but positive signed ruler

General ceiling from pass 79: partition the six-dimensional torus into 14^6 half-open cubes of side 1/14. If q>14^6, two of the q named points (tv_i/q)_{i in selected six coordinates} coincide in a cube; their difference gives six strictly dangerous speeds at a nonzero multiplier. Hence no q>Q=14^6 can be clean. Let M=lcm(1,...,Q), and impose v_1=0 mod M, v_2,...,v_13=1 mod M. Then no q<=Q has any live multiplier, so no clean ruler at ANY q. In fact every B5(q) with q<=Q is nonpositive.

Nevertheless fix any prime R>Q. Choose the 13 residues independently and uniformly in F_R^*. For each nonzero multiplier the occupancy is Bin(13,u), where u=2 floor((R-1)/14)/(R-1)<=1/7. Thus
 E[B5(R)/(R-1)]=T(u)=sum_{j=0}^5 (-1)^j binom(13,j)u^j >= T(1/7)=2052/16807.
Indeed T'(u)=-13 times the fourth Bonferroni upper bound for the zero-count probability of Bin(12,u), so T is nonincreasing. Since B5/(R-1)<=1, at least 2052/16807 of the nonzero residue vectors have positive B5. CRT realizes every such vector together with the M constraints, because R is coprime to M. The resulting residue boxes have positive limiting primitive density: each fixed box contributes (MR)^-13 prod_{p not dividing MR}(1-p^-13) in a positive-volume speed-ratio region. Primitivity is unobstructed at primes dividing M or R, and any fixed finite list of nonzero integer linear relations can be removed at O(X^12). Distinct speeds can therefore meet arbitrary finite dissociation tests without ever admitting a clean ruler but with B5(R)>0. Taking R arbitrarily large (or initially taking M=lcm through any larger cutoff) proves there is no fixed finite ruler bank, even signed, valid for all such primitive distinct speed families. This does not exclude some size-dependent signed ruler or establish B5 positivity universally.

## Structural dictionary

* [Excess-tariff transfer](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/gauss-collatz-excess-tariff-transfer-leading-families.md): Collatz's finite excess budget suggests retaining integer tariff rather than all favorable/failed phase bits. Here the exact bound h is the lossless cut.
* [Divisor cover deck](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s47-block-to-divisor-cover-deck.md): a finite denominator bank and a real witness are different; the CRT construction separates them even for signed ledgers.
* [17 pair guard / Fibonacci rank nine](https://github.com/eliottcassidy2000/numerology/blob/main/17/20261214-pair-guard-bank-and-fibonacci-rank.md): the same prime has an entirely different first-hit clock, F_9=34. The folded eight-cell register is not that nine-step recurrence. The useful question is how a named residue class is recovered, not numerical coincidence.
* [Klein S51](https://github.com/eliottcassidy2000/each-problem/commit/92ae8193b4faa6cbf8aa46f79b740ad0232b95c2) retains the full CRT pair-board orbit rather than a scalar trace. Likewise our two-cell transfer depends on adjacent occupancies in their named cycle; a histogram alone cannot compute the signed budget. This is a structural analogy, not a proof of the conjecture by pair boards.

Reproducible transfer: pseudocode above, integer arithmetic only, with small independent composition audit. No external proof of LRC14 is assumed.
