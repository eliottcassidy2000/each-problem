# Mixed N-1 / N+1 order supply for the fourth-root lattice compiler

2027-01-02. This combines the [inclusive partial-clock lattice proof](https://github.com/eliottcassidy2000/each-problem/commit/8e713a758bab6549ad10cf9b0499978d2b13f2b0) with the classical mixed-primality framework of Brillhart, Lehmer and Selfridge, *New primality criteria and factorizations of 2^m ± 1*, Math. Comp. 29 (1975), 620–647 ([paper](https://scispace.com/pdf/new-primality-criteria-and-factorizations-of-2-1-2qx5k7wzb4.pdf)). The mixed order idea is classical; the particular transfer to the adaptive fourth-root compiler is the point here. It is a certificate conditional on actual modular order witnesses, not a new positive prime in the five remaining Sierpiński sequences.

## Exact mixed residue compiler

Let odd N>1, coprime positive integers R|N-1 and S|N+1, S odd. Assume R-order certificates force every prime p|N to satisfy p=1 mod R (e.g. partial Proth clock for dyadic R followed by supplied odd orders dividing N-1). Fix ONE integer D with gcd(2D,N)=1. Work in A=(Z/N)[u]/(u²-D) with norm (a+bu)(a-bu)=a²-Db².

For each prime power ell^e||S supply an element g in A with norm 1 and check exactly
```
g^(ell^e)=1,
gcd(N, both coordinates of g^(ell^(e-1))-1)=1.
```
The bases may differ, the quadratic algebra must be the same if we want just two residue classes.

For each prime p|N, the two coordinates cannot both vanish in the second check, so the exact order of g over F_p[u]/(u²-D) is ell^e. If D splits, the norm-one subgroup has order p-1 (isomorphic to F_p^*). Otherwise this algebra is F_(p²) and its norm-one subgroup has order p+1. Thus S divides p-Legendre(D/p). Together with the R certificate this gives exactly two candidate residues modulo M=RS:
```
p = 1 mod R, p = +1 mod S; or
p = 1 mod R, p = -1 mod S.
```
The same sign holds for ALL supplied factors of S. Independently changing D could create many sign choices, which is not the same certificate. When S=1 the two residues coincide.

On either CRT branch with representative b in [1,M], substitute p=b+M u (u>=0). For a dyadic p-size bin 2^s<=p<2^(s+1), the possible u occupy an interval of length at most 1+2^s/M. Apply the exact adaptive monic-lattice argument in the linked peer source with polynomial f(x)=x+u0+(b M^(-1) mod N), where u=u0+x. The determinant, norm bound and integer-root verification are unchanged by the constant b. The u=0 case is checked explicitly, rather than discarded as in the pure residue-one case. The number of subproblems is O(B+sqrt(B) N^(1/4)/M), B=ceil(log2 N), up to the factor two for the two CRT branches. Therefore M>=N^(1/4) suffices for polynomial bit time; below the threshold the overhead is polynomial in B times O(1+N^(1/4)/M). This uses the already proved deterministic lattice norm theorem and exact root extraction, not an LLL heuristic. An unresolved implementation supplies no primality certificate.

A supplied S order bank therefore saves log2 S dyadic bits compared with an R-only threshold. On a prime N with Legendre(D/N)=-1, a norm-one element can be formed as (1+t u)/(1-t u); projecting by (N+1)/ell^e yields a candidate for the order check. This projection may itself cost a full modular exponentiation. Thus the shorter certification depth does NOT magically make a large prime witness easier to find.

## Exact controls (one positive and one negative)

```
N=1009, R=8, ordinary base 192, S=5, D=11, g=(313,184).
N=1649, R=16, ordinary base 12, S=3, D=3, g=(824,1056).
```
In each row ordinary base^(R/2)=-1 mod N; each g has norm 1, g^S=1 and gcd(N,g_x-1,g_y)=1. For the first row M=40, CRT residues 1,9; neither nontrivial candidate <=sqrt(1009) divides N. For the second row M=48, CRT residues 1,17, and p=17 divides 1649=17*97. The latter illustrates why a mixed CRT branch with a non-one representative must not be ignored even when M>sqrt(N).

## Plus-one supply experiment in the five unresolved lanes

For each k below, sweep n=18..10000. Exclude N=k 2^n+1 divisible by any prime <=10000. Among the surviving n, maximize the squarefree odd part S of N+1 supported on these same primes. This only prioritizes a possible order bank; it does not assert modular order witnesses or primality. Exact results:

| k | survivors | n maximizing S | S | floor(log2 S) | factors S |
|---:|---:|---:|---:|---:|---|
|21181|113|6788|108880461597|36|3,89,149,523,5233|
|22699|43|1918|85999924869|36|3,449,6857,9311|
|24737|120|1111|5330063205033|42|3,7,31,269,3547,8581|
|55459|155|4666|1056727491|29|3,29,3259,3727|
|67607|41|2651|2455717996929|41|3,59,1487,2339,3989|

All five selected N are ACTUALLY COMPOSITE: for D=3, Jacobi(3,N)=-1; t=1 gives a defined norm-one element, and its (N+1)-st power is not 1 in each exact calculation. If N were prime this would be impossible. In all five cases the common-coordinate gcd of that difference with N is 1, so this test gives compositeness but not a proper factor.

Reproducible Python (the residue sweep uses only modular doubling):
```python
from math import gcd
def primes(L):
 a=bytearray(L+1)
 for p in range(2,L+1):
  if not a[p]:
   yield p
   if p*p<=L:a[p*p:L+1:p]=b'\x01'*((L-p*p)//p+1)
def jacobi(a,n):
 s=1;a%=n
 while a:
  while a%2==0:
   a//=2
   if n%8 in (3,5):s=-s
  a,n=n,a
  if a%4==n%4==3:s=-s
  a%=n
 return s if n==1 else 0
def mul(a,b,D,N):
 x,y=a;u,v=b
 return ((x*u+D*y*v)%N,(x*v+y*u)%N)
def power(a,e,D,N):
 r=(1,0)
 for i in range(e.bit_length()-1,-1,-1):
  r=mul(r,r,D,N)
  if e>>i&1:r=mul(r,a,D,N)
 return r
for N,R,A,S,D,g in [(1009,8,192,5,11,(313,184)),(1649,16,12,3,3,(824,1056))]:
 assert pow(A,R//2,N)==N-1
 assert (g[0]**2-D*g[1]**2)%N==1 and power(g,S,D,N)==(1,0)
 assert gcd(N,gcd(g[0]-1,g[1]))==1
ps=list(primes(10000))[1:]
for k in (21181,22699,24737,55459,67607):
 dead=bytearray(10001);S=[1]*10001
 for p in ps:
  v=k%p
  for n in range(1,10001):
   v=v*2%p
   if v==p-1:dead[n]=1
   if v==p-2:S[n]*=p
 good=[n for n in range(18,10001) if not dead[n]]
 n=max(good,key=lambda n:(S[n],-n))
 N=k*2**n+1;assert (N+1)%S[n]==0 and jacobi(3,N)==-1
 inv=pow(-2,-1,N);g=(4*inv%N,2*inv%N)
 assert (g[0]**2-3*g[1]**2)%N==1
 r=power(g,N+1,3,N)
 assert r!=(1,0) and gcd(N,gcd(r[0]-1,r[1]))==1
 print(k,len(good),n,S[n])
```

## Archive connections and limitations

* [Norm-one torus logarithm ratio](https://github.com/eliottcassidy2000/math/commit/ff862f2c7d8d9548f7ba5f8901c4109d4181a4d3): the norm-one conjugation register is the actual order carrier here, not an abstract scalar coincidence with 2-adic factorials.
* [Split quadratic norm moments](https://github.com/eliottcassidy2000/math/commit/645031964738846bba2c5bdd776ac2fad75fa7c3): split versus inert local algebra changes the norm-one group size from p-1 to p+1; the Pollock moment estimate is not used.
* [Private CRT reflection marks](https://github.com/eliottcassidy2000/math/commit/d6dff8724978276daed051cd41b3e740961c6cc7): using ONE shared quadratic character removes independent sign assignments across the plus-one prime bank, so the literal mixed modulus is represented by two branches, not exponentially many.

The five missing lanes still require actual primes. This is a rigorous certificate/compiler and a negative supply-selection test only. No ordinary Sierpiński minimality conclusion.
