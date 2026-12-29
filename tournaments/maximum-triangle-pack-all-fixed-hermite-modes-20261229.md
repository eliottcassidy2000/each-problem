# All fixed Hermite modes of maximal all-triangle pack counts

Use the uniform labeled tournament, q=floor(n/3), and F the number of q disjoint directed triangles. Take the [exact named Walsh expansion](https://github.com/eliottcassidy2000/each-problem/commit/9a449144adb97677f8ee850265995ac38f5fd592), writing F/EF = 1 + sum_j L_j, where L_j=w_j Q_j, w_j=(q)_j 6^j/(n)_(3j). Here Q_j sums products over unordered vertex-disjoint sets of j signed wedges, with one signed wedge monomial per choice of two edges on its three vertices. Put T=4c_3-binomial(n,3), M=3 binomial(n,3), Z_n=T/sqrt(M). The [Gaussian and centered-square result](https://github.com/eliottcassidy2000/each-problem/commit/1003b3818dc5af38c061a851c07761a7fce05a13) gives Z_n => Z standard normal.

For every fixed J, jointly for 1<=j<=J,

    n^(j/2) L_j => (sqrt(2))^j He_j(Z)/j!,

and the same limit holds with L_j replaced by F/EF-1-sum_(i<j)L_i. In particular the third scaled remainder after subtracting the exact first two modes is sqrt(2)/3 * (Z^3-3Z), on the very same Z. No new independent overlap mode appears at any fixed order under these exact subtractions.

## A diagram bound that pays for all support collisions

Let E_j be the elementary symmetric polynomial of degree j in all M signed wedge monomials X_w. The error E_j-Q_j consists of sets of distinct wedges with at least one shared vertex. Expand its squared expectation as a sum over two such j-sets. An expectation vanishes unless every physical edge occurs an even number of times across the two sets (the independent signs have mean zero). Connect wedge occurrences when they share a physical edge, in the combined list of 2j occurrences. A connected block of h occurrences uses at most h edges, because all its edges occur at least twice and none occurs in another block. Those edges form a connected graph and therefore touch at most h+1 vertices. Every block has h>=2, so h+1<=3h/2, with equality possible only at h=2. Such an equality block consists of two copies of one wedge, one in each set because each set uses distinct wedge labels. To use 3j vertices across all blocks, these blocks would moreover have to be vertex-disjoint, contradicting the shared vertex in the first set. Hence the physical union uses at most 3j-1 vertices. There are O_j(n^(3j-1)) labeled diagrams, each signed contribution of magnitude at most one. Thus (E_j-Q_j)/M^(j/2) is O_j(n^-1/2) in L², despite possible collisions of the parity supports.

## One common Gaussian and the uniform tail after a fixed degree

As a formal series through any fixed order, the log of

    product_w (1+t X_w/sqrt(M))

has coefficients given by signed power sums. Because X_w is ±1, the first two terms are t Z_n-t²/2 and higher ones tend to zero in probability: odd powers give Z_n M^(-(a-1)/2), even powers M^(1-a/2). Coefficient extraction proves E_j/M^(j/2)-He_j(Z_n)/j! -> 0 in probability, simultaneously for fixed j. Also n^(j/2) w_j M^(j/2) -> (sqrt(2))^j.

Finally the exact Walsh variance V_j=E[L_j²]=18^j (q)_j²/[j!(n)_(3j)] has consecutive ratio at most 3/[(j+1)(q-j)]<=3/q for j<q: set h=q-j and use (n-3j)_3 >= 3h(3h-1)(3h-2) >= 6h². Therefore the squared tail after fixed j is O_j(n^(-j-1)). This justifies subtracting only the earlier exact modes, rather than treating the isolated coefficient as the whole remainder. Replacing those exact subtractions by their limiting polynomial approximations at a finer scale is not covered.

Archive comparisons: [complementary six-site triangle pairs](https://github.com/eliottcassidy2000/math/commit/1aaf0ab0a55a14fabcb46559d5a3176287a4e2d2) keep literal physical disjointness; [Rédei telescoping versus redundancy](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e) cautions that cancellation need not mean absence of terms; [the witness-denominator lever](https://github.com/eliottcassidy2000/math/commit/8d6c2f8ddace9a445b6241c709efd369339d82b8) motivates bounding the witness carrier before coarse counting. This is a random uniform result for all-triangle packs, not mixed pentagon packs, deterministic regular tournaments, or unrestricted Hamilton extremality.
