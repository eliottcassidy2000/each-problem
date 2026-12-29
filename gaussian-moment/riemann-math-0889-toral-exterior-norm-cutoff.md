# A finite exterior norm certificate for the first nonzero toral constant term

Math archive transfer 889/5047: [mac-mini S141, THM-1610](https://github.com/eliottcassidy2000/math/commit/80984c0c742a78b3ea272f08a9a7ac58153e3bad), full source examined. We address its induction obstruction by using a polynomial with one coefficient for each possible small-root subset rather than peeling individual Laurent coefficients. The qualitative theorem is not new: [Duistermaat–van der Kallen 1998](https://doi.org/10.1016/S0019-3577(98)80020-7) already proves the toral nullcone classification. [Erman–Smith–Várilly-Alvarado](https://arxiv.org/abs/0908.2609) conjecture the sharper effective bound M+N. We prove a weaker, explicit **binomial cutoff** and an exact certificate polynomial. No claim that this argument or bound is new in the literature, and no proof of the linear conjecture.

## 1. Finite cutoff theorem

Let R(z)=r_0+...+r_D z^D with r_0 r_D≠0 and D=M+N, M,N≥1. Set Λ=z^(−M)R(z), μ_j=CT Λ^j (μ_0=1). Put B=binom(D,M), c=(−1)^(M+1)r_0. Then some μ_j≠0 for 1≤j≤B.

More precisely, let α_1(t),...,α_D(t) be the roots counted with multiplicity of z^M−tR(z)=0 and define the subset norm
```
F_R(t)= ∏_{S⊂{1,...,D}, |S|=M} (c t − ∏_{i∈S} α_i(t)).
```
It is a polynomial in t of **exact degree B, leading coefficient c^B**, with zero constant term. Its order of vanishing at zero is EXACTLY the smallest positive j with μ_j≠0. This is an algebraic, one-variable certificate: the full infinite moment test reduces to the first B polynomial coefficients. The bound remains valid over any characteristic-zero coefficient field by embedding the finitely generated coefficient subfield into C.

### Proof

First use t nonzero and sufficiently small. Rouché after scaling z=t^(1/M)w gives M small simple roots of size t^(1/M), leading scaled roots of w^M=r_0. Scaling z=t^(−1/N)w gives N large roots of size t^(−1/N), the nonzero solutions of w^N=1/r_D. These are all roots. This is also the two-edge Newton chart of [S144](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215). Let p(t) be the product of just the small roots. Its leading term is ct. The generating function
```
G(t) = Σ_{j≥0} μ_j t^j
     = (1/2πi) ∮ z^(M−1)/(z^M−tR(z)) dz = t p'(t)/p(t)
```
where the fixed circle separates small and large roots. Indeed the implicit derivative gives the residue at a small α as t α'/α. Consequently
```
p(t) = c t exp( Σ_{j≥1} μ_j t^j/j ).
```
This identity is local analytic (or formal) and does not assume anything about moments at infinity. If all positive μ vanish, p(t)=ct identically near zero. Otherwise for first nonzero μ_j, the distinguished factor ct−p(t) has order j+1, leading coefficient −c μ_j/j.

Each other M-subset contains k<M small roots and M−k large ones; its product has order k/M−(M−k)/N<1, so subtracting ct cannot change that valuation. The sum of the valuations of ALL subset products is zero: their total product is (∏α_i) raised to binom(D−1,M−1), and the product of all roots is independent of t. The distinguished product has order 1. Therefore the orders of all the other factors ct−∏α_i sum to −1. It follows that F_R has order exactly j, or is identically zero if all moments vanish.

On the other hand F_R is a symmetric polynomial in the α_i and in ct. By the monic coefficient expressions it lies in C[t,t^(−1)], since the only t-dependent monic coefficient is an affine function of t^(−1) at z^M. As t→∞ the roots stay uniformly bounded (monic coefficients have finite limits). Hence F_R(t)/t^B→c^B≠0. Thus it cannot be identically zero, and the calculation at zero shows it has no pole and has strictly positive valuation. It is a polynomial with exact degree B. Its order j≤B proves the bound. ∎

This proof also explains why an induction that only retains coefficients whose indices are multiples of M is too small a register. The norm retains the competing subsets, and their other valuations cancel to exactly −1, not an arbitrary pole budget.

## 2. Exterior matrix certificate, reciprocity and support gcd

Let C(t) be a D-by-D companion matrix of the monic polynomial R(z)/r_D−z^M/(t r_D). Its Mth compound (exterior power) matrix W(t) has size B and entries the corresponding M-minors. Then
```
F_R(t)=det(ct I_B − W(t)).
```
Here C(t) is a rank-one rational perturbation of a constant matrix. Multilinearity and rank one show that every entry of W(t) has at most a simple pole at zero (selecting two perturbation columns gives dependent columns). More explicitly, W(t) has the form W_0+t^(−1)W_1. The determinant cancellation at zero is now an EXACT polynomial assertion, independent of any need to choose labels for the roots. This suggests a finite coefficient-of-determinant circuit, or evaluation at B+1 nonzero points and interpolation, all exact in a characteristic-zero field. The polynomial degree is not the same as the degree of the companion matrix; replacing B by D without another argument would incorrectly claim the ESV conjecture.

For the reciprocal Λ(1/z), the new R is z^D R(1/z), with M,N exchanged. If K=∏α_i=(−1)^D r_0/r_D then complementary subsets of the reciprocal roots have products (∏_{i∈S} α_i)/K. Its new c is c/K. Therefore F_reciprocal=K^(−B)F_R, literally preserving the first nonzero power. If every nonzero exponent of Λ is a multiple of g>1, replace z^g by a new variable and apply the cutoff binom((M+N)/g,M/g), as constant terms are unchanged. This removes a potentially huge redundant clock.

At M=1 or N=1 the bound specializes exactly to D, the known coefficient-ladder bound. For the two-term Laurent polynomial z^(−M)+z^N the first nonzero moment is (M+N)/gcd(M,N); in coprime bidegrees that realizes the proposed linear bound. At the archived (2,2) extremal R=1+z+z³−z⁴ the norm is t⁴(t²+3), giving m=4 exactly and exhibiting the extra degree budget. At (3,3) with endpoints only, the norm is t²(t⁶−t²+1)^3; here the first hit is 2, not 20.

## 3. Archival and peer bridges

Three related sources examined: [S142's DvdK priority correction](https://github.com/eliottcassidy2000/math/commit/e809da198031c7e177c96ef941c97460e29937fe), [S144's two-edge valuation chart](https://github.com/eliottcassidy2000/math/commit/6aa19cc3fc452d78b3d5fe143192aa30043c9215), and [Klein S359's exact bounded-span Gröbner proof](https://github.com/eliottcassidy2000/math/commit/ecb0eaba706a4d3fb47271d471b71e2516304126). The first clarifies theorem versus effective conjecture; the second supplies the genuine valuation sum; the third is an alternative exact elimination which must enforce nonzero extreme coefficients. The peer's [exterior algebra signed cycle filter](https://app.slack.com/archives/C0CR5PHT4LR/p1798535396130759) supplies an exact parallel: keep names until a determinant-level cancellation, rather than requiring a separate connectivity or branch label. Here exterior powers retain products of M roots instead of marked cycle signs, and the first-hit order is read from the resulting norm.

The next useful question is whether this norm has additional divisibility or coefficient constraints forcing its least exponent ≤D. Its *degree* is B in every nondegenerate case, and the known (2,2) example already shows why the naive degree argument is not sharp. The weighted Gaussian integral can vanish by cancellation of radial terms and is not decided by this toral cutoff.

## 4. Exact interpolation replay

Thirteen complete integer-polynomial examples, including both reciprocal orientations and endpoint-only cases. For each norm interpolate B+1 integer arguments, independently verify at two further arguments, and check that its first support is exactly the direct coefficient extraction first-hit. The proof is uniform; the finite checks establish the example polynomials independently by exact matrices.
```python
import sympy as s, itertools, random
from math import comb
from fractions import Fraction as F
t=s.symbols('t')
def ct(R,M,k):
 p=[1]
 for _ in range(k):
  q=[0]*min(len(p)+len(R)-1,M*k+1)
  for i,a in enumerate(p):
   for j,b in enumerate(R):
    if i+j<len(q):q[i+j]+=a*b
  p=q
 return p[M*k]
def compound(C,M):
 I=list(itertools.combinations(range(C.rows),M))
 return s.Matrix([[C.extract(i,j).det() for j in I] for i in I])
def norm_at(R,M,T):
 D=len(R)-1
 a=[s.Rational(v,R[-1]) for v in R[:-1]]
 a[M]-=s.Rational(1,T*R[-1])
 C=s.zeros(D)
 for j in range(D-1):C[j+1,j]=1
 for j in range(D):C[j,-1]=-a[j]
 W=compound(C,M); cc=(-1)**(M+1)*R[0]
 return (cc*T*s.eye(W.rows)-W).det(method='domain-ge')
def check(R,M):
 D=len(R)-1;B=comb(D,M);C=(-1)**(M+1)*R[0]
 # interpolate on nonzero points; cross-check two disjoint nodes
 p=s.Poly(s.interpolate([(i,norm_at(R,M,i)) for i in range(1,B+2)],t),t)
 assert p.degree()==B and p.LC()==C**B
 for i in [-1,B+2]:assert p.eval(i)==norm_at(R,M,i)
 val=min(k[0] for k,c in p.terms())
 first=next(j for j in range(1,B+1) if ct(R,M,j))
 assert val==first
 print(M,D-M,'R',R,'first',first,'norm',s.factor(p.as_expr()),flush=True)
rng=random.Random(141)
for M,N in [(1,1),(1,4),(2,2),(2,3),(3,2),(3,3)]:
 D=M+N
 check([1]+[0]*(D-1)+[1],M)
 if (M,N)==(2,2):check([1,1,0,1,-1],M)
 check([2]+[rng.randint(-2,2) for _ in range(D-1)]+[-1],M)

```
