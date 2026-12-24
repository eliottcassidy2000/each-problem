# S6099 — leading-constant bracket for the two-edit transitive height spectrum

**Proved.** Let R_2(X) be the number of distinct attained integer heights ≤X at transitive arc-edit distance at most two, at unrestricted order. Write a=log 2,b=log 3,Y=log X, natural logs. Then
(L−o(1))Y³ ≤ R_2(X) ≤ (U+o(1))Y³,
L=1/[6(2a+b)·2a²]+1/[6(2a+b)(a+b)a] = .123805316379…,
U=1/(12a²b)=.157878640966….
In fact the lower family has count LY³+O(Y² log Y), and the upper has error O(Y²). This sharpens the archived Θ(log³ X) growth with explicit leading constants. The remaining uncertainty is whether crossing-pattern heights in the third chamber add a positive leading mass after collisions with the first two.

Source [November 23 transitive edit radius, six exact formulas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_edit_radius_20261123/EDIT-RADIUS.md).

## Only the crossing pattern contributes at cubic scale

All shared-endpoint formulas and the disjoint pattern have at most two relevant widths, so give O(Y²) heights by the archive's logarithmic width bound. The nested pattern 03,12 looks three-dimensional but its formula depends on x,z only through 2^(x+z), so again gives O(Y²). Boundary equalities or zero widths in the crossing case contribute O(Y²), by the same safe width bound. For strictly positive unequal widths of crossing 02,13,
D=(H−1)/2 = 2^(x+y)+2^(y+z)+2^(x+z)3^y,
symmetric in x,z; assume x<z. The third term dominates each other term for positive widths, and H is within constant multiplicative factors of 2^(x+z)3^y. Thus the height constraint is squeezed between ax+az+by≤Y±O(1). Counting positive lattice points under this simplex with x<z gives volume Y³/(12a²b) plus O(Y²). The error follows by sandwiching unit lattice cubes between simplexes with thresholds shifted by a constant, and excluding equality planes. This proves the upper bound independently of collisions.

## Two chambers decode, and cross collisions are negligible

Chamber A: y<x<z. The exact valuations S=v2(D)=x+y and T=v2(D/2^S−1)=z−x leave V=(D/2^S−1)/2^T=1+2^(x−y)3^y. Recover y=v3(V−1), then x=S−y, z=x+T. Thus injective.

Chamber B: x<y<z. S=x+y, T=z−y; V=3^y+2^(y−x)=3^y+2^(2y−S). For fixed S this is strictly increasing in the integer y>S/2, so decode y and then x,z, as in the source.

If a chamber-A triple collides with B, write their middle widths y and v respectively. Since both have the same S, y<S/2<v. Equality of V gives
1+2^(S−2y)3^y=3^v+2^(2v−S).
Reducing mod 3^y yields 3^y|2^(2v−S)−1. The order of two modulo 3^y is 2·3^(y−1), so 2v−S≤O(Y) forces y≤1+log_3 O(Y). There are only O(Y² log Y) chamber-A triples at those small middle widths, each colliding with at most one B triple. No assumption on deep S-unit equations is needed.

For A use increments y=u,x=u+w,z=u+w+t; the three coefficients of the simplex are 2a+b,2a,a. Its volume coefficient is the first term of L. For B use x=u,y=u+w,z=u+w+t, giving coefficients 2a+b,a+b,a and the second term of L. Their combined leading constant is therefore attained up to O(Y² logY), proving the lower bracket. The remaining chamber x<z<y is individually injective: S=v2(D)=x+z, normalized odd D/2^S=3^y+2^(y−x)+2^(y−z) is between 3^y and 3^(y+1). Decode y by integer powers of three and read the two distinct binary exponents. Its volume is U−L; the possibility of cross-chamber overlaps with C is not settled here.

## Replay

All 34,220 triples in each of A,B with positive widths≤60 evaluated exactly via BigInt. Both within-chamber injections agree and no cross collision is observed in this finite box. The proof only asserts a subcubic upper bound on such collisions all-order, not absence. Every computed height is a literal archived two-flip formula.

Three roots: E61 two-modulus exhaustive screen, six marked interval patterns, and the fixed-height logarithmic width oracle. [Cauchy's Newton power-sum inversion](https://github.com/eliottcassidy2000/each-problem/commit/5d079bd00fd9c6caac37f2464294ef69992903bc) identifies an exact structural equality sector; here the named 2-adic valuations and 3-adic order separate most of the integer-height chamber, not just residue occupancy. No claim about full unbounded edit reachability or Chan–Pak.
