# Transfer 717: exact elementary-symmetric separator cage to 5,645,562

Source: [S128c89 HYP-7940](https://github.com/eliottcassidy2000/math/commit/14fc970b505cb83f4778f060431582b669d36a10). It proposed a conditional AP/GW congruence cage to max speed 281,577 using the degree-eight separator S2*S6/S4², then a Newton tower and logarithmic estimates. Here is a stronger exact-integer cage, with a degree-six separator that loses **no** caging prime. The un-run modular sieve remains a hypothesis, not a proven fact.

## Statement

Let P be the 107 primes in [191,859], N their product, A={1,...,13}, G={1,...,11,13,24}. Let V be a positive primitive 13-element speed family of height H=max V. Assume that for **every** p in P with p not dividing prod(V), the square multiset {v² mod p : v in V} is a nonzero scalar multiple (necessarily a square scalar for the intended signed residue congruences) of the square multiset of either A or G.

**Theorem.** If H≤5,645,562, then V=A or G. If the winning family is A, the proof works separately through H≤7,262,010. All bounds are exact, not floating height estimates.

Consequently, subject to the same un-run terminal-orbit assumption on the strict denominator grid {1,2,4,8}×P as the source, its conditional micro-gap and rigidity conclusion holds through **5,645,562**, over twenty times the archived height. The minimum strict rung is 491/6872=1/14+1/48104. Note the relevant condition is 14 not dividing the denominator, not literal coprimality with 14 (even denominators occur). Transfers 715–716 establish the complementary weaker-clearance lift at denominator 14p for these two residue orbits; they do not provide the strict-grid terminal assumption.

## 1. A separator with no bad caging prime

Write E_m(V)=e_m(v_1²,...,v_13²) and E_1=sum v_i². The scale-free ratios E_m/E_1^m are well-defined over Q. On a usable prime their cross-multiplied identities hold; E_1(A)=819 and E_1(G)=1251, both prime to every p in P. Let a_{F,m}/b_{F,m} be the reduced rational E_m(F)/E_1(F)^m and set

    R_{F,m}(V) = a_{F,m} E_1(V)^m - b_{F,m} E_m(V).

Then p divides R_{F,m} whenever that prime selects F. Positivity gives the clean bound

    |R_{F,m}| ≤ C_{F,m} H^(2m),
    C_{F,m} = max(13^m a_{F,m}, binom(13,m) b_{F,m}).

For m=2 the ratios are 355/819 and 64705/173889, with cross determinant 8,737,200 (one caging prime divisor, 809). But at m=3 the ratios are

    A: 1509145 / 14085981
    G: 47489365 / 652605417

and their cross determinant equals 315,941,908,946,400. **No prime in P divides it.** This is an exact finite divisibility test. Thus the degree-six ratio is sufficient on its own; no need for the old degree-eight separator or a dual-stage split at 443.

The product R_{A,3} R_{G,3} is divisible by every usable prime, hence by a product at least N/H^13 because distinct primes removed from P all divide prod(V)≤H^13. If both residuals are nonzero, the size bound forces

    N ≤ C_{A,3} C_{G,3} H^25.

Direct integer comparison excludes this through H=40,800,847,719. Therefore one residual is exactly zero at the much smaller target heights. For every usable p the other family is then impossible: its nonzero E_1 and the nonzero determinant would contradict the vanished rational identity. This avoids any loss from separator collisions.

## 2. Discrete prime-loss budget and exact coefficient tower

Every speed below 191·193·197=7,262,011 contains at most two distinct primes of P. Hence at most 26 primes can be lost, irrespective of their exponents or coincidences. The usable product is at least

    R = N / product(largest 26 primes in P).

For F=A and G independently, compare C_{F,m} H^(2m)<R for all m=2,...,13. The strict inequalities are monotone and checked with exact integers. Their limiting order is m=13 in each case. The raw maximum certified heights are A=9,871,641 and G=5,645,562; the two-prime-per-speed premise caps the A result at 7,262,010. Thus the claimed common threshold is 5,645,562. The program below asserts all 24 inequalities at the relevant claimed heights. It also shows the looser H^13-only height (before the sharper loss bound).

All residuals must vanish exactly, so E_m(V)/E_1(V)^m=E_m(F)/E_1(F)^m for every m. The monic polynomials with roots v_i²/E_1(V) and f_i²/E_1(F) have the same coefficients, so their positive square roots agree up to a common positive scale. That scale is rational since any matched entries are positive integers. Primitivity makes the scale 1: writing it in lowest terms, its denominator divides every f_i and its numerator divides every v_i.

This is a conditional arithmetic rigidity theorem, not an enumeration of all possible bad phase tuples. In particular a new third terminal family changes the separator product; the present certificate does not rule one out.

## 3. The even branch is not merely a spot check

For any set of k positive speeds all divisible by d≥2 plus one outsider w not divisible by d, assume the k-speed lonely runner floor 1/(k+1) is available. At a witnessing time t for the first k speeds, every shift t+j/d leaves their phases unchanged. The outsider phases on these shifts form a translate of a regular grid of length m=d/gcd(d,w)≥2. One lies at distance at least 1/2-1/(2m)≥1/4 from the integers. Thus for k≥3 the enlarged family has maximum clearance at least 1/(k+1). In particular the source's 12 even plus one odd branch follows from the 12-speed floor 1/13, not its random 300-case sample. More generally a gcd branch at 2,4,8 is settled by the same shift argument when the smaller problem is known. This lemma is an exact implication and does not itself establish the smaller lonely runner theorem.

## 4. Three cross-archive lenses and peer connection

* [Oracle S3 fugacity x=6](https://github.com/eliottcassidy2000/math/commit/47632df62c399a2764ca4fb5c505238ae966a130): two evaluations isolate low-degree independent cycle coefficients in the small support range. Here E3/E1³ separates the entire terminal bank before comparing the higher coefficients. Can a handful of fugacity-like homogeneous ratio reads separate larger terminal banks?
* [Death-star S44 mirror-paired coapproximations](https://github.com/eliottcassidy2000/math/commit/13592888ea555bb3a4977bc474a731bc200ecf65): a coprime heuristic failed but exact reflection retained a finite parity law. The analogous caution is that a separator over Q can collide modulo a prime; use exact determinant divisibility, not genericity.
* [S653 summand graph vs Cayley graph correction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55027-L55029): the Cayley construction inserts spurious parallelograms even for Sidon sets. Our polynomial coefficients record actual speed multisets, whereas a single homogeneous ratio deliberately forgets most of the physical structure. Could a paired-root Sidon register distinguish terminal classes at lower degree?
* Peer [physical metagraph orbit-mass resistance](https://github.com/eliottcassidy2000/each-problem/commit/5304769bd66eac3bf64567f527e29b23f14015aa) explicitly retains orbit masses before applying an inverse. Here we retain literal prime resources before using the coefficient tower, rather than use an averaged logarithmic loss estimate. Both are analogies about exact accounting, not an identification of the two problems.

Supporting searches elementary symmetric (abstract-structures), 809 (numerology), Newton identities (translations) returned no indexed matches. The next genuine bottleneck is the strict-grid terminal sieve, and whether wider families admit small collision-free separating banks. No unconditional LRC14 result claimed.

## Integer replay
```python
from math import prod,comb,gcd
from fractions import Fraction
P=[p for p in range(191,860) if all(p%d for d in range(2,int(p**.5)+1))]
assert len(P)==107
N=prod(P)
F=[list(range(1,14)),list(range(1,12))+[13,24]]
def E(V):
 e=[1]+[0]*13
 for v in V:
  for m in range(13,0,-1):e[m]+=v*v*e[m-1]
 return e
EF=list(map(E,F))
# normalized elementary elementary symmetric ratios 
def pair(e,m):
 r=Fraction(e[m],e[1]**m)
 return r.numerator,r.denominator
def coeff(e,m):
 a,b=pair(e,m)
 # polynomial a S1^m - b e_m has extremal absolute <= max of each positive term
 return max(a*13**m,b*comb(13,m))
def introot(x,k):
 l,r=0,1
 while r**k<x:r*=2
 while r-l>1:
  m=(l+r)//2
  if m**k<x:l=m
  else:r=m
 return l
a,b=pair(EF[0],2);c,d=pair(EF[1],2)
D=a*d-b*c
print('E1',EF[0][1],EF[1][1], 'separator',a,b,c,d,D,[p for p in P if D%p==0])
# no caging prime divides e1 in either family so all coefficient reductions valid mod p
assert all(e[1]%p for e in EF for p in P)
A=coeff(EF[0],2)*coeff(EF[1],2)
H1=introot((N-1)//A+1,21)
print('stage1',H1, 'constants',A)
# if family identified, both p|separator or p|prod(V) may be lost; remove sep primes.
bad=prod(p for p in P if D%p==0)
for j,e in enumerate(EF):
 bounds=[introot((N//bad-1)//coeff(e,m)+1,13+2*m) for m in range(2,14)]
 print('family',j,'bounds',bounds,'min',min(bounds),'degree',bounds.index(min(bounds))+2)
# If H < product of the three smallest caging primes, each speed loses at most two primes.
L=prod(P[-26:])
Hcap=prod(P[:3])-1
print('two-prime-per-speed cap',Hcap,'loss bound log10',len(str(L))-1)
# Can tighten using P/(largest 26) and assume separator is in last 26, but to bound
# worst case 27 excluded, just take the largest 26 in P\{809}, times 809.
R=N//(bad*prod([p for p in P if D%p][-26:]))
for j,e in enumerate(EF):
 bounds=[introot((R-1)//coeff(e,m)+1,2*m) for m in range(2,14)]
 print(j,'two-per bound',min(bounds),'degree',bounds.index(min(bounds))+2, 'cap',Hcap)
# Two separator identities: m=2 and m=3, each product bound, consistency by one good prime.
Ds=[]
for m in (2,3):
 a,b=pair(EF[0],m);c,d=pair(EF[1],m)
 Dm=a*d-b*c;Ds.append(Dm)
 C=coeff(EF[0],m)*coeff(EF[1],m)
 h=introot((N-1)//C+1,13+4*m)
 print('separator',m,'ratios',a,b,c,d,'D',Dm,'prime divisors',[p for p in P if Dm%p==0],'height',h)
assert all(not (Ds[0]%p==Ds[1]%p==0) for p in P)
assert len([p for p in P if all(d%p for d in Ds)])>26
R=N//prod(P[-26:])
for j,e in enumerate(EF):
 bounds=[introot((R-1)//coeff(e,m)+1,2*m) for m in range(2,14)]
 h=min(min(bounds),Hcap)
 # sharp strict-bound integer inequality check independently
 assert all(coeff(e,m)*h**(2*m)<R for m in range(2,14))
 print('dual separator',j,'bounds',bounds,'final',h)

```
