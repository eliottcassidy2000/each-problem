# A heptagonal carrier for the actual Collatz basin, with a marked inverse-clock growth certificate

The pentagon animation shows a finite planar polygonal set collapsing to a tree. The relevant extension is a literal isomorphism of rooted branching trees and a separate contraction metric, not the claim that every integer is in that tree.

## 1. Compress only the known basin, keeping every real edge

Use the stopped shortcut T(1)=1, T(n)=n/2 for even n, T(n)=(3n+1)/2 for odd n>1. Let B={n positive: T^j(n)=1 for some j}. The actual inverse edges of a positive y are D(y)=2y and E(y)=(2y−1)/3 when y≡2 mod3, excluding the stopped root's former edge. They form a rooted tree on B (discard the loop at 1).

Delete the 3-divisible rays. If 3|y it has only the doubling child, so the removal is of pendant infinite rays. At a remaining vertex both children remain exactly when y≡2 or 8 mod9. In all other cases only D remains. Doubling on the six units mod9 cycles through 1,2,4,8,7,5, so from any unit an eligible branch vertex is reached after at most three doublings. The initial exceptional edge E(2)=1 is excluded; the first genuine branch vertex is 8, reached by 1→2→4→8. Suppress every maximal unary segment. The branch skeleton rooted at 8 is exactly the complete infinite **rooted binary tree**, with two children at every vertex and each compressed edge a named path of 1,2,3 or 4 actual inverse steps. No collisions: a node in B has a unique first-hit orbit. Each branch child is a genuine member of B, not a symbolic integer guessed from its residue.

For n of branch type A=2 mod9, its doubling branch reaches type B in two steps; for B=8 mod9 it reaches type A in four. The first eligible odd-side branch depends on n mod27:

| n mod27 | D-side length, type | E-side length, type |
|---|---|---|
| 2 | 2,B | 2,A |
| 11 | 2,B | 4,A |
| 20 | 2,B | 2,B |
| 8 | 4,A | 3,A |
| 17 | 4,A | 1,A |
| 26 | 4,A | 1,B |

