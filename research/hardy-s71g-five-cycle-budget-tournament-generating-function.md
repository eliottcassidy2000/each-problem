# Transfer 515 (S71g): exact low five-cycle budget, all orders

Source: https://github.com/eliottcassidy2000/math/commit/ce33a9651cd1d7386fd8bd9b0984bed65a32da54 . This closes the source's general triangle-to-five-cycle forcing question in the first three five-cycle rungs, and gives exact recursive unlabeled counts. H=7,21 permanent exclusions are already known; our budget proof is https://github.com/eliottcassidy2000/each-problem/commit/d11fe0e93767234791e77af4836ac3a56495ccd4 . H=63 is attainable; finite samples cannot prove a permanent gap.

## Conflict components are actual strong components

For a strong tournament every vertex belongs to a directed triangle (Moon's theorem). Partition a tournament by connected components of the intersection graph of its cyclic triangles, using their unions of vertices, together with unused singleton vertices. Each nonsingleton union is strong because its triangles are connected by overlaps. An external vertex must see it uniformly: otherwise a path inside the union from an out-neighbor of that vertex to an in-neighbor supplies a new crossing triangle. Two such groups consequently have uniform direction between them. A directed triangle of groups would give a crossing triangle on representatives, impossible. The quotient is therefore transitive. Hence the groups are exactly the SCCs. Every longer odd cycle stays in one group and intersects a triangle (every vertex in that group is covered), so the components of the full odd-cycle conflict graph coincide with the nonsingleton SCCs.

This independently recovers and sharpens the archive's component claim (see also earlier S84 transfer). In a strong odd-order group a Hamilton cycle intersects all odd cycles; in even order a cycle of length n-1 does the same. Thus every nonsingleton conflict component has a universal vertex. P4 is excluded not only as the entire conflict graph but as any component. K3 is excluded as a component by the global alpha1=3 classification. These facts do NOT imply that such graphs are excluded as induced subgraphs, or that 7 cannot divide H(T).

## Strong core budget

Moon's vertex-pancyclicity implies c5>=n-4 in any strong n>=5 by induction on a strong deletion. Thus c5<=2 permits only nontrivial cores on 3,4,5,6 vertices. Enumerate all 2^3+2^6+2^10+2^15=33,864 labeled orientation masks, checking strength and actual directed simple cycles. Complete exact core bank:

|strong order|c3|c5|alpha2|labeled count|unlabeled count|H|
|---:|---:|---:|---:|---:|---:|---:|
|3|1|0|0|2|1|3|
|4|2|0|0|24|1|5|
|5|3|1|0|240|2|9|
|5|4|1|0|120|1|11|
|5|4|2|0|120|1|13|
|5|5|2|0|24|1|15|
|6|4|2|1|720|1|17|

No longer odd cycles occur. With lexicographic pair masks (bit1 = lower label to higher), the five-site canonical representatives for the four rows are 8,10;12;41;76. Six-site representative is 83. Direct permutation canonicalization verifies the unlabeled counts. These are exact cores; all possible tournaments in the stated budget are ordered joins of them and singletons.

## Exact recursive count on every order

Let x mark sites, u cyclic triangles, v five-cycles. Define
B0=x+x^3 u+x^4 u^2,
B1=x^5(2u^3+u^4),
B2=x^5(u^4+u^5)+x^6 u^4.
The ordinary generating function of unlabeled tournaments with c5<=2, retaining c3 and c5 exactly, is
[1/(1-B0-v B1-v^2 B2)] mod v^3.
This is a sequence of SCCs, not an unordered multiset: the transitive quotient orders the blocks uniquely. For each labeled exponential generating function use B0=x+x^3 u/3+x^4 u^2, B1 unchanged, B2=x^5(u^4+u^5/5)+x^6 u^4. The factorial convention comes from the core counts. A generating function summing H instead of board count simply multiplies each core monomial by its H in the table before forming the reciprocal.

In particular zero five-cycles are exactly ordered joins of singletons, C3 and the unique strong four-site board. Their conflict graphs are exactly disjoint unions of K1 and K2 (allow the empty graph), their independence polynomials precisely (1+z)^a(1+2z)^b, and H=3^a5^b. The zero-five-cycle unlabeled counting sequence starts 1,1,1,2,4,... for n=0 onward, with recurrence a_n=a_(n-1)+a_(n-3)+a_(n-4). Thus the Jacobsthal/P4 analogy from the source cannot act as a physical path component of the odd-cycle conflict graph even in higher orders.

## Sharp triangle forcing at each budget 0,1,2

Define f(k)=2k+(k mod 2), k>=0, the least order needed for k cyclic triangles with no 5-cycle: maximize use of strong four-site blocks and use one triangle if k is odd. All larger orders are achieved by singleton padding. Therefore zero five-cycles are possible at c3=k iff n>=f(k); below it a five-cycle is forced. Equivalently the maximum t3 with t5=0 is 2 floor(n/4)+1[n mod4=3]. In particular the source's t3>=4 forces t5>0 at n<=7, but is false at n=8 (two ordered strong four-site blocks).

For at most one five-cycle, the minimum order is min(f(k),5+f(k-3),5+f(k-4)), omitting negative arguments. Thus for k=0,1,2,3 the values are 0,3,4,5, and for k>=4 the exact formula is 2k-3+(k mod2). For at most two five-cycles, also permit two of the one-five-cycle cores, or a single two-five-cycle core. The minimum orders for k=0..7 are 0,3,4,5,5,5,8,9, and for k>=8 the exact formula is 2k-6+(k mod2). Indeed the two (c3=4,c5=1,order5) cores use eight triangles at cost ten, then pad with zero-five-cycle cores; comparing the finite alternatives in the table proves optimality. For k odd, one (c3=5,c5=2,order5) may tie. Therefore if k>=8 and n<2k-6+(k mod2), at least THREE directed 5-cycles are required. All these statements are all-order; no extrapolation in n.

Three archive lenses: S71g forbidden complete conflict components; https://github.com/eliottcassidy2000/math/commit/b66eb408775ab49f6558e8fd25e759adc8978a81 literal disjoint-pair onset; https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a all-conflict table. The reviewed strong fixed-H collision https://github.com/eliottcassidy2000/each-problem/commit/8baf97fe1ff6517271ffb49a90535e787e929c83 uses the same bounded-core idea in a different budget. No assertion of general Chan–Pak or recurrence coverage.

Replay: iterate lexicographic pair orientations for n=3..6; require every vertex reachable from 0 in both directions. Enumerate directed cycles using least vertex root, count length three and five; retain c5<=2. Count unordered disjoint pairs by bitmask intersection. Canonicalize by taking the smallest mask over vertex permutations. The table above is the complete result, including exact representatives.
