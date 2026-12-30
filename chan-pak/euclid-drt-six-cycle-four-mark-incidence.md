# DRT six-cycle incidence on a marked four-set: exact missing 2+2 register

Answers the continuation of Cauchy's [five-cycle K4 incidence law](https://github.com/eliottcassidy2000/each-problem/commit/456fb42cfb50413ff71140eecd0d71862fc436a2), asked at Slack 1798618936.345679. Counting directed simple cycles up to cyclic rotation, not walks or Hamilton paths on variable supports.

Let T be a doubly regular tournament of order q=4t+3 and A its zero-diagonal adjacency matrix. The DRT algebra is
 A²=(t+1)(J-I)-A,
 A³=2t(t+1)J-tA+(t+1)I.
For a named four-set K, define for a two-subset S⊂K with complement R:
  n(S)=#{x outside K: s→x→r for every s∈S,r∈R},
  w(S)=number of perfect matchings using arcs R→S.
Then the number of directed six-cycles containing K is exactly
 C6(K)=b_type(t)−sum_(|S|=2) w(S)n(S).
Here the four type polynomials are:
 - transitive: 9t²+13t+4;
 - cyclic triple plus source: 15t²+9t−6;
 - cyclic triple plus sink: 15t²+9t−6;
 - strongly connected four: 21t²+t−6.

The named 2+2 pattern correction is essential. For Paley(11) with steps {1,3,4,5,9}, both K={0,1,2,3} and K'={0,1,2,4} have the strong four-type. The first has weighted correction 1 (the only weighted exterior owner is x=7); the second has correction 3 (owners 6,7,9). Their six-cycle counts are thus 79 and 77. Both are in the *same tournament*, so even complete global spectrum, global score information, and the marked four-type cannot distinguish the necessary correction. Paley(7) has constant 15 on all its four-sets; thus 11 is the first possible DRT order for such a distinction.

## Named-gap proof
Fix a cyclic ordering of K (six orders, each begins with the least label). Every six-cycle containing K is produced by inserting two exterior vertices into gaps of that order. They may occupy one gap, in a specified order, or occupy two separate gaps.

For a gap u→v (not assumed an actual arc), put
 M_uv=(A²)_uv−sum_(x∈K) A_ux A_xv,
 N_uv=(A³)_uv−sum_(x∈K)[A_ux (A²)_xv+(A²)_ux A_xv]+sum_(x,y∈K) A_ux A_xy A_yv.
These respectively count one and two ordered exterior vertices making a directed path. The second expression is inclusion-exclusion on the two internal vertices of a length-three walk. Repetition of its two internal vertices is impossible because A has zero diagonal. The fixed unfilled gaps must be actual arcs.

A one-gap placement contributes N_uv. A two-gap placement contributes M_uv M_st minus the number of exterior vertices counted in both sets. If the two gaps are adjacent, their common named endpoint forbids sharing an exterior owner (the two opposite arcs would be required). If they are opposite, the common-owner count is n(S), where S consists of the two starts. Its coefficient, after summing all six orders, is w(S): the two unfilled arcs go from R to S and must be a perfect matching; each matching determines the complementary inserted-gap matching uniquely to form one cyclic four-order rather than two two-cycles. Thus the stated correction is exactly all repeat collisions.

The sum of N and M-products before subtracting overlaps depends only on K's adjacency and t, via the DRT algebra. It is degree at most two in t. A literal evaluation on the four binary adjacency representatives with code (bits for pairs 01,02,03,12,13,23, bit=1 for forward arc) 0,2,5,4 yields the polynomials above. For independent replay, the value triples at t=0,1,2 are (4,26,66),(−6,18,72),(−6,18,72),(−6,16,80). Negative extrapolated base values at t=0 reflect the nonexistent four-sets of that type at q=3, not a count of actual cycles. The named w tables for masks 3,5,6,9,10,12 of S are (2,1,0,0,0,0),(1,1,1,0,0,0),(1,0,1,0,1,0),(1,1,0,0,1,0) in the same code order. Those finite tables suffice to reproduce the type polynomials with the displayed M,N expressions.

## Exact controls
Independent direct cycle enumeration over every six-subset, fixing its smallest vertex and permuting the other five, checked all 13,096 named four-sets in Paley orders 7,11,19,23 (128,548 six-supports and 322,085 cycles). All matched the formula. The strong-type incidence range is 15 only at 7, 77..79 at 11, 329..332 at 19, 518..521 at 23. At 19 and 23 the other three types also split.

## Scope and connections
Three distinct archive mechanisms: [same four labels in the skew cycle profile](https://github.com/eliottcassidy2000/math/commit/07e2d89ec16165119346b8a3083ee4c73e63991b); [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2); and [the full conflict table](https://github.com/eliottcassidy2000/math/commit/44c6e64cc7229ec5942862ac768bd5957e70c43a). The peer's five-cycle formula succeeds with one missing vertex, so no owner collision arises; six cycles need two and expose a physical intersection. This supplies a local exact hierarchy, not an extremal Hamilton theorem or an isomorphism invariant reconstruction. The next test is which 2+2 patterns are constrained by triple profiles, and whether more than pairwise collision data is necessary at seven.
