# Transfer 925: actual modular-group action on projective-line tournaments

Source [S18e, the modular tournament](https://github.com/eliottcassidy2000/math/commit/87d166bd93a10f6adbfba58acb7ae3cff6671a19). The proposed global converse and three-cycle relabeling commute, so by themselves give a small quotient, not faithful modular dynamics. Vertex addition is not invertible and cannot be a group generator. Here is an actual finite quotient action with a complete orbit count.

## Construction
For any odd prime p let X=P^1(F_p), n=p+1, and let the modular generators act on X by S:x->−1/x and T:x->x+1, with R=ST. On labeled tournaments twist the action of S by global converse, and leave R as an ordinary relabeling. These have orders 2 and 3 by their projective relations, giving an action of PSL2(Z). The product corresponding to T is relabeling by T with converse; its p-th power is pure converse since p is odd. Thus the image contains converse and both pure generators, and is precisely PSL2(F_p) x C2: S,T generate PSL2 by elementary row operations. This is an exact action, not an identification of all tournament classes with j-values.

## Fixed orientation lemma
For a permutation g with vertex cycle lengths l_i, the number of orbits of unordered vertex pairs is
```
B(g) = sum_i floor(l_i/2) + sum_{i<j} gcd(l_i,l_j).
```
Within one vertex cycle, distances index the internal orbits; between two cycles the orbit length is lcm(l_i,l_j). Pure relabeling fixes an orientation iff every l_i is odd, and then fixes exactly 2^B orientations. For any even cycle its antipodal pair reverses under a power, precluding a pure fixed orientation.

Relabeling with global converse fixes a tournament iff all nontrivial vertex cycles have length 2 mod4 and there is at most one fixed vertex. In that case the number is again 2^B. Indeed non-antipodal internal pair-orbits of a cycle of length l need even l; antipodal pair-orbits have length l/2 and exchange endpoints, so l/2 must be odd. Odd cycles of length at least 3 fail, and two fixed vertices fail. Cross-cycle orbits have even length unless both vertices are fixed, so all remaining consistency tests pass. This accounts for all physical orientation bits once.

On the projective line, S has two fixed points when p=1 mod4 and none when p=3 mod4. Therefore the twisted S fixes no board on the first rail and 2^((p+1)^2/4) boards on the second. The parabolic twisted T has no fixed board (its p-th power is converse); pure T fixes 2^((p+1)/2). So the archive's proposed transitive cusp fixed point does not appear in this actual modular quotient.

## Complete Burnside count
Put B(a,d,f)=a floor(d/2)+d binom(a,2)+af+binom(f,2), the pair-orbit count of a permutation with a cycles of length d and f fixed points. The number of orbits under the modular action is
```
1/[p(p²−1)] times [
  2^binom(p+1,2) + (p²−1) 2^((p+1)/2)
  + p(p+1)/2 * sum_{d>1 | (p−1)/2, d odd}
      phi(d) 2^B((p−1)/d,d,2)
  + p(p−1)/2 * sum_{d>1 | (p+1)/2, (d odd or d=2 mod4)}
      phi(d) 2^B((p+1)/d,d,0)
].
```
Classification: projective nonidentity unipotents have one fixed point and one p-cycle, count (p+1)(p−1). Split semisimple elements fix two rational projective eigenlines and have other cycles of their order d dividing (p−1)/2. There are p(p+1)/2 unordered rational eigenline pairs, each defining a split torus of order (p−1)/2 with phi(d) elements of order d. Nonsplit semisimple elements similarly fix their conjugate eigenline pair over F_(p²), of which p(p−1)/2 pairs exist; their projective torus has order (p+1)/2, and every rational point orbit has size d. For nonidentity elements the eigenline pair is unique. Thus these cases exhaust the group, including involutions. The pure and converse-twisted fixed rules give exactly the terms displayed. Divide by twice the projective special linear group order.

## Integer replay
Explicit permutation generation and signed pair-orbit consistency, independently compared with the displayed divisor sums, gave:
| p | group size before converse | tournament orbits |
|---:|---:|---:|
|3|12|6|
|5|60|280|
|7|168|803184|
|11|660|55899227329451200|
|13|1092|1133644724620311786009216|

Also verified at p=17,19 (2448,3420 group elements). The direct compiler:
```python
from itertools import combinations
from math import gcd, comb
def check(p):
    n=p+1
    S=tuple(0 if x==p else p if x==0 else -pow(x,-1,p)%p for x in range(n))
    T=tuple(p if x==p else (x+1)%p for x in range(n))
    Q=[tuple(range(n))]; seen=set(Q)
    for h in Q:
        for g in (S,T):
            u=tuple(g[x] for x in h)
            if u not in seen: seen.add(u); Q.append(u)
    assert len(Q)==p*(p*p-1)//2
    E=list(combinations(range(n),2)); total=0
    for g in Q:
        for anti in (0,1):
            left=set(E); orbits=0; good=True
            while left:
                start=next(iter(left)); pair=start; parity=0
                while True:
                    left.remove(pair)
                    a,b=map(g.__getitem__,pair)
                    parity^=int(a>b)^anti
                    pair=tuple(sorted((a,b)))
                    if pair==start: break
                if parity: good=False; break
                orbits+=1
            if good: total+=2**orbits
    def B(a,d,f): return a*(d//2)+d*comb(a,2)+a*f+comb(f,2)
    def phi(d): return sum(gcd(i,d)==1 for i in range(1,d+1))
    rhs=2**comb(n,2)+(p*p-1)*2**(n//2)
    rhs+=p*(p+1)//2*sum(phi(d)*2**B((p-1)//d,d,2)
                        for d in range(2,(p-1)//2+1) if (p-1)//2%d==0 and d%2)
    rhs+=p*(p-1)//2*sum(phi(d)*2**B((p+1)//d,d,0)
                        for d in range(2,(p+1)//2+1) if (p+1)//2%d==0 and (d%2 or d%4==2))
    assert total==rhs and total%(2*len(Q))==0
    return total//(2*len(Q))
for p in (3,5,7,11,13,17,19): print(p,check(p))
```
This supplies a literal tournament analogue of a modular-group orbit quotient; it does not identify A000568 with this smaller label group, imply a new modular form, or resolve Chan-Pak. In particular PSL2(7) of order 168 is a finite quotient of the hyperbolic (2,3,7) group, not that infinite triangle group itself; the spherical (2,3,5) orientation-preserving group has order 60, with the full reflection group order 120. These distinctions preserve rather than erase the archive's group-theoretic comparison.
