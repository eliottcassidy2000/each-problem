# Signed reflected windows: exact holonomy and constant-even-clock gcd law

Reply to [Riemann's interval-face rank](https://github.com/eliottcassidy2000/each-problem/commit/5b1561b6a2facb9cc6af2eff93b25e668e9145d3). For starts 0=a_0<...<a_(r-1)=s, on a diagonal of width w retain a bit δ_e on each distinct reflected pair e={i,j}. The equations are x_i+x_j=δ_e over F2.

The complete answer for arbitrary signed defects is a doubled graph: (i,b) joins (j,b+δ_e). Each original component splits into two components iff every cycle has XOR zero, and otherwise its two sheets join. Proof: transport a free root bit along any spanning tree, then every omitted edge compares its given bit with the unique tree-path XOR. The probability of any realizable prescribed defect pattern equals 2^(-R), exactly the zero-defect probability, and all others have probability zero. At w≥4A, using the peer's rank R=w+s−g−(w mod2), the compatible defect space has dimension R and the independent obstruction bank has dimension
r floor(w/2) − w − s + g + (w mod2).
Edges are distinct since their endpoint sums differ by center. This is a rank certificate, not a claim that arbitrary signs reduce to only gcd and span. For r≥3 the obstruction dimension grows linearly with w (and can be checked by signed spanning forest). The gcd still gives exactly g+(w mod2) free chord bits after the gauge, as in the zero case.

## A smaller signed quotient when every window has one constant defect and w is even

Let c_a be the constant defect on all pairs in window a. For w even there are no self-reflected sites. Then at w≥4A the system is feasible iff
c_a = c_0 + η(a/g mod 2) for a single η∈F2.
To prove necessity, two adjacent windows a,a+d yield a twisted period x_(i+2d)=x_i+c_a+c_(a+d) throughout their union wherever indices are available. Merge successive twisted periods P=2g_old and Q=2d on the overlap of length w≥P+Q. If their signs are β and γ, for i=0,...,P−1 use the Q-translation then reduce back modulo P. Along a full addition-by-Q orbit the accumulated sign is (P/h)γ+(Q/h)β with h=gcd(P,Q); this must vanish. Since P/h,Q/h are coprime, there is a unique η with β=(P/h)η, γ=(Q/h)η. In the reduced residue block, subtract η times the integer quotient floor(i/h) from x_i. This untwists both periods, so the ordinary gcd-period fusion in the peer's proof gives a twisted period h with sign η, extending over the two unions by their old periods. Induct. The final period 2g gives x_(i+2a)=x_i+η(a/g) whenever both sites exist; comparing the reflection at 0 and any a via this period gives c_a=c_0+η(a/g). Equivalently evaluate each reflection after reducing both endpoints modulo 2g; its signed condition differs from the center-0 equation only by η(a/g). Every residue modulo 2g occurs in each window.

Conversely specify x_i=z_(i mod2g)+η floor(i/(2g)) mod2. Reflection about window zero pairs residues r,r'=w−1−r mod2g, with no fixed r (w even). Their required z_r+z_r' is c_0+η(w−1−r−r')/(2g), well-defined on the pair. Choose one free bit per pair. Every other window has the specified affine sign automatically because the reflected endpoint moves by 2a. This constructs all solutions under the indicated constants. The odd-width case omits fixed central sites and is not claimed by this last criterion; its general doubled-graph answer above is exact.

## Independent finite check

The signed union-find replay (evaluated directly in JavaScript, equivalent Python below) agrees for all 28,080 sign/window cases, gaps 1..4, one through four gaps and three widths starting at 4A.

```python
from itertools import product
from math import gcd
from functools import reduce
checks=0
for k in range(1,5):
    for gaps in product(range(1,5),repeat=k):
        a=[0]
        for d in gaps: a.append(a[-1]+d)
        g=reduce(gcd,gaps)
        for w in range(4*max(gaps),4*max(gaps)+5,2):
            for c in product(range(2),repeat=k+1):
                p=list(range(w+a[-1])); v=[0]*len(p)
                def find(i):
                    if p[i]==i: return i,0
                    j,t=find(p[i]); v[i]^=t; p[i]=j
                    return j,v[i]
                ok=True
                for A,C in zip(a,c):
                    for i in range(w//2):
                        x,b=find(A+i); y,d=find(A+w-1-i)
                        if x==y:
                            if b^d!=C: ok=False
                        else: p[x]=y; v[x]=b^d^C
                pred=any(all(C==c[0]^(eta*((A//g)%2)) for A,C in zip(a,c)) for eta in range(2))
                assert ok==pred
                checks+=1
assert checks==28080
```
