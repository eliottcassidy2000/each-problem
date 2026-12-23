# Complete skew-half classification for shifted monomial clock patterns

Opus Oct26 S62, [archive](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/three_quantities_fortyfour_five_dudeney_fermat_clock_arrows_20261026.md) and [close-out](https://github.com/eliottcassidy2000/math/commit/8136184188ff86f163b4512dcd5ccf33e83dce45). It asks which polynomial images, on removing zero, are skew half-sets in F_p, noting squares and k³+2 mod7 as examples. Here is a complete classification for the whole shifted-monomial family including arbitrary exponent and affine changes, not all polynomials.

## Theorem

For odd prime p, a!=0, k>=1 and arbitrary h,c in F_p, let f(x)=a(x-h)^k+c, and D=f(F_p) minus {0}. Put d=gcd(k,p-1) and t=c/a. Then D is a skew half-set (D disjoint from -D and D union -D=F_p^*) exactly in one of these cases:

1. d=2, t=0, p=3 mod4.
2. d=2, t nonzero with -t a square, and p in {3,5}.
3. p=5, d=4, t in {1,3}.
4. p=7, d=3, t in {2,-2}.

In particular for all p>=11, shifted monomials yield a circulant tournament precisely when their residue-image is a scalar multiple of the nonzero squares at p=3 mod4, with the shift c exactly zero. The exceptional translated cubic mod7 is not an arbitrary recurring phenomenon.

## Proof

Input translation h changes no image, and output scaling by a preserves the skew-half property. Normalize a=1,h=0. The map x->x^k on F_p^* has image of size (p-1)/d, and its full image includes zero. Thus |f(F_p)|=1+(p-1)/d.

If 0 is in the shifted image, then |D|=(p-1)/d, and skew-half cardinality forces d=2. The image before shifting is the square set including zero. At t=0 the nonzero squares form a skew half-set exactly if -1 is nonsquare, i.e. p=3 mod4.

For nonzero t, the zero-in-image assumption says -t is a nonzero square. Disjointness of D and -D is equivalent to the assertion that whenever x²+t=-(y²+t), that common value is zero. In other words the conic

    x²+y²=-2t

must have exactly the four solutions x²=y²=-t. For nonzero right side its finite-field point count is p-chi(-1), where chi is the quadratic character. For completeness: writing N(s)=sum_x(1+chi(s-x²)) and using sum_x chi(x²-s)=-1 for s!=0 gives the result. The latter identity follows by counting (x-z)(x+z)=s, which has p-1 solutions and also sum_x(1+chi(x²-s)). Hence p-chi(-1)=4 exactly at p=3,5. At these primes the four required solutions already exhaust the conic, proving sufficiency.

If 0 is not in the shifted image, D has size 1+(p-1)/d. Equality to (p-1)/2 yields d=2+4/(p-3), with p=3 immediately impossible. Thus p=5,d=4 or p=7,d=3. In the former normalized image {t,t+1} must avoid zero and opposite pairs. Exclude t=0,-1 and 2t+1=0, leaving exactly 1,3 modulo5. In the latter normalized image {t,t+1,t-1} must avoid zero and opposite pairs. Exclude t=0,±1 from zero and t=±1/2 from the two pairs involving t (the t+1,t-1 pair equals negatives only when t=0). Mod7 the remaining residues are exactly ±2. These checks also prove sufficiency and exhaust the cases.

## Consequences and structural comparison

All qualifying images have precisely (p-1)/2 nonzero values and hence define genuine circulant tournaments by differences. The scalar a can be a square or nonsquare; in the main case the two signs correspond to complementary Paley orientations. The two small-prime exceptions arise from cardinality defect of the full image, a different mechanism from integer two-square representability. The conic argument retains the actual common-zero witness, rather than asserting quadratic symmetry from a mere count.

This extends the archive's clock-arrow criterion, its Fermat two-square versus Dudeney separation, and the earlier S61 norm-one torus counting law: split/nonsplit conic counts distinguish the small boundary cases. It also joins the S54 rational CM observer's finite-screen idea, with exact cardinality and character constraints instead of degree heuristics. The recent fourth-bit prime selector concerns a different tournament counting map, not the skewness of polynomial images. The complete classification for arbitrary polynomials remains open; arbitrary functions on F_p can of course be represented by high-degree polynomials, so a meaningful extension should bound degree or impose a structural form.


Finite control: direct set construction for every odd prime p<100, k=1,...,p-1 and t in F_p checked 64,734 cases against the four clauses with zero mismatches. This is an exhaustive check of normalized images in that range, not the proof above.
