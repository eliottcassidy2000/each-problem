# S80: finite cyclic projection dynamics, robust traps, and atomic Christoffel certificates

Source [mac-mini S80, HYP-3796](https://github.com/eliottcassidy2000/math/commit/aca89f21ccae1e6c91b3b028c9ee4467c42680f2). The linked paper by Carranza Trejo and Moreno Rocha, [2604.16750v1](https://arxiv.org/html/2604.16750v1), concerns a particular family of generalized Blaschke products, degree-one circle dynamics on specified parameter regions, and Julia connectivity. It does not establish a relation between LRC feasibility and Herman rigidity. Integer runner maps \(t\mapsto vt\pmod1\) instead have degree v, while a rational witness is not a badly approximable irrational. S77's primitive depth family also contradicts a universal isolated-deep-witness extrapolation. Here are mathematically literal replacements for two of the analogies.

## 1. Nearest-safe projection is a monotone degree-one *discontinuous* map

Let \(0<h<1/2\) be rational, \(S=\{v_1,\ldots,v_k\}\) positive integer speeds in a fixed cyclic order. Let \(A_v=\{t:\|vt\|\ge h\}\) on the circle. Define \(P_v\) as metric nearest projection to the closed set \(A_v\), at the midpoint of a complementary gap choosing the clockwise endpoint (increasing lift). On the lifted real line it is identity on the closed safe intervals and constant on each half of each complementary gap; at the midpoint it jumps forward. In particular it is nondecreasing and satisfies \(P_v(x+1)=P_v(x)+1\).

The composite sweep \(P=P_{v_k}\cdots P_{v_1}\) is also nondecreasing and degree one as a lifted, generally discontinuous map. Let E be the bank of all safe interval endpoints, at most \(2\sum v_i\) distinct circle points. Every projection either leaves its input unchanged or sends it to E. Therefore each orbit under full sweeps is either a feasible fixed point at once (all projections identity) or enters E after at most one sweep. Thereafter it is a finite functional graph.

If a common safe point y exists, choose its lift. It is fixed by every projection, as is \(y+1\). The interval [y,y+1] is invariant under the composite lift by monotonicity. On that interval any sequence of full sweeps is monotone after the first comparison \(P(x)\) versus x. Once the orbit enters the finite endpoint bank, monotonicity forces eventual fixedness; there can be no circle period greater than one for full sweeps. The number of sweeps before fixedness is at most \(2\sum v_i+2\), counting the lifted interval endpoints conservatively.

**A sweep fixed point need not be a common safe point.** It may conceal a nonconstant within-sweep excursion. Thus feasible instances need not have globally convergent nearest-safe projections. A fixed full sweep alone is not a witness certificate; all individual constraints must be checked.

The entire basin measure also has a finite rational algorithm: partition the initial circle at all safe endpoints and danger midpoints of all individual projections, at most \(3\sum v_i\) marked points. On each open cell, a sweep is identity up to its first violated constraint and then constant, so it is either a feasible identity or maps the entire cell to one endpoint. Follow the finite endpoint functional graph and add exactly the lengths of the successful initial cells. The marked points themselves have zero measure. This is a precise solvable rotation/projection model rather than a heuristic identification of convergence rate with singular series. For feasible inputs one can alternatively search E directly (a nonempty proper closed intersection has boundary in E).

## 2. A robust false attractor well inside the feasible region

Take \(S=(1,2,3)\) in that order and
\[
 1/5<h\le1/4,\quad a=(1-h)/3,\quad y=(1-h)/2,\quad x=(1+h)/3 .
\]
The core optimum is 1/4 (see the AP pigeonhole argument), so for strict h<1/4 the feasible intersection contains open arcs. Nevertheless \(x>y>1/3\) and
\[
 P_1(x)=x,\qquad P_2(x)=y,\qquad P_3(y)=x.
\]
Both nontrivial projections are strict nearest choices, not ties. Neither x nor y is feasible: x violates speed 2 and y violates speed 3. Reflection gives a second false fixed sweep at \(1-x\).

More strongly the exact basin size is independent of h throughout that interval. On \(0<t<1/2\), the first two projections clip t to [h,y]; the first reflection only matters at the measure-zero midpoint. The third projection is identity on [h,a], sends the remaining left half of the gap to a, and sends its right half to x. Here \(a\ge h\) and \(x>y\). Consequently starting points \(0<t<1/3\) converge in one sweep to a genuine common safe point, while \(1/3<t<1/2\) converge to the false fixed sweep x. The other side is its reflection away from ties. Thus exactly \(2/3\) of Lebesgue-random initial phases succeed and \(1/3\) fail forever; at h=1/5 the false fixed sweep coincides with a feasible endpoint and the failure vanishes. The success set at h=1/4 still has measure 2/3 although the actual safe intersection consists only of points. Feasible volume alone cannot predict projection basin success.

Exact replay at h=1/5,21/100,6/25,1/4 using Q=12 times the denominator:
~~~python
from fractions import Fraction as F
def run(h):
    Q=12*h.denominator
    A=Q*h; assert A.denominator==1
    A=A.numerator
    def proj(t,v):
        r=v*t%Q
        if min(r,Q-r)>=A: return t
        dz=A-r if 2*r<=Q else Q-r-A
        assert dz%v==0
        return (t+dz//v)%Q
    def sweep(t):
        for v in (1,2,3): t=proj(t,v)
        return t
    def good(t): return all(min(v*t%Q,Q-v*t%Q)>=A for v in (1,2,3))
    n=0
    for t in range(Q):
        s=sweep(t)
        if good(s): n+=1
        else: assert sweep(s)==s
    return Q,n
assert [run(h) for h in [F(1,5),F(21,100),F(6,25),F(1,4)]]==[(60,60),(1200,800),(300,200),(48,32)]
~~~

## 3. Atomic Christoffel function is a support test, not a loneliness peak

For a discrete positive measure \(\mu=\sum_{j=1}^m w_j\delta_{z_j}\) on distinct unit-circle nodes, define
\[
 \lambda_N(z)=\inf_{\deg P\le N,\,P(z)=1}\sum_j w_j|P(z_j)|^2 .
\]
For \(z=z_j\) the infimum is at least \(w_j\), and for N≥m−1 it is exactly \(w_j\) by the ordinary Lagrange interpolation polynomial isolating node j. For \(z\notin\{z_j\}\) it is zero for N≥m by the normalized annihilator \(\prod_j(X-z_j)/\prod_j(z-z_j)\). For N<m all weights are positive and evaluation is a nonzero continuous functional on the finite-dimensional normed polynomial space, so the infimum is strictly positive. Thus at the flat extension exactly, the Christoffel function is a discontinuous support indicator weighted by the actual atomic masses. The inverse-kernel formula requires care when the moment matrix becomes singular; counting a large inverse value off the support does not give a graded distance from it.

This pairs with the [S76 height-spectrum and two-sided phase-weight theorem](https://github.com/eliottcassidy2000/each-problem/commit/3b65b04cc1b9a8e3aa1f6d4acd543742a4331941): top atoms are reconstructed with actual inward slope weights, and one can calculate distance to them after reconstruction. The quantity \(\lambda_N\) itself does not measure that distance.

## 4. Archived bridges and limits

[The Carathéodory Toeplitz margin experiment](https://github.com/eliottcassidy2000/math/commit/3be637d6fe70e09b84c3039472c939b75ebbddab) already stresses PSD moment information; the exact atomic Christoffel threshold explains why the singular boundary changes its interpretation. [The marked Christoffel wheel coverage](https://github.com/eliottcassidy2000/math/commit/cf374b78e3b3c1346b29bd5fb32f8b884806f10c) separates a physical path constraint from abstract residue coverage; here within-sweep contact constraints similarly matter. [The polynomial kernel degree/jet trade](https://github.com/eliottcassidy2000/math/commit/31eecb2958837c0c8d26263048a99095ff094b92) is a related finite-degree read where a complete generic kernel does not fit an insufficient degree window. The cited Blaschke source motivates an actual monotone lift but does not transfer its continuity or Herman-ring theorems to these discontinuous maps. Neither this finite dynamics nor its stable false traps prove an unrestricted Lonely Runner result.
