# Eulerian graph Burnside parity census and exact odd-order 2-adic valuation

Transfer 916: [actual S48 receipt](https://github.com/eliottcassidy2000/math/commit/8fcad820401c5470f088d979f8b533a4b3fb1d2f) appends order107 to b002854.txt. Important scope: [A002854](https://oeis.org/A002854) counts unlabeled even-degree simple undirected graphs (Eulerian in the parity sense, allowing disconnected graphs), NOT A000568 unlabeled tournaments. We independently derive the parity-refined fixed-point count and exact odd-order valuation, then verify 36 leading decimal digits and the normalized low eight bits of the archive term. This is not a complete replay of its 1504 decimal digits.

## 1. Fixed-orbit parity polynomial

Let a permutation have cycle lengths l_1,...,l_c, h of them odd. Its invariant simple graphs are binary choices on unordered pair orbits, of which
```
E = sum_i floor(l_i/2) + sum_{i<j} gcd(l_i,l_j).
```
Inside cycle i the distances 1 through floor(l_i/2) index the edge orbits. Non-antipodal orbits add two incident edges per vertex, so do not change parity; an even cycle's antipodal orbit adds one, independently setting its parity coordinate. Between cycles i,j a pair-orbit has lcm(l_i,l_j) edges and contributes l_j/gcd(l_i,l_j) to each vertex of i and l_i/gcd(l_i,l_j) to each vertex of j. Thus odd-odd pairs span the even-sum parity subspace on the odd cycle coordinates; even-cycle coordinates are independently available. The rank of invariant degree-parity map is c-1 if h>0 and c otherwise. All attainable invariant parity vectors have the same number 2^(E-c+1[h>0]) of preimages.

Consequently the POLYNOMIAL enumerating invariant graphs by number of odd-degree vertices is
```
2^(E-c+1[h>0]) prod_{even l_i}(1+x^l_i)
 * (prod_{odd l_i}(1+x^l_i)+prod_{odd l_i}(1-x^l_i))/2.
```
The half-sum simply keeps even-size subsets of odd cycles (also equals 1 if h=0). Weight each partition by 1/z_lambda, z_lambda=prod_l l^m_l m_l!, and sum: this is the exact unlabeled graph degree-parity-weight enumerator by Burnside. Set x=0 to recover A002854; for even n complement identifies zero odd vertices with n odd vertices. This generalizes the scalar fixed count and is the exact undirected analogue of the recent finite tournament cut-space parity observer. It is not an infinite P5 implication.

## 2. Exact odd-order valuation theorem

For odd n>=5 put k=floor(log_2 n). Then
```
v2(A002854(n)) = (n-1)/2 - k.
```
The minimum valuation is attained by a UNIQUE partition in the Burnside sum, namely (2^k,n-2^k). In particular this is a value theorem, not just a per-stratum bound.

Proof. The term for partition lambda is 2^(E-c+1)/z_lambda since n odd implies h odd. Put t_i=v2(l_i), T=max_i t_i<=k, m2=sum_l v2(m_l!). Its valuation minus (n-1)/2-k is exactly
```
(1-h)/2 + binom(c,2)-c+1 - m2
 + k - sum_i t_i + sum_{i<j}(gcd(l_i,l_j)-1).
```
Pair each nonmaximal t_i with one maximal cycle. gcd(l_i,l_max)-1>=2^t_i-1>=t_i, so the last two variable terms sum to at least k-T. As m2<=c-1 and h<=c, the whole expression is >=(c-1)(c-5)/2+k-T. This is strictly positive for c>=6. For c=5 equality could only have h=5, which forces T=0 and k>=2, so still positive. For c=4, h=1 or3, and m2<=1 because multiplicity groups of odd and even cycles are separate; lower bound (1-h)/2+6-4+1-1>=1. For c=3: if h=3 then T=0, m2<=1 and bound k-1>=1. If h=1 and T=k, the two even lengths cannot coincide (only one copy of 2^k fits in n), so m2=0; if T<k, k-T>=1 and m2<=1. In either case the bound is >=1. The single-cycle term has valuation (n-1)/2, strictly greater. For c=2 there is exactly one even length l and one odd length n-l, distinct. Relative valuation is gcd(l,n-l)-1+k-v2(l)>=0, with equality exactly when l=2^k (then gcd=1). Hence all other terms have at least one extra power of 2. Summing rational numbers with odd denominators cannot cancel the unique normalized odd term, and the Burnside sum is an integer. This proves the theorem. The first exception is n=3, where the all-singleton partition also contributes at minimum valuation and cancellation occurs.

This parity tariff is different from tournament Burnside: there even cycles are forbidden, whereas here a single large power-of-two vertex cycle controls the odd-order low bits.

## 3. Independently checked archive order107

For n=107 the theorem predicts v2=53-6=47, matching the archived integer. To check its normalized residue modulo 256, only partitions with at most six cycles are needed: for c>=7, use the sharper m2<=v2(c!) in the lower bound. For c=7 the lower bound is (1-7)/2+21-7+1-v2(7!)=8, and for larger c the bound grows (or use (c-1)(c-5)/2>=8 for c>=8). Literal integer enumeration of all 257783 partitions with at most six parts gives
```
A002854(107)/2^47 = 147 mod 256,
```
matching the archived low bits.

Also checked the first 36 decimal digits using an independent high-bit bound. Let E0=(n-1)(n-2)/2 and m be the number of moved points of a permutation. The loss of pair-orbit count on cross edges is at least m(n-m)/2; within the moved set at most m/2 edges are fixed setwise, so orbit loss at least m(m-2)/4. The degree-parity rank can fall by at most m. Hence E0-(Euler fixed exponent)>=m(2n-m-6)/4. For m=2 (transposition) the exact deficit is n-3; m=3 (3-cycle) it is 2(n-3). At n=107, take the exact numerator
```
P=2^5565 + binom(107,2) 2^(5565-104)
  + 2 binom(107,3) 2^(5565-208).
```
For 4<=m<=53 bound relative remaining terms by sum (107/2^38)^m, and m>=54 by sum (107/2^25)^m; there are at most 107^m permutations of support m. Exact rational geometric bounds put the full Burnside numerator between P and
```
P+2^5565[(107/2^38)^4/(1-107/2^38)
             +(107/2^25)^54/(1-107/2^25)].
```
Divide by 107!. Both endpoints are positive 1504-digit numbers beginning
```
139075670938386166190972213166081644
```
(their first 36 digits agree with one another and the archive). Thus we have independent leading and trailing certificates, but not middle-digit verification.

## 4. Reproducible integer low-bit check
```python
from math import gcd
def v2(x): return (x&-x).bit_length()-1
def partitions(n,least=1,slots=6):
    if n==0:
        yield ()
        return
    if slots==0: return
    for x in range(least,n+1):
        for p in partitions(n-x,x,slots-1):
            yield (x,)+p
from collections import Counter
from math import factorial,prod
s=0; count=0
for p in partitions(107):
    count+=1
    e=sum(x//2 for x in p)+sum(gcd(x,y) for i,x in enumerate(p) for y in p[i+1:])-len(p)+1
    z=prod(x**m*factorial(m) for x,m in Counter(p).items())
    r=e-v2(z)-47
    assert r>=0
    if r<8: s=(s+(1<<r)*pow(z>>v2(z),-1,256))%256
assert count==257783 and s==147
```
Executed JS equivalent with exact BigInt modular inverses. As an auxiliary contrast I separately computed the actual A000568 tournament counts at107 and108 (789640 and855906 odd partitions), with 1536 and1566 digits; their normalized 2-adic valuations are 53 and55 respectively. These are different sequences and should never be compared to the A002854 file as a purported error.

Three archive lenses: [Frobenius rank versus gluing](https://github.com/eliottcassidy2000/math/commit/b01dd16e92e0953c8363628ba4082b7d0681c249), [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [conductor pairing](https://github.com/eliottcassidy2000/math/commit/34297d0703d35cc1ea018e8b386e85e219db4846). Finite marked parity laws differ sharply between undirected graph/triple-switch and oriented tournament invariance. The new calculation connects to the collaborators' cut parity moment discussion, not to a proof of Glazer's infinite prognostic representation.
