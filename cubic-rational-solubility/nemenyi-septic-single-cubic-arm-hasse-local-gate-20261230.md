# Single surviving septic cubic arm: a third-order local gate

## Theorem (one arm suffices)

Let k=F_q of odd characteristic, q>=13. Every polynomial
[
 f(x,y)=a x^2y+Q(x,y),\quad a\ne0,\quad \deg Q\le2
]
has a smooth k-zero. The same claim holds over the prime fields F_7 and F_11. It is false over F_5.

Consequently, in a split septic short chart, **either** nonzero cubic transverse coefficient is sufficient, with arbitrary rescaled lower jets. There is no need to assume both nonzero. The two-arm split theorem in [the earlier local gate](https://github.com/eliottcassidy2000/each-problem/commit/59f0b5a445647e7d407103deac13671d8576f05a) already covered arbitrary perturbations with two arms. This extension handles the missing one-arm branch by restricting the other two transverse coordinates to zero.

## Proof

Write f=r y²+B(x)y+C(x), where B(x)=a x²+b x+c and deg C<=2. If r=0, choose x with B(x) nonzero and set y=-C/B. The y derivative is nonzero.

If r !=0, put Y=2r y+B(x), so 4r f=Y²-D(x), D=B²-4rC. Divide Y and D by a and a², respectively. The new D is a monic quartic. It suffices to find x with D(x) a nonzero square, or a simple root of D (the latter is smooth via the x derivative).

Factor D=G² H with G,H monic and H squarefree. Since deg D=4, deg H is 0,2,4. If H=1, any x outside the at most two roots of G supplies a nonzero square. If deg H=2, the smooth projective conic Y²=H(x) has q+1 points (two k-points at infinity); exclude at most two infinity points, two points above H=0 and two above G=0. At least q-5 affine points remain. If deg H=4, the smooth projective double cover Y²=H(x) has genus one, two rational infinity points, and at most four points above H=0. The Hasse bound gives at least q+1-2sqrt(q)-6>0 remaining points for q>=13. This proves the theorem without any assumption on lower coefficients.

For prime q=7,11 exhaustive monic quartics give the following exact counts. The last column counts those with NO smooth affine point, using the derivative test at zero:
| q | total | no nonzero-square value | no smooth point |
|---|---:|---:|---:|
| 3 | 81 | 24 | 6 |
| 5 | 625 | 45 | 5 |
| 7 | 2401 | 35 | 0 |
| 11 | 14641 | 0 | 0 |
| 13 | 28561 | 0 | 0 |

At 5 all five failures are translates of x⁴+2, which takes only the nonsquares 2 and 3. The corresponding cubic is f=y²+x²y-1/2 (interpret fractions in F5), since its discriminant is x⁴+2. Thus the prime-field threshold 7 is sharp. The characteristic-seven case is not used to justify semisimple septic Fourier coordinates.

Exact replay (Python 3):
```python
from itertools import product
for p in (3,5,7,11,13):
    sq={x*x%p for x in range(1,p)}
    empty=nosmooth=0
    for a,b,c,d in product(range(p),repeat=4):
        v=[(((x+a)*x+b)*x+c)*x+d for x in range(p)]
        der=[((4*x+3*a)*x+2*b)*x+c for x in range(p)]
        good=any(t%p in sq for t in v)
        empty+=not good
        nosmooth+=not (good or any(t%p==0 and s%p!=0 for t,s in zip(v,der)))
    print(p,p**4,empty,nosmooth)
```

## Application to the local determinant

On a semisimple split short chart, weights 2,3,4,5 have exactly two neutral triples (2,2,3), (5,5,4). Given a nonzero cubic coefficient, restrict the other pair of coordinates to zero. The rescaled polynomial D(alpha0+p beta)/p³ then has the form ax²y+Q, where Q is arbitrary of degree at most 2. Integral rescaling requires the residue Hessian zero, D(alpha0) divisible by p³ and its gradient divisible by p². Smooth residue zero yields ordinary multivariate Hensel with one pivot derivative. Actual split primes p=1 mod 7 satisfy p>=29; the Hasse argument always applies. Search the p² coordinate grid for a smooth root, then the standard one-coordinate iteration is explicit.

In the nonsplit conjugate-pair chart, either nonzero coefficient necessarily comes with its Galois conjugate. Here the residue form is Tr(a X²Y), X,Y in F_{p²}. The two-arm smooth-zero proof follows by freezing X; the quadratic part R(Y) has constant rank. If R has a radical, the coefficient on any fixed nonzero radical direction is a nonzero degree-two polynomial in X by trace nondegeneracy and dominance of the square map. If R has rank 2, completing the square gives a nonzero quartic target, whose degree-four part is the dual quadratic composed with the dominant degree-two map X -> Tr(aX²·). In the first case choose X outside at most 2p bad points; in the second choose X outside at most 4p. The binary form then represents any nonzero target, smoothly. Quantitatively rank<=1 supplies at least (p²-2p)p smooth zeros; rank 2 at least (p²-4p)(p-1). These are finite-field controls of the lifted problem, not a rational lift or a global cubic decision procedure.

## Structural references

- [Three-weight lowest face seed](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-2170-three-weight-lowest-face-seed.md): a genuine neutral charge selects a first nonvanishing face, rather than assuming an arbitrary lowest-order term survives.
- [Radial channels after first-return cancellation](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/gmc2-radial-channels-after-first-return-cancellation-codex-S83.md): scalar cancellation does not remove named surviving channels. Our restriction isolates one named cubic arm, while keeping every lower coefficient.
- [Modular towers and Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10): the norm/conjugate sheet and scalar residue are distinct readings. Here the split sheet uses a quartic discriminant; the nonsplit sheet uses a trace-paired norm plane.

The Hasse bound for the genus-one curve is the classical finite-field theorem, not a use of BSD. All statements concern local lifting once the stated divisibility conditions hold; no bound for a global rational parameter is claimed.
