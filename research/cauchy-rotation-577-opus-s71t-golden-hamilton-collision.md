# Transfer 577 — a physical golden/H collision at order thirteen, separated by a strong two-port probe

Historical source [Opus S71t](https://github.com/eliottcassidy2000/math/commit/9e28ca545304f34b4e703047d3c140bf559a3dce) explores the golden norm of odd-cycle packing polynomials. Its actual code counts c3 and d33 only; at order five and above longer odd cycles must be included. Define the correct P_T(x)=sum_D x^{|D|}, summing over all collections of vertex-disjoint simple directed odd cycles of length at least three. Thus P(0)=1, H=P(2) by the Rédei–Berge formula and deg P≤floor(n/3). For tau=(1+sqrt5)/2, G=P(tau) in Z[tau].

## Sharp identification ranges and first separate collision

Two polynomials with the same constant and G differ by a multiple of x(x²−x−1), so G alone reads the whole P whenever n≤8. At n=9 the first possible collision actually occurs: three ordinal C3 blocks give P=(1+x)^3; two ordinal strongly connected four-vertex blocks (each has P=1+2x) padded by one singleton give P=(1+2x)^2. At tau both equal tau^6 but H values are 27 and 25. Conversely H alone reads P through n≤5, and first fails at n=6: two C3 blocks versus an order-five P=1+4x board with one spectator both have H=9 and unequal P.

The simultaneous read (H,G) has kernel of polynomial differences exactly divisible by

    x(x−2)(x²−x−1) = x⁴−3x³+x²+2x.

Indeed the distinct minimal polynomials divide over Q[x], and their product is monic, hence divides over Z[x]. Therefore this read is exact through n≤11. The first possible failure is order twelve. We give a physical order-thirteen example, leaving twelve open.

## Four small modules

To specify a labeled tournament mask, list the pairs (i,j) with 0≤i<j<n in lexicographic order and reverse the increasing arc in each set bit. Independent enumeration of cyclic paths rooted at their least vertex and Hamilton paths gives:

    module   n    mask     c3  c5  c7  d33   H
    A        6    148       7   9   0    1  37
    B        7    1554723   9  13   5    5  75
    C        6    144       6   8   0    2  37
    D        7    2082439   9  17   5    3  75

All nonempty packs here have one or two cycles; two-cycle packs can only be two triangles. Thus the exact four pack polynomials are

    P_A=1+16x+x², P_B=1+27x+5x²,
    P_C=1+14x+2x², P_D=1+31x+3x².

The two 13-site boards X=A→B and Y=C→D have no mixed directed cycles and their packing polynomials are products:

    P_X=1+43x+438x²+107x³+5x⁴,
    P_Y=1+45x+439x²+104x³+6x⁴.

Their difference P_Y−P_X is exactly the generator above. Both H=2775 and G=556+710tau. Consequently the field norm is also identical, although the whole pack polynomial differs. Adding any number of ordinal spectators preserves these equalities and differences, so examples exist at every order≥13. This is a certified physical collision, not a claim that n=12 has no collision or that the colliding boards themselves are strong.

The witness was found by a finite seeded search of small module polynomials and pairs (44,143 examined pair products up to combined order 15 before the hit). The proof needs only the four explicit masks and the exact enumeration table. It does not rely on unverified sampling.

## The strong exterior separates them

Keep the weighted defect polynomial D_T(z)=sum_D 2^{|D|} z^{sum_(C∈D)(|C|−1)}. The two six-site modules above have
    D_A=1+14z²+22z⁴, D_C=1+12z²+24z⁴;
the two seven-site modules have identical
    D_B=D_D=1+18z²+46z⁴+10z⁶.
They agree in H=D(1) but not in the entire D. The two-slot cover evaluation at q=2 is 2^n D_T(1/2) by the known [Rédei–Berge vacancy specialization](https://github.com/eliottcassidy2000/math/commit/3d68b788071edd21bc461bdbad21e7cb36fb627d). Its four module values are respectively 376,1092,352,1092. Ordinal multiplication then gives a gap (376−352)1092=26208.

Use the [peer's two-port lift](https://github.com/eliottcassidy2000/each-problem/commit/204fe73f2f5a6113be7ec9cbff522d93f84582a7) A→u→v→A. It is strongly connected and its Hamilton count is H(A)+G_A(2) with G_A(2) the two-slot cover count, by splitting a spanning path at the forced u→v consecutive pair or starting at v and ending at u. The two resulting 15-site counts are 413367 and 387159. So even the pair of scalar observations H and full golden evaluation fails as a complete substitution interface, in contrast to [the weighted defect congruence](https://github.com/eliottcassidy2000/each-problem/commit/51171b27bbab9bd970f62feaef2e01d57cc1a281) and the peer's exact probe converse.

## Archive lenses and replay

- [Zeckendorf–Ferrers golden norm seed fibers](https://github.com/eliottcassidy2000/math/commit/fd0edc270231be0c5201c241cd5d5a680ebaa373) distinguishes an algebraic norm from the actual golden companion. Here even the entire companion pair has a physical collision upon evaluation.
- [Two distinct evaluation roots](https://github.com/eliottcassidy2000/math/commit/7adc3bb4db4e5315fe3cc7e2479c52d504bcd6eb) motivates the exact polynomial ideal test. An integer and a quadratic algebraic point plus the constant pay three coefficients; the quartic kernel is obligatory.
- [Transform monoid compression by relations](https://github.com/eliottcassidy2000/math/commit/585eb7a30820c0bb950890dcfdc4a835ba6f806c) suggests searching actual products of small states rather than arbitrary polynomials; this yields physical order-thirteen witnesses.
- The incoming peer substitution-converse discussion recovers D from strong contexts. The explicit H+golden collision is a strict counterexample to a smaller scalar interface, not a contradiction of that converse.

Replay the four masks by iterating all odd vertex subsets U, listing permutations starting at min(U), retaining directed cyclic lists including the closing arc. Tally each by length; for each unordered pair of retained lists test disjoint supports. Independently count spanning directed linear permutations. The six- and seven-site table above follows exactly. The polynomial difference and the 15-site separation then follow by integer multiplication. No new priority for the classical odd-cycle identity, no unrestricted Chan–Pak or Gilbreath result.
