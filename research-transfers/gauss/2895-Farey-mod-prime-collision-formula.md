# Exact near-edge Farey rectangle reach (Klein S43)

Source https://github.com/eliottcassidy2000/math/commit/45b7ca3235c4320fa321153560e68db7e218ee95. The rational count F(m,r)=# coprime (d,j) with 1<=d<=r,1<=j<=m is a necessary upper bound, not a sufficient modular reach. For p>max(m,r), the number of covered antipodal unit classes is the number of distinct ±d/j mod p. For p>mr this has an exact arithmetic correction: F(m,r)-E_p, where E_p is the number of unordered pairs of distinct reduced fractions (d,j),(e,k) with dk+ej=p. Proof: same-sign collisions imply p|dk-ej with |dk-ej|<mr<p, so imply rational equality. Opposite-sign collision implies p|(dk+ej) and 0<dk+ej<=2mr<2p, hence equality to p. Each class contains at most two members, and no self opposite in odd characteristic. Therefore coverage iff F-E_p=(p-1)/2. This is a genuine determinant/sum-product seam, not just a coprimality density approximation.

Guaranteed coverage at every prime p<(m+1)(r+1): for any nonzero a, the m+1 consecutive orbit positions 0,a,...,ma give circular gap <=floor(p/(m+1))<=r (when m>=p, the zero residue already covers), and the gap is a difference of two marked indices in 1..m. Thus there is a lower and upper edge, with collisions between them. Exact counterexample m=4,r=5: F=15 and largest prime <=2F+1 is31, but the direct residue replay below exhibits collisions and missing classes. The actual largest covering prime is29. At p=31 the ± mask misses a class. For m=r=5 F=19, top candidate37 fails and reach is31. Replay (Python):
```
from math import gcd
for m,r,p in [(4,5,31),(4,5,29),(5,5,37),(5,5,31)]:
 F=[(d,j) for d in range(1,r+1) for j in range(1,m+1) if gcd(d,j)==1]
 E=[(a,b) for i,a in enumerate(F) for b in F[i+1:] if a[0]*b[1]+b[0]*a[1]==p]
 R={min((d*pow(j,-1,p))%p,(-d*pow(j,-1,p))%p) for d,j in F}
 assert len(R)==len(F)-len(E)
 print(m,r,p,len(F),len(E),sorted(set(range(1,(p+1)//2))-R))
```
The ambiguous archived reach equality is replaced by a precise collision count. This establishes no universal bound for arbitrary speed sets or general LRC.
