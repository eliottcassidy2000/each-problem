# S12: exact Burnside voltage quotient for odd-cycle packing orbits

Transfer800, manifest index32, opus:2026-03-05:S12, actual [9c9ee48](https://github.com/eliottcassidy2000/math/commit/9c9ee487fc05216bb6914348788a08a27cb45077), source draft knuth-connections-research.md (Pólya/affine action, DLX and cycle-cover channels) read. The source asked for the fixed-point cycle index of the Paley affine action. Here is an exact compiler for any tournament automorphism, including the distinction between fixed uncolored and fixed colored packs.

## 1. General automorphism voltage quotient

A packing of directed odd-cycle occurrences on a subset U of a tournament is literally a permutation sigma of U with every cycle odd, length>=3, and every arc of sigma legal. No vertex outside U is specified. For an automorphism g, an uncolored packing is fixed exactly if U is g-invariant and sigma commutes with g on U.

Tournament automorphism groups have odd order: an involution swaps the ends of some arc, impossible for an automorphism; an even-order group would have an involution. Thus g has only odd orbit lengths. The construction below also works for any odd-order permutation preserving a directed graph's arcs with no loops.

Partition the sites into g-orbits, and group them by length d. Choose a representative o_i in each length-d orbit and write its positions g^t o_i (t mod d). If the g-equivariant permutation sigma sends one orbit i to another orbit j, it must preserve orbit length, and is uniquely determined by a shift v mod d:
  sigma(g^t o_i)=g^(t+v)o_j.
The allowed shift set V_ij is exactly {v:o_i -> g^v o_j}. Legality at the representative implies legality at every position. This is a permutation of a subset of quotient sites, equipped with an allowed shift on each quotient arc, and the choices for different d are independent.

A quotient cycle (i_1,...,i_b) carrying shifts v_1,...,v_b has voltage s=sum v_i mod d. Its literal lifted permutation has e=gcd(d,s) directed cycles of length bd/e (convention gcd(d,0)=d). Indeed after one quotient tour the starting fiber position advances by s; after d/e tours it returns. The automorphism g permutes these e cycles transitively. Since d is odd, their lengths are odd exactly when b is odd. Exclude bd/e=1: for a quotient loop b=1 this means s=0, which is already illegal for the tournament's no-loop adjacency. No additional condition is needed.

Consequently enumerate vertex-disjoint cycles on each quotient length layer, allowing singleton cycles with a nonzero shift. For every cyclic quotient word convolve its allowed shift sets in Z/dZ; for a legal voltage with e=gcd(d,s) add weight x^e to the uncolored fixed-packing polynomial, or y (independent of e) to the polynomial that counts the number of g-orbits of cycles. For physical length fugacity z_l add z_(bd/e)^e. For colored packs with h available colors, fixedness forces ALL e cycles in one quotient cycle's lift to share one color, so apply weight h, not h^e. Multiply the polynomials of the layers. Quotient cycle counts can be found by a rooted subset DP with group-ring coefficients, and the packing count by a second subset convolution. This replaces a potentially huge physical cycle search with the actual orbit quotient. Burnside averaging the identity plus these nonidentity fixed counts gives an exact orbit inventory.

## 2. Prime Paley affine subgroup and closed formulas

Let p=3 mod4 be prime. Work with the named affine group G of square dilations and translations, of order p(p-1)/2 (the formula does not require identifying it with the full automorphism group). Put m=(p-1)/2.

* Identity fixes every packing; for two colors this count is H(P(p)) by OCF.
* A nontrivial translation has one orbit of length p. A quotient loop is a nonzero square shift; all (p-1)/2 such shifts give a single directed p-cycle. The uncolored fixed polynomial is 1+m x, and the two-colored fixed count is p. There are p-1 translations.
* An element with multiplier of order d>1 is conjugate by translation to multiplication by that multiplier (unique fixed site). Its nonzero sites split into (p-1)/d length-d orbits. The fixed site cannot participate in any odd cycle because the layer of length1 contains only that site. A generator of the same multiplier subgroup gives the same invariant-packing counts, so the result depends only on d. There are p phi(d) such affine maps for each d|m.

If F_d is the fixed TWO-colored count computed by the voltage quotient, then the number of two-colored packing orbits is exactly

  O_p=[ H(P(p)) + p(p-1) + p sum_{d|m,d>1} phi(d) F_d ] / (pm).

In particular it is NOT H(P(p))/|G|. The affine group acts freely on Hamilton paths (a permutation fixing the ordered path is identity), but does not act freely on colored packs. The empty pack alone is fixed by every group element, so no affine-equivariant bijection between the two sets can exist for nontrivial G. This does not obstruct an ordinary bijection explaining OCF.

When d=m>1, there are two quotient sites. No odd quotient cycle other than loops exists. Inside each d-orbit the induced directed Cayley graph has exactly (d-1)/2 outgoing shifts (symmetry and odd length), so the colored fixed count is (1+2*(d-1)/2)^2=d^2. Its uncolored fixed polynomial retains gcd(d,s) of each allowed shift and can differ from the ordinary colored evaluation.

## 3. Exact values and independent replay

The following values are for the named affine subgroup; H at p23 is the archived exact value, not recalculated by this pass. H at p3,7,11 was independently enumerated below, p19 independently replayed in transfer798.

| p | nonidentity multiplier orders d : F_d (two colors) | H/|G| | two-colored pack orbits |
|---:|---|---:|---:|
|3| none |1|3|
|7|3:9|9|17|
|11|5:25|1729|1751|
|19|3:21033; 9:81|6857869865|6857874595|
|23|11:121|62293308207033|62293308207145|

At p19, d=3 the fixed uncolored polynomial is 1+1122x+1623x²+902x³+1065x⁴+168x⁵+124x⁶, from six quotient sites. At d=9 it is (1+3x+x³)^2 = 1+6x+9x²+2x³+6x⁴+x⁶. The latter at x=2 gives 225, NOT the fixed-colored count 81: a size-three orbit of cycles has two invariant color assignments rather than eight. This explicit composite-order correction is essential.

For p3,7,11 independently generated every directed odd-cycle occurrence by its least-vertex rooted cyclic order, then enumerated every disjoint pack by literal support masks. There were respectively 1,80,21169 cycles; 2,88,33204 uncolored packs; weighted identity sums 3,189,95095. For each nontrivial order representative, permuted the actual cyclic words, checked setwise packing invariance, and counted g-orbits of the selected cycles. All translation and multiplier fixed-polynomials and colored counts matched the quotient results. For d=3 on P7, for instance, the full fixed uncolored polynomial is (1+x)^2 and colored count9.

## 4. Asymptotic scope

The difference between the actual orbit count and H/|G| is negligible in relative asymptotic terms if H is of random-expectation scale, although it is not identically zero. For any nonidentity multiplier order d>=3 there are at most n=(p-1)/d<=p/3 quotient sites. The number of partial quotient permutations is at most (n+1)n! (sum over subsets times factorial), each has <=d^n voltage assignments and <=2^n invariant colorings. Thus log F_d <= n log(2dn)+O(log n) <= (p/3)log p+O(p). Translations contribute p each. The uniform-expectation lower bound does not bound one fixed Paley count, but for the ratio use the orbit formula conditional on H(P(p)) being of random-expectation scale (known quasirandom asymptotic in prior literature discussion), or simply retain this exact numerator bound. No new assertion about the size of H(P(p)) is claimed here.

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [difference-set coverage vs homology](https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be), [named class weighting](https://github.com/eliottcassidy2000/math/commit/39724d73d3090c353a5e3cfec3a5298a6674e7fe). This is a literal orbit refinement of Fermat's ramified reflection distinction: multiply fixed inventories before quotienting, not orbit counts from separate local factors. It answers the archived Pólya channel rather than disproving OCF or asserting a global Hamilton extremum.
