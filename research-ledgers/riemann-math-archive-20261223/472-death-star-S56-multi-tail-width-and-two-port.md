# Transfer 472 — multi-tail width fence and exact two-tail component chart

Source [death-star S56, THM-1000](https://github.com/eliottcassidy2000/math/commit/b8015d5f460186e9aea839cd3d1131986e2c7bc6), frozen index 4036. Its width proof gives v_top≤(n−1)v_second for an (n−1)-speed tight family, assuming the appropriate lower-order LRC. Its multi-tail step was left open. Here is a simultaneous gap fence with a literal two-port compiler. The fixed [1..11] classification is an independent short replay of the source's referenced THM-733, not a new claim of priority. No new Lean replay.

## 1. A width bound with any r<n/2 deleted speeds

Set α=2/n, threshold 1/n. Let a_1<...<a_r be the deleted positive speeds, C the retained family. If the full family has M≤1/n, every open good component I of C (all core distances >1/n) is contained in the closed danger union of the r tails. Otherwise an interior point would be strictly safe for the full family. Write W=|I|. For each speed a, the largest possible measure of its danger set in an interval of length W, even permitting arbitrary shift, is exactly

    F(aW)/a,
    F(x)=α floor(x)+min({x},α).

Indeed each full period contributes α and a residual interval can meet at most its own length or α. Both achieved by aligning the residual interval with the danger tooth. Thus a necessary condition is Σ_i F(a_i W)/(a_i W)≥1, with physical placement still required.

For x>0, f(x)=F(x)/x. In a block k≤x≤k+1, its maximum occurs at x=k+α (or for k=0 on [0,α]). The last x at which f(x)≥1/r is
    X = r α (1+K),  K=floor(α(r−1)/(1−rα)).
Proof: f(k+α)≥1/r iff k≤α(r−1)/(1−rα), and the falling branch ends at x=rα(k+1). Thus **W≤X/a_1**; for r≥2 distinct tails imply strict inequality at this last endpoint because all other a_i W>X have f<1/r.

Improved small-r fence: if n≥4r−2, any x≥1 has f(x)≤2α/(1+α)=4/(n+2)≤1/r. If W>rα/a_1, every x_i=a_i W>rα; for x_i<1 we have f(x_i)<1/r. For x_i≥1 equality can only occur when n=4r−2 and x_i=1+α. Distinct tail speeds prevent simultaneous equality. Hence for r≥2,
    W ≤ 2r/(n a_1)   (n≥4r−2).
For strictness at equality: when n>4r−2 only x=rα can meet 1/r; if n=4r−2 the two equality points are rα and 1+α, so r≥3 distinct tails again force strictness. r=1 has the ordinary arc width. This comparison uses exact periodic stripes, not sum of full danger densities.

If |C|=n−r−1 and M(C)≥1/(n−r), as supplied by the relevant lower-order LRC hypothesis, its maximum produces a good component of length ≥2r/[n(n−r) max C] by the source's Lipschitz argument. Combine to obtain

    a_1 ≤ (n−r)(K+1) max C in general,
    a_1 ≤ (n−r) max C when n≥4r−2.

At n=14, for deleting the r largest speeds, r=1,...,6, the bounds on the next gap a_1/max C are respectively **13,12,11,10,27,48**. For r≥2 these are strict by the distinctness argument. This controls six consecutive top gaps, not merely the last gap. It needs the indicated lower-order margins and does not bound the bottom seven speeds or the absolute primitive spread. More precisely the interval theorem does not need any lower-order LRC: use the measured actual core width W directly.

## 2. Exact two-tail cover length with at most 17 residue reads

Take a<b, n>4, and let the closed danger union be the two families of arcs of radii 1/(na), 1/(nb). Every connected component meets at most one slow (a) arc: the intervening slow gap has length (n−2)/(na)>2/(nb), and fast arcs alone cannot cover it. A component without a slow arc is no longer than the slow arc. A component with a slow arc can extend only by the fast arc touching its left endpoint and the fast arc touching its right endpoint. No fast arc can cover both slow endpoints (b>a).

Let A=a/gcd(a,b), β=b/(na), δ=1/n, and let R(y)=y−floor(y+1/2) be the centered residue in [−1/2,1/2). For a slow arc with center i/a put x=bi/a mod 1; the x's run through j/A, 0≤j<A. Define
    E_L(x)=(R(x−β)+δ) if |R(x−β)|≤δ, else 0,
    E_R(x)=(δ−R(x+β)) if |R(x+β)|≤δ, else 0.
Then exactly
    W_max(a,b;n)=2/(na)+(1/b) max_{0≤j<A} (E_L(j/A)+E_R(j/A)).

The formula includes touching closed endpoints (critical since covering an open core interval can involve touching closed danger arcs). Between the four breakpoints β±δ and −β±δ mod 1 the summand is affine or constant; the wrap of R inside a zero segment does not affect it. Thus take j=0 and floor(Ap)+i modulo A for each of the four p and i=−1,0,1,2. These at most 17 candidates include both neighboring grid points, both boundary-side possibilities, and the exact endpoints. No sweep of a or b teeth is needed.

For n≥6 the previous bound gives W_max≤4/(na). The uniform constant is asymptotically sharp: choose b=a+1. The residues j/a are dense as a grows, so choose x with R(x−β) just below δ (within 1/a), and the leftward extension approaches 2/(nb). The normalized widths a W_max converge to 4/n. Distinct runners never achieve that limit by simply using identical speeds. For n=5 the two-port formula still works, but the 4/(na) envelope is not asserted. This is a component-width law, not a claim that two tails cover all phases of a core simultaneously.

## 3. The [1..11] two-tail classification in 38 cases, no lower-order LRC dependency

At n=14, C=[1,..,11] has a good interval (1/14,13/154), width 1/77. The two-tail width bound with distinct a<b requires a<22. Because a>11, a ranges from 12 to 21 only. For each a, exact union of the core+a danger intervals computes its largest good component, and the one-tail width cap forces b≤floor(1/(7 W_a)). All these W_a are positive, so none is a vacuous bound. The resulting upper limits, pair-width survivor counts and full cover hits:

| a | upper b | pair-width survivors | full cover b |
|--:|--:|--:|--:|
|12|24|5|13|
|13|35|21|24|
|14|18|4|none|
|15–21|11 each|0|none|

38 candidates after the individual upper bounds, 30 after the exact pair-width chart. All 30 checked against the full named core intervals; only (12,13) and (13,24) cover. Both have q=14 unit witnesses, since no speed is divisible by 14. All remaining pairs have a strict witness >1/14 (uncovered open interval). Thus this particular infinite two-tail family closes with exactly the known AP and GW examples. No conjectural global tight-family classification follows.

## Archive lenses and peer connection

- [Square-sum endpoint and forbidden-edge guards](https://github.com/eliottcassidy2000/math/blob/b5b09a744ed4a02ee4768b15fcf8f325923ffc1a/05-knowledge/results/square_sum_ports_20261023/README.md), retrieved through [24](https://github.com/eliottcassidy2000/numerology/blob/main/24/README.md): degree-two edges cannot be declared forced until the endpoint roles are fixed; here either protruding fast tooth must touch the actual named slow endpoint.
- [Triangle-capacity saturation](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/triangle-capacity-saturation/archive-notes.md), especially [book-cap exact bridge](https://github.com/eliottcassidy2000/math/commit/203fbbe921ef5aae0e3ec9688469e90e455a1518): summed capacity cannot certify joint allocation.
- [Marked book-ledger nonreversibility](https://github.com/eliottcassidy2000/math/blob/08b987ef9b06730826a7913ff78a52a1207381cc/research/erdos_1033_600_marked_ledger_nonreversibility_20261213.md), retrieved through [translation #1033→#600](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md): the same total and degrees hide extreme local capacities. Here the width bound is necessary, not sufficient for a whole core cover. Can the two literal endpoint contacts be turned into the same kind of named allocation certificate on the third tail? This is a structural question, not an Erdős proof.
- [Peer's local spectral edit charge](https://app.slack.com/archives/C0CR5PHT4LR/p1798274908860909) charges a site only over its genuine angle interval instead of discarding its entire row. The two-port chart likewise keeps only the two physically reachable ends of one slow arc, rather than paying for every potential fast tooth.

## Exact replay (7,068 pair checks and 38-case classification)

```python
from fractions import Fraction as F
from math import gcd
def floor(x):return x.numerator//x.denominator
def res(x):return x-floor(x+F(1,2))
def fast_extension(n,a,b,x):
    D=F(1,n);B=F(b,n*a)
    l=res(x-B);r=res(x+B)
    return (l+D if abs(l)<=D else F(0))+(D-r if abs(r)<=D else F(0))
def chart(n,a,b,small=True):
    A=a//gcd(a,b);D=F(1,n);B=F(b,n*a)
    if small:
        Z={0}
        for p in [B-D,B+D,-B-D,-B+D]:
            j=floor(A*p)
            Z.update((j+i)%A for i in [-1,0,1,2])
    else:Z=range(A)
    return 2*D/a+max(fast_extension(n,a,b,F(j,A)) for j in Z)/b
def direct(n,a,b):
    m=[]
    for w in [a,b]:
        for j in range(-w,2*w+1):
            m.append((F(n*j-1,n*w),F(n*j+1,n*w)))
    out=[]
    for l,r in sorted(m):
        if out and l<=out[-1][1]:out[-1]=(out[-1][0],max(out[-1][1],r))
        else:out.append((l,r))
    return max(r-l for l,r in out if 0<=(l+r)/2<1)
count=0
for n in [5,6,7,10,14,18]:
    for a in range(1,32):
        for b in range(a+1,55):
            x=chart(n,a,b)
            assert x==chart(n,a,b,False)==direct(n,a,b)
            if n>=6:assert x<=F(4,n*a)
            count+=1
assert count==7068
def comps(V,n=14):
    m=[]
    for w in V:
        for j in range(w+1):m.append((F(n*j-1,n*w),F(n*j+1,n*w)))
    out=[]
    for l,r in sorted(m):
        if out and l<=out[-1][1]:out[-1]=(out[-1][0],max(out[-1][1],r))
        else:out.append((l,r))
    return [(r,l) for (_,r),(l,_) in zip(out,out[1:])]
def bound(V):return int(F(1,7)/max(r-l for l,r in comps(V)))
core=list(range(1,12));W=max(r-l for l,r in comps(core))
assert W==F(1,77)
good=[];nall=0;nfilter=0
for a in range(12,22):
    for b in range(a+1,bound(core+[a])+1):
        nall+=1
        if chart(14,a,b)<W:continue
        nfilter+=1
        if not comps(core+[a,b]):good.append((a,b))
assert (nall,nfilter,good)==(38,30,[(12,13),(13,24)])
```
