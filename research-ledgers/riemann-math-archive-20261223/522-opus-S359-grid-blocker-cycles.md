# Transfer 522 — exact blocker number and joint parity at the killer-collapse wall

Source [opus S359, THM-1030](https://github.com/eliottcassidy2000/math/commit/6ee1126d1136a75b61d228d513e3807639ddd196). The algebraic residue collapse is valid, but the archive's surjectivity by pigeonhole is false: 13 distinct integer speeds can share a single signed residue. For example qk+1, k=1,...,13, all have residue 1 at q=15; p=2 is good. Conversely full signed residue occupancy indeed kills every p for q>14, but much less than full occupancy is required. This transfer computes the exact threshold and repairs the sufficiency test. It is a fixed-grid theorem, not an unrestricted LRC(14) theorem.

## 1. Exact no-wrap band test
Write e_i=min(v_i mod q, -v_i mod q), a=min e_i>0,b=max e_i. The no-wrap monotone band admits integer p iff
ceil(q/(14a)) <= floor(13q/(14b)).
Here a p>=q/14 and b p<=13q/14 imply every e_i p stays in the safe part of one unit period. A ratio b/a<=13 merely implies the REAL interval is nonempty, not that it contains an integer. A convenient sufficient condition is q(13a-b)>=14ab (interval length >=1). At exact boundary b=13a, the singleton p=q/(14a) must be integral. Other wraps can give separate witnesses; this is precisely a one-band certificate.

## 2. Exact signed-residue blocker number
For q>=2 let A be a set of nonzero signed classes (representatives 1..floor(q/2)). Call A a blocker when every p=1,...,q-1 has some a in A with 14|ap|_q < q, where |x|_q=min(x mod q,-x mod q). The strict inequality is essential since equality is a permitted lonely time. Distinct actual speeds can repeat a signed class; they have no additional effect on this grid. Define m(q) the minimum cardinality of a blocker, infinity if impossible.

For q<=14 it is impossible (p=1). For 15<=q<=28 the bad distances are exactly 0,1. If p is a unit, 0 cannot occur; the only killer is the unit signed class [p^-1]. So ALL phi(q)/2 signed unit classes are mandatory. If p/q reduces to denominator d<q, then d<=14, and the killer must be divisible by d. The maximal proper divisors d=q/r with prime r|q and d>1 suffice and each has its own disjoint group of nonzero signed multiples. Indeed distinct such divisors have lcm q. Thus for composite q:
m(q)=phi(q)/2+omega(q).
For prime q the extra term is 0. Each maximal divisor group has floor(r/2) signed members; the complete minimum-support census is product_{r|q} floor(r/2) for composite q and 1 for prime q. For arbitrary supports, the full characterization is exactly hitting all these disjoint mandatory groups, plus any spectators. For independent uniform sampling of n signed nonzero residues from M=floor(q/2), the exact blocker probability is M^-n sum_{J subset required groups}(-1)^|J| (M-sum_{j in J}|G_j|)^n. This is occupancy counting, not an assumption that integer speed residues have this distribution.

## 3. The first doubling transition: 29<=q<=42
Here bad distances are 0,1,2. For odd q, both 1 and 2 are units. Let G=U(q)/{+1,-1}, and ell be the order of [2]. Index unit p by [p^-1]. Selecting unit a covers two required sites [a] and [a/2], so the unit blocker is exactly an edge cover on cycles of multiplication by 2 (loops/pairs interpreted with labeled edges if necessary). There are g=phi(q)/(2ell) cycles, each needs ceil(ell/2) edges, with 2 minimum possibilities when ell even and ell when ell odd. Every proper divisor d<q is <=14 because q odd (smallest prime divisor >=3); disjoint maximal-divisor groups add omega(q) in the composite case. Hence
m(q)=g ceil(ell/2)+omega(q) (omit last term if prime).
Minimum support count is (2 if ell even else ell)^g times the corresponding proper-divisor count from section 2. For q31: ell=5,g=3, so 9 selected shells, 125 ways. For q33: ell=5,g=2; two distinct divisor groups contribute 2, so m=8, 125 ways after multiplicities. This is a genuine cyclic edge-cover interpretation, not a full tournament isomorphism.

Even q=2h (h=15,...,21): for unit p, a killer must have gcd(a,q)=1 or 2. The inverse-unit projection G_q -> G_h groups these p's into fibers. A gcd-2 residue kills the entire fiber corresponding to [a/2] mod h, and a unit residue kills one member. Consequently at least phi(h)/2 selections are needed, attained by choosing a=2u for one signed class u in each G_h. If h odd, this projection is bijective, and these even residues also cover all primitive denominator-h phases because multiplication by 2 is invertible mod h. If h composite, each q/r for odd prime r|h is >2; a nonunit blocker divisible by it cannot be among the unit/gcd-2 killers. These groups are disjoint and sufficient for all other proper denominators. If h prime, the only other proper denominator is 2 and the chosen even residues already kill it. Thus m(2h)=phi(h)/2+omega(h) for odd composite h, and phi(h)/2 for odd prime h.

If h even, the projection has fibers of size 2. Equality in the unit lower bound forces every chosen killer to have gcd2. These cannot cover primitive denominator-h phases (0 would require a divisible by h, 1 would require gcd(a,h)=1). At least one additional non-unit-phase owner is needed. Maximal proper divisors q/r for odd prime r|h (all <=14) require separate blockers and cannot also hit a primitive h phase: lcm(q/r,h)=q, and q/r is not coprime to h. Add one residue a=h, which kills all denominators dividing h, plus one per odd prime divisor as above. Therefore m(2h)=phi(h)/2+1+#{odd prime r|h}. These formulas cover all q<=42 and have exact minimum masks computed by independent set-cover recursion.

2 None None None 0
3 None None None 0
4 None None None 0
5 None None None 0
6 None None None 0
7 None None None 0
8 None None None 0
9 None None None 0
10 None None None 0
11 None None None 0
12 None None None 0
13 None None None 0
14 None None None 0
15 6 6 (1, 7, 5, 4, 6, 2) 7
16 5 5 (1, 8, 5, 3, 7) 6
17 8 8 (1, 8, 6, 4, 7, 3, 5, 2) 9
18 5 5 (1, 9, 6, 7, 5) 6
19 9 9 (1, 9, 6, 5, 4, 3, 8, 7, 2) 10
20 6 6 (1, 10, 7, 8, 3, 9) 7
21 8 8 (1, 10, 7, 5, 4, 9, 8, 2) 9
22 7 7 (1, 11, 7, 9, 3, 5, 10) 8
23 11 11 (1, 11, 8, 6, 9, 4, 10, 3, 5, 7, 2) 12
24 6 6 (1, 12, 8, 5, 7, 11) 7
25 11 11 (1, 12, 8, 6, 10, 4, 7, 3, 11, 9, 2) 12
26 8 8 (1, 13, 9, 5, 11, 3, 7, 12) 9
27 10 10 (1, 13, 9, 7, 11, 4, 10, 8, 5, 2) 11
28 8 8 (1, 14, 9, 11, 12, 3, 5, 13) 9
29 7 7 (1, 9, 7, 6, 5, 4, 13) 91
30 6 6 (10, 12, 1, 13, 11, 7) 23
31 9 9 (1, 10, 8, 6, 9, 7, 3, 5, 2) 103
32 5 5 (16, 2, 10, 6, 14) 32
33 8 8 (11, 15, 1, 8, 7, 5, 10, 2) 36
34 8 8 (1, 12, 14, 10, 15, 6, 13, 9) 186
35 8 8 (14, 15, 1, 11, 9, 6, 4, 16) 46
36 5 5 (12, 18, 2, 14, 10) 17
37 9 9 (1, 12, 9, 7, 16, 4, 11, 10, 3) 218
38 9 9 (2, 12, 8, 16, 4, 14, 6, 10, 18) 322
39 8 8 (13, 18, 1, 10, 16, 17, 4, 14) 54
40 6 6 (20, 16, 2, 14, 6, 18) 33
41 10 10 (1, 13, 10, 16, 7, 12, 18, 4, 11, 3) 319
42 8 8 (14, 18, 1, 17, 19, 13, 5, 11) 66

## 4. Joint blocker minimal parity: q=h and 2h simultaneously
Take odd h in {15,17,19,21}, with no residue 0 modulo h. The minimal common blocker size is exactly m(h), since the lower bound for h applies and the constructions below attain it. At this minimal size, all unit signed classes of h occur precisely once, and one signed multiple in each maximal proper divisor group if h composite. Each nonzero signed class mod h lifts to exactly two signed classes mod 2h, one even and one odd.

For a unit class a mod h, the odd lift kills inverse-unit site a in G_h (via G_{2h}); the even lift kills site a/2. To cover every site with exactly |G_h| choices, the map on each doubling cycle must be a permutation, which occurs iff all parity choices on that cycle are equal. If adjacent sites choose different options, one site receives zero or two preimages; conversely each uniform whole cycle is a bijection. Each composite h maximal divisor group needs its even lift to meet q/r=2h/r at modulus 2h; these divisibility groups already meet the denominator-2 condition. If h is prime, denominator 2 forces at least one even cycle.

The exact number of distinct minimal joint signed residue sets modulo 2h is:
- h prime: 2^g-1;
- h composite: 2^g product_{r|h} floor(r/2).
For h=15,17,19,21 respectively: common minimum sizes 6,8,9,8 and common-set counts **4,3,1,6**. In particular h19 requires all even classes, uniquely. A primitive actual family can still have other speeds if it is not a minimal common support; do not infer that every actual family is even. This is a marked finite lift, stronger than merely combining each level's minimum separately.

15 6 order 4 cycles 1 joint minimal 4 checks 3003 [(1, 6, 7, 10, 11, 13), (1, 7, 10, 11, 12, 13), (2, 4, 6, 8, 10, 14), (2, 4, 8, 10, 12, 14)]
17 8 order 4 cycles 2 joint minimal 3 checks 12870 [(1, 6, 9, 10, 12, 13, 14, 15), (2, 3, 4, 5, 7, 8, 11, 16), (2, 4, 6, 8, 10, 12, 14, 16)]
19 9 order 9 cycles 1 joint minimal 1 checks 48620 [(2, 4, 6, 8, 10, 12, 14, 16, 18)]
21 8 order 6 cycles 1 joint minimal 6 checks 125970 [(1, 5, 6, 11, 13, 14, 17, 19), (1, 5, 11, 12, 13, 14, 17, 19), (1, 5, 11, 13, 14, 17, 18, 19), (2, 4, 6, 8, 10, 14, 16, 20), (2, 4, 8, 10, 12, 14, 16, 20), (2, 4, 8, 10, 14, 16, 18, 20)]

## 5. Cross-repo lenses and frontier
- [H as symbolic formal language](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5): encode constraints rather than assume a scalar or pigeonhole count determines the object. Here the Boolean masks encode the exact grid predicate; no claim the H language is equivalent.
- [Order-nine metagraph edge census](https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf): explicit canonical fibers prevent double-counting; here signed classes and doubling-cosets carry the same role.
- [27=3³ nonunit shell swap](https://github.com/eliottcassidy2000/math/commit/cfbe6c97f78ecb7aeca89e2e9ead64786ac95771): the actual archived sporadic set retains all unit shells. The grid theorem explains why unit-shell coverage and divisor-shell coverage are different obligations at 27, not a classification of global tight sets.
- [Peer's base-42 shared CRT carry checkpoint](https://github.com/eliottcassidy2000/each-problem/commit/d7418649880a4f119047928d51538770ecb1106f): independent clock capacities overcharge a common physical register. Here the joint h/2h obstruction needs even/odd labels constant on doubling cycles, exact count 6 for h21.
- [Coupled denominator rays](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/coupled-denominator-rays/archive-notes.md) separates continuous phase and finite components. [Numerology 42](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md) records other unrelated occurrences of 42 (e.g. Catalan C5); our range ends at 3*14 because strict distance <q/14. Shared number alone is no equivalence. [Translations](https://github.com/eliottcassidy2000/translations): fixed q integer speeds -> signed residue set -> OR of exact bad phase masks is reversible for grid feasibility, not actual integer tuple or full orbit coverage.

Next test: extend q>=43, when signed distance 3 adds a second generator and covering becomes a Cayley hypergraph instead of a one-generator cycle. Couple multiple moduli and actual clustered speed constraints. Six-anchor candidate bank unchanged at 13,926 necessary pairs; no new root removal.
