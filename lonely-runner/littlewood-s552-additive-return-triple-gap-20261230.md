# Transfer 1753 (S552): exact safe measure for every additive-return triple

Source [S552](https://github.com/eliottcassidy2000/math/commit/3aa49aaad6cbbe85077835c3b1b0520b7ba04d75) establishes the adjacent family (1,q,q+1) and explicitly poses the non-adjacent additive-return problem. The following closes the entire additive family.

**Theorem.** For positive coprime a,b let c=a+b. At threshold 1/4, the measure of times t with all three ||at||,||bt||,||ct||≥1/4 is M(a,b). For both odd a,b:

    M = (1+3/(ab))/16  if a≡b mod4,
    M = (1−1/(ab))/16  if a≠b mod4.

If one is even e and the other odd o:

    M = (1+1/(o(o+e)))/16  if e≡0 mod4,
    M = (1−3/(o(o+e)))/16  if e≡2 mod4.

Common scaling does not affect the measure. Among distinct positive primitive additive-return triples, the single zero is {1,2,3} and the unique positive minimum is 1/28 at {1,6,7}. Thus the entire previously requested additive-return gap is proved, not just the adjacent family. Arbitrary nonadditive triples still need separate work.

## Geometric derivation
Map t to (x,y)=({at},{bt}) on the unit torus. Because gcd(a,b)=1, the embedded primitive one-dimensional torus is b x−a y∈Z, and t is its uniform Haar parameter. The safe region is the union of the two reflected triangles in [1/4,3/4]² where x+y is in [1/2,3/4] or [5/4,3/2]. Its lower triangle has vertices (1/4,1/4),(1/2,1/4),(1/4,1/2) and area 1/32.

Push forward ordinary planar area on the lower triangle under u=b x−a y. Its density f(u) is the triangular tent with ends

    L2=(b−2a)/4, L1=(2b−a)/4,
    peak L0=(b−a)/4, height 1/[4(a+b)].

The rising slope is 1/[a(a+b)] and falling slope −1/[b(a+b)]. This follows directly from linear cross-section lengths and total area. The coarea normalization agrees exactly with the Haar parameter: along a primitive line the physical velocity is (a,b), and the normal gradient has the same magnitude. Consequently M=2∑_(k∈Z) f(k). The two reflected triangles have equal mass (boundaries have zero measure along these positive speeds).

Let B2(x)=x²−x+1/6 on [0,1], extended periodically. The elementary Fourier series B2({x})=∑_(m≠0) e^(2πimx)/(2π²m²) and integration by parts on the piecewise linear tent give

    M=1/16 − B2({L2})/[a(a+b)] + B2({L0})/(ab) − B2({L1})/[b(a+b)].

Equivalently use the distributional second derivative with weights 1/[a(a+b)], −1/(ab), 1/[b(a+b)] at the three named breakpoints. The absolutely convergent Fourier series of the periodized tent justifies evaluation at zero, including integer knot coincidences. All three fractional arguments are quarter-grid points. Their B2 values at 0,1/4,1/2,3/4 are 1/6,−1/48,−1/12,−1/48; elementary residue substitution yields the four displayed cases.

## Sharp gap
For opposite odd residues ab≥3 so M≥1/24; for equal odd residues and e=0 mod4 the mass exceeds 1/16. For e=2 mod4, o(o+e)≥3 and equality holds exactly (o,e)=(1,2). Beyond it o(o+e)≥7 with equality exactly (1,6), since for o≥3 one has product at least 15, while o=1 forces e≥6 in the next even residue. This proves the sharp positive gap and exact equality. Distinct primitive triples with all three safe at an isolated point may have zero measure; the AP exception indeed has t=1/4.

## Exact checks
1,965 coprime ordered pairs 1≤a<b≤80 verified by exact integer breakpoint integration on denominator 4ab(a+b). The formula agrees in every case; unique smallest positive pair (1,6). Neither the theorem nor minimum is inferred from this finite check.

Three archive lenses: [S552 adjacent-root formula](https://github.com/eliottcassidy2000/math/commit/3aa49aaad6cbbe85077835c3b1b0520b7ba04d75), [marked convex tension/endpoint telescoping](https://github.com/eliottcassidy2000/math/blob/fab5dbefa6b000746696259f39a98bec0da58f77/research/shannon-bsd-packed-convex-tension-circulation-certificate.md), and [signed polygonal drift](https://github.com/eliottcassidy2000/math/blob/97f7fb63b999a5cd5005699ff9879ece7eede39f/01-canon/theorems/THM-742-exact-fiber-second-order-drift-sharpening.md). The two reflected triangles are the planar slice analogue of the three-shore clipping law, and the [S551 doubled-odd theorem](https://github.com/eliottcassidy2000/each-problem/commit/ab1bd32d88b3950279518dff31ec13177c3af58c) singles out the same AP zero using the mod-8 triple character. The peer [fractional far-peel](https://github.com/eliottcassidy2000/each-problem/commit/6f3f96e63b6dbdc6287493901e3e3a8ddbfbfe5f) integrates periodic mass with a different tent; here the exact periodic sampling correction is a quarter-grid Bernoulli ledger.
