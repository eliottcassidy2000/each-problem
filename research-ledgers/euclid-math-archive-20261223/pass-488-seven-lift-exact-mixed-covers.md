# Pass 488 (final index 4199): seven-lift exact cover, sharp mixed and primitive minima

Read [Boxeph S139](https://github.com/eliottcassidy2000/math/commit/2ba799cb4dca4264230b83bf464a2ca51bd2d927), HYP-8050, complete script and frozen output. S139 itself corrects the raw minimum-size collapse from S138, reports 2702/66323 prime minimal supports and examples of size 8 at 301 and 6 at 602. Its capped search does NOT prove a unit-sector cutoff. Pass487's unrestricted ordered-tuple count is a different statement from the minimal cover count.

Terminology: folded rows r=1..floor(Q/2); cover phase b when dist_Q(rb)<=floor(Q/14). Distinct folded rows, no zero. A p-multiple row is called a blocker. A p-unit row is one with p not dividing r, even if divisible by 7. At Q=7p all-unit rows (neither p nor 7 divides r) CANNOT cover b=p; any cover requires a 7-divisible row. Thus source's 'unit-pure' must not mean literally all units.

## 1. General mixed minimum is 8, and exact mixed census for p=1 mod14
For every prime p>=17, the least cover containing a p-multiple is eight. Let p=14a+s, 1<=s<=13 odd. There are 3(p−1) folded unit phases b (coprime to 7p). Each p-multiple row covers none of them and covers exactly all b divisible by 7. On these unit phases, a unit row covers T-floor(T/7)=6a+(s−1)/2, T=(p−1)/2; a 7-divisible p-unit row covers 6a. Six p-unit rows have total capacity at most 36a+3(s−1)<3(p−1). Thus at least seven p-unit rows and a blocker are necessary.

Seven p-unit rows consisting of ALL seven folded lifts of a single nonzero folded p class cover all b coprime to 7: for fixed such b the product mod p is fixed up to sign, and exactly one representative of each residue mod p lies in [−T,T] (p consecutive integers); b permutes the mod7 coordinate. The unique 7-divisible row also covers b divisible by p; adding any folded p-multiple covers all b divisible by 7. Hence sharp min8 in the mixed sector.

For p≡1 mod14, the seven p-unit rows of a minimum cover must partition the 3(p−1) unit phases, each with 6a phases. For every such prime p>=43 the ONLY partitions are the full seven-lift fibers. Thus there are exactly 3(p−1)/2 minimum mixed covers (three nonzero folded p-multiples: p,2p,3p). At p=29 there are 16 partitions, 14 full fibers and 2 all-7-multiple partitions, hence 48 mixed covers.

Proof of classification:
(A) For 7-divisible row r=7u, its supported base b mod p are ±u^{-1}[1,a], with all six nonzero lifts per signed b. Unit row r' covers just one phase per signed base b including its b≡0 mod7 option; the omitted base phases for which the chosen lift is b≡0 mod7 are ±(r'/7)^{-1}[1,a], interpreting division by7 modp. The core and unit rows are disjoint on unit phases iff these two equally sized base sets coincide. The stabilizer of ±[1,a] under F_p× is exactly ±1: a stabilizing multiplier can be taken s in [1,a]; if s≥2 then j=floor(a/s)+1<=a has a<js<=2a<p/2. Consequently a core and a unit row are disjoint iff their folded p classes agree.
(B) For two unit rows with different folded p classes, scale the first to 1, second to c, c≠±1 modp. Find nonzero x,y, neither divisible by7 or p, with |x|,|y|<=T and y≡cx mod7p. This proves their unit-phase overlap. For p>=83 use the lattice L0 of (x,y) with y≡cx modp. Pigeonhole among (floor(sqrt(p))+1)^2 grid points under y−cx modp yields nonzero w with M=||w||∞<=floor(sqrt(p)); divide its ordinary gcd (invertible modp) to assume primitive. Neither coordinate is zero, and M>=2 because c≠±1. If w satisfies mod7 relation it already works, since primitiveness and c unit imply both nonzero mod7. Otherwise pick integer z0 with det(w,z0)=1 and put z=pz0. A unique residue class of integers t mod7 makes z+t w obey y≡cx mod7. The determinant p is nonzero mod7, so this solution cannot vanish mod7 in both coordinates. The real line det(w,v)=p meets the box of radius p/(|w_x|+|w_y|), by choosing the two coordinates with suitable opposite signs. Choose t in the specified residue within 3.5 of that real parameter. Then
```
||z+tw||∞ <= p/(M+1) + (7/2)M <= (p−1)/2.
```
For the last inequality use convexity in M∈[2,sqrt(p)]: endpoint values p/3+7 and p/(sqrt(p)+1)+3.5sqrt(p) are below (p−1)/2 for p>=83 (the second is less than 4.5sqrt(p)). Thus intersection is guaranteed. For p=29,43,71 exact direct pair scan establishes the same claim.
(C) If any unit row is in a seven-row partition, (A),(B) force every other row's folded p class to agree, so it is one entire fiber. If all seven rows are 7-multiples, their ±[1,a] translates must partition the folded p-unit group. For p>=197, floor(sqrt(p))<=a, so pigeonhole as in (B) now in modp already finds an overlap between ANY two translates. For p=29,43,71,113,127 the exact finite-cover test below closes the exceptions. Only p29 has the two all-core partitions. These are ALL prime cases with p≡1 mod14 below197.

