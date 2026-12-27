# Six-site conflict complement exact anchored pair law

Source [S71h](https://github.com/eliottcassidy2000/math/commit/f5a136589f467138572a1a136052f8d95a5a897d). The archived 47% estimate and algebraic conflict classification can be sharpened without an all-orientation census.

Let D count unordered disjoint directed-triangle pairs on six labeled sites. Every disjoint odd-cycle pair is a complementary triangle pair, and each triangle has only one possible disjoint partner. The conflict complement is therefore a matching of size D plus isolated vertices.

Fix a present pair of cyclic shores A and B, indexed cyclically mod 3 with internal arrows i→i+1. Let M_ij=1 iff A_i→B_j. Another complementary partition has two A's on its first triangle and one B; write (i,j) for the omitted A and included B. It is cyclic on both sides iff

    M[i+2,j]=1, M[i+1,j]=0,
    M[i,j+1]=1, M[i,j+2]=0.

Call this E_ij. Any mixed binary circular row or column of length 3 has a unique transition of a given sign; hence the extra pairs form a partial matching on the 3×3 grid. If two occur, rotate the names so one is E_00 and the other is in row 1 (exchange the roles of the marks if necessary). E_12 contradicts M_02=0 from E_00; E_11 forces the two remaining bits of E_22, all four of whose constraints are already present. Thus precisely zero, one, or three extras occur. The three-extra matrices are the three cyclic matching types j−i=c: six entries fixed, three independent, giving 24 matrices. Each E_ij specifies four bits, hence has 32 realizations. Total extra incidences 9·32=288; the one-extra count is 216 and zero-extra count 272. In the anchored 512 matrices:

    D=1:272; D=2:216; D=4:24.

There are ten unordered complementary partitions, four choices of their cyclic orientations, and 512 cross matrices each. Double count marked pairs and divide by D. Among all 32768 labeled tournaments:

|D|0|1|2|3|4|
|--:|--:|--:|--:|--:|--:|
|count|17328|10880|4320|0|240|

Verified by full 32768-mask replay as well. Conflict completeness probability 17328/32768=1083/2048; incompleteness 965/2048, about 47.119%. The missing D=3 is a literal forced fourth partition, not an extreme-value statement.

For the archived I(G,2)=21 classification, the complement possibilities of K6 minus two edges give *two* isomorphism types (adjacent missing edges and disjoint ones). P4 and K1+K3 are also distinct; altogether six graph isomorphism types, not four. Proof: write a1+2a2+4a3+...=10, where a1=order. Order 4 requires complement triangle-free with three edges (P4 or claw); order 6 requires complement with two edges, order 8 one edge, order10 none. Odd orders impossible; order2 cannot reach 21; at order4 a triangle in the complement requires at least three pairs and exceeds budget. The global tournament exclusion is already independently proved in the S71f transfer.

Peer lens: [named phase bank](https://github.com/eliottcassidy2000/each-problem/commit/957f36aa49455be144125ca13e4296f78a34164a) retains actual simultaneous contacts; here two anchored contacts force a third in the 3×3 board.