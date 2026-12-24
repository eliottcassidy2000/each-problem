# Exact all-height one-hole AP13 spectrum: complete DC dispatch for arbitrary scale and one tail

Rotation 3693, [Klein S266](https://github.com/eliottcassidy2000/math/commit/b8330a029b358967f7e9798170e6ec06168712aa). The source correctly breaks the global empty Farey window with GW and 3/41, and the global DC 1/13 floor with the deep well. Here close an entire infinite family, not just these three points. Let B_x={1,...,13} minus {x}, 1<=x<=13. Let V=g B_x union {w} have thirteen distinct positive speeds and gcd1. Every such DC family has M>=14/183, with equality uniquely at g=1,x=13,w=182. For x!=13 all DC charts are strictly above 1/13. These are scoped results; no assertion that general compressed or uncompressed DC reduces to one hole.

## 1. Exact transfer for all g>=2

Each B_x has gcd1. Therefore primitivity means gcd(g,w)=1. Set m_x=M(B_x); these core maxima are
(2/15,2/17,2/17,2/19,2/19,2/23,1/7,1/8,1/9,1/10,1/11,1/12,1/13).
At any maximizing core time u, there are g lifted times (u+j)/g. The tail sees a translated complete g-grid of phases because gcd(g,w)=1. Its open danger arc at threshold m_x has length 2m_x<=2/7; at most ceil(2g/7)<g sites fail. Some lift has tail distance >=m_x, and the core alone bounds M<=m_x. Consequently M(V)=m_x EXACTLY for every g>=2 and every primitive allowed tail, not just for far tails. The core table is verified by rational pair-sum/half-landing enumeration below. For x=13 this generalizes the all-scale 1/13 compressed equality ray and does not assert equality uniqueness over all other DC shapes.

## 2. Exact unscaled strict threshold with one removed nonterminal speed

For g=1, if w=x the full AP13 is restored and not DC (missing divisor 14); otherwise w>=14. For x<=12, B_x has a nonempty open rho=1/13 safe set. Enumerate its components by rational band endpoints (k±rho)/v, testing midpoints. Let L be maximum component length. If M(B_x union {w})<=rho, the open component must lie in a single connected closed tail danger arc of length 2rho/w, so necessarily w<=floor(2rho/L). This caps all possible counterexamples independent of ambient height.

|x|M(B_x)|L|max candidate w|tests w>=14|
|--:|--:|--:|--:|--:|
|1|2/15|11/338|4|0|
|2|2/17|9/676|11|0|
|3|2/17|3/286|14|1|
|4|2/19|7/1144|25|12|
|5|2/19|7/1170|25|12|
|6|2/23|1/572|88|75|
|7|1/7|9/676|11|0|
|8|1/8|10/819|12|0|
|9|1/9|8/845|16|3|
|10|1/10|6/1183|30|17|
|11|1/11|1/156|24|11|
|12|1/12|1/455|70|57|

Exactly 188 candidate tails tested by interval containment; the only six with M<=1/13 are
    (x,w,M)=(6,69,3/40),(10,20,2/27),
      (12,24,1/14),(12,36,3/41),(12,48,4/53),(12,60,1/13).
Every one is non-DC (none w divisible by 14). Hence ALL unscaled DC charts with x<=12 clear 1/13 strictly, including all w above 88. This gives exact one-hole coverage of the subfloor window, not a sampled counterexample catalogue.

## 3. Entire Goddyn-Wong hole ladder, no asymptotic argument

For B_12={1,...,11,13}, M=1/12. If 12 does not divide w, t=1/12 reaches 1/12, hence equality. If w=12m (m>=1), the exact formula is

    M(B_12 union {12m}) = max(1/14,m/(12m+5)).

Here m=1,2 produce AP13,GW respectively at 1/14; m=3 gives 3/41; m=4 gives 4/53; m=5 gives 1/13. All m>=6 strictly above 1/13. Proof uses the following complete strict-safe components at height 1/14 (from the exact endpoint enumeration):
    (15/182,13/154), (29/70,41/98),
    (57/98,41/70), (141/154,167/182).
They contain exactly the four 1/12 peaks a/12 for a=1,5,7,11. On each component the core is bounded by the two incident binder lines meeting at that peak. At a=1 these have slope magnitudes 13 and 11; at a=5, 5 and 7; reflection gives the other two. Thus on these components f_B(t)<=1/12-5|t-a/12|.

If r=max(1/14,m/(12m+5)) and f_B(t)>r, then |t-a/12|<(1/12-r)/5, so ||12m t||<=12m |t-a/12|<r. Upper bound. For m>=3 choose t=5/12-(1/12-r)/5=(5m+2)/(12m+5). This lies on the left straight flank of the 5/12 component: endpoint 29/70 and peak 5/12 bind at height 1/14 and 1/12 by speed 5; all other runners stay above the affine chord because each distance is concave between its zeros and there are none on the component. Tail distance is r. For m=1,2 use time 1/14, since none of the speeds is divisible by 14. This proves formula without scanning any outsider denominators.

DC requires 14|w, so w divisible12 iff w=84k. The exact DC minimum in this hole family is 7/89 at w=84; other multiples of 14 not divisible12 attain 1/12. This sharpens the mere non-DC window observation, with actual minimum on an unrestricted tail axis.

## 4. Terminal hole, the deep-well ladder, exact all w

B_13=AP12, M=1/13. If 13 does not divide w, t=1/13 gives exact M=1/13. If w=13m, m>=1, then M=m/(13m+1). Let r=m/(13m+1)>=1/14. Exact endpoint enumeration at height 1/14 gives twelve strict-safe components, each containing one of the twelve maxima a/13 (a=1,...,12). Every component lies between consecutive union landings, so each runner distance is concave there; their min is concave and piecewise affine with nonzero integer slopes of magnitude >=1. Hence if f_B(t)>r then |t-a/13|<1/13-r. Tail distance <=w|t-a/13|<r (since w(1/13-r)=r). Equality at t=m/(13m+1): all core phases lie in [t,1-t], and w*t=m-t. DC forces w divisible lcm(13,14)=182, and m/(13m+1) increases, so minimum is 14/183 at m=14. At g>=2 section1 gives 1/13. This completes the full one-hole theorem.

## 5. Exact finite certificate and replay

Pure Python rational arithmetic. Each pair-sum/half-landing bank includes all maxima; distinct positive speeds have piecewise linear folded phases, whose increasing/decreasing crossings occur at pair sums (or a self peak). Difference crossings with equal signs cannot supply a local max. For the terminal component check require exact distinct peak a/13 in each strict-safe interval, and no other components.

```python
from fractions import Fraction as F
from itertools import combinations
rho=F(1,13)
def f(B,t):return min(min(v*t%1,-v*t%1) for v in B)
def peak(V):
    E={F(k,q) for a,b in combinations(V,2)
         for q in [a+b] for k in range(q)}
    E|={F(k,2*v) for v in V for k in range(2*v)}
    return max(f(V,t) for t in E)
def comps(B,r):
    E=sorted({F(0),F(1)}|{
       (F(k)+s*r)/v for v in B for k in range(v+1)
       for s in [-1,1] if 0<(F(k)+s*r)/v<1})
    return [(a,b) for a,b in zip(E,E[1:]) if f(B,(a+b)/2)>r]
hits=[];n=0
for x in range(1,13):
    B=[v for v in range(1,14) if v!=x]
    C=comps(B,rho);L=max(b-a for a,b in C)
    cap=(2*rho/L).__floor__()
    for w in range(14,cap+1):
        n+=1
        if all(any(F(j)-rho<=w*a and w*b<=F(j)+rho
                   for j in range(max(0,int(w*a)-1),int(w*b)+2))
               for a,b in C):
            V=B+[w]
            assert not all(any(v%q==0 for v in V) for q in range(2,15))
            hits.append((x,w,peak(V)))
assert n==188 and hits==[(6,69,F(3,40)),(10,20,F(2,27)),
    (12,24,F(1,14)),(12,36,F(3,41)),(12,48,F(4,53)),(12,60,F(1,13))]
C=comps(list(range(1,13)),F(1,14))
assert len(C)==12
assert all(l<F(a,13)<r for a,(l,r) in enumerate(C,1))
C=comps(list(range(1,12))+[13],F(1,14))
assert C==[(F(15,182),F(13,154)),(F(29,70),F(41,98)),
   (F(57,98),F(41,70)),(F(141,154),F(167,182))]
```

The 188 cases are derived from interval length, not a finite ambient height assumption. Formula tested independently on GW ladder m=2..30, exact rational pair-sum maxima.

## 6. Cross-source dictionary

- [Common physical words near guard capacity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/phase-window-common-physical-witness.md): retained physical masks, not total density, decide simultaneous realization. The core components above are literal connected intervals: each must be killed by a single connected danger arc, so their largest width gives a sharp finite tail compiler.
- [AP hole to piecewise rational maximin](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s55-ap-hole-to-piecewise-rational-maximin.md) supplies exactly the signed-flank strategy. Here apply it to two special ladders, and exhaust every other one-hole core via the component cap.
- [13 real-quadratic conductor vs power-ladder degree](https://github.com/eliottcassidy2000/numerology/blob/main/13/real-quadratic-conductor-and-power-ladder-degree.md): two unrelated arithmetic roles of 13; our terminal 13 clock has field-unit lift symmetry whereas GW hole uses composite 12. No identification with quadratic fields or power identities claimed.
- Peer Euclid S128 union-aware forest budget motivates retaining positive overlap rather than summed danger. Here one tail cannot use any disconnected benefit: every named open component must fit one closed danger arc. The bound remains valid whatever other components the same tail covers. The more-than-one-tail extension needs his union accounting (our preceding Boxeph S22 closed AP12 minus one plus two tails).

The universal DC floor remains open. The 14/183 minimum here coincides with the known deep well, while the GW hole has a distinct 7/89 DC minimum. No claim of all-family equality classification.
