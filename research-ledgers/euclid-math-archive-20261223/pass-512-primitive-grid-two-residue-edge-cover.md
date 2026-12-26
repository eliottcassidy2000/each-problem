# Pass 512 — Primitive grid certificates and exact two-residue edge-cover cost

Source [Death-star S59j](https://github.com/eliottcassidy2000/math/commit/86ccaf1d1766c15d8274b62196fff3126dfb4a07), manifest 4223: source reports formal kernel-exact 4/127 by 91 separate modulus checks. This transfer gives an analytic compression of those checks; it does not claim a new Lean build.

Let V be positive distinct integer speeds and h=D/Q<1/2 a proposed upper height. The source merge-grid certificate tests every a/S with S in the pair-sum bank (including coincident pairs as in the source). Reduce fractions first. It suffices to consider denominators q dividing at least one S, with primitive numerator a modulo q, up to a~−a by reflection. q=1 is trivial. If some v in V is a multiple of q, that entire primitive row is killed; otherwise for c=floor(hq) a speed kills precisely the signed unit classes with least absolute residue <=c.

For each row q, a *killer bank* is a subset of the physical speeds whose killed classes cover every primitive numerator class. We classify its exact minimum whenever c=1 or 2. A row with c=0 is impossible to kill unless q divides some speed.

## One-residue band

If c=1 and no multiple-q speed exists, only unit speeds can kill a class, and each kills exactly the one class ±v^(-1). Thus a passing row has minimum bank size |(Z/q)^*/{±1}|; if any class is missing no certificate exists. For q=2, the signed unit quotient has one element; in the actual h<1/2 situation c=0.

## Two-residue band, odd q

If q is odd and c=2, again no nonunit speed can kill a nonzero allowed residue: gcd(q,v)>1 is odd and >=3. Each unit speed kills exactly the two signed classes {±v^(-1), ±2v^(-1)} (which can coincide only if q=3, not a genuine c=2 row at h<1/2). Build the graph of actual available edges on the signed unit group. Multiplication by 2 is a permutation, so the available graph is a disjoint union of paths and cycles after identifying parallel edges. A row passes iff it has no isolated class. Its exact minimum bank size is
```
sum_C ceil(|C|/2)
```
over components. Lower bound: each chosen physical speed covers at most two classes within its component. Upper: an alternating edge matching on each path or cycle, plus a neighboring edge if the size is odd, covers all with that many (one representative speed for each edge).

## Two-residue band, even q

Write q=2m. Unit speeds kill only the residue ±1, hence one signed class; a speed with gcd(v,q)=2 can kill ±2, corresponding to one signed class modulo m of the smaller unit group. Higher gcd cannot kill. When m odd the unit group modulo q maps bijectively to the one modulo m, and each even speed's killed class is also a singleton. When m even and m>2 each such signed class lifts to exactly two signed classes modulo q, so the paired edges are disjoint two-point fibers (q=4 trivial singleton). Again exact cover cost per component is ceil(size/2), allowing a singleton if it has a physical available speed; an isolated class with no such speed fails. This describes all c=1,2 rows, not just primes.

## Mersenne arithmetic

At q=2^r-1 (r>=3), multiplication by 2 on the signed units has order exactly r: smaller exponents give 2^j not congruent to either +1 or -1 since 1<2^j<q-1. With all residue speeds available, every orbit has r vertices; c=2 minimum is
```
phi(q)/(2r) * ceil(r/2).
```
For q=7,15,31,63,127 the sizes are 2,2,9,9,36. In particular the 127 row has NINE length-seven cycles and needs 36 actual teeth representatives, not the aggregate lower bound ceil(63/2)=32. The exact odd-even ceiling penalty is present in the doubling group before any tournament analogy. The all-speed condition here is important; with missing physical edges, compute the path components instead.

## Exact replay on actual gap members and small banks

For members N=7,31,61,211, canonical speeds [1,N] minus N-1 plus D(N-1), D=3,4,4,6. De-duplicate pair sums and reduce to divisors. Counts below include actual positive reduced denominators, q=1 counted as automatic. Unit classes count positive reduced fractions modulo reflection (q=1 omitted from that count).
| N | distinct pair sums | raw sum of row lengths | distinct denominators | automatic | c1 rows | c2 rows | other rows | c2 unit classes | minimum c2 bank total |
|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|7|19|257|21|9|5|4|3|24|16|
|31|91|6197|107|34|30|12|31|250|154|
|61|181|24092|212|64|60|27|61|1123|690|
|211|631|378107|808|216|209|72|311|10318|6222|

At N31 the odd c2 rows q=65,67,69,71,73 have minimum 12,17,11,19,20; at q67 actual retained edges break into paths/cycles of sizes6,10,17. At N61 the q127 row indeed retains enough physical edges to attain cost36, components nine of size7. This is not a claim about rows c>=3.

Cross-check 9,200 random residue subsets (q=3..25, c=1,2, 200 each, LCG x←1664525x+1013904223 mod2^32, initial19, keep v if x/2^32<.45). Exhaustive bitmask set-cover DP and the component formula agree in every instance including infeasible banks. A compact general row replay:
```python
from math import gcd
def row(q,c,V):
    if any(v%q==0 for v in V): return 1
    R=[a for a in range(1,q//2+1) if gcd(a,q)==1]
    edges={a:set() for a in R}; single=set()
    for v in V:
        K=[a for a in R if min(a*v%q, q-a*v%q)<=c]
        if len(K)==1: single.add(K[0])
        if len(K)==2: x,y=K; edges[x].add(y);edges[y].add(x)
        assert len(K)<=2
    seen=set(); count=0
    for a in R:
        if a in seen: continue
        todo=[a]; seen.add(a); n=0; has=False
        while todo:
            x=todo.pop(); n+=1; has|=(x in single or bool(edges[x]))
            for y in edges[x]-seen: seen.add(y); todo.append(y)
        if not has: return None
        count+=(n+1)//2
    return count
```
Proof scope: exact primitive rows with threshold <=2 and row-level minimal certificate; complete upper certificate still needs the remaining rows. Not a general first-gap or unrestricted LRC result.
