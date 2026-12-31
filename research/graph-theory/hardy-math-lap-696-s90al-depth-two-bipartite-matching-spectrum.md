# Transfer 696 — exact depth-two bipartite line-graph width spectrum

[S90al source](https://github.com/eliottcassidy2000/math/commit/e1add4cd7a9fda6f854e340c7e58fb2af3ef357e) asks for independence-polynomial realizability in other graph classes. Corrections: I(G,2) is always odd, and cliques (also interval, perfect, claw-free and line graphs of stars) realize every positive odd number. Arbitrary nonnegative integer coefficients are not all realizable (e.g. 1+x+2x²). The archive's weighted path recurrence yields I(P_n,2)=(2^(n+2)-(-1)^n)/3, not Fibonacci numbers. Its unweighted arbitrary-width and Chan–Pak conclusions do not follow.

## Exact theorem

Let G range over finite simple bipartite graphs with m edges and matching number at most two. Then its line graph has I(L(G),x)=1+mx+px², with exactly the following possible p:
{0} union over integers 1<=a<=floor(m/2) of the integer intervals [a(m-a-1), a(m-a)].
For connected G (isolated vertices discarded), replace each right endpoint a(m-a) by a(m-a)-1, retaining 0 for a star. These statements include all depths at most two; exact depth two means p>0.

For m>=1 define r=floor((m-1)/3). Among all nominal coefficients 0<=p<=floor(m²/4), precisely r m - 3r(r+1)/2 are missing. The fraction of admissible coefficients tends to 1/3. In particular the smallest positive coefficient for m>=3 is m-2; for m=2 it is 1. This is an actual width-gap law, even though the scalar evaluation I(L(G),2) is unrestricted odd over all m (stars).

## Proof

By König's matching/vertex-cover theorem, the edges meet a vertex cover of size <=2. A one-vertex cover is a star, giving p=0. Otherwise take a cover u,v of size 2.

If u,v lie on the same shore, let a,b be their degrees, a<=b, a+b=m. For a matching of size two select one edge incident to each. The selection fails iff their other endpoints coincide. Thus p=ab-c where c is the number of common neighbors, 0<=c<=a. Conversely every such c is achieved with c common leaves and a-c,b-c private leaves. For positive a,b, the graph is connected iff c>=1, giving the stated endpoint shift.

If u,v are on opposite shores, put epsilon=1 if uv is an edge and 0 otherwise, and let a,b be their remaining degrees, ordered a<=b by changing shore names. All remaining edges form two vertex-disjoint stars, and uv cannot belong to a matching pair with any edge. Hence p=ab and m=a+b+epsilon. With epsilon=0 this is the upper endpoint for the same-shore case, and it is disconnected if both stars nonempty. With epsilon=1 it is a(m-a-1), the lower endpoint for the same-shore case. If a=0 it is already a star. This proves both classifications.

Write L_a=a(m-a-1), U_a=a(m-a), including L_0=U_0=0. Both sequences are nondecreasing on the allowed range. U_floor(m/2)=floor(m²/4). The number of integers strictly between consecutive intervals is max(0,L_a-U_(a-1)-1)=max(0,m-3a). Summing from a=1 to r gives the exact missing count. Since this is m²/6+O(m), the number allowed is m²/12+O(m), a third of the nominal count m²/4+O(1). For m>=3 the smallest positive p is L_1=m-2; for m=2 choose two disjoint edges.

## Replay

Exhaustively tested all 65,536 bipartite graphs on a fixed 4+4 labelled board; 3,017 have no 3-edge matching; none violates either the unrestricted or connected intervals. Independently summed the interval union and formula for every m=0,...,1000. The bounded-board sample is only a check of necessity, since some realizations need more than four on a shore. The construction proves sufficiency at every m.

```python
from itertools import combinations
from math import comb
checks=0
for mask in range(1<<16):
    E=[(i,j) for i in range(4) for j in range(4) if mask>>(4*i+j)&1]
    def matching(F):
        return len({u for u,v in F})==len(F)==len({v for u,v in F})
    if any(matching(F) for F in combinations(E,3)):
        continue
    m=len(E)
    p=sum(matching(F) for F in combinations(E,2))
    assert p==0 or any(a*(m-a-1)<=p<=a*(m-a) for a in range(1,m//2+1))
    W=[(i,4+j) for i,j in E]
    used={i for e in W for i in e}
    reached=set() if not used else {next(iter(used))}
    for _ in range(8):
        reached |= {i for e in W if reached.intersection(e) for i in e}
    if reached==used:
        assert p==0 or any(a*(m-a-1)<=p<a*(m-a) for a in range(1,m//2+1))
    checks+=1
assert checks==3017
for m in range(1001):
    P={0}
    for a in range(1,m//2+1):
        P.update(range(a*(m-a-1),a*(m-a)+1))
    r=max(0,(m-1)//3)
    assert m*m//4+1-len(P)==r*m-3*r*(r+1)//2
```

## Cross-axis links

S90al confuses scalar freedom with full polynomial freedom. [S90ak seven-cycle-free factor inventory](https://github.com/eliottcassidy2000/each-problem/commit/2102c3a7f2fc2999804cff3a11d92df81fda07bb) separates them in the tournament class; [named triangle pair lifting](https://github.com/eliottcassidy2000/each-problem/commit/5e6d6fb2573d0f5dd14a74b8f77dc19affee540c) keeps actual shared supports; [the common lift in four decimal clocks](https://github.com/eliottcassidy2000/each-problem/commit/bfd8da77fb39031dce1eeaa768b6f355bbddd12e) shows analogously why marginal feasibility does not prove a joint realization. Here the common 2-vertex cover fixes the exact missing widths rather than a mere coefficient bound. A next test is matching-number three: fixed three-cover, overlapping leaf-neighborhood types, and exact cubic coefficients. Not a Chan–Pak solution.
