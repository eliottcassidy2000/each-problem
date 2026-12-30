# Transfer 1731 (S522): exact gap-race envelope and first AP/GW superlevel distinction

Source [S522/HYP-1995](https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4) shifts the proof target from open LL to the first compactified wall. Gauss's [tight-grid derivative register](https://github.com/eliottcassidy2000/each-problem/commit/9bbf2b14592b10879ab41029f637cec25e52bc97) asks which first non-unit breakpoint distinguishes AP and GW. The answer is **a new pair of maxima, not a change to an old slope**.

## 1. Pair-envelope race at an arbitrary threshold

Let positive integer speeds be v_i, and split the period into open reset cells on which floor(v_i t)=k_i for every i. At threshold 0<h≤1/2 these cells contain all safe t (no reset is safe). On a cell its entire closed safe interval is

`L(h)=max_i (k_i+h)/v_i, U(h)=min_j (k_j+1−h)/v_j`.

If L≤U this interval is contained in the reset cell automatically: every t satisfies k_i< v_i t<k_i+1. Thus no explicit nearest-owner swap simulation is necessary. The exact first compactified hit is L. Its winning condition is

`h ≤ H_cell = min_{i,j} [v_i(k_j+1)−v_j k_i]/(v_i+v_j)`.

These equalities follow by comparing every lower and upper endpoint pair. A tight cell H_cell=h has one safe point; a strict winner has an interval. The global superlevel mass is Σ_cells max(0,U−L). The owner changes inside each affine envelope are finite; all potential h-breakpoints are rational ratios with denominators among v_i+v_j or |v_i−v_j| (and 2v_i special cases), so this is an exact piecewise-linear threshold ledger.

For the special threshold h=1/n, let entry owner a and exit owner b, write g=gcd(a,b), A=a/g, B=b/g, and R be the least *positive* integer congruent to −(A+B) modulo n. Whenever the width is positive,
`U−L ≥ R/(n*lcm(a,b))`.
Indeed n a b(U−L) = n(a(k_b+1)−b k_a)−(a+b); dividing by g gives precisely that residue. If there is a tie U=L, necessarily n|(A+B), and the denominator of the hit divides ng. Conversely the positive width can attain the arithmetic residue floor for some integer owner floor marks by Bezout, though these marks cannot be assumed feasible for other runners. Thus the marked pair gives a sharper price than the unmarked denominator product. This gives a quantitative necessary condition, not the desired universal winning reset.

## 2. The AP/GW gap at n=14

Let AP={1,…,13}, GW={1,…,11,13,24}, and M(h) be measure of {t in [0,1]: min_i||v_i t||≥h}. Both have six top peaks at 1/14,3/14,5/14,9/14,11/14,13/14. Their top slope bank is shared, with coefficient
`D=2*(1+1/3+1/5+1/9+1/11+1/13)`.

Exact affine-envelope replay gives:

* In (2/29,1/14) the masses agree, and both equal D(1/14−h).
* At h=2/29 GW has two new isolated safe points 12/29 and 17/29. AP has no vertex at this height.
* In 1/15<h<2/29 both old six-peak banks retain their slopes. The new GW peaks have slope magnitudes 5 and 24 (reflected between the two peaks). Their total contribution is
  `M_GW(h)−M_AP(h)=2*(1/5+1/24)*(2/29−h) = (29/60)*(2/29−h)`.
  At the midpoint of this interval the difference is exactly 1/1800.
* At 1/15 the two boards both acquire six further maxima: 2/15,4/15,7/15,8/15,11/15,13/15. This is not needed to identify their first distinction.

The new GW peak is directly checkable: at t=12/29 the residues of 5t and 24t are 2/29 and 27/29, respectively; the other runners have circular distance at least 3/29. The reflection t=17/29 swaps their roles. The complete upper-envelope audit below rules out any omitted earlier change.

## 3. Reproducible finite certificate

For each board, form all single-runner reset/cusp times j/(2v). In each interval between them choose its midpoint; each distance function there has one affine formula +v*t−k or −v*t+k+1, where k=floor(v*t_mid). Add all pairwise intersections of these lines strictly inside the interval. At the resulting ordered rational times evaluate the minimum of the true circular distances, then delete intermediate collinear points. This represents the exact piecewise-linear minimum, because all formulas and their ordering are fixed between successive candidate times. It yields 117 vertices for AP and 137 for GW (including both endpoints). Inspect all vertices of height >1/15: AP has just its six top maxima; GW has those six plus the two at 2/29. The six top peaks have identical left/right slope bank in both boards, as in Gauss. One can verify the counts and mass without enumerating speeds beyond these two rows:

```python
from fractions import Fraction as Q
from itertools import combinations

def f(V,t):
    return min(min((v*t)%1,1-(v*t)%1) for v in V)

def graph(V):
    w=sorted({Q(j,2*v) for v in V for j in range(2*v+1)})
    cuts=set(w)
    for l,h in zip(w,w[1:]):
        t=(l+h)/2
        lines=[]
        for v in V:
            x=v*t; k=x.numerator//x.denominator
            lines.append((v,-k) if x-k<Q(1,2) else (-v,k+1))
        for (a,b),(c,d) in combinations(lines,2):
            if a!=c:
                x=Q(d-b,a-c)
                if l<x<h: cuts.add(x)
    p=[]
    for t in sorted(cuts):
        y=f(V,t)
        while len(p)>=2 and (y-p[-1][1])*(p[-1][0]-p[-2][0])==(p[-1][1]-p[-2][1])*(t-p[-1][0]):
            p.pop()
        p.append((t,y))
    return p

P=graph(range(1,14))
G=graph([*range(1,12),13,24])
assert (len(P),len(G))==(117,137)
top={(Q(a,14),Q(1,14)) for a in [1,3,5,9,11,13]}
assert set((t,h) for t,h in P if h>Q(1,15))==top
assert set((t,h) for t,h in G if h>Q(1,15))==top|{(Q(12,29),Q(2,29)),(Q(17,29),Q(2,29))}
```

The same exact algorithm was independently evaluated using integer rational arithmetic during this session. The two-board contact law responds to the literal boundary question of [S522](https://github.com/eliottcassidy2000/math/commit/b432c9df5bfea9fa22b8f80a87c0b21303e083b4), [labeled cut protection](https://github.com/eliottcassidy2000/math/blob/6b8dcc03a789ad44d3a268d70829347ff956ed87/05-knowledge/hypotheses/HYP-1853-lrc-labelled-cycles-are-tournament-cut-protection.md) and [first-return renewal](https://github.com/eliottcassidy2000/math/commit/ea527990b8322a229b4172e00a4cfc023ce7ab9f). The ordinary LRC conjecture remains open.
