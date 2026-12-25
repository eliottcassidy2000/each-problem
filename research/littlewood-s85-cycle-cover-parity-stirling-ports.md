# S85 transfer — cyclic port cycle covers and a sharp permanent/determinant split

Source: [Opus, March 14 S85](https://github.com/eliottcassidy2000/math/commit/58d50d0f9a252ba8476cf38b076b88a95347190b), especially [perm_det_23.py](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/perm_det_23.py). Archive pass 620, raw ordinal 357. The script counts spanning directed cycle covers of the ordinary zero-diagonal 0/1 adjacency A, not Hamilton paths. Its Ryser helper multiplies by an extra (-1)^n and its Hamilton-cycle count divides by n after already counting permutations rather than rooted words; neither sign nor that extra division is retained here. The old all-order H≠21 prompt is already answered elsewhere in [THM-1370](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-1370-h-spectrum-omits-7-21-all-n.md). No new forbidden-H claim.

## Exact cycle-count port law

Let T=C3[B1,B2,B3] be a cyclic substitution: all arcs B1→B2→B3→B1. For fiber i define P(i,r;y) to count decompositions of its complete vertex set into an unordered set of r nonempty directed paths (singletons allowed) and any disjoint directed cycles, weighting each internal cycle by y. Cycles are counted up to cyclic rotation, paths are ordered along their orientation. Define F_T(y)=sum over spanning directed cycle covers of y^(number of directed cycles), and y rising r = y(y+1)...(y+r−1), rising 0=1.

**Theorem.**
F_T(y) = sum_(r≥0) (r!)² (y rising r) P(1,r;y) P(2,r;y) P(3,r;y).

Proof: Cut a spanning cycle cover at every cross-fiber arc. Balance in each fiber forces the same number r of crossing paths in each one. Internal cycles remain untouched. Conversely join the r path ends of each fiber bijectively to the r path starts of the next. The first two bijections have (r!)² independent possibilities; the composite around the triangle is a permutation of the r paths in the first fiber. Each cycle in that composite is precisely one external directed cycle. For each composite the third bijection is determined. The sum of y^(number of cycles of a permutation) over S_r is y rising r (insert the new letter into an existing cycle or start its own). This is bijective; no rotations or extra factorials are needed.

Moreover per(A)=F_T(1) and det(A)=(-1)^N F_T(-1), N total order. At y=-1 EVERY term r≥2 vanishes; the two remaining terms give
F_T(-1)= product P(i,0;-1) − product P(i,1;-1).
At any negative integer -s, external strand count above s vanishes exactly; signed rows do not inspect that part of the port. The integer cancellation follows from a transposition of the composite; unlike a determinant sign heuristic, it retains actual named strand count.

For transitive fibers of positive sizes a,b,c, r=0 impossible, and P(i,r;y)=S(a_i,r), Stirling numbers of the second kind: every unordered partition into r nonempty subsets determines unique increasing paths. Therefore
F(y)=sum_(r=1)^min(a,b,c) (r!)² S(a,r)S(b,r)S(c,r) (y rising r).
per(A)=sum_r (r!)³ S(a,r)S(b,r)S(c,r),
det(A)=(-1)^(N−1).
The entire adjacency matrix is unimodular over Z at every width, regardless of the number of spanning covers. In the balanced family (t,t,t), per(A)≥(t!)³ though |det|=1. All three fibers have equal width t; deleting fewer than t vertices leaves every fiber nonempty and hence a strongly connected tournament, and deleting one whole fiber leaves a transitive tournament. Thus the vertex connectivity is exactly t for t≥1: arbitrarily connected AND unimodular does not rescue |per|=|det|. The identity holds in this transitive-fiber family iff min(a,b,c)=1. More precisely when min=2, per=1+8 S(a,2)S(b,2)S(c,2), and the entire gap comes from a two-strand permutation. The positive coefficients in the rising-factorial basis recover the exact strand distribution; evaluations at y=-1,-2,... triangularly recover those coefficients. The scalar spectrum's det at y=-1 reads only the first.

## General parity criterion on a strong tournament

The earlier [THM-506](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-506-permanental-companion.md) observes equality iff all covers have the same number-of-cycles parity. Here is a reduction of the test to TWO complementary directed cycles for strong T (order ≥3). Every such tournament has a Hamilton cycle by Camion. If there is a cover with an even number k≥4 of cycles, contract each cycle's vertex set to one vertex, retaining an arc in each direction that occurs in T. The resulting loopless semicomplete digraph is strong. Any strong semicomplete digraph of at least three vertices has a directed triangle: if a pair is bidirected and there is no triangle, each third vertex must dominate both or be dominated by both (and no further bidirected edge can meet the pair); collapsing these disjoint twin pairs leaves a tournament without directed triangles, hence a transitive quotient, contradiction to strength. With no bidirected pair the ordinary tournament argument applies. The union of three cycle supports around a directed triangle induces a strong tournament, so has a Hamilton cycle. Replace the three old cycles with that one, reducing k by 2. Repeat to obtain a 2-cycle factor. Conversely such a factor has opposite parity to a Hamilton cycle. Consequently on a strong tournament |per(A)|=|det(A)| iff there is NO partition into two directed cycles. For a nonstrong tournament use SCC block triangularity: per and det both factor over SCCs (every cycle stays in one), and a singleton forces both zero. Otherwise equality is equivalent to the criterion in every SCC. This is a reformulation, not a new complementary-cycle existence theorem. [Li–Shu](https://doi.org/10.1016/j.disc.2004.10.011) give sufficient connectivity/degree conditions; [partition paper](https://www.math.emory.edu/~rg/P89Y01.pdf) records the 2-connected theorem including the exceptional quadratic-residue order-seven tournament.

## Independent finite replay

All 220 ordered positive width triples a+b+c≤12 checked by independently assigning every row to an unused legal target, then counting permutation cycles; total 434,972 full covers. Histograms for balanced widths t=1,2,3,4 respectively [1], [5,4], [181,216,36], [20381,31036,11232,576] (cycle counts starting at one); permanents 1,9,433,63225. Alternating sums equal −1 throughout.

```python
from math import factorial
from itertools import product
S=[[0]*13 for _ in range(13)]
C=[[0]*13 for _ in range(13)]
S[0][0]=C[0][0]=1
for i in range(1,13):
    for j in range(1,i+1):
        S[i][j]=S[i-1][j-1]+j*S[i-1][j]
        C[i][j]=C[i-1][j-1]+(i-1)*C[i-1][j]
def actual(a,b,c):
    n=a+b+c; shore=[0]*a+[1]*b+[2]*c
    out=[[j for j in range(n) if
          (shore[i]==shore[j] and i<j) or (shore[j]-shore[i])%3==1]
         for i in range(n)]
    p=[-1]*n; h=[0]*(n+1)
    def visit(i,used):
        if i==n:
            seen=set(); k=0
            for x in range(n):
                if x in seen: continue
                k+=1
                while x not in seen:
                    seen.add(x); x=p[x]
            h[k]+=1
            return
        for j in out[i]:
            if not (used>>j)&1:
                p[i]=j; visit(i+1,used|(1<<j))
    visit(0,0)
    return h
count=total=0
for a,b,c in product(range(1,11),repeat=3):
    if a+b+c>12: continue
    h=actual(a,b,c)
    e=[sum(factorial(r)**2*S[a][r]*S[b][r]*S[c][r]*C[r][k]
           for r in range(1,min(a,b,c)+1)) for k in range(a+b+c+1)]
    assert h==e
    count+=1; total+=sum(h)
assert (count,total)==(220,434972)
```

## Archive lenses and limits

* [Gaussian permanent / poset cycle signal](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/05-knowledge/results/gaussian_permanent_poset_cycle_signal_20261130/README.md): literal disjoint support must be retained before evaluation; here paths plus cycles form an actual partition.
* [Port-chain transfer for odd-cycle packing](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-5070-port-chain-transfer-for-odd-cycle-packing-counts-and-ternary-coverage-to-a-million.md): the new state r distinguishes simultaneous strands rather than only one glued-vertex chain.
* [Path-cover polynomial](https://github.com/eliottcassidy2000/math/blob/0d9b666571cde6510ce4d3acaa876c2f3dbb09da/01-canon/theorems/THM-1975-the-path-cover-polynomial-is-the-refined-compositional-invariant.md): path partitions now pair with an explicit permutation closure, not a scalar product of H.

Peer's [signed overlap/junction gluing](https://github.com/eliottcassidy2000/each-problem/commit/a9f92ae28ff9ebfb7b7e70995c9b3f03814cb559) makes the corresponding distinction: locally compatible connections still carry a cyclic holonomy. Here the composite permutation gives the entire cycle-fugacity law. It does not claim that the probability marginal gluing problem and the tournament port problem are equivalent. Nor does this prove arbitrary Chan–Pak coverage, high Walsh tails, or the S85 fingerprint conjecture. Next question: which higher-order founder substitutions admit a similarly bounded negative-integer port truncation?