Restore the unary initial trunk, all marked lengths and the discarded rays to recover the actual stopped basin. This refines the [archived mod-192 tree and sibling ladder](https://github.com/eliottcassidy2000/math/blob/8b361caa8d0a8800c920dc0862bfad94084b570d/05-knowledge/results/collatz_procgen_20260924_inverse_tree_mod192.md): a factor of 3 consumes a ternary digit; the binary branching is exact only after the stated compression.

## 2. Literal tree of regular hyperbolic heptagons

Use a regular right-angled hyperbolic heptagon P (the {7,4} chart, not a claim that the {7,3} dual graph is itself a tree). It exists by the usual regular polygon construction since 7π/2 < 5π; equivalently choose the inradius as below. Label the sides 0,...,6. Choose reflections s₀,s₂,s₄ in three nonadjacent side lines. Their three exterior halfplanes are pairwise disjoint.

Proof in the hyperboloid model with Lorentz form of signature (−,+,+): the unit outward spacelike normals are n_i=(sinh r,cosh r cos(2πi/7),cosh r sin(2πi/7)), where r is the inradius. Adjacent right-angle condition gives tanh²r=c=cos(2π/7). For the chosen distinct sides, Δ has circular separation at least two sides. Thus n_i·n_j ≤ (cos(4π/7)−c)/(1−c)=−(2c+1)<−1. Here c>0. Their sum is future timelike, so its Lorentz product with any point of the future hyperboloid is negative: no point lies in both exterior closed halfplanes. The interior contains the origin of the disk. Reflection sends the interior side into its exterior. By the ping-pong argument every nonempty reduced word in these involutions sends int P into the exterior of its first letter, hence outside P. Therefore the generated group is the free product C₂*C₂*C₂, and different reduced words give heptagons of disjoint interiors. Chambers wP and ws_iP meet across the reflected side, giving the actual three-regular reflection tree. Remove one edge incident to the root and use the component containing the root; its rooted shape is the full binary tree. Recursively label its two children by the two remaining reflection letters (fixed increasing side-index order). Sending each Collatz compressed D/E choice to the first/second child is an explicit rooted graph isomorphism. This is a genuine geometric carrier, with the shortcut delays retained as edge labels, and not a claim of a natural arithmetic isometry.

This makes the [archived 5→6→7 curvature transition](https://github.com/eliottcassidy2000/math/commit/290733ddb5d0c95384369aa7afc2816ef2566abd) concrete. A finite pentagon contractible tree and an infinite heptagonal reflection tree both admit rooting; negative curvature allows indefinitely branching copies without overlap. The physical hyperbolic distance between chamber centers does not contract under taking the parent of adjacent interior tree nodes: adjacent chamber distances are equal. The contraction clock needs a different metric.

## 3. The quantitative inverse clock now exceeds 1.33 uniformly

A two-type certificate gives growth root R≈1.2498516 of R⁶=R²+R+1. More useful: store 486 positive integer weights W on branch residues 2 or 8 mod9 inside modulus 3⁷=2187, and take q=133/100. For each residue r, every one of its three lifts r+h·2187 (h=0,1,2) determines the odd child's next branch residue after division by3 and at most three doublings. The even child's next branch residue and delay are determined already. Let the two children have weights W_e,W_o and edge lengths a,b. The certificate verifies
W_e q^(−a) + W_o q^(−b) ≥ W_r.
All 1,458 inequalities hold as exact integers after multiplication by 133⁴: minimum slack 114301720943, weights between 590817 and 1000000, W(8)=657566. The weights were proposed by iterating the worst-lift transfer operator and rounding; acceptance uses only exact integer inequalities.

By expanding branches until their cumulative clock first reaches h, the sum of W(v)q^(−depth(v)) on that finite frontier is at least W(8). Every frontier depth is between h and h+3 because the delays are at most4. Hence the number of distinct actual basin vertices in that clock band is at least 0.657566·(1.33)^h for every h≥1. Each reaches 8 in at most h+3 steps and 1 in at most h+6. No probabilistic independence is invoked. This is a bound in the inverse-step clock, not natural-number density or a stopping-time upper bound.

The archive's averaged 4/3 rate is a useful sharp ceiling on a **uniform residue-certificate strategy**. For Haar-uniform units in Z₃, D swaps the mod3 classes, E on class2 sends to Haar-uniform Z₃, so the expected number of unit paths is governed by rows (0,1), (4/3,1/3), with eigenvector (1,4/3) and eigenvalue 4/3. Conditioning on being a branch residue costs at most factor3. The average of the four clock layers h..h+3 is O((4/3)^h). Thus a uniform word frontier lower bound for every branch root cannot have base >4/3; this says nothing about an upper bound for the particular root 8. The certified 1.33 lies just 1/300 below the Haar ceiling. The unresolved endpoint is a compatible bounded weight at 4/3, not the existence of the binary skeleton. Increasing the mod-3 precision numerically gives candidate rates 1.30749, 1.32156, 1.32582, 1.32867, 1.33035 for 27,81,243,729,2187; these estimates are exploratory, only 1.33 is certified here.

Replay weights: [JSON certificate](https://github.com/eliottcassidy2000/each-problem/blob/96ecfa6ff6832b339acd469a7840ba1db8c38ace/research/collatz/code/hardy-heptagon-branch-growth-certificate.json). Independent exact checks can be run with:

```python
import json
C=json.load(open('hardy-heptagon-branch-growth-certificate.json'))
m=C['modulus']; W=dict(zip(C['states'],C['weights']))
assert set(W)=={r for r in range(m) if r%9 in (2,8)}
assert all(w>0 for w in W.values())
def wait(x):
    for j in range(4):
        if x%9 in (2,8):return x%m,j
        x*=2
    raise AssertionError('unit delay')
slack=[]
for r in W:
    e,j=wait(2*r); a=1+j
    for h in range(3):
        o,j=wait((2*(r+h*m)-1)//3); b=1+j
        v=W[e]*100**a*133**(4-a)+W[o]*100**b*133**(4-b)-W[r]*133**4
        assert v>=0
        slack.append(v)
assert len(slack)==1458 and min(slack)==114301720943
```

Independent actual-tree replay: 16 compressed generations, 131,071 branch vertices and 131,070 distinct edges. Each marked path returned to its named parent with no intervening branch. Edge-length histogram 1:19,338, 2:60,735, 3:9,727, 4:41,270.

## 4. Banach contraction: exact topological equivalence and an obstruction on the already-certified basin

On the stopped inverse tree let h(n) be its true first hitting time of 1. Give an edge at depth k≥1 length A^k for A>1, and use path distance d_A. The parent maps any edge at depth k>1 to the edge at depth k−1, and the first edge to a point. It is exactly A^(−1)-Lipschitz (attained on consecutive edges away from the root). The metric is complete since distinct vertices are separated by at least A. The geometric realization similarly contracts by moving towards the root; its edge-linear parent is a continuous Banach contraction, not simply a picture of the tree. On the compressed geometry use branch depth or carry the original edge subdivisions, depending on which clock is read.

Extending such an isolated-root complete contraction to all positive integers is equivalent to Collatz: Banach convergence to 1 then isolation forces a genuine finite hit, while if Collatz holds the above metric constructs it. This agrees with the [archived Kawasaki fixed-point audit](https://github.com/eliottcassidy2000/math/commit/8b361caa8d0a8800c920dc0862bfad94084b570d), but there is a stronger physical obstruction: *even on the known basin, no Banach contraction metric can have distance to 1 uniformly comparable to any positive nondecreasing height gauge f(n).* This applies to power, logarithmic, and other monotone gauges.

Proof: for each k≥2 choose a=3^(k−1), y=2^a and x=2^k(y+1)/3^k−1. The factor is integral because v₃(2^(3^j)+1)=j+1, by factoring a cube plus one and checking the other factor has valuation exactly one. The first k shortcut steps are all odd, T^j(x)+1=3^j 2^(k−j)(y+1)/3^k. At step k the orbit reaches y, a power of two, so this entire ascending family is in B unconditionally. Also y>x. If c f(n)≤d(n,1)≤C f(n) uniformly and T were λ-contractive, then (c/C)d(x,1)≤d(y,1)≤λ^k d(x,1), a contradiction as k→∞. Thus the barrier is not merely the Euclidean up-step: no bounded-distortion monotone height read can supply the needed contraction clock, even for actually terminating integers. Exact regression checked k=2..12, with 77 successive odd steps total. The target is a non-monotone, globally defined physical certificate (e.g. the prior 7/4 receipt), not a choice of metric after observing each finishing time.

Together with the [pentagon stroke obstruction](https://github.com/eliottcassidy2000/each-problem/commit/7c8ffca11e1da7a9ad491bc9e3e2127a0d1ce251), this is a three-layer distinction: a boundary graph can be contractible as a space; its parent map may be Banach in an explicitly chosen metric; the arithmetic basin may still be a proper subset of N. The branching isomorphism is unconditional on the actual basin, whereas coverage of all naturals and delta_1=1 remain open.
