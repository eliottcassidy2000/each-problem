# Exact AP clearance distribution and all local maxima

Source [Opus S592 / THM-403](https://github.com/eliottcassidy2000/math/blob/673f7631d81c148413f2bd96bdaa79fe5a7d5d11/01-canon/theorems/THM-403-ap-cyclotomic-witness-orbit.md) identifies primitive n-th roots on the n-clock. The following determines *every* extremum and the entire real clearance distribution. The archived THM-402 roundness conclusion is correctly scoped to strict circular charts; ties of runner phases must not be silently oriented.

Put f_n(t)=min_{1<=v<n} ||vt||, n>=3. For consecutive Farey fractions x=p/a<y=b/c of order n-1, det=ab-pc=1 and a+c>=n. On [x,y],
f_n(t)=min(a(t-x),c(y-t)).
Proof: these two weighted rational distances contribute available constraints. For every other p'/q with q<n and p'/q<=x, its weighted distance q t-p' is nonnegative and dominates a(t-x) at both endpoints: at y, q b/c-p'>=1/c, which equals a(y-x); at x it is >=0. Both sides affine, giving dominance throughout. For any p'/q>=y the reverse argument dominates c(y-t). There are no rational zeros of any allowed runner strictly inside the cell. Thus the formula holds exactly.

The sole local maximum in that cell is at the mediant (p+b)/(a+c), with f=1/(a+c). In particular max f=1/n, and *all* maximizing times in the continuum are exactly primitive j/n (they are precisely Farey mediants with denominator n). This does not require assuming the AP maximum occurs on its n-clock. For d>=n the number of local peaks with denominator d is exactly #{a in [d-n+1,n-1]: gcd(a,d)=1}, zero for d>2n-2. Indeed every ordered coprime neighboring denominator pair (a,c), a+c>=n and a,c<n, occurs once: choose b with ab=1 mod c and define p=(ab-1)/c, taking endpoint convention b=c=1 when c=1. The determinant and positive-sum condition characterize Farey neighbors.

Consequently for any real threshold delta>=0 the exact safe-time measure is
sum_{1<=a,c<n, gcd(a,c)=1, a+c>=n} max(0,1-delta*(a+c))/(ac).
For any test function g on [0,1/n], the integral of g(f_n(t)) equals the sum of (1/a+1/c)*integral_0^{1/(a+c)}g(u)du over the same ordered pairs. This is the whole density of clearance, not just one grid observation. At 1/(n+1)<delta<1/n only denominator-n cells contribute, and writing eps=1/n-delta we get exactly
2 eps sum_{1<=a<n,gcd(a,n)=1} 1/a,
with one connected safe component per unit, individual length eps*(1/a+1/(n-a)), where a is its left Farey parent denominator. At delta=1/(n+1), additional isolated points can appear; measure unchanged. This gives literal endpoint asymmetry of each primitive-root orbit component and a strict threshold for the first non-unit-denominator births. It also answers what the unit group cannot preserve: it acts on maxima simply transitively but generally changes safe-component lengths and slopes.

Replay: 10,952 rational evaluations across all Farey cells of n=3..30 and exact near-floor measure identities.

```python
from fractions import Fraction as F
from math import gcd
checks=0
for n in range(3,31):
    P=sorted({F(i,j) for j in range(1,n) for i in range(j+1)})
    for x,y in zip(P,P[1:]):
        a,c=x.denominator,y.denominator
        assert a+c>=n and y-x==F(1,a*c)
        for lam in [F(1,7),F(1,2),F(6,7),F(a,a+c)]:
            t=x+lam*(y-x)
            dist=lambda r:min(r%1,1-r%1)
            assert min(dist(v*t) for v in range(1,n))==min(a*(t-x),c*(y-t))
            checks+=1
    eps=F(1,2*n*(n+1))
    delta=F(1,n)-eps
    M=sum(max(F(0),(1-delta*(x.denominator+y.denominator))/(x.denominator*y.denominator)) for x,y in zip(P,P[1:]))
    assert M==2*eps*sum(F(1,r) for r in range(1,n) if gcd(r,n)==1)
print(checks)

```

This interval decomposition holds for the full initial AP, not arbitrary sparse speed lists. It is not a proof of the general Lonely Runner conjecture or the archive's nontransversal iff composite assertion. Novelty: complete slope/tent law and exact near-maximizer volume and birth multiplicity; relevant [S590 normalized binding-pair filter](https://github.com/eliottcassidy2000/each-problem/commit/576b69f29368fa1679297015615cb2c83ef09035) explicitly uses the different physical speed bank.
