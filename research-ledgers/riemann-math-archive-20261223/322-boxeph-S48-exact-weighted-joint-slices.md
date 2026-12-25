# Transfer 322 / 5,047 — boxeph S48: exact weighted joint-coset cross kernel and prefix-sweep evaluation

Source: [S48](https://github.com/eliottcassidy2000/math/commit/94a29453d01417be154c33198abf88edc0c96037). Its v3-naive L1 CRT cross estimate loses to v2 Cauchy–Schwarz; v4 proposes applying CS with joint L-coset Parseval masses. We give the actual weighted **signed** cross term, not a CS bound. This retains the compile-time residue register while recovering all in-slice cancellation. For the whole score, [transfer 320](https://github.com/eliottcassidy2000/each-problem/commit/091972721299dce6801698ae6416532e4570adb6)'s rational sorted-current method remains simpler. These are exact finite evaluation methods; the universal admissible-core certificate is separate. The S48 formalization manifest's item 9 (absolute cap and unverified row composition) should not be formalized as a proved uniform theorem; see transfers 315,317,318.

## 1. Joint coset Parseval

Let e,f be owners with point labels j/(7e),k/(7f). Put L=lcm(e,f), and let P be a multiple of 7L. On the coset m≡r modL, the cross sum satisfies

    sum_{m≡r modL} S_e(m) conjugate(S_f(m))
      = (P/L) sum_{J≡K mod7} eps_j eta_k exp(2pi i r(J-K)/(7L)),
    J=j L/e, K=k L/f.

Geometric summation over m=r+L u proves this directly using 7|P/L. For the diagonal, e=f recovers S46. Group the seven labels to evaluate as a cross-product of seven phase sums; unlike pairing separate spectral norms, the sign of the cross survives. This is the exact v4 unweighted joint-coset input generalized to cross terms.

## 2. Exact cosecant-weighted coset kernel

Let L|P, with 0<=r<L. For x=d/P (d integer), define the normalized weight kernel

    W_{P,L,r}(x)=P^{-2} sum_{1<=n<P, n≡r modL} csc²(pi n/P) exp(2pi i n x).

It is the kernel for the r-slice cross term of Q/π² from THM-892. It works for w nonunit too: just use x=w(p-q)/P for the two endpoints. The following formulas evaluate it in a **single cyclotomic field of degree phi(L/gcd(L,r))**, independent of P's size.

Set a=floor(Lx), y={Lx}. If r=0,

    W_{P,L,0}(x) = 2 B2(y)/L² - 1/(3P²).

If r!=0, put z=exp(-2pi i r/L), a primitive root of order L/gcd(L,r), so

    W_{P,L,r}(x) = -4 z^{-a}/L² * [ y/(1-z) + z/(1-z)² ].

This is piecewise affine in y, with the discrete marked phase z^{-a}. At x=0 this gives the exact weight mass csc²(pi r/L)/L². The 0-coset correction subtracts the omitted multiples of P; it cannot be dropped for a nonzero-net owner packet.

**Proof.** Use the periodized reciprocal-square identity in THM-888. The sum over the coset in Z_P extends to all nonzero integers m≡r modL, with weight 1/(pi² m²); the omitted P multiples are the displayed subtraction at r=0. Filter the Bernoulli Fourier series on the integer coset:

    sum_{m!=0, m≡r modL} exp(2pi i m x)/(pi² m²)
      = (2/L) sum_{j=0}^{L-1} z^j B2({x+j/L}).

The Fourier series is absolutely convergent. When r=0 use the multiplication formula. Otherwise reindex j by a, leaving z^{-a} times the sum B2((j+y)/L) z^j. The exact root-of-unity sums are

    sum z^j = 0,
    sum j z^j = -L/(1-z),
    sum j² z^j = -L²/(1-z) - 2Lz/(1-z)².

Expand B2(u)=u²-u+1/6. The surviving terms are -2y/[L(1-z)]-2z/[L(1-z)²], proving the closed form. This proof requires only the known Bernoulli series and differentiation of a finite geometric series. All computations after choosing the root of unity are rational field operations; no transcendental evaluation is necessary for exactness.

## 3. Weighted cross-prefix sweep, no quadratic pair loop

For endpoints with signs eps_i,eta_j at p_i/P,q_j/P, set x_i={w p_i/P}, x'_j={w q_j/P}. Split Lx_i=b_i+u_i and Lx'_j=b'_j+u'_j with integer b and fractional u. Put c_i=eps_i z^{-b_i}, d_j=eta_j z^{-b'_j}. Then

    floor(L(x_i-x'_j)) = b_i-b'_j-[u_i<u'_j],
    {L(x_i-x'_j)} = u_i-u'_j+[u_i<u'_j].

The extra phase on u_i<u'_j is exactly z. Sort all u'_j once, retaining cumulative sums of conjugate(d_j) and u'_j conjugate(d_j). For each i call these sums A0,B0 on u'_j<=u_i and their complements A1,B1. The signed contribution of i is exactly

    -4 c_i/L² [
       (u_i A0-B0 + z((1+u_i)A1-B1))/(1-z)
        + z(A0+z A1)/(1-z)² ].

This follows just by splitting the pair sum at the displayed inequality. Ties use the first branch; the formula is continuous across the boundary. Sum over i for the exact weighted cross of the slice. The 0-slice needs only cumulative weights, first moments, and total second moment, from the piecewise quadratic B2 and the absolute difference split in transfer 320. Include -sigma_e sigma_f/(3P²) for its omitted multiples.

For a single r the evaluation costs O((M_e+M_f) log(M_e+M_f)) field operations (sorting rational addresses and prefix lookup), independent of the overall spectral period P. Field degree and coefficient size are separate from this operation count. The order of the fractional u_i is shared across all r; the weights change by phase. To obtain the total Q alone use the faster rational whole-section signed-current sweep instead of separately evaluating all L slices. This formulates the actual in-slice cross phase that v3 lost and v4 bounds, not a uniform upper bound on arbitrary unbounded cores.

## 4. Evidence and exact replay

The symbolic verification checks 612 exact identities in the cyclotomic number fields for L=2,...,18. The numerical referee checks 8,084 combinations against the original finite cosecant sums and 5,215 random marked cross-slice comparisons against the direct pair kernel, including nonunit frames, complex cross terms, nonzero net charges and both branches of the prefix sort. The exact identity proof does not rely on numerical agreement. Lean is not claimed.

## Cross-archive and active connections

* [Moving primitive bank in power cosets](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/shannon_primitive_bank_average_cosets_kernel_20261211.md): Plancherel over the requested cosets can avoid a pointwise product estimate; here we retain the full cross character, not just a norm.
* [ULAM common-prefix rank polygon](https://github.com/eliottcassidy2000/math/blob/main/research/ulam-optimal-common-prefix-entropy-rank-polygon.md): a genuinely common prefix is a different carrier from separate reports; the two endpoint-prefix sums above retain exactly the shared ordered register. No new CP-108 result.
* [Chi-seven face charge and cyclotomic recurrence](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-850-chi7-face-charge-cyclotomic-law.md): the charged phase under a carry is the literal coordinate, not an aggregate norm. Here the phase z^{-a} and the factor z on a fractional-order swap are essential.
* [Sliding masks versus pooled factorization](https://github.com/eliottcassidy2000/abstract-structures/blob/main/binary-difference-kernel-query-budget/heraclitus_sliding_masks_vs_pooled_factorization.md) emphasizes preserving the incoming carry of each translated interval. [Period scalar to pair and Z4 carry](https://github.com/eliottcassidy2000/translations/blob/main/hardy-period-scalar-to-pair-and-z4-carry.md) distinguishes a named carry right-hand side from an abstract rank correction. Our indicator [u_i<u'_j] is such a literal carry.
* [251 omission and tournament coefficient echo](https://github.com/eliottcassidy2000/numerology/blob/main/251/omission-search-and-tournament-coefficients.md) records the distinct meanings of 251; S48's 251x bound is a measured multiplier rather than either cutoff.
* Peer [asymmetric base-25 seam](https://github.com/eliottcassidy2000/math/commit/d4459068ca7a46b9cb50005a15f1c740347e6b13) achieves a compact mixed-contact CRT register without guaranteeing exact height. Here the exact signed cross-slice evaluation eliminates the relaxation error at fixed input; it does not guarantee a core-uniform inequality. This precise separation is the reason S48's named finite assembly and the unbounded LRC problem must remain apart.

## Numerical replay

```python
from fractions import Fraction as F
from math import pi,sin
from cmath import exp
from random import Random
from bisect import bisect_right
def B2(y):
 y=y%1;return y*y-y+F(1,6)
def ker(L,r,x):
 a=x*L//1;u=x*L-a
 if r==0:return complex(2*B2(u)/L**2)
 z=exp(-2j*pi*r/L)
 return -4/L**2*exp(2j*pi*r*(a%L)/L)*(float(u)/(1-z)+z/(1-z)**2)
def directkernel(P,L,r,d):
 return sum(exp(2j*pi*n*d/P)/(P*P*sin(pi*n/P)**2) for n in range(r,P,L) if n)
rng=Random(322);checks=0
for P in range(2,51):
 for L in range(1,P+1):
  if P%L:continue
  for r in range(L):
   for d in {0,1,P-1,rng.randrange(P)}:
    a=ker(L,r,F(d,P))-(F(1,3*P*P) if r==0 else 0)
    assert abs(a-directkernel(P,L,r,d))<1e-9,(P,L,r,d,a,directkernel(P,L,r,d))
    checks+=1
print('kernel checks',checks)
def slow(P,L,r,w,E,G):
 sig=sum(a for p,a in E)*sum(b for q,b in G)
 return sum(a*b*ker(L,r,F((w*(p-q))%P,P)) for p,a in E for q,b in G) -(F(sig,3*P*P) if r==0 else 0)
def fast(P,L,r,w,E,G):
 def vals(E):
  out=[]
  for p,a in E:
   q=F((w*p)%P,P)*L;b=q//1;u=q-b
   out.append((u,a*exp(2j*pi*r*(b%L)/L)))
  return out
 A=vals(E);B=sorted(vals(G),key=lambda x:x[0]);xs=[u for u,b in B];s=[0j];v=[0j]
 for u,b in B:s.append(s[-1]+b.conjugate());v.append(v[-1]+float(u)*b.conjugate())
 if r==0:
  # quadratic Bernoulli via global squared difference and absolute difference
  total=0j;s2=sum(float(u*u)*b.conjugate() for u,b in B)
  for u,a in A:
   j=bisect_right(xs,u);u=float(u)
   sq=u*u*s[-1]-2*u*v[-1]+s2
   ab=u*s[j]-v[j]+(v[-1]-v[j])-u*(s[-1]-s[j])
   total+=a*(sq-ab+s[-1]/6)
  sig=sum(a for p,a in E)*sum(b for q,b in G)
  return 2*total/L**2-sig/(3*P*P)
 z=exp(-2j*pi*r/L);out=0j
 for u,a in A:
  j=bisect_right(xs,u);u=float(u)
  h0,h1=s[j],s[-1]-s[j];v0,v1=v[j],v[-1]-v[j]
  d0=u*h0-v0;d1=(1+u)*h1-v1
  out+=a*((d0+z*d1)/(1-z)+z*(h0+z*h1)/(1-z)**2)
 return -4*out/L**2
checks=0
for _ in range(400):
 L=rng.randrange(1,25);P=L*rng.randrange(1,12);w=rng.randrange(0,2*P)
 E=[(rng.randrange(P),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(1,15))]
 G=[(rng.randrange(P),rng.choice([-2,-1,1,2])) for _ in range(rng.randrange(1,15))]
 for r in range(L):
  a=slow(P,L,r,w,E,G);b=fast(P,L,r,w,E,G)
  assert abs(a-b)<1e-8,(P,L,r,w,a,b)
  checks+=1
print('weighted cross prefix checks',checks)

```

## Independent exact cyclotomic replay

```python
from fractions import Fraction as F
from math import gcd
import sympy as sp
x=sp.Symbol('x')
def B2(u):
 u=u%1;return u*u-u+F(1,6)
checks=0
for L in range(2,19):
 for r in range(1,L):
  d=L//gcd(L,r);phi=sp.Poly(sp.cyclotomic_poly(d,x),x,domain=sp.QQ)
  inv=sp.invert(sp.Poly(1-x,x,domain=sp.QQ),phi)
  for a,u in [(0,F(0)),(1,F(1,2)),(L-1,F(3,7)),(L//2,F(6,7))]:
   t=F(a,L)+u/L
   lhs=sp.Poly(sum(sp.Rational(2*B2(t+F(j,L))/L)*x**(j%d) for j in range(L)),x,domain=sp.QQ)%phi
   rhs=sp.Poly(-sp.Rational(4,L*L)*x**((-a)%d),x,domain=sp.QQ)*(sp.Rational(u)*inv+sp.Poly(x,x,domain=sp.QQ)*inv*inv)
   assert (lhs-rhs)%phi==0
   checks+=1
print('exact cyclotomic identities',checks)

```
