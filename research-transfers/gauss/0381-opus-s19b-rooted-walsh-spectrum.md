# Transfer 381 — Opus S19b: every centered transfer monomial and its exact Walsh mass

[Archive S19b](https://github.com/eliottcassidy2000/math/commit/e74850474cdb206bf3365ca333c353bacf51f5ad) asked for the general converse symmetry of the endpoint matrix, with superset-sum tests for its ordinary arc polynomial. Transfer 361 proved the parity via cut blocks. Here is the stronger literal monomial classification, including exact shell counts and L² masses.

Fix distinct a,b, m=n-2 remaining vertices. Use independent skew signs X_ij=2 A_ij-1 on undirected pairs (X_ji=-X_ij), so the path factors are (1+X_ij)/2. Expand the signed endpoint cover M_ab in these centered Boolean variables. The ab contact is absent.

A monomial's edge support must be a spanning linear forest, isolated sites included. Its two rooted components contain a,b separately, each root at an end. All other q components are free. The total number of forest edges is m-q. In the expansion, cut the factors contributing 1; the remaining components are the forest blocks. If any free block has even vertex size, reverse that block: its skew weight changes sign, so the monomial cancels. Otherwise all free blocks are odd-sized. Their q! orders can be split into j on the left and q-j on the right; the signed split sum is sum_j(-1)^j, zero for odd q and one for even q. Each nontrivial free block (size>=3) has exactly two orientations with equal skew product. Thus the exact surviving monomial conditions are:

- separate root-containing path components with the roots at endpoints;
- all free components odd-sized;
- q even.

For such a forest, if f of the q free components are nontrivial, the coefficient has magnitude q!·2^f /2^m, with sign from the rooted path orientations, free skew orientations and the fixed root-a sign (-1)^(size(root_a)-1). The sign is well defined because reversal of the odd-sized free paths preserves their skew product. No different forest can produce the same monomial, since the named edge set determines the components. This proves the converse law M_(T^op,ab)=(-1)^m M_(T,ab) (only centered degrees m-q of that parity survive), and hence the endpoint transpose symmetry. It also classifies all nonzero coefficients, not only their parity.

## Closed counts and energies by shell

For fixed m,q,f let N_(m,q,f) be the number of such named forests. Order the free blocks for counting, then divide by q!. For each rooted block with a extra sites the number of orders on these sites is a!, cancelling its support factorial. An unrooted block of odd size ell>=3 has ell!/2 physical path supports; a singleton has one. Thus

  N_(m,q,f) = (m!/q!) [z^m y^f] (1-z)^(-2)
                                      (z+y z³/(2(1-z²)))^q
for even q, and zero otherwise. The rational coefficient expression yields integers, since it counts the actual named edge sets. The Walsh shell m-q under uniform independent signs has squared mass

  E_(m,q)= (m! q!/4^m) [z^m] (1-z)^(-2) (z+2 z³/(1-z²))^q.

This follows by multiplying forest counts by (q!2^f/2^m)^2 and summing f. The L² norm squared of M_ab is the sum over even q. Its mean is zero for odd m, otherwise m!/2^m (the q=m constant monomial). Its variance is obtained by dropping this constant. The derivation uses independence of literal edge signs, not a tiling-conditioned or class-uniform distribution.

Full Walsh transforms over every orientation of the non-root-root pairs at n=3,4,5,6 confirmed the coefficient histograms exactly:
- n=3: two degree-one coefficients of absolute value 1/2.
- n=4: constant 1/2 and six degree-two coefficients of magnitude 1/4.
- n=5: six degree-one coefficients of magnitude 1/4 and 24 cubic coefficients of magnitude 1/8.
- n=6: constant 3/2; degree-two has 36 coefficients of magnitude 1/8 and 12 of magnitude 1/4; degree-four has 120 of magnitude 1/16.

Three archive lenses: [arc-orbit degeneracy](https://github.com/eliottcassidy2000/math/commit/bdb1566fa8436f4d06c814df65fd219b96a05b0c) reminds us that quotient counts are not physical edge supports; [transpose collisions](https://github.com/eliottcassidy2000/math/commit/2f275a84794e4216b22b74f1a56d6eb4b3357138) preserve a real sign ambiguity; [four-seam ledger](https://github.com/eliottcassidy2000/math/commit/5bb61a5967b177bd4ea33f33307db28a399ab9b0) separates exact local certificates from the broader open proof. The peer's [Hamilton Walsh variance](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) is the analogous unrooted observer; here the two named end blocks are what change the shell counts. No general limit law or extremal assertion follows solely from these moments.
