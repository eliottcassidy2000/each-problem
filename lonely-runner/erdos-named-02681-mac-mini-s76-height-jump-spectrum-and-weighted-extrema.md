# S76: exact signed height spectrum and weighted extremal moment measure

Source [mac-mini S76, HYP-3789](https://github.com/eliottcassidy2000/math/commit/2d77da93d1257e0448659f426701dc046a18c77e). The archived inclusion-exclusion hierarchy is valid; it is not automatically a polynomial Lasserre hierarchy. Its measure at the optimum is zero, so an atomic measure needs a normalization or an explicit choice of weights. The following exact construction supplies both the choice and a finite height-moment decoder.

## 1. Finite signed height spectrum

For a nonempty finite set \(S\) of positive integer speeds let \(F(t)=\min_{v\in S}\|vt\|\), \(V=\max S\). Work on the unit circle. \(F\) is continuous piecewise affine with nonzero integer slopes from \(\{\pm v:v\in S\}\). Each breakpoint is rational with reduced denominator at most \(2V\): candidate changes occur at a branch cusp \(j/(2v)\) or an intersection of two affine branches with integer intercepts and distinct slopes. Parallel coincident branches create no additional breakpoint. Consequently every breakpoint height also has denominator at most \(2V\).

At a point \(t\) with differing left and right slopes \(s_-(t),s_+(t)\), set
\[
 c_t={1\over s_-(t)}-{1\over s_+(t)},\qquad
 c_h=\sum_{t:F(t)=h}c_t.
\]
The coefficient can be negative. Telescoping integration separately on each affine piece gives, exactly,
\[
 z\int_0^1 e^{zF(t)}dt=\sum_h c_h e^{zh},\qquad
 (k+1)\int_0^1 F(t)^kdt=\sum_h c_h h^{k+1}\quad(k\ge0).
\]
The first identity for nonzero complex z extends to z=0 with both sides zero. Also \(\sum_h c_h=0\). In particular the highest occupied height is \(M=\max F\); every point attaining it has positive \(c_t\) and no cancellation is possible there.

Equivalently the height distribution has density, away from knots, \(\sum_{h>x} c_h\) on \(0<x<M\): on a monotone segment with height interval (a,b) the pushforward density is \(1/|s|\) on that interval. This proves the level-set formula
\[
 |\{F>x\}|=\sum_{h>x}c_h(h-x),\qquad 0\le x\le M.
\]
Thus the archived infinite sequence of scalar height moments is actually a finite signed exponential sum; no need to assume positivity of the signed coefficients.

## 2. Exact finite decoding, and what it does not decode

Let \(h_1,\ldots,h_d\) be the distinct positive heights with nonzero coefficients and put \(u_k=(k+1)\int F^k\). Then \(u_k=\sum_{j=1}^d c_{h_j}h_j h_j^k\). The \(d\times d\) Hankel matrix \((u_{i+j})_{0\le i,j<d}\) is \(W\operatorname{diag}(c_{h_j}h_j)W^T\) with \(W_{ij}=h_j^i\), and invertible. The annihilating recurrence is the monic polynomial \(\prod_j(X-h_j)\), found from \(u_0,\ldots,u_{2d-1}\) by this invertible linear system. Recover coefficients by Vandermonde inversion, and recover \(c_0\) from the sum-zero identity. When d is unknown, the a priori rational candidate bank of denominator at most \(2V\) gives a finite exact Vandermonde decoder, or the full candidate-sized Hankel rank gives d. No assertion that the first singular smaller leading minor is the rank (signed weights can cancel). This is a finite exact scalar height read, including M. It does **not** determine named phase locations or certify the uniform lower bound over sets S: for example scaling all speeds by m preserves the entire height distribution but replicates phase atoms m-fold.

## 3. The natural phase measure at the optimum

Write the maxima as \(\theta_j\) and their inward positive slopes as \(a_j=s_-(\theta_j)>0\), \(b_j=-s_+(\theta_j)>0\). Because knot heights have denominator at most \(2V\), every distinct knot height is separated by at least \(1/(4V^2)\). For sufficiently small positive \(\delta\), and in particular \(0<\delta<1/(4V^2)\), the superlevel set is exactly the disjoint arcs
\[
 (\theta_j-\delta/a_j,\ \theta_j+\delta/b_j).
\]
There are no other arcs, because all other local maxima are below the threshold and the adjacent linear pieces extend down to a lower knot. Hence its measure is exactly \(\delta A\), with \(A=\sum_j(a_j^{-1}+b_j^{-1})=c_M\). In the whole top-height gap (M minus the next lower *knot* height), the same formula holds.

The finite measures \(\delta^{-1}1_{F>M-\delta}dt\) converge to \(\sum_j (a_j^{-1}+b_j^{-1})\delta_{\theta_j}\), not necessarily the uniform measure on the extrema. For each integer Fourier index m, the phase moment is given exactly by integrating the arcs; for m nonzero it equals
\[
 \sum_j e^{-2\pi i m\theta_j}
 {e^{2\pi i m\delta/a_j}-e^{-2\pi i m\delta/b_j}\over 2\pi i m\delta}.
\]
Its first derivative at \(\delta=0\) is \(\pi i m\sum_j e^{-2\pi i m\theta_j}(a_j^{-2}-b_j^{-2})\). Thus the next read measures signed asymmetry of the two slopes, not just the phase mass. The normalized positive Toeplitz matrix on powers \(1,z,\ldots,z^K\) has rank \(\min(K+1,\#\{\theta_j\})\) in the limit by the Vandermonde factorization and positive weights. For every positive δ with an interval of support it instead has full rank; a nonzero polynomial cannot vanish on an interval. This distinguishes the limiting flat-extension certificate from a finite positive-height certificate.

## 4. Exact examples and replay

For \(S=\{1,\ldots,12,182\}\) there are two maxima \(14/183,169/183\) with (a,b)=(1,182),(182,1). The next distinct knot height is \(7/92\). Therefore the exact top superlevel mass is \((183/91)\delta\) for \(0<\delta<7/16836\). For \(\{1,\ldots,13\}\) the six maxima are the reduced residues \(j/14\) at height \(1/14\); the slope pairs are (1,13),(5,9),(3,11) and their reverses. The next height is \(1/15\); total top weight is \(23324/6435\), and the three reflected pairs have unequal weights.

The following integer/rational replay examines all allowed rational knot candidates. It gives 40,340 and 212 candidate points, 594 and 116 knots, 155 and 13 nonzero height coefficients respectively (including height zero). All maxima and coefficients use exact arithmetic.
~~~python
from fractions import Fraction as Q
from math import gcd
from collections import defaultdict
def spectrum(S):
    V=max(S); c=defaultdict(Q); peaks=defaultdict(list)
    checks=knots=0
    for d in range(1,2*V+1):
        for n in range(d):
            if gcd(n,d)!=1: continue
            checks+=1
            z=[(v,v*n%d) for v in S]
            h=min(min(r,d-r) for v,r in z)
            active=[(v,r) for v,r in z if min(r,d-r)==h]
            L=max(-v if r==0 else v if 2*r<=d else -v for v,r in active)
            R=min(v if r==0 else v if 2*r<d else -v for v,r in active)
            if L==R: continue
            knots+=1
            c[Q(h,d)]+=Q(1,L)-Q(1,R)
            peaks[Q(h,d)].append((Q(n,d),L,R))
    w=sorted(((h,b) for h,b in c.items() if b),reverse=True)
    assert sum(c.values())==0 and sum(h*b for h,b in c.items())==1
    return checks,knots,w,peaks
A=spectrum(list(range(1,13))+[182])
B=spectrum(list(range(1,14)))
assert (A[0],A[1],len(A[2]))==(40340,594,155)
assert (B[0],B[1],len(B[2]))==(212,116,13)
assert A[2][0:2]==[(Q(14,183),Q(183,91)),(Q(7,92),Q(92,91))]
assert B[2][0]==(Q(1,14),Q(23324,6435))
assert B[2][1][0]==Q(1,15)
~~~

## 5. Connections and next obstacle

[Signed Fourier resonance cancellation](https://github.com/eliottcassidy2000/math/commit/f5c3082ca742fff4c500f6478ab8ec4b173153ea) motivates literal Farey/affine knots instead of truncating a large signed expansion. [CRT trace endpoint rank decoder](https://github.com/eliottcassidy2000/math/commit/421c4824925f15eb74e8aa874d73aced8f5e8cdb) separates endpoint asymptotics from global moments; here the top linear density is exact. [Confluent Vandermonde tensor quotient](https://github.com/eliottcassidy2000/math/commit/657c743d53817a091809b5c7b9273e14326203d3) illustrates that repeated directions require additional marked information. In the present setting the first Fourier derivative stores the signed two-sided slope. The actual open uniform covering-min inequality still requires restricting the allowed speed sets, not merely decoding an individual chart.
