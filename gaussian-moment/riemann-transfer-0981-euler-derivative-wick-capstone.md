# Transfer 981 — S98: a single Euler derivative replaces the three-case Wick transport

Stable archive ID death-star:2026-07-21:S98, historical log line 147. Read the actual [capstone skeleton](https://github.com/eliottcassidy2000/math/commit/c77a7d3e610d70956f34e459368402e580bdf8c9) and [session plan](https://github.com/eliottcassidy2000/math/commit/9587b3b5117169cea9b6a90a3d6b4c09792d9556). That version explicitly has one sorry and was not imported in the audited spine. The plan uses a nonzero finite-field lowest-face seed, height floor, and separate vanishing/reindexing of nondilated, off-face and face channels. Here is a shorter algebraic replacement, valid universally and for composite dilation; this is a mathematical proof, not a compiled Lean patch.

## Exact derivative identity

Let P = sum_i c_i X^a_i Y^b_i over any commutative ring R. Set Q(t,z)=sum_i c_i t^a_i z^(a_i−b_i), with z Laurent and t polynomial. The Wick expectation of a balanced monomial X^aY^a is a!, other monomials vanish. Suppose the lowest balanced support height at mass m0>0 is A0, with a supporting line at charge zero ensuring all balanced channels at mass N m0 have height at least B=N A0, for every positive integer N. This is a support hypothesis and remains valid when coefficients specialize to zero.

Write m=N m0, C_delta=[t^(B+delta) z^0]Q^m and
```
D_delta = [t^(B+delta) z^0] Q^(m−1) (m0 t dQ/dt − A0 Q).
```
The Euler derivation obeys Leibniz and gives the universal polynomial identity
```
delta C_delta = N D_delta.
```
Indeed [t^H z^0] t d(Q^m)/dt = H C_delta = m[t^H z^0]Q^(m−1)t dQ/dt, and B=N A0. No division here, no residue-field lift of a reference channel, and no characteristic restriction. The geometric height-floor hypothesis has not disappeared; it is supplied by the marked lowest face, exactly as in the source.

Define the normalized integral polynomial W_N=sum_(delta≥0) C_delta (B+delta)!/B!, not a division in the coefficient ring. Its lowest-face seed is C_0. Since the factorial ratio equals delta! binom(B+delta,delta), every positive gap obeys the stronger identity
```
C_delta (B+delta)!/B! = N (delta−1)! binom(B+delta,delta) D_delta.
W_N = C_0 + N sum_(delta≥1) (delta−1)! binom(B+delta,delta) D_delta.
```
This is coefficientwise over Z[c_i], hence survives arbitrary specialization. In particular the entire off-face sum lies in NR for every positive integer N, simultaneously including every composite N.

## The archived capstone transport becomes one derivative and one freshman's dream

For N=p and a field of characteristic p, the second identity gives W_p=C_0. Frobenius gives Q^(p m0)=(Q^m0)^p, so C_0 at mass p m0 equals the pth power of the mass-m0 face coefficient [t^A0 z^0]Q^m0. It is nonzero whenever the latter is nonzero. Thus W_p cannot be zero at such a specialization. Over C the normalized integer relation W_p vanishes when the Wick moment vanishes; a specialization preserving that relation and having a nonzero lowest-face seed is contradictory. This supplies the conditional mathematical algebraic composition of S98 given its descent hypothesis, including the exact diagonal/face coefficient matching. The only geometric input is the supporting height floor. It does not prove that descent for arbitrary coefficients or DvdK1, and the Lean capstone itself has not been rebuilt.

## Arbitrary precision: an absolute width independent of dilation

Let K≥1 be any integer, and let L(K) be the smallest l≥0 for which K divides l!. The off-face delta-th contribution is a multiple of NK whenever delta≥L(K)+1. Therefore modulo NK only gaps 1,...,L(K) of physical radial height can matter, independent of N. In particular for N=p^h, K=p^k, its p-adic valuation is at least h+v_p((delta−1)!), and the off-face window for the next k digits is of width L(p^k)≤pk. Only gaps ≤p matter at the first new digit, h+1. This is strictly stronger than merely W_h≡face mod p^h. The bound applies to the coefficient polynomial, hence cancellations can only improve it.

For h≥k+floor(log_p(pk)), the factorial ratio for any surviving delta≤pk is delta! times a p-adic unit congruent to 1 mod p^k, by multiplying (1+B/j) for 1≤j≤delta. Since delta! C_delta is divisible by p^h (Euler identity), its replacement incurs no error mod p^(h+k). Thus the near-face jet has universal stable weights delta!, even though its coefficients depend on N. The face itself has the cyclic Gauss congruences from [transfer 980](https://github.com/eliottcassidy2000/each-problem/commit/54c3cdb02b5b0a14684c5b0deb99522d22228898). Note the distinction between the unnormalized moment's face and the first new digits.

## Sharpness with just two balanced terms

For P=XY+c(XY)^2, m0=A0=1, N=p^h, the coefficients in gap delta are binom(N,delta)c^delta. If c is a p-unit and 0<delta<N, binom(N−1,delta−1) is a p-unit by Lucas, so v_p binom(N,delta)=h−v_p(delta). Since B=N and delta<N, v_p((N+delta)!/N!)=v_p(delta!). The gap term therefore has exactly valuation h+v_p((delta−1)!). Every permissible layer can contribute; universal narrower windows cannot be used, even with a unique lowest face. This is a termwise sharp lower bound and also independent as a polynomial in c; it does not assert the entire sum cannot cancel at a particular c.

## Replay

Forty seeded polynomials, N=1..18 including composite N, exact coefficient convolutions, 10,646 derivative/factorial identities with associated valuation checks, 8,640 precision comparisons, 160 Frobenius checks, and 489 sharp gap terms. Python:
```python
from math import factorial,comb
from collections import defaultdict
from random import Random
def mul(A,B):
 C=defaultdict(int)
 for (a,b),x in A.items():
  for (c,d),y in B.items(): C[a+c,b+d]+=x*y
 return {k:v for k,v in C.items() if v}
def vp(n,p):
 if n==0:return 1000000
 n=abs(n);v=0
 while n%p==0:n//=p;v+=1
 return v
def coeff(A,r):return A.get((r,0),0)
rng=Random(981)
checks=0;precision=0;sharp=0;frob=0
for i in range(40):
 # base face (equal pairs a,b radial≥1), minimum known exactly
 Q={(1,1):rng.randint(1,3),(1,-1):rng.randint(1,3),(1,0):rng.randint(-3,3)}
 for j in range(3):Q[rng.randint(2,4),rng.randint(-2,2)]=rng.randint(-3,3)
 m0=1;A0=1
 power={(0,0):1}
 dQ={k:(m0*k[0]-A0)*v for k,v in Q.items() if (m0*k[0]-A0)*v}
 for N in range(1,19):
  D=mul(power,dQ);power=mul(power,Q);B=N
  W=0;rhs=coeff(power,B)
  for (H,z),C in power.items():
   if z:continue
   delta=H-B;assert delta>=0
   w=C*factorial(H)//factorial(B);W+=w
   if delta:
    K=coeff(D,H);assert delta*C==N*K
    assert w==N*factorial(delta-1)*comb(B+delta,delta)*K
    rhs+=w
    for p in (2,3,5,7):assert vp(w,p)>=vp(N,p)+vp(factorial(delta-1),p)
    checks+=1
  assert W==rhs and (W-coeff(power,B))%N==0
  for p in (2,3,5,7):
   if N==p:assert (coeff(power,B)-coeff(Q,1)**p)%p==0;frob+=1
   for k in (1,2,3):
    mod=N*p**k
    # exact off-face cutoff, regardless of v_p(N)
    near=coeff(power,B)+sum(C*factorial(H)//factorial(B) for (H,z),C in power.items() if z==0 and H>B and vp(factorial(H-B-1),p)<k)
    assert (W-near)%mod==0;precision+=1
for p in (2,3,5,7):
 for h in range(1,5):
  N=p**h
  for delta in range(1,min(N,70)):
   # balanced support XY+(XY)^2, B=N
   assert vp(comb(N,delta),p)==h-vp(delta,p)
   assert vp(comb(N,delta)*factorial(N+delta)//factorial(N),p)==h+vp(factorial(delta-1),p)
   sharp+=1
print(dict(checks=checks,precision=precision,frobenius=frob,sharp=sharp))

```

Three archive lenses: [signed moment-tail decomposition](https://github.com/eliottcassidy2000/math/commit/eb365f33823562e249ac53b0e32b43e9775f7301) keeps the actual cancellation before bounding; [Pascal leaf-section boundary](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d0d9) motivates replacing a channel enumeration by a generating-function identity; [first-termination current ledger](https://github.com/eliottcassidy2000/math/commit/6f078dca77fb7e012b245b808b124f9daf7b419e) separates boundary contributions from interior flows. The peer's [prime-power Cartier closure](https://github.com/eliottcassidy2000/each-problem/commit/8e1417c618c5d34de3b103c40f4d4afa1814f888) bounds all Laurent-moment detection via a finite digit module; the present result provides a separate exact radial-height cutoff for Wick normalization at arbitrary composite precision. Is there a finite Cartier closure for just these near-face derivative registers? No arbitrary-dimensional GMC, Collatz, or absolute-shtuka conclusion.
