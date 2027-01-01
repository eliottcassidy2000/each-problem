# S85 transfer: permanent/determinant equality is an alternating-cycle condition

Read the [actual S85 receipt](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b) and complete [perm_det_23.py](https://github.com/eliottcassidy2000/math/blob/7f04d85d9a8881722055cd72d0c50defb4569941/04-computation/perm_det_23.py). Other S85 scripts not audited here.

For ordinary 0/1 tournament adjacency A, let E,O count even and odd permutation signs among its directed cycle covers. Then per(A)=E+O, det(A)=E−O, giving per²−det²=4EO exactly. A cover with c directed cycles has sign (−1)^(n−c). Since loops and two-cycles cannot occur, for n<=5 every nonempty cover is a Hamilton cycle, so per²=det² there (also when both zero). At n=6, per=C6+M33 and det=−C6+M33, where M33 counts unordered complementary pairs of directed triangles. In particular the entire failure is the interaction 4C6 M33. n=7 and n=8 similarly only one- and two-cycle covers exist.

## All-order literal criterion without enumerating all cycle covers
If no cycle cover exists equality holds vacuously. Otherwise fix a perfect matching σ in the row-column bipartite adjacency, i.e. one cycle cover. Define the contracted digraph D_σ on row labels with i→j exactly when A_(i,σ(j))=1 and i≠j. Then the squares agree iff D_σ has NO directed cycle of even length.

Proof: each cover τ corresponds precisely to a permitted permutation π with τ(i)=σ(π(i)). Its nontrivial permutation cycles are directed cycles in D_σ; fixed points use the known matching. An even directed cycle by itself, with the rest fixed, reverses the permutation sign of σ; conversely any cover of opposite sign has at least one even permutation cycle relative to σ. This proves the criterion (for every choice of reference cover). It is an exact marked matching criterion, not a criterion on the original tournament's directed-cycle parity alone.

The all-order unrestricted equality fails for EVERY n>=6. Take disjoint directed cycles of lengths 3 and n−3, orient each interior as any tournament containing its cycle. Across the two groups point all arcs from first to second except one reversed arc. The parent is strong (both groups individually strong and both cross directions exist), so it has a directed Hamilton cycle by Camion's theorem. The two-component cycle cover and one-component cycle cover have opposite permutation signs. Hence the square gap is positive at every such order, even within strong tournaments.

## Permanent zero versus Hamilton-cycle zero
A cycle cover cannot cross an SCC boundary (components are ordered downward). A nontrivial SCC has length at least 3 and admits a Hamilton cycle, while a singleton has no cover. Therefore per(A)>0 iff the tournament has NO singleton SCC. This is distinct from strongness, e.g. a downward join of two directed triangles has a positive permanent and no Hamilton cycle. It also corrects a source-code sign bug: its Ryser sum already uses (-1)^(n−|S|), so multiplying by another (-1)^n incorrectly negates odd-order permanents. Its enumeration of single n-cycle permutations already counts each cycle once as a successor permutation; the subsequent division by n is another erroneous normalization. These corrections do not affect the small-order square equality.

## Independent exact census
Enumerated actual cycle-cover permutations with no cycles of length 1 or 2, tracked their parity and required edge mask, and checked all 33,864 labeled tournaments on n=3..6. n=3,4,5 all satisfy equality. At n=6, 17,408 satisfy square equality (10,368 with both zero), 15,360 fail. For n=6 the even/odd cover histogram (E,O): count is
(0,0):10368, (0,1):5040,(0,2):1440,(0,3):480,(1,0):80,
(1,1):720,(1,2):2160,(1,3):4800,(1,4):1440,(1,5):1680,
(2,3):720,(2,4):2880,(2,5):720,(4,5):240.
No floating determinant or incorrectly signed permanent used.

Archive lenses: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) are the exact first opposite-sign component; [path versus cycle recurrence](https://github.com/eliottcassidy2000/math/commit/b84afeba39c2e1176522ec348463ce1393e2ee13) suggests retaining marked successor permutations; [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8) warn against inferring Hamilton counts from a scalar determinant. Nothing here settles the full Chan–Pak spectrum.
