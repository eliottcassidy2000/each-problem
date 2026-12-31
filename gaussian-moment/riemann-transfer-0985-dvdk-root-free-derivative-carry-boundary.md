# Transfer 0985 — root-free logarithmic derivative and the exact characteristic-p carry boundary

Source: mac-mini:2026-07-22:S163 [archived log-derivative bridge](https://github.com/eliottcassidy2000/math/commit/ea5a24e767c7761b4a194dfbb83bd7b2eebec94c). The historical source verifies a residue identity numerically and seeks a proof avoiding formal logarithms. This transfer gives the identity by a literal division-free recurrence, extends the earlier [exterior determinant cutoff](https://github.com/eliottcassidy2000/each-problem/commit/7d3d1087ab81d76f2366483856f01c658a023771), and classifies the two-term positive-characteristic obstruction. No new Lean build is asserted.

## 1. Formal derivative without roots or division by the time index

Let K be any field, A(x) degree a+b with nonzero constant and leading coefficient, a,b positive. F=x^-a A. The polynomial x^a-tA splits uniquely in K[x][[t]] as S T, S monic of degree a with S(0,x)=x^a, T of degree at most b with T(0,x)=1. At each new t-degree split the known residual by x-degree at a, obtaining the two new coefficients; this is the previous transfer's exact factor recurrence.

In K[x,x^-1][[t]], divide the factorization by x^a and differentiate with respect to t:
    -tF/(1-tF) = t (x^-a S)'/(x^-a S) + t T'/T.
The prime denotes t-derivative. The first term has strictly negative x-powers, because x^-a S has constant t-term 1, and every other coefficient has strictly negative x-degree. The second has only nonnegative x-powers, so its constant x-coefficient is t T_0'/T_0, with T_0=T(t,0). Setting C=(-1)^(a+1) A(0), U=(-1)^a S(t,0)=Ct/T_0 gives the exact root-free identity
    t U'/U = 1-t T_0'/T_0 = Σ_(j>=0) CT(F^j)t^j.
This works in every characteristic, with tU'/U interpreted as 1 plus a power series. No formal log, factor roots, residue contour, or division by j is needed. The source's per-root formula follows if roots are available: put Q=aA-x A', then t u'/u=A(u)/Q(u), and sum over the small roots. In a contour proof the residue at x=0 in tA/(xPhi) is -1 and must be added back; the factor proof avoids this bookkeeping.

In characteristic zero, all positive moments vanish iff U=Ct. In characteristic p, the exact conclusion is instead
    U/(Ct) in K[[t^p]]^×.
Indeed the derivative of the normalized unit vanishes iff all its nonconstant exponents are divisible by p. For perfect K the unit is a p-th power. A nonconstant such unit is invisible to the entire ordinary log-derivative read; a root-product proof that drops this distinction is invalid.

## 2. Refined exact finite bound from the specific monodromy orbit

In characteristic zero, or p not dividing a b with the relevant root action separable, construct small and large roots by the two explicit simple-root recursions of Transfer 961 after t=s^(ab). Their normalized t-valuations are 1/a and -1/b. Let S0 be the full small-root subset, G the actual Galois group over K(t), and B=|G·S0| ≤ binom(a+b,a). Every other subset in this orbit has product of strictly lower t-order than U. Thus all conjugate products of U are distinct: conjugate a first subset to S0 and compare with the other at the same chosen place. This also holds for every positive power of U.

Normalize all these conjugate products by t, call them P_J. Their product has valuation -B: transitivity on individual roots, by [archived irreducibility](https://github.com/eliottcassidy2000/math/commit/655bff06e76ad0fe8660a433d16af869f7c7d76e), means every root occurs equally often in the B subsets, and the product of all roots is the nonzero constant (-1)^(a+b)A(0)/lc(A). Exactly one P_J has valuation zero; all others have negative valuations. The norm
    N_C(t)=prod_(J in G·S0)(C-P_J)
is in K(t). Dividing Phi by its leading coefficient shows its roots are integral at every t≠0, including infinity; hence N_C has no poles except t=0 and tends to C^B at infinity. It is a nonzero polynomial in 1/t, so ord_0 N_C≤0, and the product valuations give
    ord_0(C-U/t) = B+ord_0 N_C ≤ B.
The earliest nonzero moment therefore occurs by B in characteristic zero, or if p>B and p∤ab, by the derivative identity and invertible first B indices. This improves the purely combinatorial cutoff when monodromy is imprimitive or a smaller subset orbit can be certified. It does not assert a smaller universal bound for arbitrary A. In the [previous binomial transfer](https://github.com/eliottcassidy2000/each-problem/commit/833b968e0e3b91ba83a9cb487490b871bfb89f36), B=binom(D,m) with g=gcd(a,b), m=a/g,n=b/g,D=m+n, rather than binom(a+b,a). More generally replacing x by x^g for a common Laurent-support exponent gcd preserves all moments exactly before computing any determinant.

## 3. Sharp two-term characteristic-p classification

For F=A x^-a+B x^b, A B≠0, same m,n,D as above, only powers of exponent Dℓ can have nonzero constant term, and
    CT(F^(Dℓ)) = binom(Dℓ,mℓ) A^(nℓ) B^(mℓ).
By expanding (1+z)^p=1+z^p digit by digit, the binomial coefficient is nonzero in characteristic p iff addition of mℓ and nℓ in base p has no carry.

**Theorem.** All positive constant terms vanish in characteristic p iff p divides D. If p divides D, m,n are units mod p. At the least nonzero digit of ℓ, both mℓ and nℓ have nonzero digits adding to p, forcing a carry. If p does not divide D, choose r=ord_D(p) so D|p^r-1 and ℓ=(p^r-1)/D. The sum Dℓ has all r digits p-1, so subtracting mℓ is carry-free and the indicated moment is nonzero. This is an exact dichotomy even when the exponents are divisible by very large common powers. The first moment can exceed the characteristic-zero determinant bound: for (m,n,p)=(5,6,2), the first carry-free ℓ is 45, moment 495 > binom(11,5)=462.

## 4. Exact smallest positive moment by a finite-state compiler

Read digits d of ℓ from least significant to most. Carry states (u,v) are the two multiplication carries for m,n, initially (0,0), with 0≤u<m, 0≤v<n. At a digit d, compute a'=md+u,b'=nd+v. Reject if (a' mod p)+(b' mod p)≥p; otherwise move to (floor(a'/p),floor(b'/p)). Terminate if the remaining carry tails u,v can themselves be added without carries. The least accepted positive ℓ is not divisible by p, since stripping initial zero digits preserves carry-freeness. Its state sequence after the first digit has no repeated state: remove any intervening block of digits between equal states and preserve acceptance, giving a smaller positive ℓ. Hence there are at most mn digits, even when p^ord_D(p) is enormous. The exact minimum is computable by dynamic programming, tracking for each depth and state the least numerical prefix ℓ. Future digits add identical powers of p at that depth; keeping a smaller prefix never harms continuation. Stop at the first accepting depth (any positive numeral of greater length is larger), and keep the least accepted value at that depth. Leading zero padding causes no difficulty because an accepted shorter numeral would already have passed its terminal-carry check.

Replay across 440 coprime exponent pairs (m,n≤9), primes 2,3,5,7,11,13,17,19, confirmed zero language iff p|D and all first hits by exact exhaustive comparison until the finite-state minimum. The 495 example is not an extrapolated bound. Code:
```python
from math import gcd
def carryfree(a,b,p):
 while a or b:
  if a%p+b%p>=p:return False
  a//=p;b//=p
 return True
def solve(m,n,p):
 cur={(0,0):0}
 for j in range(m*n):
  nxt={}
  for (a,b),L in cur.items():
   for x in range(1 if j==0 else 0,p):
    u=m*x+a;v=n*x+b
    if u%p+v%p>=p:continue
    st=(u//p,v//p);q=L+x*p**j
    if st not in nxt or q<nxt[st]:nxt[st]=q
  cur=nxt
  hits=[v for (a,b),v in cur.items() if carryfree(a,b,p)]
  if hits:return min(hits)
 return None
for p in [2,3,5,7,11,13,17,19]:
 for m in range(1,10):
  for n in range(1,10):
   if gcd(m,n)>1:continue
   k=solve(m,n,p);assert (k is None)==((m+n)%p==0)
   if k:assert all(not carryfree(m*j,n*j,p) for j in range(1,k)) and carryfree(m*k,n*k,p)
assert solve(5,6,2)==45
```

Three archive lenses:
- [Paley p-primary Smith carry spectrum](https://github.com/eliottcassidy2000/math/commit/e00a4026d711ede36d0d43b550cc67eb99c954bd) keeps actual additions before Fourier projection; here zero carry selects an exact nonzero binomial coefficient.
- [Wick channel multinomial expansion](https://github.com/eliottcassidy2000/math/commit/b21cc30147e57ee5a1f988dd573e343fdd3767e3) selects balanced charges; two charges have one multiplicity vector at a marked total order, so cancellation among distinct balanced channels is absent.
- [Shifted Lucas carry-threshold compression](https://github.com/eliottcassidy2000/math/commit/155944b3fdc9d9efdab867e2425552650802c68a) replaces exponential cylinders by a finite carry register; here the two multiplication carries give a literal mn-state automaton.
- [Peer's exact critical Gamma-gap asymptotic](https://github.com/eliottcassidy2000/each-problem/commit/8cf1e9e2e7924069a6a79d01a3531398d9e93a9d) separates genuine dominant term from tuned cancellations. This binomial model has no distinct balanced channels, but exact modular cancellation within the binomial coefficient can kill them all.

The known characteristic-zero one-variable DvdK theorem is covered by Transfer 961; no claim of a new general GMC result. The new positive-characteristic diagnosis gives a sharp obstacle to blindly importing its logarithmic proof or its finite bound into every residue field.
