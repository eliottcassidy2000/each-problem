# S415 correction: fixed-axis fibers in the actual tangent-sweep seed family

Read actual archive [THM-1605 and HYP-8440, S415](https://github.com/eliottcassidy2000/math/commit/993710ca60dc73f2ee698bbed8c0e0dfeeab854d) and the [broadcast](https://github.com/eliottcassidy2000/math/commit/ec05e4a8777debc66414d06c784d1386fb10fc6c). Its outside family was described from incomplete information, so equal degree and fiber size alone do not establish equality of polynomial maps. There is now an actual primary source: [Counterexamples to the Jacobian conjecture in dimensions greater than two, arXiv:2608.00222v1 §§3.3–3.5](https://arxiv.org/html/2608.00222v1#S3), citing [Gallagher's every-geometric-degree family](https://doi.org/10.5281/zenodo.21479195). The source explicitly verifies that the quadratic seed yields the Alpöge degree-seven map and that a cubic seed gives geometric degree FOUR. It distinguishes generic geometric degree and the size of any special fiber. S415's proposed identification of all odd generic degrees with the fixed-axis count is not justified.

## Exact fixed-axis fiber law for the polynomial monomial-twist family

Consider the source's normal form u=1+xy, gamma=g0+a xy+b x²z with b nonzero, w=gamma u, and polynomials p with p(0)=0, q(w)=integral_0^w (t/2)p'(t)dt. Define the outputs in Alpöge order:
A=(q(w)+gamma w)/(gamma² x²), B=(p(w)+2gamma)/(gamma x), C=gamma x.
Assume these rational expressions extend to polynomials on C³ and form a Keller map. These are actual hypotheses of the tangent-sweep construction; not every seed is allowed. The involution sigma(x,y,z)=(-x,-y,z) sends (A,B,C) to (A,-B,-C), exactly: u,gamma,w are even and the denominator parity controls each output. The identities on the dense chart extend polynomially.

Let p1=p'(0). Then for a prescribed complex target (A0,0,0), there is always exactly one sigma-fixed preimage, and:
- if p1=0 or A0=0, it is the only preimage;
- if p1 A0!=0, there are exactly THREE preimages, with the two nonfixed ones
x=±sqrt(-1/(p1 A0)), u=-2/p1, y=(u-1)/x,
z=( -g0-a xy)/(b x²).
Thus the fixed-axis count is 1 or 3 for **every degree of the seed**, not 2m-1 generically.

Proof: C=0 forces x=0 or gamma=0. Expanding the polynomial expression for B gives
x B = 2+p1 u+ sum_(k>=2) p_k gamma^(k-1)u^k.
On x=0, the numerator vanishes identically by polynomiality. Its x derivative there is a constant times y (both u and gamma have x derivative proportional to y); hence B(0,y,z)=K y. The Keller Jacobian at a point of the fixed line forces K!=0: the C derivative is g0 in x, A has no x or y derivative there by symmetry, and B has y derivative K and no z derivative. Consequently B=0 at x=0 iff y=0; the restriction A(0,0,z) is affine with nonzero derivative, giving precisely one fixed point. This is also the direct fixed-line argument of THM-1350.

When x!=0 and gamma=0, the cancellations in the rational formulas give actual polynomial values
B=(2+p1 u)/x, A=(u+p1 u²/4)/x².
These formulas follow by expanding q in powers of gamma (the first term of q is p1 w²/4). Then B=0 requires p1!=0 and u=-2/p1; A=-1/(p1 x²) forces A0!=0 and gives the displayed two roots. Every resulting x,y,z satisfies gamma=0 and the polynomial identities, so the count is exact. No assumption about the fiber off the fixed axis is used.

## Explicit even generic-degree test
The source's cubic seed is p(w)=w³-6w²+6w, gamma=2-4xy-x²z, b=-1. Our A,B,C order reverses the paper's G=(C,B,A) order. Independent exact SymPy expansion gives degrees (12,11,4), determinant -2 in A,B,C order, and fixed-line restriction A=z/2. At A0=-1/6 the three points are
(0,0,-1/3), (1,-4/3,22/3), (-1,4/3,22/3).
They map to (-1/6,0,0); the formula above proves these are the complete fiber. For A0=0 only the fixed point remains. This is an equivariant actual **even** generic-degree four map with odd (usually three) fixed-axis fiber, not a contradiction to the source's parity theorem. In particular the fixed line lies inside the nonproper locus of the degree-four map (its generic count is larger than at every point on that line).

Archive links [marked fiber invariants](https://github.com/eliottcassidy2000/math/commit/e2843226f04312b0951c21a49c44147fffb79e9a), [fiber correction vs scalar count](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [finite height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). This verifies equivariance for the actual normal-form family and corrects the generic/special inference, without claiming to identify an unspecified older mangled family by its reported degree alone. No two-dimensional Jacobian conjecture result.
