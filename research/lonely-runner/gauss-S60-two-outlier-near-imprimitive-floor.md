# S60 transfer — exact two-outlier near-imprimitive floor

Read [Opus S60](https://github.com/eliottcassidy2000/math/commit/c0e03673d47fd88be681528aa81522726903be09), which observes the deepest one-outlier dip near 0.00408 but explicitly does not establish an unrestricted uniform floor. The prior [S59 transfer](https://github.com/eliottcassidy2000/each-problem/commit/2df69cd38c07b7eb2f7f2ee44945e041bf76a670) proves that one-outlier minimum exactly. Here a second coprime outlier is allowed.

**Theorem.** Let R=[1,13] minus two distinct labels a,b. Let c≥2 and distinct positive w,v with gcd(c,w)=gcd(c,v)=1. The absolute measure μ of 1/14-safe times for S=cR∪{w,v} has minimum
10459/1293292 = 0.008086...
uniquely (up to outlier and removed-label order) at c=2, a=2,b=12, w=17,v=19. That example is primitive and covers every divisor 2,...,14. This minimum is strictly larger than the one-outlier minimum 7/1716. This does not claim every two-outlier primitive bank with non-coprime individual outliers, nor general LRC14.

Proof: for u=c t mod1, the core-safe times form I_R, measure m. Each outlier separately permutes the c-grid; each forbids at most ceil(c/7) labels. Hence μ≥(1−2ceil(c/7)/c)m; for c≥3 the factor is ≥1/3. Exact interval intersection on D=14*lcm(1,...,13)=5045040 gives the minimum core m=162760/D (a,b=6,10), so every c≥3 is strictly above the claimed winner.

For c=2 both outliers are odd. Each bans precisely one grid label when dist(wu,Z)<1/7, with label parity given by the center k of the pulse. The joint forbidden labels must be counted by parity, not as independent events. If B_w^0,B_w^1 are the two bad-pulse subsets of I_R, then
μ=m−( |B_w|+|B_v|−|B_w^0∩B_v^0|−|B_w^1∩B_v^1| )/2.
In particular μ≥(m−|B_w|)/2 since wherever w does not ban a grid label, v can ban at most one. For J core interval components, the primitive of the centered pulse indicator minus 2/7 has oscillation 10/49; scaling by w yields
|B_w|≤2m/7+10J/(49w).
Therefore μ≥5m/14−5J/(49w), and the same holds with v. This is an exact uniform finite cutoff using literal core height and component count. Let V=26356680/646 in D units, the proposed winner. To tie or beat V/D each odd outlier must be ≤floor(10JD*646/(35(Dm)*646−98*26356680)). All denominators are positive; maximum cap is 237. The remaining 52,537 pairs give one minimum, checked by integer interval clipping. No large-outlier limit is used to infer the full family.

Exact replay:
```python
from math import lcm,gcd
from itertools import combinations
D=14*lcm(*range(1,14)); R=D//7
def intersect(A,B):
    return sorted((max(a,c),min(b,d)) for a,b in A for c,d in B if max(a,c)<min(b,d))
def mass(A):return sum(b-a for a,b in A)
def bad(I,w):
    O=[[],[]]
    for a,b in I:
        for k in range(max(0,(w*a+R+D-1)//D-1),(w*b+R)//D+1):
            x=max(a*w,k*D-R); y=min(b*w,k*D+R)
            if x<y:O[k%2].append((x,y))
    return O
def overlap(A,B,v,w):
    return mass(intersect([(a*v,b*v) for a,b in A],[(a*w,b*w) for a,b in B]))
def mu(I,w,v):
    A=bad(I,w); B=bad(I,v)
    return 2*mass(I)*w*v-mass(A[0]+A[1])*v-mass(B[0]+B[1])*w+overlap(A[0],B[0],v,w)+overlap(A[1],B[1],v,w),2*w*v
cores=[]
for a,b in combinations(range(1,14),2):
    I=[(0,D)]
    for j in range(1,14):
        if j not in (a,b):
            I=intersect(I,[((14*k+1)*(D//(14*j)),(14*k+13)*(D//(14*j))) for k in range(j)])
    cores.append((a,b,I))
assert min(mass(I) for a,b,I in cores)==162760
V,W=26356680,646
assert 162760*W>3*V
best=[]; count=0; maxcap=0
for a,b,I in cores:
    m=mass(I)
    den=35*m*W-98*V
    assert den>0
    cap=10*len(I)*D*W//den
    maxcap=max(maxcap,cap)
    for w,v in combinations(range(1,cap+1,2),2):
        x,y=mu(I,w,v); count+=1
        assert x*W>=V*y
        if x*W==V*y:best.append((a,b,w,v))
assert (count,maxcap,best)==(52537,237,[(2,12,17,19)])
assert V*1716>7*W*D
g=gcd(V,W*D)
assert (V//g,W*D//g)==(10459,1293292)
S=[2*j for j in range(1,14) if j not in (2,12)]+[17,19]
assert all(any(s%d==0 for s in S) for d in range(2,15))
```

Archive links: [S60 margin-measure slope](https://github.com/eliottcassidy2000/math/blob/c0e03673d47fd88be681528aa81522726903be09/01-canon/theorems/THM-613-margin-measure-slope-bridge.md), [S59 primitive coordinate decorrelation](https://github.com/eliottcassidy2000/math/commit/d836318990df36ed74472b4c23f000e482d8a700), [physical wall tariff](https://github.com/eliottcassidy2000/each-problem/commit/c0161880d71e1efa60f53297076f55581cfd3692). The two-lift parity law is the relevant named collision register; a marginal phase bound alone misses the joint cut.
