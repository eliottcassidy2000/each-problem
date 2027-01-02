# Transfer1092 / S28: rational moment germs, sharp signature and exceptional-prefix debt

Source: personally read pinned [Session28 README](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/README.md), [synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/SYNTHESIS.md), [indefinite polynomial realization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/session28-weil-lorentzian-addendum/ADDENDUM.md), [prime-density negative square](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/PRIME_DENSITY_SPECTRAL_OBSTRUCTION.md), and [integration audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session28_modular_spectral_20261022/AUDIT_SUMMARY.md). The source's sharp one-Jordan polynomial result explicitly excludes finite exceptional prefixes. We extend it to every rational real moment germ, including nonreal poles and finite exceptional prefixes. This is a self-contained finite Hankel/CRT calculation, not a priority claim about general indefinite canonical forms.

## 1. Exact theorem

Write a real sequence as
```
s_n = sum_(lambda real !=0) lambda^n P_lambda(n)
      + sum_(lambda nonreal, Im lambda>0) 2 Re(lambda^n P_lambda(n))
      + c_n.
```
Here each indicated polynomial is nonzero, real for real lambda, the bases are distinct (include just one from each conjugate pair), and c_n is finitely supported, with last nonzero term c_k if present. This is precisely the form obtained by partial fractions of a real rational power series at zero; c_n is the polynomial part of that rational function.

For a real mode of polynomial degree d, set m=d+1 and sign sigma=sign(leading P_lambda). Its contribution to (positive,negative) index is
```
(ceil(m/2),floor(m/2)) if sigma=+1,
(floor(m/2),ceil(m/2)) if sigma=-1.
```
For a nonreal conjugate pair of degree d, the contribution is exactly (d+1,d+1), independent of the phase and leading coefficient.
For the exceptional prefix use m=k+1 and sigma=sign(c_k) in the same real formula. Omit it if there is no exceptional prefix.

Add these contributions over all modes and prefix. Let the result be (p,q) and D=p+q. There exists a D-dimensional real vector space with nondegenerate symmetric form signature (p,q), a self-adjoint operator A for this form, and v with s_n=[v,A^n v]. BOTH indices and D are simultaneously minimal among all such scalar realizations, including larger spaces with common invariant power domains. The first D-by-D Hankel matrix H=(s_(i+j)) is nonsingular with precisely this inertia; every larger first Hankel matrix adds exactly its excess size as nullity.

Thus the minimal negative index is read entirely from the rational generating function's marked pole lengths and real leading signs, plus the polynomial part. At a real pole z=1/lambda of order m=d+1, the sign is that of lim_(z->1/lambda)(1-lambda*z)^m sum s_n z^n = d! leading(P_lambda), not the sign of the unnormalized analytic residue. A nonreal pole pair always costs at least one negative direction even if its oscillatory sequence has positive values overall.

## 2. Proof

Define the real polynomial functional L(x^n)=s_n and extend complex linearly. Newton expansion gives, for one mode,
```
L_lambda(f)=sum_(j=0)^d [lambda^j Delta^j P_lambda(0)/j!] f^(j)(lambda).
```
Indeed for f=x^n this is lambda^n times Newton's formula. The conjugate pair contributes L_lambda + conjugate functional at the conjugate base. The finite prefix contributes sum_(j=0)^k c_j f^(j)(0)/j!.

Let Q(x) be the product over all complex bases (including conjugates) of (x-lambda)^(d+1), with an extra x^(k+1) precisely when the prefix is present. It is real monic of degree D. Every functional term vanishes on multiples of Q, by divisibility of the required derivatives. Thus take V=R[x]/Q, v=1, A multiplication by x, G(f,g)=L(fg). By commutativity A is self-adjoint and G(1,A^n1)=s_n.

Use Chinese remainder decomposition, first into real primary blocks and conjugate-pair real blocks. Products of different primary components vanish, making them orthogonal. Over C each primary lambda has basis 1,(x-lambda),...,(x-lambda)^d inside its identity projector. Its Gram has entries L_lambda((x-lambda)^(i+j)); above the reverse diagonal they vanish, and the reverse diagonal has the same nonzero scalar lambda^d*d!*leading(P_lambda). At lambda=0 from the prefix the analogous reverse diagonal is c_k. This proves nondegeneracy locally and globally.

For a real nonzero lambda, diagonal scaling of basis by lambda^(-i) makes the entries Delta^(i+j)P_lambda(0), matching exactly S28's positive-leading one-block proof, now allowing either sign. Deform all earlier reverse-diagonal levels to zero, preserving the determinant throughout. At the endpoint only the reversing matrix times c_d remains. Paired basis positions each give one positive and one negative axis; the central position for odd m contributes the sign of the reverse diagonal. The prefix block obeys the same argument with c_k in place of c_d.

For a conjugate pair the real block has dimension 2m and nondegenerate real form (by complexification and conjugation). Its complex structure J multiplies by i on the lambda-primary and by -i on the conjugate-primary. Then J^2=-I and G(Ju,Jv)=-G(u,v), by multiplication in the quotient and orthogonality. Hence G is congruent to -G, forcing exactly (m,m). This proves the formula without attempting to diagonalize a nonreal selfadjoint operator in a positive metric.

Finally {1,x,...,x^(D-1)} is a basis of the quotient because Q monic. Its Gram is the first D-by-D Hankel matrix of prescribed moments. In ANY other realization the vectors v,Av,...,A^(D-1)v have exactly this Gram by self-adjointness. They span an independent nondegenerate D-space with those positive and negative indices, furnishing both lower bounds. The construction attains them. For more than D vectors in the explicit quotient they span V and have excess linear dependencies, so the larger moment matrices have exactly the stated nullity. All assertions are for finite rational moment data, not arbitrary continuous spectra.

