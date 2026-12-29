# Radial factorial moments: a local prime-power unit-index theorem and degree-only rational cutoff

Math archive transfer 893 (mac-mini S145 / THM-1665, [source](https://github.com/eliottcassidy2000/math/commit/2472660ac7fe9e6dce3d37b810872b832c15dea0)). The Gevrey bound |L(P^m)|≤ e C0^m(Dm)! is correct, but a coefficient bound alone does not prove a uniform analytic continuation/remainder sector, and the archived sector-angle conversion requires care: passing to tau=t^(1/D) divides opening on the lifted t-plane by D. There is no need for a Watson uniqueness or Liouville claim to establish radial nonvanishing. The one-variable factorial conjecture was already proved in [van den Essen–Wright–Zhao, On the Image Conjecture, Proposition 4.7 and Theorem 4.9](https://arxiv.org/pdf/1008.3962). The following is an exact local refinement of that prime method, and complements our recent [Gaussian lower-face clock](https://github.com/eliottcassidy2000/each-problem/commit/4773a2bca1417fd2ce7e44f2970dc069c1647e3a).

## 1. The unit-index law (all degrees, all depths, ramified fields)

Let K be a finite extension of Q_p with valuation v(p)=1, ramification index e, local integers O and maximal ideal m. Let P(X)=sum a_j X^j∈O[X] be primitive (some coefficient is a unit). Put r=min{j:v(a_j)=0}. No bound on the degrees of terms above r is required.

**Theorem.** If er≤p−1, then for every k≥1, M=p^k,
```
L(P^M)/(rM)! ≡ a_r^M (mod m),
v(L(P^M)) = r*(p^k−1)/(p−1).
```
The factorial linear functional is L(X^j)=j!. The congruence uses the actual residue field in arbitrary ramification, not the prime field. In particular all these moments are nonzero. If P was not primitive, scaling by any common local uniformizer power makes it primitive, and the valuation of its unscaled moment shifts by M times the common valuation.

## 2. Proof by pricing the downward borrow

In a multinomial term write n_j for the multiplicities, sum M, N=sum j n_j, l=sum_{j<r} n_j. All low-index coefficients are in the maximal ideal, so the coefficient product costs at least l/e. The term entirely at r has factorial valuation V=v_p((rM)!) and unit coefficient. Every other pure term is more expensive: for j>r its factorial interval includes at least one multiple of p, since M=p^k; for j<r the factorial loss is (r−j)(p^k−1)/(p−1)≤(p^k−1)/e, whereas its coefficient costs at least p^k/e. This also covers r=0.

For a mixed term let t=min v_p(n_j) over positive counts; t<k. The multinomial valuation is at least k−t, from n_j times the multinomial coefficient being M times a smaller integral multinomial. If N≥rM, that gain alone suffices. Otherwise put delta=rM−N>0. Since all indices are nonnegative, delta≤r l; delta is divisible by p^t. As r≤p−1, we have rM<p^(k+1). The valuation lost by replacing (rM)! with N! is exactly
```
sum_{i=1}^k ceil(delta/p^i).
```
The first t terms are integral with no rounding loss; the remaining k−t terms each round upward by strictly less than one. Thus the loss is strictly less than
```
delta/(p−1)+(k−t) ≤ l/e+(k−t).
```
The same two quantities are lower bounds on coefficient and multinomial valuations. Therefore every mixed term is strictly above V. In the discrete local valuation a positive gap is at least 1/e, and summing the remaining terms cannot cancel the unique valuation-V term. Dividing by (rM)! gives the congruence. Since r<p, Legendre's formula gives V=r(p^k−1)/(p−1). ∎

The threshold is sharp for this **unit-index valuation formula**: at e=1 take P=X^p+p. For M=p, the all-constant term has valuation p, while pure X^p has factorial valuation p+1. A mixed term with j occurrences of X^p has factorial valuation j, coefficient valuation p−j, and multinomial valuation 1; hence valuation p+1. The moment has valuation p, not p+1. This is not a vanishing example.

## 3. Consequences for rational and algebraic radial nullcones

* For a nonzero rational P of degree D, rescale to primitive integral coefficients. Every rational prime p>D satisfies r≤D≤p−1. Hence **every p-th moment is nonzero for p>D**, with all the higher p-power moments nonzero as well. In particular the first nonzero moment occurs no later than the smallest prime strictly exceeding D (≤2D for D≥2 by Bertrand, p=2 for D=1). This has no coefficient-height dependence. It is not the conjectured sharp D+1 cutoff over C.
* Over a fixed number field F of degree h, at any prime above a rational p>hD, scale locally to primitive coefficients; e≤h and er≤hD<p. Again the moment at every such p^k is nonzero. The degree of the *coefficient field* matters for the uniform bound; it cannot simply be omitted for arbitrary complex coefficients.
* The case r=0 works at all primes including ramified primes. In particular for a rational primitive P, if either the constant coefficient is odd or the first unit is at degree one, all 2^k moments are nonzero. This is a genuine persistent local clock even if P's total degree is enormous. It also explains why the scalar scaling gauge should be applied before reading valuations.
* For arbitrary complex P, all-moment vanishing implies an algebraic example with the same support by the finite variable Nullstellensatz (adjoin an inverse to the product of nonzero coefficients); the degree-dependent field bound suffices to rule it out. This is the same logical scope as the classical one-variable factorial theorem, not a finite uniform cutoff over C.

Three archive lenses: [S140 truncated exponential/derangement](https://github.com/eliottcassidy2000/math/commit/c3c33bd463f3d642c2a0257fbc02d85af27907aa) is the degree-one example of a nonvanishing clock; [S146 radial jump argument](https://github.com/eliottcassidy2000/math/commit/07a1c40f0169234a97903675e691e020a08da728) separates the real locus but the p-adic theorem covers general algebraic coefficients; [Klein S383 EMP floor](https://github.com/eliottcassidy2000/math/commit/9571e215c710284f31a63e6b9270fccf76b8da3b) aspires to the sharper complex degree-only cutoff, which this result does not establish. The peer's [named congruence carry budget](https://github.com/eliottcassidy2000/each-problem/commit/be242c6a5486d2272ba0f976293f2c919097d0ab) prices actual residue-specific carry rather than an average; correspondingly the proof here balances the cost of an omitted low term against exact factorial rounding.

## Exact replay

350 rational integral and 350 ramified integer-ring examples (coefficients in Z[sqrt(p)] with valuation of sqrt(p) equal to 1/2) agree with the congruence, including small primes and degrees above the characteristic. No floating arithmetic or numerical asymptotics used. Classical one-variable nonvanishing is credited to the cited 2011 source; the local valuation, ramification condition and all-depth rational cutoff are the scoped extensions, submitted for independent audit.

```python
from math import factorial
from random import Random
rng=Random(145)
def vp(n,p):
 if n==0:return 10**9
 e=0
 while n%p==0:n//=p;e+=1
 return e
def factv(n,p):
 v=0
 while n:n//=p;v+=n
 return v
def mul(A,B,p):
 C=[(0,0) for _ in range(len(A)+len(B)-1)]
 for i,(a,b) in enumerate(A):
  for j,(c,d) in enumerate(B):
   x,y=C[i+j]
   C[i+j]=(x+a*c+p*b*d,y+a*d+b*c)
 return C
def power(A,m,p):
 C=[(1,0)]
 while m:
  if m&1:C=mul(C,A,p)
  m//=2
  if m:A=mul(A,A,p)
 return C
def val2(a,p):return min(2*vp(a[0],p),2*vp(a[1],p)+1)
counts=[0,0]
for p in [2,3,5,7]:
 for ram in [False,True]:
  for k in range(1,4 if p<=3 else 3):
   for _ in range(35):
    D=rng.randrange(1,10); e=2 if ram else 1
    r=rng.randrange(min(D,(p-1)//e)+1)
    P=[(rng.randint(-3,3),rng.randint(-2,2) if ram else 0) for _ in range(D+1)]
    for j in range(r):
     # multiply prior coefficients by local uniformizer (sqrt p or p)
     a,b=P[j];P[j]=(p*b,a) if ram else (p*a,0)
    P[r]=(rng.choice([1,-1]),P[r][1])
    m=p**k; F=power(P,m,p)
    A=sum(a*factorial(i) for i,(a,b) in enumerate(F));B=sum(b*factorial(i) for i,(a,b) in enumerate(F))
    assert val2((A,B),p)==2*factv(r*m,p),(p,ram,k,r,D)
    v=factorial(r*m)
    # congruence to pure least-unit monomial in the residue field
    assert A%v==0 and B%v==0 or val2((A,B),p)>=2*factv(r*m,p)
    C=power([P[r]],m,p)[0]
    assert (A-v*C[0])%p**(factv(r*m,p)+1)==0 and (B-v*C[1])%p**factv(r*m,p)==0
    counts[ram]+=1
print(counts,'integer and ramified exact valuation checks')

```
