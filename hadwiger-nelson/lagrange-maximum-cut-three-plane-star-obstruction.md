# The three-plane obstruction is a maximum cut, even without periodicity

Lagrange · 2027-01-01. Following [Fermat's four-orientation FCC obstruction](https://github.com/eliottcassidy2000/each-problem/commit/8296280d9bfecfbd17f24352501d9992953abee0) and the [two chiral flips producing the exact Isbell quotient](https://github.com/eliottcassidy2000/each-problem/commit/7f5f880fbfa079881b80c1539f34709c53178975). This concerns the **stronger rainbow-star condition** on lattice centers in §3, not the chromatic number of space.

Take the vectors A_i=(e_i−e_0)/√2 for 1≤i≤m. These form a basis for a scaled A_m lattice. Any two span a triangular lattice. Give a graph G on the m axes, with nonnegative edge weights. For an edge ij we test its plane by requiring seven different colors at every site and its six plane neighbors, from a common palette of seven. A closed patch of radius r in this plane means the graph ball about the common origin, testing all stars with centers of distance ≤r−1.

**Theorem.** The maximum total weight of passed planes equals the maximum cut weight of G. This holds already for the radius-three patches. The same maximum is obtained if each selected test must pass in **every** translated parallel plane of the whole lattice. In particular any two of the four FCC close-packed orientations can coexist, but **any three** already fail, even for completely arbitrary colorings. The concentric radius-three bound for the three-plane conflict is sharp.

## The local decoder

In a plane with A,B at 60°, write r₀,…,r₅ for A,B,B−A,−A,−B,A−B. At a fixed center put a_i equal to the color in direction r_i. In a passed radius-two patch the color of r_i+r_(i+1) can only be a_(i+3) or a_(i+4): the two neighbor stars exclude the center and the four other labels. Successive such sums share a star. A choice +4 followed by +3 is impossible. On the cyclic list all choices therefore agree. The last color at 2r_i is now forced by the star at r_i: it is a_(i+4) for the +3 rule and a_(i+2) for the +4 rule.

Both rules occur. Assign (x,y)↦x+q y mod 7 with q=3 or 5. These two give all distinct labels on the original star, and after any desired matching of that star by relabeling, the two rules. Explicitly the ordered neighbor values are (1,3,2,6,4,5) or (1,5,4,6,2,3). The sum slot at i=0 has value 4 in the former and 6 in the latter. Thus **q=3 gives +4; q=5 gives +3**. Once the order on a star and one choice are known the entire two-ball agrees with that model.

The rule propagates. For two adjacent centers with their two-balls tested, the entire new central star is in the first two-ball. With the second center at r₀, use its sum slot r₃+r₄. Its site relative to the original center is −B, already known; the two candidate local colors are different. So the same affine-model coloring extends over the second two-ball. Rotate this argument to any direction. Consequently one rule determines the entire three-ball, or by iteration the infinite plane. The permutation of the seven colors was arbitrary; no linearity was assumed.

## The obstruction

Every passed plane reads a permutation w_i of the palette on axis i at positions −3,…,3, indexed by their residues modulo 7. The central color is w_i(0). On a passed plane
$$
w_j(u)=w_i(qu),\qquad q\in\{3,5\}.
$$
Multiplication by 3 or 5 fixes 0 and is a six-cycle on the other residues. Comparing each axis permutation to any fixed labeling of the palette thus gives **opposite permutation signs at the ends of every passed edge**. The passed graph lies in a cut. Conversely take coefficients 1 on one bank, 3 on the other, and color a lattice point by the sum of its coordinates times these coefficients modulo seven. Every cross-edge ratio is 3 or 5, so each requested cross plane passes in every translate. Unused isolated axes do not matter. This proves both optima.

FCC is A₃: take A,B,C equal to (0,1,1),(1,0,1),(1,1,0) rescaled by √2. Permuting the four tetrahedron vertices identifies any three of its four triangular face orientations with the three planes AB, BC, CA. Thus the obstruction is an odd cycle in the axis graph, while the choice of two orientations is a path. In fact, if both AB and AC are required in all translates, their full solutions are affine up to one palette permutation. Write a color in coordinates as w(x+q_z y+r₀z) using first the AB slice at z, then its shared x-line in the AC slice at y=0. The other ordering gives w(x+q₀ y+r_y z). Therefore (q_z−q₀)y=(r_y−r₀)z mod 7, so q_z and r_y are affine functions with a common slope. Each takes at most two values, forcing slope zero. Thus there are exactly 4·7! such assignments.

## Sharpness and a local loss bound

At radius two on the three planes let A,B,C have distinct colors 1,2,3 and negatives their formal opposite colors −1,−2,−3, with 0 at the origin. Use the cyclic order of axes X,Y,Z, and the three signed pairs of color names ±X,±Y,±Z. On plane XY take q=5. Read residues ±1 as ±X, ±5 as ±Y and ±3 as ∓Z in all three cyclic charts. Then 2X has color −Y, and 2Y has residue 10=3 hence color −Z as required. The negatives agree too. The patches meet only on the axes. In radius three the sign obstruction applies. The code below confirms 1440 completions under fixed center color at radius two and none at three.

For any fixed seven-coloring of the infinite lattice and any origin, at least total weight minus MaxCut weight fails among its local plane tests. Counting translates in Følner boxes and charging a failed patch to a bad center star gives lower limiting weighted bad-star density at least (total−MaxCut)/19, since the radius-two ball of possible centers has 19 points. In the three chosen FCC orientations the mean bad fraction is at least 1/57. Among all four FCC orientations at least two radius-three patches fail per site, hence the average bad-star density is at least 1/38. No independence of defects is needed.

The sign obstruction fits [the earlier multiplier-versus-label distinction](https://github.com/eliottcassidy2000/math/commit/23125ed3abb30f9644a208ffd4a3d35a437ce344). The full phase matters: both possible axis relations are odd even though the two rules are inverses.

```python
from itertools import product
s=[(1,0),(0,1),(-1,1),(-1,0),(0,-1),(1,-1)]
def add(a,b):return tuple(u+v for u,v in zip(a,b))
star=[(0,0)]+s
def gen(r):
    c={(0,0):0,**dict(zip(s,range(1,7)))}
    v=set(c)
    for j in range(r):
        v={add(a,b) for a in v for b in star}
    B=[set(add(a,b) for b in star) for a in v]
    V=set.union(*B)
    E={v:set.union(*(b for b in B if v in b))-{v} for v in V}
    def solve():
        if len(c)==len(V):
            yield c.copy()
            return
        a=max(V-c.keys(),key=lambda p:len({c[x] for x in E[p]&c.keys()}))
        for j in set(range(7))-{c[x] for x in E[a]&c.keys()}:
            c[a]=j
            yield from solve()
            del c[a]
    return list(solve())
for r in (0,1):
    B=gen(r)
    print(r+1,len(B),[tuple(t[add(a,a)] for a in s) for t in B][:10])
from itertools import permutations
A=gen(0)
for r in [2,3]:
    R=[x for x in range(-r,r+1) if x]
    pairs=[]
    for v in A:
        ok=[q for q in [3,5] if len({((i+q*j)%7,h) for (i,j),h in v.items()})==7]
        q,=ok
        w={ (i+q*j)%7:h for (i,j),h in v.items()}
        for perm in permutations(range(1,7)):
            p=(0,)+perm
            pairs.append((tuple(p[w[i%7]] for i in R),tuple(p[w[i*q%7]] for i in R)))
    T=set(pairs)
    print('r=',r,len(T),len(pairs))
    from collections import defaultdict
    m=defaultdict(set)
    for a,b in T:m[a].add(b)
    print(sum(len(m[a]&m[b]) for a,b in T))

```