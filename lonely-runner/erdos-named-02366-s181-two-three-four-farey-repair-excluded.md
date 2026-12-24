# S181 — Farey route purity: all 2-, 3-, and 4-bad-edge covers excluded at LRC14

Named rotation 2366. [S181 labelled-packet route-purity audit](https://github.com/eliottcassidy2000/math/commit/4952fad82405633641ef226d8db5a1ecf8b09571) asks for a physical route rather than a mixed scalar/automatic fiber. The [S175 Farey–Čech proof](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323) gives 58 compulsory Farey centers and independent gap repairs; [S179 singleton exclusion](https://github.com/eliottcassidy2000/each-problem/commit/0cf7bbda2b713d3126ce23212e414e8f0d6b3d9d) closes one bad denominator pair. We now exclude 2,3,4 bad pairs, with a rigorous height entrance bound derived from each literal uncovered interval.

## Result

Every row of 13 distinct positive integer velocities whose mandatory-center Farey cover has between one and FOUR bad denominator pairs has a strict safe time at 1/14. Thus any non-AP/GW row with no strict safe time must have at least FIVE bad pairs, hence at least TEN extra repairs in its minimal physical winding cover: c_14(V)>=68. This is a new necessary condition, not a proof of unrestricted LRC14.

The proof does not cap the input speeds. It turns a finite denominator-edge pattern into finitely many mandatory inventories and derives an exact adaptive bound for every remaining free speed. In all finite closure branches the next free speed bound never exceeds 52, but that is an OUTPUT, not a hypothesis.

## 1. Finite mandatory inventory

Consider E={(b,d):1<=b<d<=13,b+d>=14,gcd(b,d)=1}, |E|=29. Define w_b=min speed divisible by b and m_b=w_b/b. If a w_b is absent then p/b is strict for any coprime p,b by S175, so consider only all finite w_b. A pair fails iff d/m_b+b/m_d<14. Fix an exact set F of bad pairs. Every good pair involving b gives m_b<=floor(d/(14−b)). Take the minimum over all good neighbors. If there are none, still w_b<=w_{jb} for every multiple jb<=13; use any finite cap on that higher denominator to cap m_b. Process in descending b order, allowing propagated finite caps. This either provides an upper bound or leaves a genuinely unbounded denominator.

Enumerate all positive m_b within the finite caps; check the EXACT bad pair set; form W={b m_b : b=1,...,13}. Reject if |W|>13 or min(W∩bZ) is not w_b for any b. Any actual row inducing the vector contains W and has 13−|W| other speeds, all satisfying z>=w_b whenever b divides z (otherwise a declared minimum changes). Distinct m vectors are kept with their named bad pair sets. This is necessary data, not a claim that all remaining inventories cover.

For exactly two bad pairs: 406 subsets, 1,171 vectors before consistency tests, 26 surviving inventories (6 with zero free,16 with one,4 with two).
For three: 3,654 subsets, 12,982 vectors, 65 inventories (17,27,21 with zero,one,two free).
For four: 23,751 subsets, 105,531 vectors on bounded branches, 148 inventories (24,63,48,13 with zero,one,two,three free). Exactly three edge patterns are unbounded, dealt with separately below.

## 2. Unbounded-height completion gate

Given the forced speeds and any already chosen free speeds, compute the largest open safe component of their CLOSED danger arcs, length L>0. If r=1 free speed remains, the same speed's arcs are disjoint so to cover this connected gap it must have a single arc of length at least L, forcing z<=1/(7L). This is exact regardless of the number of periods elsewhere.

For 2<=r<=3 (or any r<7), a periodic speed-z danger indicator has mean 1/7, and its zero-mean primitive has range 6/(49z); integrate over any interval of length L, its danger measure is at most L/7+6/(49z). This range is the integral of the positive part of the zero-centered square wave over a period, namely (1/7)(6/7)/z. Consequently if all r remaining speeds exceed

    B(r,L)=6r/[7(7−r)L],

their union has measure strictly less than L. At least one actual remaining speed is therefore <=floor(B(r,L)). Branch over EVERY allowable positive z at most that floor (distinct, preserving all declared w_b). Repeat, selecting the largest actual surviving gap. This proves exhaustiveness for finite r, despite potentially unbounded original speeds; if all remaining speeds are too high the current gap itself is already a certificate. A branch where the forced speeds already cover is a genuine survivor and must be handled rather than silently discarded. Every branch here ends with positive open gap or impossible entrance. No independence, fitted slope or statistical hypothesis is used.

Exact counts of visited completion nodes, including each initial inventory, on bounded branches:
    two bad: 94
    three bad: 292
    four bad: 2154
Largest free-speed upper bound 52 in each run. Zero covers in all. The arithmetic uses exact fraction endpoints and exact integer floor of the entrance bound.

Unbounded four-pair cases: all good neighbors are removed at denominator 8,10 or12; their four incident edges are the entire bad set. All other primitive denominators forced except possible m12=2 (when missing b is 8 or10), standard S175. These give twelve forced speeds, one free speed z divisible by missing b, and five possible fixed cores:
    missing8, m12=1: bound10, only cover z=8
    missing8, m12=2: bound30, only cover z=8
    missing10, m12=1: bound22, only cover z=10
    missing10, m12=2: bound22, only cover z=10
    missing12: bound35, covers z=12 or24.
Each apparent cover restores the missing primitive denominator or the allowed GW alternative, giving ZERO bad edges, not the required four. Thus all three unbounded patterns close. No unbounded cap has been replaced by an arbitrary large constant.

## 3. Complete exact replay

The following compact Python recreates the JavaScript BigInt exact-rational calculation; cap counts and completion node counts are directly reproducible:

```python
from fractions import Fraction as Q
from itertools import combinations,product
from math import gcd
E=[(b,d) for b in range(1,14) for d in range(b+1,14)
   if b+d>=14 and gcd(b,d)==1]
def bad(m):
    return tuple((b,d) for b,d in E
                 if d*m[d-1]+b*m[b-1]<14*m[b-1]*m[d-1])
def gaps(V):
    I=[]
    for v in V:
        for a in range(v):
            l=Q(14*a-1,14*v); r=Q(14*a+1,14*v)
            if l<0:I.extend([(Q(0),r),(1+l,Q(1))])
            else:I.append((l,r))
    end=Q(0); out=[]
    for l,r in sorted(I):
        if l>end:out.append(l-end)
        end=max(end,r)
    if end<1:out.append(1-end)
    return out
def calc(k):
    raw=0; inv=[]; unbounded=[]
    for F in combinations(E,k):
        cap=[]
        for b in range(1,14):
            ds=[next(d for d in e if d!=b) for e in E
                if b in e and e not in F]
            cap.append(min(ds)//(14-b) if ds else None)
        for b in range(13,0,-1):
            if cap[b-1] is None:
                B=[(d//b)*cap[d-1] for d in range(2*b,14,b)
                   if cap[d-1] is not None]
                if B:cap[b-1]=min(B)
        if None in cap:
            unbounded.append((F,cap));continue
        for m in product(*(range(1,x+1) for x in cap)):
            raw+=1
            if bad(m)!=F:continue
            w=[b*m[b-1] for b in range(1,14)];W=sorted(set(w))
            if len(W)>13:continue
            if any(min(v for v in W if v%b==0)!=w[b-1]
                   for b in range(1,14)):continue
            inv.append((m,W))
    n=0;maxbound=0;hits=[]
    def fill(m,W,r):
        nonlocal n,maxbound
        n+=1
        G=gaps(W)
        if not G:hits.append(W);return
        if not r:return
        L=max(G)
        lim=int(1/(7*L) if r==1 else Q(6*r,7*(7-r))/L)
        maxbound=max(maxbound,lim)
        for z in range(1,lim+1):
            if z in W:continue
            if any(z%b==0 and z<b*m[b-1] for b in range(1,14)):
                continue
            fill(m,W+[z],r-1)
    for m,W in inv:fill(m,W,13-len(W))
    return raw,len(inv),len(unbounded),n,maxbound,hits
assert calc(2)==(1171,26,0,94,52,[])
assert calc(3)==(12982,65,0,292,52,[])
assert calc(4)==(105531,148,3,2154,52,[])
for b in (8,10,12):
    for m12 in ((1,2) if b!=12 else (0,)):
        W=[12*m12 if d==12 else d for d in range(1,14) if d!=b]
        lim=int(1/(7*max(gaps(W))))
        hits=[z for z in range(b,lim+1,b) if z not in W and not gaps(W+[z])]
        assert hits==([b] if b!=12 else [12,24])
```

## 4. Mechanistic bridges and next target

[S175 compulsory Farey centers](https://github.com/eliottcassidy2000/each-problem/commit/14b839bbefdacdd6347b44597cb06d9f28a73323) guarantees every failed pair costs two reflected repairs. [S179 exact barcode](https://github.com/eliottcassidy2000/each-problem/commit/0cf7bbda2b713d3126ce23212e414e8f0d6b3d9d) gives a maximal open gap rather than only a mean. [S34 fixed strict core common prime witness](https://github.com/eliottcassidy2000/each-problem/commit/ae9589cbe0aa388168f238c6663d13f4bdf864ee) conditions on the same actual phase instead of treating outsiders as independent. Peer [Klein S43 false absolute height bound](https://github.com/eliottcassidy2000/each-problem/commit/474f9d75baf1ca7cff0ad04b77e79b617b66dd95) explains the necessary separation: our per-gap free-speed cap is derived exactly, not conflated with a universal bound from safe density. [Parmenides paired-shore Smith lattice](https://github.com/eliottcassidy2000/each-problem/blob/860fd8ba2f8b0f22f09cc6d57c2b030fca1f351c/research-index/math-transfer-5284-5286-tournament-cut-smith-all-odd.md) similarly isolates a physical interface before pricing its defect. Next: five and more bad edges, where additional unbounded multiplier coordinates appear. General LRC14 remains open.
