# The first overlap debt that hides an odd-cycle grade is exactly six

Transfer 590/5413, index 326. [Opus S71e](https://github.com/eliottcassidy2000/math/commit/2c4fe37bc03c442d18b06bb3e3f8b5b0ad2dcd2c) identifies the simplex polynomial (1+x)^m, an alpha_1=3 gap, and the forbidden H counts. The permanent exclusions H=7 and H=21 already have a subsequent archived proof ([S680](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/h21-proof-complete-s680.md)); finite attainment of 73 does NOT prove that all other odd targets are attained. This transfer instead classifies the low-overlap regime, with a sharp obstruction to reading the full packing polynomial from its first two coefficients.

Let Ω(T) have one vertex per directed odd cycle of T, with adjacency when their vertex supports intersect. Write I_T(x)=sum alpha_j x^j, the independence polynomial of Ω, with H(T)=I_T(2). Set a=alpha_1 and
δ=binom(a,2)−alpha_2=|E(Ω)|.
This is an overlap debt in physical cycle occurrences, not distinct supports. All subsequent bounds are in this explicit convention.

## 1. All-order strong-component kernel

Every odd cycle belongs to one strong tournament component. The [archived triangle-hypergraph component lemma](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/05-knowledge/results/chanpak_strong_orders_odd_moore_packing_20261209.md) identifies the strong components with the connected components of overlapping triangle supports, including singletons. Consequently Ω on each nontrivial component is connected: its triangle vertices already have a connected overlap graph, and every longer directed cycle meets one of those triangles. Alternatively, a largest odd cycle in a strong tournament has length n or n−1 and intersects every odd cycle in that component. Thus δ is additive over the components and each nontrivial component has δ>=a−1.

For completeness the only directed-cycle lower bound used below has an elementary proof. A fixed vertex v in a strong tournament lies in a directed triangle (there must be an arc from its out-neighbors to its in-neighbors). Given a directed cycle through v of length j<n, any outside vertex with mixed contacts to the cycle can be inserted along a consecutive directed edge whose endpoints see that outside vertex oppositely. If no such vertex exists, the outside vertices split into X dominated by the entire cycle and Y dominating it. Both parts are nonempty and some arc X→Y exists by strong connectivity. Replace any one cycle vertex other than v by x,y along this arc; the previous cycle vertex beats x and y beats the next, giving a cycle of length j+1 through v. This proves vertex-pancyclicity. In particular there is a strong induced (n−1)-card. Inductively choose that card and count at least one new length-l cycle through the removed vertex, to get c_l>=n−l+1 for 3<=l<=n. Therefore a>=n−2, and in fact a>=floor((n−1)^2/4) by summing over odd l.

For every strong component of size n>=4 we have δ>=n−3, whence n<=4δ. Removing all nontriangular nontrivial components thus removes at most 4δ vertices, leaving an ordinal chain of singletons and directed triangles. The bound is exact: a join of δ copies of the unique strong four-tournament has 4δ vertices in such components and overlap debt δ. At δ=0, I is exactly a simplex (1+x)^a, and conversely this polynomial forces δ=0. More generally fixed δ permits only finitely many nontriangular component profiles, with an arbitrary number of isolated triangles and singleton padding. This gives an actual *linear kernel in overlap debt*, not merely a bound in the scalar height H.

## 2. First nontrivial threshold and exact ambiguity

A strong tournament of order at least 5 contains an induced strong five-tournament, by the cycle-through-v property. That five-card contains at least three directed triangles and at least one directed Hamilton 5-cycle. Every pair of these four cycles intersects. Thus any such component contributes δ>=6. The unique strong four-tournament contributes exactly two triangles, intersecting once, so it gives I=1+2x and δ=1. Strong triangles contribute I=1+x, δ=0.

It follows that if δ<=5, the entire conflict graph is a disjoint union of δ edges and a−2δ isolated vertices, and
I_T(x)=(1+x)^(a−2δ)(1+2x)^δ.
In particular the two scalar coefficients alpha_1,alpha_2 determine every higher coefficient, and every realizable pair here has a>=2δ. This is a statement about exact named component structure, not an interpolation approximation.

At δ=6 a new profile appears, from a minimum-odd-cycle strong five-card with I=1+4x (for instance transitive order with one return arc from last to first also gives this polynomial). The five-card already supplies K4, using the full edge budget. No larger strong component can contribute exactly six: a strong six-card contains a strong five-card plus at least one additional triangle through the sixth vertex; since Ω is connected, any extra cycle requires at least one additional overlap edge. Therefore at δ=6 there are exactly two possibilities:
* I=(1+x)^(a−12)(1+2x)^6, requiring a>=12;
* I=(1+x)^(a−4)(1+4x), requiring a>=4.

They realize the same first two coefficients for any a>=12, but different higher coefficients. For a=12, the first polynomial has H=5^6=15625 while the second has H=9*3^8=59049; alpha_3 differs (polynomial expansion). These are literal tournaments: join six strong four-components, or join a strong five-component with eight cyclic triangles. The second needs 5+8*3=29 vertices and the first 24; singleton padding matches both at n=29. The classification also proves that at overlap debt exactly six, no pair of equal a,alpha_2 but distinct I can occur at n<29, because a>=12 and that many odd cycles force at least the stated component sizes. Every larger n>=29 inherits the ambiguity by padding. This is a sharp first overlap debt and, conditional on that debt, sharp first order; no assertion that n=29 is the smallest two-coefficient ambiguity without fixing δ.

The old alpha_1=3 observation is now immediate in all orders: the only polynomials are (1+x)^3 or (1+x)(1+2x), respectively first realizable at n=9 and7, with H=27 and15 (not 7).

## 3. A complete dictionary up to δ=25

Any strong seven-card has a>=9 odd cycles (5 triangles,3 five-cycles,1 seven-cycle by the proven cycle-count lower bound). Its five- and seven-cycles intersect every odd cycle on those seven sites. Four such universal conflict vertices give at least 4*9−binom(5,2)=26 conflict edges. Hence a component of order >=7 contributes δ>=26 by containing a strong seven-card. Thus δ<=25 reduces to strong cards of order at most6.

Exhaustively enumerate those labeled strong cards and retain δ<=25. The complete table is:

| Order | alpha1 | alpha2 | δ | labeled count |
|---:|---:|---:|---:|---:|
|3|1|0|0|2|
|4|2|0|1|24|
|5|4|0|6|240|
|5|5|0|10|120|
|5|6|0|15|120|
|5|7|0|21|64|
|6|6|1|14|720|
|6|7|0|21|1440|

A five-card cannot pack two odd cycles by size; a six-card cannot pack three. Combining the table with the structural exclusion, the entire global polynomial family with δ<=25 is precisely

(1+x)^u (1+2x)^v (1+4x)^w (1+5x)^b (1+6x)^c (1+7x)^d (1+6x+x²)^e

where all exponents are nonnegative integers and v+6w+10b+15c+21d+14e<=25. Conversely each exponent vector is realizable by an ordinal join of representatives of the table. The duplicate 1+7x factor from two orders simply means that the polynomial alone does not read minimal core size if one fixes a particular witness; its minimal size is five. This is a global low-overlap language, extending the historical simplex/cuboid picture with a real six-site quadratic block. It does not characterize unrestricted odd Hamilton counts.

## Exact replay

The following integer program reproduces the finite atom table, using labelled orientations, actual cycle occurrences (the list retains repeated masks), and literal disjointness. Total labeled candidate boards are 8+64+1024+32768=33,864. The exact scan agreed on every row.

```python
from itertools import combinations
from collections import Counter
def atom(n,mask):
    A=[0]*n
    for k,(i,j) in enumerate(combinations(range(n),2)):
        if mask>>k&1:A[i]|=1<<j
        else:A[j]|=1<<i
    for s in range(n):
        R=1<<s
        for _ in range(n):
            Q=R
            for v in range(n):
                if R>>v&1:Q|=A[v]
            if Q==R:break
            R=Q
        if R!=(1<<n)-1:return None
    C=[]
    def visit(s,v,M):
        if M.bit_count()>=3 and M.bit_count()%2 and A[v]>>s&1:C.append(M)
        for u in range(s+1,n):
            if not M>>u&1 and A[v]>>u&1:visit(s,u,M|(1<<u))
    for s in range(n):visit(s,s,1<<s)
    a=len(C);p=sum(not (u&v) for u,v in combinations(C,2))
    return a,p,a*(a-1)//2-p
for n in range(3,7):
    hist=Counter(y for m in range(1<<(n*(n-1)//2))
                 if (y:=atom(n,m)) is not None and y[2]<=25)
    print(n,dict(hist))
```

## Archive lenses and peer link

* [Monomial overlap debt and Hilbert layer](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/gauss-cycle-212-monomial-overlap-debt-hilbert.md): its support incidence threshold motivates charging the genuine overlapping pairs here.
* [Alcuin boat tax and overlap components](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/07-reflections/the-alcuin-boat-tax-is-the-ideal-gas-and-kuratowski-counts-overlapping-odd-cycles-kps.md): an ideal-gas simplex loses factor freedom only at actual intersections; the finite dictionary quantifies that threshold.
* [Strong-module depth and cover floor](https://github.com/eliottcassidy2000/math/blob/a85942eddaa75d1471218f7354ea46189bf35a12/research/lagrange-strong-module-depth-sharp-hamilton-cover-floor.md): retains nontrivial modules rather than treating order as the only resource.

The [peer's absolute uniform-wrapper obstruction](https://github.com/eliottcassidy2000/each-problem/commit/1654411b6588b3a491d73fbc2d81db33ce77df31) similarly warns that a parameterized multiplication stock can be too thin. Here at bounded overlap debt there is only a finite list of possible nontriangular polynomials multiplied by arbitrary simplex powers. Consequently even for any fixed δ bound, distinct H<=X grow only O_δ(log X); no such fixed-overlap stock can give all odd integers. Can a positioned gluing consume O(log H) overlap debt while reaching a dense set of odd targets? This remains distinct from the all-order Chan–Pak claim.
