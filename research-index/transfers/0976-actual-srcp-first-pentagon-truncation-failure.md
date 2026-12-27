# Transfer 976 — the genuine cycle-use profile's first pentagon truncation failure

Source: [Kind-Pasteur March 21 S19, THM-265 and proof strategy](https://github.com/eliottcassidy2000/math/commit/3fc01213be17b33bf245290c57d01128750d073e), raw713/index712.

[Transfer 975](https://github.com/eliottcassidy2000/each-problem/commit/9ac7825a1b00c75b2df8967475b290a47026267f) corrected the distinction between cycle-use and co-support profile. The actual-use observer now has a sharp truncation result for strong tournaments: **one pair at n=8 defeats the complete joint (C3,C5) observer**, but adding C7 fixes it. The full odd-cycle-use observer distinguishes every strong tournament up to isomorphism and converse through order eight. This is a finite result and does not establish that arbitrary-order profile fibers are trivial.

## Strong-class census

C_k(e) counts distinct directed simple k-cycles using the pair e with its actual orientation. For each strong tournament, compute marginal sorts and joint vector sorts. Include both complete odd-length banks and the bank stopped at length5. Test isomorphism against all known representatives of the same key, and repeat with converse.

| n | strong input bank | strong classes up to converse | separate/joint C3,C5 keys | full separate/joint keys | truncated H-conflicting keys |
|---:|---:|---:|---:|---:|---:|
|5|6|6|6|6|0|
|6|35|22|22|22|0|
|7|353|216|216|216|0|
|8|50,668|3085|3084|3085|1|

n3 and n4 are immediate (one strong isomorphism class each). The source bank at n<=7 uses the first unmarked mask in increasing order, mark its full relabeling orbit; n8 uses every one-vertex extension of all 456 seven-site isomorphism representatives, 58,368 extensions before discarding nonstrong boards. This covers all n8 isomorphism types because each has at least one deletion card in that bank. All four profiles are invariant under relabeling and global converse. For any repeated key, test genuine isomorphism (or converse-isomorphism) by backtracking with outdegree matching and checking every arc to already assigned sites. Keep one representative of each resulting class. The counts of classes in all four banks agree. For full profiles every strong key contains exactly one such class, so the OCF agrees automatically. For the cutoff profile precisely one key contains two classes and distinct H. No unlabelled-graph comparison by a degree sequence is used.

## Literal one-arc witness

Lex upper-pair bit convention, bit1 means smaller site points to larger. Masks

    2233396, 2233460

differ only by bit6, the arc 07. Both strong, H=589 and 585, independently from subset path DP. The identical joint C3,C5 profile is

    0,13|1,10|1,13|1,15|1,15|1,16|1,5|1,9|
    2,11|2,11|2,11|2,12|2,12|2,18|2,19|2,3|2,6|2,6|2,7|
    3,10|3,12|3,12|3,14|3,15|3,22|3,9|3,9|4,15

The two C7 marginal sorts differ, even though both have exactly 91 heptagons:

    10,14,15,15,17,18,18,18,19,20,20,20,20,20,
    21,23,24,24,25,25,26,27,27,29,29,33,35,45
    10,14,14,16,18,18,18,18,18,19,19,19,21,22,
    23,23,24,24,24,24,24,25,28,31,31,33,35,44

Even on the flipped named arc the full triple C3,C5,C7 remains (1,15,14). Total numbers (c3,c5,c7)=(19,66,91) tie. The vertex triangle incidence multiset also ties: (6,6,7,7,7,7,8,9). Both have 34 disjoint triangle pairs. In the length-graded OCF only the triangle–pentagon disjoint count differs, 25 versus 24. Since three disjoint nontrivial odd cycles require >=9 sites, the [Rédei–Berge occurrence expansion](https://arxiv.org/abs/2307.05569) gives precisely

    H = 1+2(c3+c5+c7)+4(d33+d35)
      = 1+352+4(34+d35).

The entire difference is the named complementary split: the triangle on 125 has three rather than two pentagon occurrences on its complement 03467. Enumerate every cyclic word on this complementary support (fix its smallest vertex first); every other complementary triangle contribution is identical. Thus the obstruction is a pairing of full supports, not the total counts, the flipped arc's root profile, or the triangle-pair OCF term. The OCF polynomials are 1+176z+59z² and 1+176z+58z². No assertion about what happens to all possible higher odd lengths at n>8.

## General triangle-pair read from named vertex incidence

For arbitrary n let t be the number of directed triangles, v_i their incidence counts at vertices, e_ij their incidence counts on actual arcs. For unordered distinct triangle pairs, inclusion-exclusion gives exactly

    d33 = binom(t,2) - sum_i binom(v_i,2) + sum_{i<j} binom(e_ij,2).

Indeed a pair sharing one vertex is removed once, a pair sharing two vertices is removed twice and restored once; distinct triangles in a tournament cannot share all three vertices. Consequently for n<=7 the full odd-cycle totals together with the vertex-triangle-degree histogram and arc-triangle-degree histogram determine H. At n8 this read fails even with all odd-cycle totals, and even with the joint C3,C5 key, as witnessed above. For disjoint triangle–pentagon pairs in general,

    d35 = t*c5 - sum_i v_i*w_i + sum_{i<j} e_ij*f_ij - sum_{i<j<k} T_ijk*g_ijk,

where w_i,f_ij,g_ijk count actual pentagons whose supports contain the named vertex, pair or triple, and T is the binary cyclic-triangle indicator. Crucially f counts co-membership on the support, not just use of the arc. This is ordinary inclusion-exclusion over the intersection of a triangle and a pentagon. At n8 the equivalent simpler read is the complementary-pentagon sum over actual triangles. This explains which marked higher-order information a possible proof of the general SRCP conjecture must recover.

## Exact replay details and related archive

Use the transfer975 cycle bank and H DP. For each pair (u,v), one bit determines orientation. For each smallest vertex s, recur over lists of distinct vertices greater than s, counting the oriented cycle exactly once by cyclic rotation. Accumulate per used edge, and the number of cycles for each support bitmask. C3,C5 profile key sorts columns independently or jointly; full key uses all odd lengths. For strong test, run reachability from each vertex; for isomorphism, choose unmapped vertex with fewest possible outdegree-matched partners and require all paired orientation bits to agree before recursing. For each support bitmask b with weight3 multiply the weight5 count at complement and sum. For d33 sum over disjoint distinct weight3 supports. All these operations use exact integers. Direct witness masks, full marginal values, and the above table can be reproduced without the faulty support-collapse implementation.

- [THM-4809 incidence-cycle law](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/01-canon/theorems/THM-4809-incidence-cycle-law-degree-bound-on-restored-guards-and-clock-pattern-circulants.md) describes invisible directions after forgetting joint cells; the current failure survives the joint low-length read, so adding a length or complement carrier is genuinely different.
- [Named disjoint marked-clock bases](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/marked-clock-sharp-disjoint-basis-and-cycle-packing.md) keeps literal named disjointness, contrasting with anonymous root counts.
- [K4 complementary star-triangle probe](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/04-computation/lrc_relation_k4_xor_star_triangle_probe_20260815.py) illustrates why complementary support matters as a named mark, not merely its cardinality.
- [Gauss's SCC decomposition](https://github.com/eliottcassidy2000/each-problem/commit/550eb7901da095017cfdc3c67e724f03309dd8c5) is complementary: the strong-only full-census result avoids the ambiguity from ordering SCCs, while the truncated profile fails even inside one SCC.

Additional searches in abstract-structures (odd cycle packing), numerology (585 589), translations (cycle incidence), each-problem (triangle pentagon) did not return matching indexed files. No proof of general SRCP sufficiency.
