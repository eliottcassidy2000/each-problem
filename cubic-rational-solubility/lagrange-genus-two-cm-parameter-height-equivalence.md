# The moving genus-two CM parameter height is quantitatively equivalent to a seed height (generic bank)

This turns the remaining smooth cubic parameter problem into a precise height gate, rather than mistaking a bounded-degree plane extension for a bounded-height plane. It combines [the genus-two bank](https://github.com/eliottcassidy2000/each-problem/commit/840d2d0f7a1e4656b432214ef58499284ae6862d), [the explicit Kollár escape construction](https://github.com/eliottcassidy2000/each-problem/commit/02f5203625b21d78cf761fecbb9b92ff301176b3), and [Klein's conditional CM-number-field BSD compiler](https://github.com/eliottcassidy2000/each-problem/commit/12583e0a1639d483c848520f7c45c113b567ba95).

## Exact statement
Let X/K be a smooth cubic surface in the explicitly tested generic stratum of the pentahedral Aronhold construction in the first reference. Thus over a presented number field K, a fixed rational dual plane H contains an integral quartic curve Q of CM plane marks, and Q is not contained in the bad-section locus X^*. Here H has projective dimension 2 and Q has dimension 1. Input includes a basis of H, the quartic equation, and the cubic surface; all heights below are absolute logarithmic projective heights.

Given ANY point P in X(K), one can find P' in X(K) and a smooth CM section through P' defined over an extension E/K of degree 1,2 or 4. This has a bounded-grid construction, with a uniform affine height majorant in h(P) and the input heights. In particular the possible plane-height blowup from a supplied seed is not an unbounded search.

### Step 1: at most 49 linear conditions, not infinitely many.
The dual X^* has degree at most 12: a generic dual line gives two linear conditions on the gradient of the cubic, i.e. two quadrics on X; Bezout bounds the number of contacts by 3*2*2=12. The Gauss map is generically finite (smooth cubic hypersurface in characteristic zero), and the bound suffices without requiring equality. Since Q is integral and not contained in X^*, Bezout in H bounds the number of distinct bad marks by 48. For each such geometric mark h, the condition that its physical plane contains P' is just the linear equation h(P')=0. Their union is Galois invariant. Multiply these at most 48 linear forms; add one more linear form, any nonzero K-mark in H, to ensure the line H∩(P')^perp is a genuine line rather than the whole H. The resulting nonzero homogeneous polynomial B has degree d<=49 and is not identically zero on the irreducible nonplanar X. We need not compute or split B to use the grid: direct tests on a candidate P' and its finite section intersection suffice.

### Step 2: explicit escape from the entire union.
Use the coordinate recipe in the Kollár reference, over K (it is defined by polynomial arithmetic, and its geometric dominance argument is characteristic zero). For directions Y,W0,W1, k a coordinate index, put
```
a=∂_Y F(P), b=∂_P F(Y), c=F(Y), D=b²−4ac, ζ²=D,
Q0=2cP+(ζ−b)Y,          Q0'=σQ0,
g=grad F(Q0), W=W0+ζW1, V=g_k W−(g·W)e_k,
U=F(V)Q0−∂_(Q0)F(V)V,  U'=σU,
A=∂_(U')F(U), B'=∂_U F(U'), R=B'U−AU'=ζ R1.
```
Here σ is the involution of the formal quadratic algebra, and Q0 is a point, not the dual quartic Q above. The conjugate secant map is dominant for a suitable k by Kollár §§10,12,14–15 ([source](https://arxiv.org/pdf/math/0005146)); see the detailed grid proof in the reference. Thus cD times B(R1) is not the zero polynomial for at least one k. The established degrees in direction variables are deg(cD)<=7 and deg(R1)<=118. Therefore trying every k on the grid
```
           {0,...,5789}^(12),   5789=7+118*49,
```
succeeds for a surface in P^3. The grid lemma applies even if B is written over an algebraic extension. Evaluate candidates over K by the literal quadratic-algebra pair arithmetic; verify cD≠0, F(R1)=0, and avoid the finite bad marks plus the exceptional plane-annihilator. This is not an existence search for P; P was supplied.

### Step 3: a uniform height tariff.
Normalize a nonzero coordinate of P and a nonzero coefficient of F to 1. Assign formal ζ weight 1 in P, since D has P-degree 2. The maximal P-degrees in Q0,g,V,U,R,R1 are respectively 1,2,3,10,40,39. Assign ζ weight 1 in F as well, since D has F-degree 2; the corresponding F-degrees are 1,3,4,14,57,56. Reduction by ζ²=D preserves these bounds. Each polynomial in R1 has bounded integer coefficient sum after the fixed grid is inserted. The elementary local triangle inequality followed by the product formula thus gives
```
           h(P') <= 39 h(P) +56 h(F)+C0,
```
with a universal effective constant C0. One can simply compute a majorant for all coefficient sums of the fixed recipes rather than optimize C0. This is an absolute-height statement over every number field.

Write H via a 4x3 matrix J of linear basis coordinates. Normalize a nonzero entry of J to 1. The equation of the line L=H∩(P')^perp in H-coordinates has row P'^t J and height at most h(P')+h(J)+log4. A projective basis of L can be formed by choosing a nonzero row coefficient and making the other two coordinates free, so its entries are from the row, its negatives and zeros. Normalize the whole basis tuple by that nonzero coefficient. Substituting this basis into the quartic Q yields a nonzero binary quartic (integrality and degree4 prohibit a line component), of coefficient height at most h(Q)+4(h(P')+h(J))+C1. Its roots have absolute projective height at most this plus a fixed constant, by the local polynomial-root bounds and product formula (or the standard factor-Mahler inequality). The degree-four intersection divisor contains a closed point of degree 1,2 or4; projective output mark height, by evaluating the basis and J, is at most
```
           5 h(P')+6h(J)+h(Q)+C2
        <=195h(P)+280h(F)+6h(J)+h(Q)+C3.
```
The bound deliberately overcharges J. All its constants are universal and effective. By design every plane mark in the intersection represents a smooth section through P'. Repeated intersection points cause no difficulty with the degree sum or the height bound.

### Consequence
For a fixed supplied rational field K and such a generic bank, a primitive-recursive height bound for a point of X(K) when soluble implies a primitive-recursive height bound for a soluble smooth CM member of this exact one-dimensional bank (degree <=4, prime to3). Conversely, *conditional on the full CM BSD compiler over the at-most-quadratic CM extension of each member's field*, a primitive-recursive bound on the heights of soluble marks yields a primitive-recursive seed bound, by finite bounded-degree bounded-height enumeration, the [explicit Macaulay height bridge](https://github.com/eliottcassidy2000/each-problem/commit/e240241fca44cbeb005f5fae3fa9f70297184899), and tracing a degree-prime-to3 cycle back to the surface with the [supplied-degree decoder](https://github.com/eliottcassidy2000/each-problem/commit/ef544608a1fc4f54f3fcb91f6b30f3b58eebf3e6). The cycle decoder is used over the stated base field; for surfaces over Q with the pentahedral pair obtained over a prime-to3 extension, trace one more time and apply over Q. No unconditional height bound, no soluble member arising merely from the local bank, and no claim of completeness outside the checked generic stratum.

## Archive lenses
- [Two-sided projection rank and height](https://github.com/eliottcassidy2000/abstract-structures/commit/419dfa3460498098635a072b9ecd40d5b30d36a0): an explicit standard-coordinate basis prevents an unpriced ambient chart change; here every row pivot is literal.
- [Named hidden antidiagonal height](https://github.com/eliottcassidy2000/abstract-structures/commit/63cddc9092218acc8ecab199b55fef39d0ec1091): deleting a single marked direction can lose the entire height bound. We exclude every bad dual point simultaneously rather than relying on genericity without a budget.
- [Actual all-grid phase collision](https://github.com/eliottcassidy2000/abstract-structures/commit/7561755c5c686c5e750ca3e8ef3c8e09a27cff7a): a grid census need not identify the correct mark; here the polynomial-degree proof specifically certifies a good physical mark, not only the number of possible ones.
