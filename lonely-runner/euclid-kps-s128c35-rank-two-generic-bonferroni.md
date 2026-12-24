# S128c35: Generic level-five certification has a codimension-two exceptional set

Archive pass 168, final index 3879. Source: [July 16 S128c35 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2349-from-kind-pasteur-2026-07-16-kind-pasteur-s128c35-thm-930.md), empirical THM-932 generic certification; THM-930 leveraged tail; S128c34 root-geometry failure. Peer roots: Hardy's optimal five-moment adjacent-root LP (07df1a665e0cf7177822a2bd4f8a13b183d5ccb2), Weil's proper-divisor CRT checkerboard kernel (625cc74bdff7e1d6cdb3f5a821d54fb5fccf025b), Cauchy's annealed hard-core register (9895ce883c88b5d5536ccdcf52ce71966ee1314f).

## Exact theorem
Let 13 positive integer speeds be sampled uniformly without replacement from any interval of N consecutive positive integers. Put p=1/7 and X_i(t)=1[||v_i t||<1/14]. Write B5=E_t sum_{k=0}^5 (-1)^k e_k(X). Let K=2^21, and let R be the set of nonzero integer relations h·v=0 with at most five nonzero coordinates, each |h_i|<K. If span_Q R has rank at most one, B5>0.049. Thus the probability of failure of level-five certification is at most min(1,M²/((N-11)(N-12))) for N≥13, where M=sum_{r=2}^5 binom(13,r)(2K-2)^r. In particular failure is O(N^-2), uniformly in the location of the interval. This is a proof of genericity, not an extrapolation of the 200/200 finite experiment. Constants are deliberately enormous.

## Rank-one model
If R is empty use the entire torus; otherwise choose its primitive integer generator a (divide any short relation by gcd). It has support size r≥2 since all speeds are positive. Haar measure on H={x∈T^13:a·x=0} has an independent uniform projection on any coordinate set missing even one member of supp(a): integrate characters; only multiples of a survive. Thus all moments of order at most five equal the independent values except those whose support contains supp(a). If r≤5, write δ=P_H(all r support coordinates are bad)-p^r. The r-1-coordinate projections are uniform, so -p^r≤δ≤p^(r-1)-p^r. Every other coordinate is independent of the r-block. The exact B5 correction is δ times
C_r=(-1)^r sum_{j=0}^{5-r}(-1)^j binom(13-r,j)p^j.
For r=2,3,4,5 respectively C_r=24/343,-24/49,-2/7,-1. Maximum absolute correction across all r is 144/16807 < .008568 (r=2 or 3). r>5 gives zero. Independent B5=2052/16807=.12209198548... (exact numerator checked below). Hence rank-one Haar B5≥1908/16807>.1135. A lone relation cannot spoil the certificate, including a relation coupling two speeds of extreme ratio.

## Transfer to actual circle
Convolve each interval indicator f on T with Fejér kernel F_K. The result g lies in [0,1], has frequencies |h|<K, and ||g-f||_1≤(1+log K)/K: translate by u in [-1/2,1/2], use ||f(·-u)-f||_1≤2|u| and F_K(u)≤min(K,1/(4u²)); split integral at |u|=1/(2K). (Endpoints have measure zero.) The multi-affine polynomial Q=Σ_{k≤5}(-1)^k e_k has |partial_i Q|≤330 on [0,1]^13: its extrema occur at Boolean corners, derivative is -1 at zero other occupied coordinates, and -binom(s-1,4) for s≥1. Both actual circle and H have uniform one-coordinate projections, so replacing f by g changes B5 by at most 13*330*(1+log K)/K on each. For g, expansion has only frequencies with support≤5 and |h_i|<K. Actual circle and H accept exactly the same such frequencies, by the definition of R. Thus their smoothed integrals coincide. With K=2^21, log2<.7 gives total error < 8580*15.7/2097152 < .06424. Conclusion B5>.049. Since B5 is a lower bound on uncovered mass, the strict runner target follows for these packets.

## Counting exception
Failure entails two linearly independent relations from a fixed finite menu of M vectors. For each ordered pair choose two columns with nonzero determinant. Conditional on the other 11 ordered speeds, the pair of linear equations fixes at most one ordered pair of remaining speeds. There are (N-11)(N-12) equiprobable pairs. Union bound proves statement. Repeated-speed independent sampling instead gives M²/N². This is a genuine two-equation barrier, analogous to the marked-versus-marginal joint read distinction in Weil's CRT tensor and the source's deep-coverage leverage. It does not show the exceptional set is exactly codimension two, or resolve structured LRC(14).

## Reproducible rational checks
```python
from fractions import Fraction as F
from math import comb
p=F(1,7)
b=sum((-1)**j*comb(13,j)*p**j for j in range(6))
assert b == F(2052,16807)
c=[sum((-1)**(r+j)*comb(13-r,j)*p**j for j in range(6-r)) for r in range(2,6)]
assert c==[F(24,343),F(-24,49),F(-2,7),F(-1)]
err=max(abs(z)*max(p**r,p**(r-1)-p**r) for r,z in zip(range(2,6),c))
assert err==F(144,16807)
assert b-err-2*13*330*F(157,10)/2**21>F(49,1000)
```
Next: rank-two resonance arrangements, particularly two overlapping small supports, might still certify. The weighted overlap correction must keep named supports, just like the length-resolved cycle packing observer.
