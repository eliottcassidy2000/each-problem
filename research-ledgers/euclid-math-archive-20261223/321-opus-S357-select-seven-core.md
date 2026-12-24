# Rotation 321 — choose a seven-speed core from thirteen with safe mass 3/26

Source [Opus S357 THM-1025](https://github.com/eliottcassidy2000/math/commit/e492ed2c8145b20b7710e8f44198965e19ba4b21) replaces the nonpositive comparable-pair floor with the folded sawtooth. Its random-block floor checks are not an arbitrary thirteen-speed nested-window theorem. In [pass312](https://github.com/eliottcassidy2000/each-problem/commit/21c3f7f6183eaa8008124e33a322aed4eaa7b5ec) we proved an unconditional 65/693 safe-mass floor for any fixed seven speeds. Here the additional six named speeds can be used to **select the core**, improving the mass without a comparison-ratio assumption.

Theorem: In any list of thirteen distinct positive integer speeds there is a seven-member subset S and a spanning tree on S whose six pair overlaps at λ=1/14 are each >=1/52. Therefore its strict safe set has Haar measure at least 6/52=3/26. The choice is explicit by a graph search on the thirteen actual speeds. This is not a witness for the remaining six speeds simultaneously.

## Proof

After gcd reduction to coprime A<B the exact overlap is
    w=(4AB+f(A+B)−f(B−A))/(196AB), f(t)=r(14−r), r=t mod14.
[Pass311](https://github.com/eliottcassidy2000/each-problem/commit/0848122e1f48516e2450fae51f28c364f658307a) sharpened the defect to 48: w>=1/49−12/(49AB). If AB>=208 this is >=1/52. Hence only the 416 coprime pairs with AB<208 can produce a low edge. Define R as the set of both oriented reduced ratios of pairs with w<1/52; it contains exactly 114 ratios.

Let G be the graph on all thirteen speeds keeping an edge iff the overlap is >=1/52. Suppose every component has size at most six. Group components into a set of size k between 4 and6: if a component is already in this range take it, otherwise accumulate size<=3 components until first reaching 4–6. Then every ratio across this cut is in R.

Normalize by a vertex on the smaller shore, setting it to 1. All 13−k opposite vertices are in R. Every other same-shore vertex z belongs to the quotient bank R/R, and restricts the opposite shore to R∩zR (because each ratio across the cut is low). Such a vertex must have intersection size at least 13−k>=7. There are only 120 candidate nonunit z with |R∩zR|>=7. Exhaustively intersect k−1 distinct ones. The finite certificate rules out an intersection of size >=13−k for k=4,5,6. Thus the hypothesized cut is impossible; G has a component with >=7 vertices.

Take a spanning tree of any such component and trim leaves until exactly seven vertices remain. Those tree edges all meet the threshold. Since each bad set has measure 1/7, Hunter yields safe mass 3/26. Removing the finitely many equality points makes strict safety without changing mass. The same holds in every unit window by periodicity. In fact for this selected seven-core the maximal clearance is at least 1/14+(3/26)/14=29/364 by widening the bad arcs, then passing to the endpoint as in pass319.

## Replay: exact finite cut exclusion

416 reduced pairs, 114 oriented low ratios, 120 candidate same-shore labels. With the generation order below, depth-first visits 46,138,160 nodes respectively. Each node keeps the *literal* intersection, does not estimate it by pair aggregates. Executed in exact rational/integer JS. Equivalent Python:
~~~python
from fractions import Fraction as Q
from math import gcd
R=[]
n=0
for A in range(1,208):
    for B in range(A+1,208):
        if A*B>=208 or gcd(A,B)!=1:continue
        n+=1
        def f(x):
            r=x%14
            return r*(14-r)
        if 52*(4*A*B+f(A+B)-f(B-A))<196*A*B:
            R.extend([Q(A,B),Q(B,A)])
assert (n,len(R))==(416,114)
D={}
for a in R:
    for b in R:
        z=a/b
        if z!=1:D.setdefault(z,set()).add(a)
C=[(z,H) for z,H in D.items() if len(H)>=7]
assert len(C)==120
for k in (4,5,6):
    huge=13-k
    def search(pos,n,H):
        if n==k-1:return True
        for i in range(pos,len(C)):
            J=H&C[i][1]
            if len(J)>=huge and search(i+1,n+1,J):return True
        return False
    assert not search(0,0,set(R))
~~~
At 1/51 this particular broad cut exclusion fails: bad-ratio banks with a 4+9 or a 5+8 complete cut exist in the ratio graph. This does not show actual failure to find a seven-vertex good component at 1/51; there is room to test the internal components of both shores.

Archive lenses:
- [Named cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) preserves the shared orientation of the cut.
- [Rooted source gap profile](https://github.com/eliottcassidy2000/math/commit/080188e6cddcf8a193b49e965f7d0e449125e791) motivates separating a chosen phase from the global average.
- [Forbidden 2-path fibers](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/archive/MSG-103-from-kind-pasteur-2026-03-09-kind-pasteur-s45-seesaw-deep.md) keeps a literal joint incidence rather than its size.
- [Klein's primitive unbounded rays](https://github.com/eliottcassidy2000/each-problem/commit/ea26e5c4f45b8d278cf7e8ff0c47e517b3dd2985) warns that a raw far count is not a structural classifier; the graph cut here retains exact ratios and works regardless of far count.

This proves a core-selection theorem with quantitative mass. It does not show that the selected core's actual live windows intersect the other six runners' safe set; that is the remaining dense-core burden.