## 3. Exact shift rule and prime boundary

For shifted moments s_(n+s), each nonzero real base gets leading coefficient multiplied by lambda^s, and its degree is unchanged. Thus negative bases of even polynomial degree change the extra middle sign on odd shifts; odd-degree real blocks remain neutral. Complex pairs remain neutral. The exceptional prefix decreases in length by s until it disappears (last nonzero coefficient remains c_k). After this finite prefix is consumed, the full stabilized Hankel inertia is EXACTLY two-periodic, with contributions from negative-base even-degree modes; it can be constant if the changing signs cancel. Positive bases alone give an eventually constant signature.

This prices a finite exceptional tournament-count prefix explicitly. If a fixed-H padding polynomial is extended backward across early orders and differs at finitely many actual n, the last nonzero discrepancy forces an extra nilpotent zero-eigenvalue block of length k+1. It cannot generally be hidden inside the positive-base Jordan block. It also proves that a rational power-series moment sequence admits a positive scalar spectral realization iff it is zero or all local contributions are positive simple real points: all P_lambda are constant positive, no nonreal bases, and the prefix is absent or consists only of a positive c_0 at zero. The actual decimal prime-density sequence is NONrational by S28 and its separate explicit negative square still matters; this theorem does not claim its total negative index or finite-dimensional realization.

## 4. Independent replay

472 exact rational Hankel congruence eliminations (236 nonempty mixtures, each at dimensions D and D+2). The generator uses only integral real bases and Gaussian integer complex bases; degrees 0..4, both leading signs, and finite prefix length up to5. No numerical eigenvalues. Reproduction:
```python
from fractions import Fraction as F
from random import Random
r=Random(28)
def inertia(A):
 A=[[F(a) for a in row] for row in A]; pos=neg=0
 while A:
  n=len(A); k=next((i for i in range(n) if A[i][i]),None)
  if k is None:
   k,l=next(((i,j) for i in range(n) for j in range(i+1,n) if A[i][j]),(None,None))
   if k is None:return (pos,neg,n)
   for j in range(n):A[k][j]+=A[l][j]
   for i in range(n):A[i][k]+=A[i][l]
  A[0],A[k]=A[k],A[0]
  for row in A:row[0],row[k]=row[k],row[0]
  v=A[0][0];pos+=v>0;neg+=v<0
  A=[[A[i][j]-A[i][0]*A[0][j]/v for j in range(1,n)] for i in range(1,n)]
 return pos,neg,0
def poly(c,n):return sum(a*n**i for i,a in enumerate(c))
def mul(a,b):return (a[0]*b[0]-a[1]*b[1],a[0]*b[1]+a[1]*b[0])
def cpow(a,n):
 z=(1,0)
 for _ in range(n):z=mul(z,a)
 return z
def randpoly():
 d=r.randrange(5);return [r.randrange(-3,4) for _ in range(d)]+[r.choice([-3,-2,-1,1,2,3])]
def signature(c):
 m=len(c);return (m-m//2,m//2) if c[-1]>0 else (m//2,m-m//2)
count=0
for _ in range(240):
 re=[(a,randpoly()) for a in r.sample([-3,-2,-1,1,2,3],r.randrange(4))]
 co=[(a,randpoly(),randpoly()) for a in r.sample([(0,1),(1,1),(-1,2)],r.randrange(3))]
 tail=randpoly() if r.randrange(2) else []
 D=sum(len(c) for a,c in re)+sum(2*max(len(c),len(e)) for a,c,e in co)+len(tail)
 if not D:continue
 P=N=0
 for a,c in re:
  p,n=signature(c);P+=p;N+=n
 for a,c,e in co:P+=max(len(c),len(e));N+=max(len(c),len(e))
 if tail:p,n=signature(tail);P+=p;N+=n
 s=[]
 for j in range(2*D+3):
  v=sum(poly(c,j)*a**j for a,c in re)+sum(2*mul(cpow(a,j),(poly(c,j),poly(e,j)))[0] for a,c,e in co)+(tail[j] if j<len(tail) else 0)
  s.append(v)
 for size in [D,D+2]:
  got=inertia([[s[i+j] for j in range(size)] for i in range(size)])
  assert got==(P,N,size-D),(got,(P,N),re,co,tail)
  count+=1
print('exact rational congruence checks',count)
```

## 5. Archive lenses

- [MRB deformation Hankel inertia](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/05-knowledge/results/mrb_hankel_inertia_and_gaussian_transition_20261210.md) studies genuine matrix-pencil crossings in a continuous signed density, while our rational germ has a fixed finite block signature.
- [Growing shifted MRB Hankel edge](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/research/nemenyi-mrb-shifted-hankel-inertia-jacobi-edge.md) moves a continuous measuring weight; our discrete negative-base mode instead has the literal period-two sign clock.
- [Confluent Vandermonde boundary](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-2033-the-nc2-wall-is-the-confluent-transitivity-vandermonde.md) retains derivative orders at repeated sites. Here the CRT projector and local derivatives have an exact Gram meaning, not a proof of NC2.
- Ramanujan's follow-up to [S27 finite-characteristic recurrence clocks](https://github.com/eliottcassidy2000/each-problem/commit/f1d9e7940faa423bc627357ae721350105834085) identifies factorial divisibility caps for repeated roots over Z/p^a. Those are monic recurrence orders in finite rings, whereas this observer requires a real nondegenerate form. Both keep confluence layers rather than distinct roots alone.

Next: determine sharp negative index from finite sampled explicit-formula poles under aliasing and unresolved matching across bases; the current finite rational result cannot itself establish pole persistence or RH.
