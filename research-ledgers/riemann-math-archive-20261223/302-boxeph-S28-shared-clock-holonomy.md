# Transfer 302/5047 — shared unit-clock rank, covariance and sign holonomy

Source: [boxeph S28 close-out](https://github.com/eliottcassidy2000/math/commit/6df23f9a7d159e37584e88f7fde889fa45f4d692), manifest index 3866. Its intersubjective-object reflection asks for the invariant mean and then the joint frame law. The next archived [THM-892](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md) already proves the mean; do not claim rediscovery as new. Here we prove the exact covariance rank, all fixed-order products via shared CRT clocks, information in the pair read, and a three-way sign obstruction. Also audit the earlier G1 threshold.

## 1. Reduction to a unit-clock kernel

Write B_q(a)=B₂({a/q}), where B₂(x)=x²-x+1/6, q>=1 and U_q=(Z/q)^× (U_1={0}). For the signed endpoint list, difference x_i-x_j=a/q in lowest terms, Q(w)/π²=2Σ_ij ε_i ε_j B_q(aw), including q=1. This follows from the exact endpoint Bernoulli form, since the full jump mass is zero; not from the finite per-owner triangle envelope. The signed difference histogram is obtained by aggregating identical (q, ±a) labels.

Uniform w in U_P reduces uniformly to U_q for q|P. For q>=1, mean m(q)=Π_{p|q}(-p)/(6q²). Indeed Möbius inversion on primitive residues and Bernoulli multiplication sum give Σ_{u∈U_q} B_q(u)=Π_{p|q}(1-p)/(6q), then divide by φ(q). This is the direct difference-side version of the older THM-892 mean; in particular it leaves open the uniform O(M) estimate.

## 2. Exact conditional expectation on a shared divisor

For g|q and v∈U_g define

F_{q,g}(u,v) = (g φ(g)/(q φ(q))) Σ_{d|rad(q), gcd(d,g)=1} μ(d)d B_g(u·d⁻¹·v).

Here u is a unit modulo q (the right side depends only on u mod g). Then F is exactly E[B_q(uW) | W mod g=v]. Proof: lifts in U_q must avoid primes dividing q but not g, so inclusion-exclusion removes those primes. For a lift divisible by d, write W=d b with b≡d⁻¹v mod g. Bernoulli multiplication along this progression of q/(dg) terms gives (dg/q) B_g(u d⁻¹v), because multiplication by u permutes the progression. Divide the result by the fiber size φ(q)/φ(g). In q=1 or g=1 use the unique unit residue and B_1(0)=1/6. This formula uses rational arithmetic only.

For two clocks q,r take g=gcd(q,r). Their units are independent conditional on their common residue v mod g, by CRT. Consequently the exact covariance is

C_{q,r}(u,z) = (1/φ(g)) Σ_{v∈U_g} F_{q,g}(u,v)F_{r,g}(z,v) − m(q)m(r).

Summing with signed difference histogram weights gives Var(Q)/π⁴ exactly, without iterating over the full U_P. Note that the shared residue (not the separate unit marginals) is essential.

## 3. The rank of the covariance bank

The covariance matrix indexed by all unit translations u∈U_q and z∈U_r has rank exactly |U_g/{±1}|−1. In particular it is identically zero iff g is 1,2,3,4,6. This is a sharp dimension bound for arbitrary linear combinations of these centered pair reads; individual entries can have either sign or vanish.

Proof: both translation families are lifted from U_g. On this abelian group, the matrices of translates diagonalize by characters. For an even character χ on U_g, the Fourier coefficient of F_{q,g}(1,·) is that of B_g multiplied by a nonzero scalar (g φ(g)/(q φ(q))) Π_{p|q,p∤g}(1-p conjugate(χ(p))). It is nonzero for every even χ: to prove this for B_g, let f be the conductor and apply the same conditional formula from g to f; each factor is nonzero since p>1. For primitive even χ of conductor f>1, the absolutely convergent B₂ Fourier series and the standard primitive Gauss sum identity give coefficient τ(conjugate χ) L(2,χ)/(π² φ(f)), nonzero since the Gauss sum has modulus √f and the Euler product of L at 2 converges to a nonzero value. For f=1 the primitive coefficient is 1/6. Odd characters vanish by B₂(1-x)=B₂(x). Removing means kills exactly the trivial character. The cross-correlation multiplies two nonzero coefficients at each remaining even character, so the rank is exactly the number of those characters, unaffected by repeating rows/columns in the larger U_q,U_r banks. This proves minimality of the centered common linear read. It is not a statement about the rank of all tournament Hamilton observables.

Stronger distributional statement: B_q(uW) uniquely identifies [W]_q in U_q/{±1}, since B₂ strictly decreases on [0,1/2] and is reflected on the other half. For two clocks the quotient pair is uniform on the fiber product over U_g/{±1}; every compatible pair has the same lift count, from generalized CRT and the global sign action. Thus mutual information is exactly log |U_g/{±1}|, and conditional on this quotient the pair is independent. The exactly independent moduli pairs are precisely those with g∈{1,2,3,4,6}. Unlike covariance, this statement is for the actual single Bernoulli values, not their signed aggregate.

## 4. All fixed-order products, and why pairwise gluing misses a bit

For q_1,...,q_k put H=lcm_i gcd(q_i,lcm_{j≠i} q_j), h_i=gcd(q_i,H). At each prime H has the second-largest exponent (ties included). Conditional on the unit mod H, each unshared residual prime-power extension belongs to one clock only, so all clocks are independent. Hence

E Π_i B_{q_i}(u_i W) = (1/φ(H)) Σ_{v∈U_H} Π_i F_{q_i,h_i}(u_i,v mod h_i).

This includes repeated q_i, singular 1, and gives all polynomial moments of Q via the signed histogram. It need not be polynomial-time in k or H but removes unique prime-power exponents from the common scan. The k=2 second-largest register is literally gcd(q,r).

There is a separate, exact orientation obstruction for the **joint support** of the quotient clocks. Suppose given local representatives a_i up to sign. On each pair require a_i≡±a_j mod gcd(q_i,q_j); otherwise no lift. When gcd>2 the sign is unique (unit implies 2a_i≠0), so label the edge by that sign. The data lift iff this signed graph is balanced: the product around every cycle is +1. Necessity from a global W; sufficiency by picking one orientation per connected component and propagating around paths, then applying generalized CRT to the oriented residues. If q_i=1 or 2 omit the trivial sign vertex. If c components remain, every compatible quotient tuple has exactly 2^c lifts in U_P (P=lcm q_i>2); disjoint signs give distinct oriented residues, and CRT gives a unique unit for each. Thus actual support count is φ(P)/2^c and all tuples are uniform. This is the signed analogue of the old rooted overlap bank: pairwise comparison sees a local quotient, not necessarily its oriented lift.

Small cycle witness: q=(15,35,21), shared gcds (5,7,3). Quotient local sizes (4,12,6). There are 48 tuples whose every pair is compatible but only 24 physical triples (φ(105)/2=24); exactly one bit lost. Representatives (1,1,8) give +,+,− around the cycle (8 mod7=1, mod3=−1) and cannot lift. The pair with gcd3 is independent by the previous theorem, yet this trivial quotient can carry a nontrivial edge sign in the triple. This is an explicit higher-order joint obstruction, not a probabilistic dependence assumption. General graphs with independent shared prime channels can support several signed cycle checks; the balanced graph condition is exact even when some checks are redundant.

## 5. Source constant audit

The S28 ledger uses C_ell=Σ_{ell>=1}|sin(πell/7)|/ell²=0.928451... in the expression 7·0.8287 C_ell/(2π²)=0.27285. But [THM-727](https://github.com/eliottcassidy2000/math/blob/main/01-canon/theorems/THM-727-two-scale-error-fourier-reduction-to-endpoint-sums.md) sums over ell≠0; absolute values for conjugate terms are equal. Applied literally, the cited triangle inequality gives **0.5458 t/w + (7 C_ell/π²) C₂ (M_slow+sqrt(t M_slow))/w** using the source's stated per-section upper bound. The quoted 0.2729 leading constant would require additional phase cancellation not present in that inequality. And a lower-order term must be bounded explicitly before a finite diameter threshold is certified. With leading term alone, ratios for the stated margins .086,.082,.101,.157,.252 are about 6.35,6.66,5.40,3.48,2.17, excluding k=11 which lacks a margin. A sufficient threshold using this lane is w>[0.5458 t + (7 C_ell/π²) C₂(M_slow+sqrt(t M_slow))]/margin. This does not disprove a sharper empirical bound or any row; it means the stated 3.4·diam cutoff does not follow from this particular written chain. The 200,000-term partial sum is .9284506466 and tail ≤1/200000, enough for the rounded 0.5458. The separate exact finite per-instance audits remain usable.

## 6. Exact replays

All calculations below use Fraction. 26,021 conditional means, 3,200 covariance values and 1,600 rank boards (q,r≤40), 400 joint products of orders 2–5, 4,913 sign compatibility checks; three exact actual occupancy Q means and variances, including P=420,M=20, mean/π²=619/140, var/π⁴=419659757/69457500. Cov(5,10;1,1)=3/1250 rank1; Cov(7,21;1,1)=10/9261 rank2; Cov(11,22;1,1)=16/6655 rank4. Coefficients of variation in three small actual families .55594,.61338,.75700, not a concentration theorem. The rank proof is general, finite replay independent. No unrestricted LRC or Collatz conclusion.

## 7. Active cross-repository lenses

- [S71v interior / 14 A8 spectral channels](https://github.com/eliottcassidy2000/math/commit/7ca3a6d5eda3fbd31c94f3c5cbc1a1f201f63e42): the full invariant polynomial exceeds the scalar count. Here all even characters on the common clock survive, exactly excluding the principal component for the centered read. Could a named deletion covariance bank separate tournament character sectors analogously?
- [S3 tiling cube / Condorcet and Möbius sieve](https://github.com/eliottcassidy2000/math/commit/c43138e117687ed11f987ed0530472a71dc2b83b): the smallest signed obstruction is a triangle, but our balance sign is a relation on congruence labels, not an arc orientation. Can one attach these CRT sign labels to real tournament contacts and obtain a cohomological consistency test?
- [S68 parity gap between odd tighteners](https://github.com/eliottcassidy2000/math/commit/d45dd84b8f77314e1e943876cbb1cc1bd777b21f): compare integer vs half-integer contacts only after retaining the parity. Here dropping the sign on the gcd=3 edge removes a full bit from the 15,35,21 seam. Can this obstruct simultaneous resonance of multiple nominally compatible clocks?
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): object = unit residue; quotient = signs; composition = CRT; obstruction = signed cycle. [Numerology](https://github.com/eliottcassidy2000/numerology): 24 physical triples at 105, versus 48 pairwise candidates; the 24 reflects φ(105)/2, not the Mondrian partition theorem. [Translations](https://github.com/eliottcassidy2000/translations): Bernoulli observation ↔ unit sign classes is reversible at each named atom, joint lift ↔ balanced signed graph; signed aggregate Q not injective.
- Peer comparison: [reciprocal Delannoy component chart](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) and [named containment law](https://github.com/eliottcassidy2000/each-problem/commit/2ebea249addf586cfdcd9d2eb3026ad5eb615955) preserve scalar component and wedge counts but not actual sign compatibility. Our clock separates the same two layers exactly. What is the signed cycle analogue for overlaps of marked path components? The earlier [transfer 301](https://github.com/eliottcassidy2000/each-problem/commit/a4773b99ebc680d3dd28b5c7033576098226c98c) conditions all owners on common grid shift, rather than common unit residue; both are exact shared-variable Gram reads.

## Replay

```python
from fractions import Fraction as F
from math import gcd,lcm
from functools import lru_cache
from itertools import product
from collections import Counter
import random
@lru_cache(None)
def U(q):return tuple(a for a in range(q) if gcd(a,q)==1)
@lru_cache(None)
def B(q,a):
 x=F(a%q,q);return x*x-x+F(1,6)
@lru_cache(None)
def prime_divs(q):
 a=[];p=2
 while p*p<=q:
  if q%p==0:
   a.append(p)
   while q%p==0:q//=p
  p+=1
 if q>1:a.append(q)
 return tuple(a)
@lru_cache(None)
def divs_mu(q,g=1):
 ds=[(1,1)]
 for p in prime_divs(q):
  if g%p:ds += [(p*d,-s) for d,s in ds]
 return tuple(ds)
@lru_cache(None)
def cond(q,g,u,v):
 return F(g*len(U(g)),q*len(U(q)))*sum(s*d*B(g,u*pow(d,-1,g)*v) for d,s in divs_mu(q,g))
@lru_cache(None)
def mean(q):
 return F(1,6*q*q)*__import__('math').prod(-p for p in prime_divs(q))
def moment(qs,us):
 H=lcm(*(gcd(q,lcm(*(qs[:i]+qs[i+1:]))) for i,q in enumerate(qs)))
 return sum(__import__('math').prod(cond(q,gcd(q,H),u,w%gcd(q,H)) for q,u in zip(qs,us)) for w in U(H))/len(U(H))
def brute(qs,us):
 P=lcm(*qs);return sum(__import__('math').prod(B(q,u*w) for q,u in zip(qs,us)) for w in U(P))/len(U(P))
def cov(q,r,a,b):
 g=gcd(q,r);return sum(cond(q,g,a,v)*cond(r,g,b,v) for v in U(g))/len(U(g))-mean(q)*mean(r)
def rank(A):
 A=[list(row) for row in A];k=0
 for j in range(len(A[0])):
  i=next((i for i in range(k,len(A)) if A[i][j]),None)
  if i is None:continue
  A[k],A[i]=A[i],A[k];v=A[k][j];A[k]=[x/v for x in A[k]]
  for i in range(k+1,len(A)):
   v=A[i][j]
   if v:A[i]=[a-v*b for a,b in zip(A[i],A[k])]
  k+=1
 return k
n=0
for q in range(1,51):
 assert mean(q)==sum(B(q,a) for a in U(q))/len(U(q))
 for g in range(1,q+1):
  if q%g:continue
  for u in U(q):
   for v in U(g):
    row=[B(q,u*w) for w in U(q) if w%g==v]
    assert cond(q,g,u,v)==sum(row)/len(row);n+=1
print('conditional reads',n)
n=0
for q,r in product(range(1,41),repeat=2):
 g=gcd(q,r)
 A=[[cov(q,r,a,b) for b in U(g)] for a in U(g)]
 assert rank(A)==max(0,len(U(g))//2-1),(q,r,rank(A))
 for a,b in ((1,1),(U(q)[-1],U(r)[len(U(r))//2])):
  assert cov(q,r,a,b)==brute([q,r],[a,b])-mean(q)*mean(r);n+=1
print('covariance checks',n,'rank boards',40**2)
random.seed(302)
for k in range(2,6):
 for _ in range(100):
  qs=[random.randint(1,16) for __ in range(k)]
  us=[random.choice(U(q)) for q in qs]
  assert moment(qs,us)==brute(qs,us)
print('higher moments',400)
for q,r in [(5,10),(7,21),(8,12),(15,21),(12,18),(11,22)]:
 g=gcd(q,r);A=[[cov(q,r,a,b) for b in U(g)] for a in U(g)]
 print('example',q,r,'g',g,'rank',rank(A),'cov11',cov(q,r,1,1))
# Actual small occupancy endpoint differences aggregate, direct mean variance over U(P)
def endpoints(E,s):
 P=7*lcm(*E);cuts=sorted({j*P//(7*v) for v in E for j in range(7*v)}|{P})
 vals=[int(len(o:={7*v*(a+b)//(2*P)%7 for v in E})==6 and s not in o) for a,b in zip(cuts,cuts[1:])]
 return P,[(x,vals[i]-vals[i-1]) for i,x in enumerate(cuts[:-1]) if vals[i]!=vals[i-1]]
for E in ([1,2,3,4,5,6,12],[1,2,3,4,5,6,15],[1,2,3,4,5,10,15]):
 P,L=endpoints(E,0);D=Counter()
 for x,a in L:
  for y,b in L:
   f=F((x-y)%P,P);q=f.denominator;u=min(f.numerator,q-f.numerator);D[q,u]+=2*a*b
 D={k:v for k,v in D.items() if v}
 mu=sum(v*mean(q) for (q,a),v in D.items())
 vr=sum(v*z*cov(q,r,a,b) for (q,a),v in D.items() for (r,b),z in D.items())
 ys=[sum(v*B(q,a*w) for (q,a),v in D.items()) for w in U(P)]
 assert mu==sum(ys)/len(ys) and vr==sum((y-mu)**2 for y in ys)/len(ys)
 print('occupancy',E,'P,M,labels',P,len(L),len(D),'mean/pi²',mu,'var/pi⁴',vr,'CV',float(vr/mu**2)**.5)
def QU(q):return tuple(a for a in U(q) if a<=q-a)
def pair_ok(qs,as_):
 return all((a-b)%gcd(q,r)==0 or (a+b)%gcd(q,r)==0 for i,(q,a) in enumerate(zip(qs,as_)) for r,b in zip(qs[i+1:],as_[i+1:]))
def balanced(qs,as_):
 return any(all((s*a-t*b)%gcd(q,r)==0 for i,(s,q,a) in enumerate(zip(ss,qs,as_)) for t,r,b in zip(ss[i+1:],qs[i+1:],as_[i+1:])) for ss in product((-1,1),repeat=len(qs)))
n=0
for qs in product(range(1,11),repeat=3):
 P=lcm(*qs);actual={tuple(min(w%q,(-w)%q) for q in qs) for w in U(P)}
 for a in product(*(QU(q) for q in qs)):
  assert balanced(qs,a)==(a in actual);n+=1
print('signed compatibility checks',n)
qs=(15,35,21);P=lcm(*qs)
actual={tuple(min(w%q,(-w)%q) for q in qs) for w in U(P)}
pairwise=[a for a in product(*(QU(q) for q in qs)) if pair_ok(qs,a)]
assert (1,1,8) in pairwise and (1,1,8) not in actual
print('triangle',qs,'local sizes',list(map(lambda q:len(QU(q)),qs)),'pairwise',len(pairwise),'physical',len(actual),'witness',(1,1,8))

```
