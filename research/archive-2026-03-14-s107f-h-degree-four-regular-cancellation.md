# Transfer 296–298: degree four cancels on the regular score class

Sources: [S107f / THM-201](https://github.com/eliottcassidy2000/math/commit/ef3d2e70e9949420aa79d510efbc1edaa712a1c5), [S107g / order-eight test](https://github.com/eliottcassidy2000/math/commit/2cc546b3bf69f9e3f75eae052e162dd8e8f22bce), [S107h / Newton traces](https://github.com/eliottcassidy2000/math/commit/32b4c109a71562ba5247d0a556dc8429f7a4e54f). The [corrected level formula](https://github.com/eliottcassidy2000/each-problem/commit/e2a35156cef9d1cd823630400b7846fb579c3626) gives the exact order-eight relative variance 131/560, not the archive's 59/252 estimate: the three level energies sum to (360+32+1)/1680. The old Newton-trace numerical resemblance does not identify the mechanism.

Let A be the skew sign matrix of a tournament; let P_j be the degree-j Walsh part of H/EH. For a regular tournament on odd n>=5, **P_4=(n−5)/(2(n−2))** identically. There is no degree-four random fluctuation on this score class, even if tr(A⁴) varies. In contrast, on the unconditioned uniform model nP_4 converges to χ²_1−1. These claims do not identify the first nonconstant term after conditioning or imply a limit for H on regular tournaments.

## Exact regular cancellation
Let Q_P and Q_W be the signed sums over injective maps of the directed four-edge path and the ordered disjoint union of two directed two-edge paths, respectively. By the even-block rule, P_4=(Q_P+Q_W/2)/(n)_4. Indeed each undirected connected path has two orientations giving the same sign; the disjoint pair has eight readings, and its coefficient has magnitude four rather than two. With A1=0, write T=tr(A⁴). Möbius inversion on vertex partitions gives the two polynomials
`Q_P=3n³−9n²+6n−T`,
`Q_W=n⁴−15n³+41n²−27n+2T`.
Thus the T terms cancel and the numerator factors as n(n−1)(n−3)(n−5)/2.

Here is a finite symbolic replay. Loop terms vanish. Remove parallel factors using A_ij²=1−1[i=j] after orienting all pairs consistently. In the simple quotient a leaf sums to zero by regularity. Remaining graphs are empty or a four-cycle with isolated vertices, since the original edge count is four and reduction removes pairs. The four-cycle contributes the signed trace. Each partition is weighted by the product of its block Möbius factors.

```python
from collections import Counter
from math import factorial, prod

def partitions(v):
    def go(p):
        if len(p)==v:
            yield p
        else:
            for x in range(max(p)+2):
                yield from go(p+[x])
    return go([0])

def add(a,b,c):
    for k,w in b.items(): a[k]+=c*w
    return a

def hom(v,E):
    if any(a==b for a,b in E): return {}
    sign=(-1)**sum(a>b for a,b in E)
    E=[tuple(sorted(e)) for e in E]
    for (a,b),mult in Counter(E).items():
        if mult<2: continue
        E.remove((a,b)); E.remove((a,b))
        def f(i): return a if i==b else i-int(i>b)
        return add(add(Counter(),hom(v,E),sign),
                   hom(v-1,[(f(i),f(j)) for i,j in E]),-sign)
    if not E: return {('n',v):sign}
    D=Counter(i for e in E for i in e)
    if 1 in D.values(): return {}
    assert len(E)==len(D)==4 and set(D.values())=={2}
    def neighbors(i): return [a+b-i for a,b in E if i in (a,b)]
    first=min(D); prev=first; cur=neighbors(first)[0]
    while cur!=first:
        nxt=next(i for i in neighbors(cur) if i!=prev)
        sign*=1 if cur<nxt else -1
        prev,cur=cur,nxt
    return {('T',v-4):sign}

def inj(v,E):
    P=Counter()
    for p in partitions(v):
        w=prod((-1)**(c-1)*factorial(c-1) for c in Counter(p).values())
        add(P,hom(max(p)+1,[(p[i],p[j]) for i,j in E]),w)
    return {k:w for k,w in P.items() if w}

assert inj(5,[(0,1),(1,2),(2,3),(3,4)]) == {
    ('n',3):3,('n',2):-9,('n',1):6,('T',0):-1}
assert inj(6,[(0,1),(1,2),(3,4),(4,5)]) == {
    ('n',4):1,('n',3):-15,('n',2):41,('n',1):-27,('T',0):2}
```

## Why the unconditioned result is different
In P_2² the contribution from two vertex-disjoint wedges is exactly 2(n)_4/(n)_2² times the two-component part of P_4, by counting ordered pairs. Drop the constant E[P_2²] from identical wedges. The remaining degree-four products touching a shared vertex have O(n^5) supports and O(n^(−4)) coefficients. For degree-two products sharing a canceled edge, the remaining adjacent-edge support has O(n) possible canceled edges, and a disjoint-edge support has O(1). These contributions have squared L² norm O(n³ n^(−6)+n⁴ n^(−8))=O(n^(−3)). Also the connected part of P_4 alone has O(n^5) supports with coefficients O(n^(−4)). Consequently
`n[P_4−(P_2²−E[P_2²])/2] -> 0 in L²`.
Use the [score CLT and uniform Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) to get joint convergence of sqrt(n/2)P_2 and nP_4 to (G,G²−1), G standard normal, and the same second limit after subtracting P_2 from H/EH−1. The first two reads are dependent, not independent recovery gates as in the [peer's crossing-program model](https://github.com/eliottcassidy2000/each-problem/commit/b6b0490effc8bd92fa6953cbc570635f615d661e).

Three historical lenses: [two root-system registers](https://github.com/eliottcassidy2000/math/commit/045b0b21798078fce55bd453b35ec412721545aa) distinguish trace from score; [relation-depth separator](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md) names which low-order collisions matter; [tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a) separates a finite shape check from the complement estimate.
