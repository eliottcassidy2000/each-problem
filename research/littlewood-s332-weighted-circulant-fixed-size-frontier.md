# S332: exact fixed-size conductor from a two-generator weighted circulant

Source [FIXED_SIZE_GALOIS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session332_hidden_digits_and_arithmetic_diamonds_20261114/FIXED_SIZE_GALOIS.md). Pass 241, actual index 5390, Dec 24, 2026.

The literal terminal-ready alphabet of Fermat counts 3,5,17 at costs 2,3,5 realizes H=3^a5^b17^c at size M=2a+3b+5c. Define alpha=27/25, lambda=17/15. The source reduces the fixed-size unit coverage question to a cyclic index-two subgroup of equal-size ratios, order D, with lambda²=alpha^w. We translate its interval family to an exact weighted shortest path problem, obtaining the entire size-hole profile, not just a test at one size.

For the unit group mod 2^n, D=2^(n−2). For the coupled half mod 2^n7^k, D=2^(n−2)*3*7^(k−1). The source proves the required cyclic-plus-one-coset property for both. All following size statements apply relative to the physically permitted coset at that size when there is coupling.

## Weighted circle theorem

Let v=1−w mod D. Define
```
d(z)=min {3x+5s : x,s≥0, x+v s≡z mod D},
C=max_(z mod D) d(z).
```
These are exactly distances from 0 in the directed circulant with edge +1 of cost3 and +v of cost5. Then the first full added size is **f=2C+5**. Size f+1 fails and ALL M≥f+2 are full. More precisely, with F(t)=#{z:d(z)≤t} (zero for t<0), the total distinct permitted residues at every fixed size are
```
M=2u+1: F(u−1)+F(u−2)
M=2u:   F(u)+F(u−4).
```
Each summand has its own known common unit multiplier, and they lie in disjoint cosets. Thus the number of holes at f−2 and f+1 is exactly the number of vertices at distance C. This also supplies explicit missing Hamilton residues via the common factors below. The graph diameter computation is O(D) time and O(D) memory by integer buckets (edge costs at most5, no distance exceeds3(D−1)). It does not assert a polylogarithmic procedure.

## Proof

As in source, put A=a+c,B=b+c, 2A+3B=M, 0≤c≤min(A,B), c=2s+epsilon. At odd M=2u+1, write B=1+2t,A=u−1−3t, then t≥s and 3t+2s≤u−1−epsilon. Set x=t−s; now x,s≥0 and 3x+5s≤u−1−epsilon. The varying alpha exponent, reversing sign, is t−w s=x+v s. The actual H is 3^(u−1)*5*lambda^epsilon*alpha^(-z), hence the two cosets have extents F(u−1) and F(u−2).

At even M=2u write B=2t,A=u−3t. For epsilon=0, t≥s and 3t+2s≤u, giving x=t−s and extent F(u); common H factor 3^u. For epsilon=1, t≥s+1, 3t+2s≤u−1; subtract s+1 from t so 3x+5s≤u−4, and H common factor 3^u lambda alpha^(-1). This proves both formulas and the sharp odd/even parity law by comparing cutoffs to C. Each shortest path can be decoded into actual block counts via these inverse variables, with no negative multiplicities.

## Exact new precision table

For n=3..25 (2^n modulus), f is:
11,23,47,95,101,119,159,217,323,557,987,1117,1393,1743,2777,3987,5337,7975,10813,15473,25383,46123,86547.
Equivalently C=(f−5)/2. Every one of these 23 tested cyclic groups has a UNIQUE farthest vertex; not a general theorem about all odd v (counterexample D128,v47 has two farthest vertices). At n9, w16, v113, C77 at unique z37. Thus f159, f+1=160 misses exactly 3^80 lambda alpha^(-38)=87 modulo512, reproducing the archived check. The n25 graph has 8,388,608 vertices and C43,271. For the coupled modulus 512*7^k, k=1,2,3 respectively, exact first full sizes are 319,869,1981 (D384,2688,18816). The definition of 'full' in the latter is the allowable half, not the whole unit group.

## Replay (bounded-weight Dial search)

```python
from array import array
f_expected=[11,23,47,95,101,119,159,217,323,557,987,1117,1393,1743,2777,3987,5337,7975,10813,15473,25383,46123,86547]
def distances(D,v):
 inf=2**30; dist=array('i',[inf])*D; dist[0]=0
 buckets=[[] for _ in range(6)]; buckets[0].append(0)
 d=c=0
 while c<D:
  b=buckets[d%6]; buckets[d%6]=[]
  for x in b:
   if dist[x]!=d: continue
   c+=1
   for y,k in [((x+1)%D,3),((x+v)%D,5)]:
    if d+k<dist[y]:
     dist[y]=d+k; buckets[(d+k)%6].append(y)
  d+=1
 return dist
w=0
for n in range(3,26):
 P=2**n; D=2**(n-2)
 alpha=27*pow(25,-1,P)%P; lam=17*pow(15,-1,P)%P
 if pow(alpha,w,P)!=lam*lam%P: w+=D//2
 assert pow(alpha,w,P)==lam*lam%P
 d=distances(D,(1-w)%D); C=max(d); assert 2*C+5==f_expected[n-3]
 assert d.count(C)==1
 print(n,2*C+5,C)
for k,expected in [(1,319),(2,869),(3,1981)]:
 P=512*7**k; D=128*3*7**(k-1)
 alpha=27*pow(25,-1,P)%P; lam=17*pow(15,-1,P)%P
 w=next(i for i in range(D) if pow(alpha,i,P)==lam*lam%P)
 assert 2*max(distances(D,(1-w)%D))+5==expected
```

Three archive routes: S332 size/parity/Galois address, S298 Apéry minima of a renewable translation graph, S327 min-plus full-unit exact clock. User's 3+5 visible/hidden partition corresponds here to literal digit-dependent distances, rather than assuming independent phase bits. This determines every fixed-size hole in this raw scalar alphabet (which remains supported on the three primes 3,5,17); no absolute Chan–Pak, Collatz, or general square-root worst-case size theorem is claimed.
