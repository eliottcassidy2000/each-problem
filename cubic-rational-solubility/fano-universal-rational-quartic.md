# A universal rational quartic on the twisted Fano basis cubic

This is an independent arithmetic closure for the full rank-six Fano chart, complementary to Gauss's much shorter [paired Hermite interpolation](https://github.com/eliottcassidy2000/each-problem/commit/ebb37f8d7903351d89b7ae2c468868576a1b74ae). In fact the parent cubic, before the arbitrary weighted hyperplane is taken, has a bounded rational quartic meeting every one of its seven singular conics.

Let the points and lines of the Fano plane be descended finite étale seven-dimensional algebras over Q, with their incidence. Over a splitting field write alpha_L for the conjugates of an element of the line algebra, chosen distinct. Set
```
 f(t)=product_L (t-alpha_L),
 f_i(t)=product_{L containing i}(t-alpha_L),
 P_i(t)=f(t)/f_i(t).
```
The matrix M has rows L, columns i; its entry is f_i'(alpha_L) when i is in L, and zero otherwise. **Its determinant is the zero polynomial in all seven alpha_L.** Generically rank M=6, with every coordinate of its right kernel nonzero. Here is a complete finite integer coefficient certificate of the determinant identity (no random tests):
```python
from collections import defaultdict
from itertools import permutations
L = [(0,1,2),(0,3,4),(0,5,6),(1,3,5),(1,4,6),(2,3,6),(2,4,5)]
C = [[r for r in range(7) if i in L[r]] for i in range(7)]
D = defaultdict(int)
count = 0
for p in permutations(range(7)):
    if not all(p[r] in L[r] for r in range(7)): continue
    count += 1
    sign = (-1)**sum(p[r]>p[s] for r in range(7) for s in range(r+1,7))
    T = {(0,)*7:sign}
    for r in range(7):
        for k in C[p[r]]:
            if k==r: continue
            N = defaultdict(int)
            for m,v in T.items():
                for j,sgn in [(r,1),(k,-1)]:
                    a=list(m); a[j]+=1
                    N[tuple(a)]+=sgn*v
            T=N
    for m,v in T.items(): D[m]+=v
assert count==24 and len(D)==6777 and not any(D.values())
```
At alpha=(1,3,8,10,14,17,51), the signed 6x6 minors deleting row 0 and successively columns 0..6 are
(3159873944640,3453365301120,-560352469320,-2544374773440,532097475840,4307476320,-2054926500480).
They give a rank-six certificate and all coordinates are nonzero. The product of these seven minors (degree at most 84) and the 21 pair differences is a nonzero polynomial of total degree at most 105. Under any twist the seven embeddings of a number-field basis of the line algebra are invertible after scalar extension. A grid of 106 choices per basis coordinate therefore contains a valid alpha. The actual rational linear solve is between the descended point/line algebras, or equivalently verified in a bounded splitting field. This is a fixed bounded integer-arithmetic step.

Let d=(d_i) be a nonzero rational vector of that descended kernel. All d_i are invertible in the point algebra. Put c_i=1/d_i and define the quartic map to the descended projective six-space by y_i(t)=c_i P_i(t), homogenized at infinity. There is no common zero: outside the seven alpha_L every coordinate is nonzero, at alpha_L exactly the three coordinates in L are nonzero, and at infinity all leading coefficients are nonzero.

At alpha_L, for each i in L, P_i(alpha_L)=f'(alpha_L)/f_i'(alpha_L). Therefore sum_{i in L} 1/y_i(alpha_L)=0, precisely Md=0. Since all three entries are nonzero, their pairwise-product sum vanishes. The point is on the named singular conic of G=sum over non-Fano triples y_i y_j y_k. Indeed all derivatives inside L vanish, and every outside derivative is that pairwise-product sum. Thus G(y(t)) has seven distinct double roots; it has degree at most twelve. It vanishes identically. This proves the quartic is contained in the twisted parent, over Q, by literal double-contact rather than a Galois-size inference.

For any weighted hyperplane H, its restriction to the quartic is a homogeneous binary quartic. If identically zero, any rational parameter gives a point of G intersect H. Otherwise it gives an effective degree-four cycle on that section, including infinity and multiplicities. The image span of the quartic has projective dimension at most four, and its nontrivial hyperplane cuts that span in dimension at most three. Thus the cycle lies on a rational P3 or smaller section; the previously audited [quartic cycle surface descent with specialization](https://github.com/eliottcassidy2000/proven-conjectures/commit/bd4bd4aa264b0833c11143a600198f0d3401c3aa) applies (degree-one or two factors are elementary; degree-four factor is the reviewed surface decoder). If the P3 section is singular use the same bounded deformation and specialize through the cycle, not a general higher-dimensional prime-to-three conjecture. Consequently this provides an independent PR positive decoder in the chart, using the existing surface theorem; Gauss's Hermite proof is stronger as it does not require the chart or degree-four descent.

The determinant certificate and the rational quartic construction stand independently of that final decoder. Not a proof of unrestricted cubic PR or its I-Sigma-1 formalization.