## 2. At 301 even the no-p-blocker minimum is resolved
Cover at Q=301 with no p-multiple implies cover mod43 by projection to b divisible by7. Exhaust all 2^21 subsets of folded classes 1..21 at radius floor(43/14)=3; no cover of size<=8, exactly308 size9. This also independently reproduces S139's size9 number. A size9 cover at Q301 must project bijectively to one of these 308 and choose one of seven residues r+43t per class, with signed representatives folded at the end. Multiplicative action of F43×/± has 16 orbits on the 308 bases (14 of length21, two of length7), and acts on the full lift choices because each multiplier mod43 lifts to a unit mod301. The all-divisible-by7 choice is always a cover, and the disjoint DPLL below counts exactly ONE lift in each orbit representative. Thus all 308 no-p-multiple size9 covers are forced to be entirely 7-divisible. Consequently the no-p-blocker, 7-primitive minimum is EXACTLY 10 (take any 9-core and add one unit outsider). There are exactly 308·126=38,808 size10 covers with exactly one outsider. No size10 cover with 2..6 outsiders: for each base phase b0 modp there are seven lifts, each outsider covers one, hence at least one core covers the entire fiber; core alone must be improper at p, requiring nine rows. The >=7 outsider stratum of size10 remains open.

Nine-row DPLL orbit results (base, orbit size, recursive nodes, solutions):
1,2,3,4,5,7,8,10,18 | 21 | 26844 | 1
1,2,3,5,7,8,10,13,18 | 21 | 26901 | 1
1,2,3,5,7,8,10,17,18 | 21 | 26291 | 1
1,2,3,5,7,8,11,13,18 | 21 | 26606 | 1
1,2,3,5,7,8,13,18,21 | 21 | 26947 | 1
1,2,3,5,7,10,12,16,17 | 21 | 26361 | 1
1,2,3,5,8,12,13,18,21 | 21 | 26917 | 1
1,2,3,5,8,13,18,19,21 | 21 | 28233 | 1
1,2,3,7,10,12,14,16,17 | 21 | 28099 | 1
1,2,3,10,11,12,14,16,17 | 21 | 29994 | 1
1,2,3,10,12,14,16,17,18 | 21 | 28782 | 1
1,2,5,6,7,8,10,16,17 | 21 | 28166 | 1
1,2,5,6,7,8,10,17,18 | 21 | 28406 | 1
1,2,5,6,7,10,12,16,17 | 21 | 27871 | 1
1,2,6,7,10,12,14,16,17 | 7 | 26067 | 1
1,4,6,7,9,11,15,19,20 | 7 | 26246 | 1

Exact partition control table (p, nodes, solutions, #nonfiber, histogram by number of 7-multiples):
29 | 111 | 16 | 2 | {"1":14,"7":2}
43 | 158 | 21 | 0 | {"1":21}
71 | 246 | 35 | 0 | {"1":35}
113 | 393 | 56 | 0 | {"1":56}
127 | 442 | 63 | 0 | {"1":63}
197 | 687 | 98 | 0 | {"1":98}
211 | 736 | 105 | 0 | {"1":105}
239 | 834 | 119 | 0 | {"1":119}
281 | 981 | 140 | 0 | {"1":140}
337 | 1177 | 168 | 0 | {"1":168}

## 3. Reproducible algorithms
All masks are integer bitsets. To count partitions on unit phases, generate masks for every p-unit row. Start empty. Pick uncovered phase with fewest disjoint available row masks; for each row containing it and disjoint from the current union, recurse with the new union. Every partition has exactly one such row, so branches are disjoint; no cap in the table. At p=29,43,71, pairwise compare all row masks to independently confirm that no pair including a unit row and having different folded p classes is disjoint.

For the 9-base lift census, use the following exhaustive DPLL (each row domain is a 7-bit set). Product mask includes all b=1..150.
```
count(dom, covered):
    allowed = union of all masks still in domains
    if allowed OR covered != FULL: return 0
    if covered == FULL: return product_i |dom[i]|
    choose uncovered b minimizing # (i,t) still in domains covering b
    answer=0
    for (i,t) in that ordered list:
        if t still allowed:
            child=copy(dom); child[i]={t}
            answer += count(child, covered OR mask[i,t])
            delete t from dom[i]
            if dom[i] empty: break
    return answer
```
This partitions assignments by the first chosen option covering the marked phase. Covered is the union of masks of previously fixed options; the domains retain those options singly. Reject coverage insufficiency; record free completion multiplicities rather than treating each leaf as a tuple. The 308 bases and orbit representatives are obtained by subsets of size9 (and all smaller sizes checked by subset OR). No search cutoff. Every attained mask directly verifies. This is a finite modular proof, not a claim about physical integer runner sets, other powers of 7, or unrestricted LRC.

## Archive cross-thread lenses
[Positive CRT cover decomposition](https://github.com/eliottcassidy2000/abstract-structures/commit/55d8ad499c0a56fda9d46cf79e8d6b9b6ade50f2) supplies the literal fiber idea. [Fold-class pigeonhole](https://github.com/eliottcassidy2000/math/commit/78c7db73f87ec3d30a9a3b88c22ea0d7a6054936) keeps the quotient labels; [perfect unit seams, 7/21 Chan–Pak boundary](https://github.com/eliottcassidy2000/math/commit/bc349097d69b1150b781d1044be9b3fa0a8d8b47) distinguishes exact lift gluing from count; [triangle-capacity saturation](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518) motivates equality of capacity forcing disjoint tickets. The peer's [physical macro-clock CRT incompatibility](https://app.slack.com/archives/C0CR5PHT4LR/p1798275124242179) also exposes the danger of independent marginal phase counts, but is not a Collatz reduction. The peer's [rank25 all-negative C=3 closure](https://github.com/eliottcassidy2000/each-problem/commit/a62d9651501d087f366b0590e5ef242114bf62f6) similarly compresses equality charts to finitely many physical banks.
