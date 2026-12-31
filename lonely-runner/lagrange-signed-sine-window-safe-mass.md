# A signed sine-window certificate for strict safe mass

For the [short-relation approach](https://github.com/eliottcassidy2000/each-problem/commit/41cac2ea5bd64c5fd5dbb700901df66c8888658a), one can avoid both a volume estimate and any truncation error. Instead of a positive kernel with very small tails, use a polynomial **nonpositive outside the target box and nonnegative in Fourier space before translation**. This gives a mass lower bound at an individual marked point, even with unequal margins. The preceding-rung hypothesis only enters in providing a point, not in transferring one.

## Certificate

Take positive integer speeds v of length k. Write L for their orbit circle in the torus with its Haar probability. Choose integers M_i ≥ 1. Suppose y annihilates modulo one every integer a with a·v=0 and |a_i|≤M_i. For radii 0<g_i≤1/2 put

    b = 1 − sum_i sin²(π/(2(M_i+1))) / sin²(πg_i).

If b>0 then the orbit spends at least b / product_i M_i of its time **strictly** in the box ||x_i−y_i||<g_i. More precisely multiply this bound by the sum of the nonnegative kernel coefficients K̂(a) over all resonances a·v=0 (this factor is at least 1).

Proof. With M=M_i take u_j proportional to sin(πj/(M+1)) on 1≤j≤M and zero outside, normalized by sum u_j²=1. Set K_i(z)=|sum_j u_j exp(2πijz)|². The coefficients c_r=sum_j u_j u_(j+r) are nonnegative with c_0=1. The discrete Dirichlet sine recurrence gives

    (c_(r−1)+c_(r+1))/2 ≥ cos(π/(M+1)) c_r

for every integer r: convolve the path eigenvector identity with the nonnegative reflected vector, retaining the two nonnegative exterior boundary terms. Thus the coefficients of sin²(πz) K_i(z) are at most sin²(π/(2(M+1))) c_r, **including the outer frequencies where c_r is zero**. For K(z)=product_i K_i(z_i) set

    P(z) = K(z) (1 − sum_i sin²(πz_i)/sin²(πg_i)).

Coefficientwise P̂ ≥ b K̂. Its entire support fits in the marked box |a_i|≤M_i. In the integral of P(x−y) over L every surviving term has phase one by hypothesis. Consequently this integral is ≥ b sum_{a·v=0} K̂(a). Outside the open box P≤0, and everywhere P≤product_i M_i by Cauchy–Schwarz. This proves the bound. Without the phase condition take v=(1,1), y=(0,1/2), g_i=1/8: no point qualifies even with arbitrarily large M_i.

The constants in the coefficient comparison are sharp for this product construction. At r=0 the least loss over real unit vectors on M sites is (1−cos(π/(M+1)))/2, by the largest eigenvalue of half the path adjacency (the sine vectors diagonalize it). This is not optimality among general minorants.

## Consequences

Assume the preceding integer lonely-runner rung for at most k−1 distinct absolute speeds, k≥2. Let v be primitive positive. For h<1/k, h>0, put g=1/k−h, and take a common M with k sin²(π/(2(M+1))) < sin²(πg). One may use M=floor(π√k/(2 sin(πg))). If the short relations have rank at most k−2, their rational orthogonal space contains v and an independent rational vector. On their plane take consecutive distinct signed coordinate rays in the dual. Their positive sum points strictly between them, hence its kernel is a rational line with no zero coordinate and two equal absolute coordinates. Clearing denominators and using the [duplicate argument](https://github.com/eliottcassidy2000/each-problem/commit/43c0a9bae0e9befee03a661d5d255e6b340b8f80) supplies y with all ||y_i||≥1/k. So strict safe mass at h is ≥b/M^k.

Otherwise k−1 independent short rows have signed maximal minors a nonzero integer multiple of v. Thus max v≤B=(√(k−1) M)^(k−1) by Hadamard. For h rational of denominator D, any positive safe arc in this bank contains a cell between distinct breakpoints, of length ≥1/(DB²) by subtracting the two endpoint fractions. This gives the global conditional positive-mass floor min(b/M^k,1/(DB²)). At h=1/(k+1) the Fourier radius is O(k^(5/2)).

For k=13 the choices below are exact. The second replaces radius 26600 in the [previous 3/41 test](https://github.com/eliottcassidy2000/each-problem/commit/6ff0244a0067cd681310b7e38499ada27066f663) by 480.

~~~python
from fractions import Fraction as F
for h,M,q in [(F(1,14),328,200),(F(3,41),480,500)]:
    g=F(1,13)-h
    # sin x <= x, sin x >= x-x**3/6, pi**2 < 10
    assert 1-13/(2*(M+1)*g*(1-10*g*g/6))**2 > F(1,q)
    print(h, (12*M*M)**6)
~~~

This is a local mass certificate, not a competitive universal height bound against the zonotope methods of [Malikiosis, Santos and Schymura](https://arxiv.org/abs/2411.06903), nor a proof of LRC or the sharp spectral gap. The useful feature is that it can test specific anisotropic boxes without computing the volume of an auxiliary subtorus.

Archive mechanisms: [tridiagonal coupling](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34888-L34891) now acts on a frequency path, [mean vs minorant](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L35869-L35872) motivates the signed exterior, and [joint Haar switch](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L47275-L47277) explains why exact mixed characters, not just the marginals, must be retained.
