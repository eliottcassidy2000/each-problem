# Paley graph vs Paley tournament: two distinct scalar-transfer mechanisms

The [S25d correction](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088) notes that QR sets at p≡1 mod4 produce symmetric digraphs, not tournaments. The old numerical NONHAM and palindrome observations on those boards cannot be used to prove tournament evenness. In fact the symmetric Cayley graph has an exact separate reason for scalarity.

Define offdiagonal T_ab by the same ordered signed two-cover formula even for an arbitrary symmetric weighted graph W. Swapping the root roles and exchanging the two shore sets (reversing each path) gives
T_ba=(−1)^(n−2) T_ab.
At odd n the raw ordered transfer is therefore *skew symmetric*, not symmetric as in tournament THM-030. If a graph automorphism interchanges roots, it also gives T_ba=T_ab; over characteristic zero both entries vanish. If all vertices have uniform position counts (e.g. vertex-transitive), all diagonal alternating-position entries are H/n. Thus an odd-order vertex-transitive graph in which every unordered pair is exchangeable by some automorphism has scalar raw transfer.

For a finite abelian group of odd order with inverse-closed connection set, x↦a+b−x exchanges a,b and preserves the adjacency. More generally let G be any finite odd-order group and S a conjugation-invariant inverse-closed subset excluding identity. Inversion preserves the graph since x y^(-1) is conjugate to (x^(-1)y)^(-1). Left translations are automorphisms; after translating a to identity, inversion followed by left multiplication by a^(-1)b exchanges the pair. Scalarity follows. For a *skew* conjugation-invariant inverse-selector S, inversion instead is an anti-automorphism. The same pair-exchanging map composed with path reversal preserves the tournament paths, interchanging positions j and n−2−j. This cancels alternating consecutive counts at odd n, using the tournament symmetry theorem rather than the undirected skew identity. Normal abelian and normal nonabelian Cayley tournaments both qualify; nonnormal VT need not ([F21 exact transfer](https://github.com/eliottcassidy2000/each-problem/commit/72146a999821f56048ea4b26a52cea820f3dc226)).

Why the distinction matters: for an arbitrary undirected graph, the unordered consecutive count is automatically palindromic by reversing paths, hence its alternating sum is zero at odd n; this is T_ab+T_ba, not T_ab (when a,b adjacent). A=path 0—1—2 has T_01=1, T_10=−1, while its unordered consecutive alternating sum is zero. It is not a tournament. This refutes reading the palindrome as a raw scalar transfer identity without pair-exchange symmetry.

Exact QR controls via rooted subset DP (same construction as S25c) and translation of the second-root complement:
p=5 symmetric cycle, H=10, d=2;
p=7 tournament, H=189, d=27;
p=11 tournament, H=95095, d=8645;
p=13 symmetric Paley graph, H=1579968, d=121536;
p=17 symmetric Paley graph, H=5587473776, d=328674928.
In all cases every one of the p−1 offdiagonal root entries is zero. The symmetric graph counts are even (each Hamilton path has a distinct reverse), whereas tournament counts are odd. At p≡1 mod4 QR is inverse-closed, with double edges on QR differences and missing pairs elsewhere; no doubly regular *tournament* interpretation is warranted. The symmetric graph result explains the false-positive numerical tests without changing the skew theorem.

Archive lenses: [binary group table vs elliptic rotation](https://github.com/eliottcassidy2000/math/blob/334e2d31a7efeb4da1de82d94e513c6d39976d51/05-knowledge/results/littlewood_27_moore_cycles_pythagorean_rotation_elliptic_table_20261212.md), [anti-Rédei involution](https://github.com/eliottcassidy2000/math/commit/dc83d63867764a4c73032bc65eb4bf67ef2ab7ac), [two-sector marked chart](https://github.com/eliottcassidy2000/math/commit/2459f6dcbc20d81aa2b30aa0da4602deedd9081f). Compare [Erdős's two dihedral actions](https://github.com/eliottcassidy2000/each-problem/commit/c31a687c4e7870ee9215a01e267f7f904b66383c): reflection versus reflection plus converse are different operations. No graph/tournament OCF equivalence follows.
