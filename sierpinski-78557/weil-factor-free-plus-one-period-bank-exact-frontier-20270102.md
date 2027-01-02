# Factor-free exact mixed N+1 period bank on the five surviving rails
2027-01-02. Scope: improved finite order-supply optimization and exact fixed-prime rejection, not prime occurrence. Complements 100d2f288872650c339bf4ffa6817113c6ab845b and 8e713a758bab6549ad10cf9b0499978d2b13f2b0.

For even L, a in [1,L], N(n)=k*2^n+1, define M=2^L-1. The maximal odd S dividing every (N(a+tL)+1)/2, for t>=0, is exactly
  S=gcd(k*2^(a-1)+1,M).
The complete common divisor of all N(a+tL) is exactly
  D=gcd(k*2^a+1,M).
Proof: for a progression, the gcd of its first two entries already equals that gcd by subtracting 2^L times the first from the second. Every later entry is divisible by that gcd. The odd part of N+1 is (N+1)/2; the same argument applies. D>1 proves all the terms composite whenever the terms exceed D. D=1 excludes every FIXED prime guard at once, including arbitrarily large primes, not a union of varying guards.

**Factor-free compression:** both S and D divide G_L=gcd(2^L-1,k^L-1). In fact any divisor of either gcd satisfies 2^L=1 and k*2^j=-1; raising to even power L proves k^L=1. Thus evaluate (k^L mod M) by binary exponentiation, use only the smaller modulus G_L, and walk the desired residue rail by multiplying by 2^b modulo G_L. This needs no prime(-power) bound, no factorization of 2^L-1, no huge exponent n, and retains all odd-order supplies. Candidate S can be factored separately for an actual norm-one order witness. S and D are coprime since consecutive expressions differ by 1 after subtracting twice. If d=ord_S2 and b is the required rail period, reducing L to lcm(b,d) preserves S and D=1 (indeed the new M divides the old and S divides the new M). The residue a reduces correspondingly. Thus a Pareto-optimal nontrivial S has a minimal period of this form. This handles the period cost without supposing the supplies already provide primality.

**Actual rails and failure of CRT-only repair.** From primes 3,5,17 the eligible residues for k=21181,22699,24737,55459,67607 are respectively 4,6,7,2,3 modulo 8,8,8,4,8. (For each of these moduli the order of the relevant small prime divides the modulus.) Merely intersecting an earlier successful order-supply progression with a rail can introduce a new fixed divisor. In the six parity-to-rail CRT examples (k,a,L)=(21181,2044,3864),(22699,3038,3560),(24737,2431,3960),(55459,774,1620),(67607,67,72),(67607,1219,6120), the exact D values are 13,1,1,13,13,533. Hence four of those six adjusted choices cannot contain a prime. The later rail-restricted reoptimization is the appropriate comparison.

**Complete finite optimization:** for every allowed L<=10000 and a on the actual rail, compute S and D using G_L; retain D=1, S>1. Total 6,253,750 exact rows, no restriction on prime size or exponent of S. For each L keep maximum S, then retain Pareto records (strictly improving S as L grows). Score log(S)/log(L) is bounded from both sides by exact integer comparisons: for the listed left endpoint u/10000, selected S^10000>=L^u; for every frontier row S^10000<L^(u+1). This certifies the optimal score bracket, not arbitrary equality of two logarithmic ratios.

|k|high-efficiency choice (a,L,S)|certified optimal score bracket|max S choice (a,L,S)|frontier size|
|---|---|---|---|---|
|21181|596, 936, 568647|[1.9368,1.9369)|6212, 8424, 5117823|10|
|22699|2462, 4648, 19106853|[1.9854,1.9855)|2462, 4648, 19106853|15|
|24737|2431, 3960, 106138389|[2.2308,2.2309)|2431, 3960, 106138389|10|
|55459|162, 644, 272553|[1.935,1.9351)|3322, 6636, 12866517|20|
|67607|91, 392, 820851|[2.2806,2.2807)|7931, 9016, 227375727|6|

High-efficiency S factors: 21181: 3^3*21061^1; 22699: 3^1*29^1*219619^1; 24737: 3^1*7^1*19^1*31^1*8581^1; 55459: 3^1*47^1*1933^1; 67607: 3^1*273617^1. Max-S factors: 21181: 3^5*21061^1; 22699: 3^1*29^1*219619^1; 24737: 3^1*7^1*19^1*31^1*8581^1; 55459: 3^2*29^1*49297^1; 67607: 3^1*277^1*273617^1. Each displayed high-efficiency and max-S row independently replayed by directly constructing M and the two k*2^j+1 values, verifying its literal S and D=1, and trial factoring S. This is only an order input candidate, not a passing modular order test or a prime term.

Complete exact frontier (a,L,S):
```
21181: [[4,8,"3"],[20,24,"9"],[20,72,"27"],[12,88,"267"],[188,264,"801"],[420,568,"1707"],[572,744,"3357"],[596,936,"568647"],[596,2808,"1705941"],[6212,8424,"5117823"]]
22699: [[6,8,"3"],[22,24,"9"],[46,56,"339"],[46,168,"1017"],[126,224,"1347"],[174,520,"1563"],[118,552,"2493"],[550,616,"7797"],[958,984,"26577"],[1222,1288,"93903"],[1390,2408,"146109"],[1734,2600,"157863"],[278,3304,"1149879"],[3038,3560,"1434327"],[2462,4648,"19106853"]]
24737: [[7,8,"3"],[7,24,"21"],[31,40,"93"],[55,72,"399"],[31,120,"651"],[175,184,"831"],[271,360,"12369"],[151,496,"26787"],[1111,1320,"5586231"],[2431,3960,"106138389"]]
55459: [[2,4,"3"],[10,12,"9"],[18,28,"87"],[46,84,"261"],[26,100,"303"],[50,148,"669"],[46,252,"783"],[226,300,"909"],[266,308,"1851"],[310,388,"2913"],[118,396,"5373"],[306,568,"6819"],[162,644,"272553"],[478,948,"443673"],[1450,1932,"817659"],[478,2844,"1331019"],[2098,2860,"1681683"],[5050,5292,"2015901"],[1450,5796,"2452977"],[3322,6636,"12866517"]]
67607: [[3,8,"3"],[27,88,"69"],[19,184,"831"],[91,392,"820851"],[2051,4312,"18879573"],[7931,9016,"227375727"]]
```

Reproducible Python outline:
```
from math import gcd
rails=[(21181,8,4),(22699,8,6),(24737,8,7),(55459,4,2),(67607,8,3)]
for k,b,c in rails:
  bestS=1; frontier=[]
  for L in range(b,10001,b):
    M=(1<<L)-1; G=gcd(M,pow(k,L,M)-1)
    if G==1: continue
    v=k*pow(2,c-1,G)%G; shift=pow(2,b,G)
    Smax=1; amax=None
    for a in range(c,L+1,b):
      S=gcd(v+1,G); D=gcd(2*v+1,G)
      if D==1 and S>Smax: Smax,amax=S,a
      v=v*shift%G
    if Smax>bestS:
      bestS=Smax; frontier.append((amax,L,Smax))
  # Compare S**10000 with L**u on the exact frontier for the stated brackets.
```
No fixed divisor is not a proof that a progression contains a prime. The full five-lane minimality problem for 78557 remains open.
