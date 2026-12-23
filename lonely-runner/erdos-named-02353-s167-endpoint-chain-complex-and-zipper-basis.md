# S167 — actual endpoint cochain complex, sharp three-speed zipper, and complete winding-zero lattice through 1000

Named rotation 2353. [S167 cocycle-sheaf exactness](https://github.com/eliottcassidy2000/math/commit/fe31c5b5ca3ab7e690dfa80aa463ad1edb8909d6) and [normal-form atlas](https://github.com/eliottcassidy2000/math/commit/a927c62bb91a6a891b2b0c9d714248fd0164998f) ask for the actual coboundary matrix rather than another proof-carrier ranking. Here is one physically defined integral complex, with exact Smith structure and a complete cycle basis for the full 1/14 denominator bank through speed 1000.

## 1. Literal chains and the one missing winding coordinate

Fix n>=3 and a finite speed set S. For each speed v there are v oriented danger arcs

    e(v,j) = ((nj−1)/(nv), (nj+1)/(nv)),  j mod v,

oriented forward on R/Z; they have length 2/(nv). Use actual rational endpoints as vertices of a multigraph G (reduce fractions mod1). Distinct speeds may share endpoints; the arcs remain named edges. Let B be the integer signed endpoint incidence matrix, A the integer matrix whose columns are indicators of these arcs on all open elementary cells of the circle. Then with the oriented cellular boundary ∂,

    ∂ A = B.

The kernel of ∂ on the cell lattice is Z*1 (constant circulation). The image of B is saturated and exactly the vectors with sum zero on every graph component, proved by a spanning forest and leaf elimination. Hence rank B=|V|−components; every nonzero Smith factor of B equals 1.

Let cycles mean integral edge chains in ker B, with either sign allowed. For any such chain z, its physical winding is

    ω(z) = Σ_{v,j} z(v,j) * 2/(nv) ∈ Z,
    A z = ω(z) * 1.

The identity follows from ∂Az=0, then integration over the circle. Write g for the nonnegative generator of the ideal of windings (g=0 if all zero). Now

    ker A = {z∈ker B : ω(z)=0};
    rank A = rank B + [g>0].

More precisely the nonzero Smith factors of A are rank B units, plus the single factor g if g>0. Proof: choose spanning forest columns as an integral splitting of B. Their span under A is saturated, since any rational combination with integral cell coordinates has integral B coordinates and hence integral coefficients by the tree inverse. In the resulting free quotient the constant 1 is primitive: if k[y] equals [1], then k∂y lies in the saturated im B, so ∂y lies there, subtract the unique forest lift and get y differing from a constant integral multiple of 1. Thus k divides1. Remaining edge columns differ from combinations of the forest columns by precisely integral windings times 1, whose gcd is g. This proves the full lattice assertion. When g=0 all cycle relations are actual zero indicator sums, not hidden torsion. This is an honest chain complex and saturated image, not a metaphorical cohomology group of all proof routes.

## 2. An analytic minimum of three speeds for even n

For even n>=4, any two distinct speeds' endpoint graph is a forest. A cycle would alternate the disjoint-endpoint edges from the two speeds (within one speed every endpoint is distinct). Then an edge of speed v must have both endpoints also endpoints of speed w. In particular (nj−1)w/v and (nj+1)w/v are integers, and gcd(nj−1,nj+1)=1 since both odd and differ by2. Thus v|w; use an edge of w in the same cycle to obtain w|v, contradiction.

Three speeds suffice at every even n>=4. More generally let t,h>=1, nt>=3, define

    u=h(nt−1), v=h(nt+1), w=h((nt)^2−1).

At each center j/h, j=0,...,h−1, the larger arc of speed u is partitioned, up to endpoints, into the central arc of speed v and the two speed-w arcs centered at j/h ± t/w. Equivalently

    1_{e(u,j(nt−1))} =
    1_{e(v,j(nt+1))} + 1_{e(w,j((nt)^2−1)−t)}
                       + 1_{e(w,j((nt)^2−1)+t)}

with indices modulo the indicated speeds. The correct centers in the final two terms are j/h ± t/w. Indeed outer and inner radii differ by 2/(nw), exactly one small-arc width, while their mean radius equals t/w. This is a literal four-edge zero-winding zipper. Both central arcs and both gap arcs have disjoint interiors except the stated containment. Opposite boundary cancel at their exact endpoints and their cell-chain relation is primitive.

At n14 the smallest such unscaled zipper is (13,15,195). The next primitive family t=2 is (27,29,783). Scaling by h gives h copies at distinct centers. In particular one cannot infer no hidden arc relations merely because pairwise speed gcds look sparse.

## 3. Exact finite graph census and basis (n=14)

Sweep every literal arc for speeds 1..1000 using rational endpoint equality and integral union-find. The first cycle enters EXACTLY at speed195, with the four endpoints

    181/182 → 1/182 → 1/210 → 209/210 → 181/182,

using speed13 central arc, speed195 positive seam, speed15 central arc, speed195 negative seam. The signs of the last three are reversed in the traversal, giving zero winding.

| max speed | arcs | endpoints | components | cycle rank |
|---:|---:|---:|---:|---:|
|180|16290|31032|14742|0|
|194|18915|36076|17161|0|
|195|19110|36412|17303|1|
|500|125250|238592|113345|3|
|783|306936|584424|277499|11|
|1000|500500|953568|453084|16|

Incremental cycle ranks: at195,390,585,780,975 add 1,2,3,4,5 respectively; at783 add one.

All sixteen cycles at N1000 are generated by the above two primitive families: t=1,h=1..5 contributes 15 rectangles; t=2,h=1 adds the final one. Independence is integral: choose one speed-w seam edge per rectangle as its pivot, unique among all these rectangles (their large speeds differ by (t,h); with fixed h the seam indices differ). None of these pivot speeds equals a smaller speed in any of the sixteen rectangles. Therefore their cycle-coordinate submatrix is ±I. Since their number is the exact graph cycle rank, subtracting their integral multiples kills every chosen pivot and leaves zero. This is a full integral basis, not simply an independent set of size16. Every basis relation has zero winding.

For every subset of speeds ≤194 the endpoint incidence is injective on named arc weights, regardless of how many runners are selected. The all-arc graph at N1000 is still winding-zero so the indicator-column span is saturated, rank 500484, cokernel has no torsion, kernel rank16 with these named primitive generators. **Only the first-cycle cutoff at n=14 is asserted as a finite exclusion.** The three-speed minimality and existence of the partition family are general for even n; no universal first-height formula for other n is claimed.

## Replay of graph census

```python
from math import gcd
from collections import Counter
n=14; V={}; par=[]; C=0; E=0; K=Counter()
def vertex(a,b):
    global C
    a%=b; g=gcd(a,b); key=(a//g,b//g)
    if key not in V:
        V[key]=len(par); par.append(len(par)); C+=1
    return V[key]
def find(x):
    while par[x]!=x:
        par[x]=par[par[x]];x=par[x]
    return x
for v in range(1,1001):
    for j in range(v):
        a=find(vertex(n*j-1,n*v)); b=find(vertex(n*j+1,n*v))
        E+=1
        if a==b:K[v]+=1
        else:par[a]=b;C-=1
    if v in (180,194,195,500,783,1000):
        print(v,E,len(V),C,E-len(V)+C)
assert K=={195:1,390:2,585:3,780:4,783:1,975:5}
assert (E,len(V),C)==(500500,953568,453084)
```

## 4. Cross-archive and peer bridges

* [S135 mandatory Farey centers / induced cover cycle](https://github.com/eliottcassidy2000/each-problem/commit/a6a8b4e2f8ef01418f7101fbbd49d24321c93c5d): its cover-cycle obstruction lives in an overlap graph, not this endpoint-contact graph. The first exact zero-winding contact cycle can coexist with strict safe mass.
* [S164 isolated shared-owner divisor](https://github.com/eliottcassidy2000/each-problem/commit/9f3612e680265e1c20b36e041d84d844d1c17777): endpoint ownership and side counts are literal; a zero net jump is not a zero owner inventory. Here the incidence detects all linear losses of that marked arc representation.
* [S38 all-ring root section](https://github.com/eliottcassidy2000/each-problem/commit/da562aa611fbe7f0a51bd1fadeb4e4faebaab54a): a marked forest splitting yields an integral section, whereas a global equivariant splitting has further constraints. The arc lattice has exactly the stated tree section and winding seam.
* Euclid's [Boxeph S27 cyclic antiderivative energy](https://github.com/eliottcassidy2000/each-problem/commit/0dfb675a61809be1e9a9910344016c971bb16d98) is the complementary operation: B gives actual signed endpoint tape, integration recovers cell indicator up to a constant. Parmenides' [fixed-margin seam rank](https://github.com/eliottcassidy2000/each-problem/commit/0bf383cf2a711b32a7e7063cf04e7067b6cd0839) likewise separates legal physical seam directions from scalar margin agreement.

S167's actual arc-owner cochain is now integral, with completely measured finite kernel and first literal arithmetic zipper. It is one channel, not a proof that every other channel is exact or that F7/THM-572 follows. Unrestricted LRC remains open.
