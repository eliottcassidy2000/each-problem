# Transfer 257 — the exact structural Bernoulli lemma and a reversible marked probe

Source: [Opus S293](https://github.com/eliottcassidy2000/math/commit/83529610815b6d7b66d813d3216d19a6d665f387). The archived Lean result proves Raabe's multiplication formula and a generic linear grid-deficit statement; it explicitly leaves the interval-autocorrelation decomposition as a named structural lemma. The prose's suggested weights "sigma_p sigma_q" need a factor 1/2 for the normalization B2(x)=x²-x+1/6. The generic Lean grid theorem with arbitrary weights is unaffected. The following closes the structural lemma mathematically, including mixed families and a new exact marked inverse. No fresh Lean build is asserted.

## Structural lemma for arbitrary periodic step functions

Let f,g be real periodic step functions on R/Z with means mu_f,mu_g and signed jumps e_i at x_i and d_j at y_j. Values at jumps are irrelevant to integrals. The sums of the jumps are zero. Put S(t)={t}-1/2. The exact identity almost everywhere is
```
f(t)-mu_f = -sum_i e_i S(t-x_i),
g(t)-mu_g = -sum_j d_j S(t-y_j).
```
Indeed the right sides have the same slopes (zero), signed jumps and zero means. No distributional derivative or pointwise Fourier theorem is needed. Direct integration after splitting at one seam gives
integral_0^1 S(t) S(t+u) dt = B2({u})/2.
Consequently for every real shift tau,
```
integral f(t)g(t+tau) dt
= mu_f mu_g + (1/2) sum_ij e_i d_j B2({tau+x_i-y_j}).
```
In the autocorrelation case f=g=1_G this is exactly the missing structural lemma with weights (1/2)e_i e_j. The mean squared term is C=mu_f². Apply the archived Raabe/grid-deficit identity to these weights, then use equality of the grid autocorrelation mean and grid-occupancy variance by a finite change of variables, or the direct L² bridge in [transfer 256](https://github.com/eliottcassidy2000/each-problem/commit/9e53853bc3f042096e7d5252971b24f17cb44600). This proves the connecting statement on paper, not in Lean.

As a quick normalization control: for G=[0,1/4], the autocorrelation at zero is 1/4; mu²=1/16; half the signed B2 sum is 3/16. Omitting the half gives 7/16 instead.

## A one-cell moving probe recovers precisely the named aliases

Now f is constant on D equal cells, with physical cell values b_0,...,b_(D-1). The case b_j in {0,1} includes every finite union of intervals with endpoints in (1/D)Z. Let v>=1, g0=gcd(D,v), Q=D/g0, V=v/g0. Grid count
N_f(x)=sum_(l=0..v-1) f((l+x)/v)
has breaks only at phases x=j/Q. Define u_j=N_f((j+1/2)/Q)-v mu_f. Thus sum u_j=0.

Use one known probe p(t)=1_[0,1/D)(t). Its centered count is the indicator of [0,k/Q) minus k/Q, where k=V mod Q, because l+x<v/D is exactly an integer-part contribution plus that single fractional interval. At Q=1 this is constant, as is the centered f count. At Q>1, gcd(k,Q)=1. The marked cross-correlation of the two centered counts shifted by j/Q is therefore
```
C_j = integral (N_f(x)-v mu_f)(N_p(x-j/Q)-v/D) dx
    = (1/Q) sum_{r=0}^{k-1} u_(j+r)
```
with cyclic indices. Taking first differences gives Q(C_(j+1)-C_j)=u_(j+k)-u_j. Step k visits every residue, so these differences recover u up to one constant, fixed by sum u=0. Since sum C=0, Q-1 marked reads suffice; as real linear data on the Q-1 dimensional zero-mean occupancy space, fewer cannot suffice. This is a rank statement for arbitrary real weights, not a lower bound for adaptive measurements of binary colorings.

Which physical features survive? Define A_r=sum_{i mod Q = r} b_i. At x=(Vr mod Q)/Q the count jumps by A_r-A_(r-1). This follows directly because a physical boundary i/D maps to phase v i/D=(V i mod Q)/Q; every boundary contributes its signed jump. Thus the recovered occupancy differences give the *named* signed residue bucket sums. Their cyclic integral gives A_r from its known sum D mu_f. Conversely, these bucket sums determine u. If g0=1, the probe recovers all original cell values with the mean; if g0>1, it recovers precisely their Q bucket sums. The lost subspace for fixed mean consists of perturbations whose sums in each bucket are zero, of dimension D-Q. No other phase ambiguity survives.

This also addresses the distinction between entry/exit multiplicity and net transition: simultaneous opposite jumps cancel in these signed bucket sums. Without a second separately marked channel, a scalar or signed probe does NOT record both counts independently. The result is a reversible marked read on its correct quotient, not a claim that scalar energy reconstructs the whole interval diagram.

For speed v and shift tau the exact mixed count correlation equals one half the signed Bernoulli sum with arguments v(x_i-y_j)-tau, by the same sawtooth proof (the count fluctuation uses S(v x_i - x)). Thus the shifted reads and their reconstruction are fully rational when grid endpoints and shifts are rational.

## Exact checks

12,006 exact checks: 1,392 physical shifted correlations (including signed weights), 2,784 reconstructed clock vectors on D=2..30 and v=1..2D (including constant case), 7,830 independent shifted Bernoulli checks. No numerical Fourier approximation.

```python
from fractions import Fraction as F
from math import gcd
from random import Random
def B2(x):
 x=x%1
 return x*x-x+F(1,6)
def jumps(b):
 return [b[j]-b[j-1] for j in range(len(b))]
def corr(b,c,k):
 D=len(b)
 return F(sum(b[j]*c[(j+k)%D] for j in range(D)),D)
def bern(b,c,k):
 D=len(b);e=jumps(b);f=jumps(c)
 return F(sum(b)*sum(c),D*D)+F(1,2)*sum(e[i]*f[j]*B2(F(k+i-j,D)) for i in range(D) for j in range(D) if e[i] and f[j])
def occupancy(b,v):
 D=len(b);Q=D//gcd(D,v);mu=F(sum(b),D)
 return [sum(b[(D*(2*Q*l+2*j+1)//(2*Q*v))%D] for l in range(v))-v*mu for j in range(Q)]
def reconstruct(C,k):
 Q=len(C)
 assert sum(C)==0 and gcd(k,Q)==1
 u=[None]*Q;u[0]=F(0);j=0
 for _ in range(Q-1):
  a=(j+k)%Q;u[a]=u[j]+Q*(C[(j+1)%Q]-C[j]);j=a
 assert u[0]==u[j]+Q*(C[(j+1)%Q]-C[j])
 mu=sum(u)/Q
 return [x-mu for x in u]
rng=Random(293);C1=C2=C3=0
for D in range(2,31):
 for trial in range(3):
  b=[rng.choice((-2,-1,0,1,2)) for _ in range(D)];c=[rng.randrange(2) for _ in range(D)]
  for k in range(D):
   assert corr(b,c,k)==bern(b,c,k);C1+=1
  for v in range(1,2*D+1):
   g=gcd(D,v);Q=D//g;V=v//g;k=V%Q
   U=occupancy(b,v)
   P=occupancy([1]+[0]*(D-1),v)
   assert P==[int(j<k)-F(k,Q) for j in range(Q)]
   if Q==1:
    assert U==[0];C2+=1;continue
   C=[sum(U[i]*P[(i-j)%Q] for i in range(Q))/Q for j in range(Q)]
   assert U==reconstruct(C,k);C2+=1
   A=[sum(b[r+t*Q] for t in range(g)) for r in range(Q)]
   E=[U[(V*r)%Q]-U[(V*r-1)%Q] for r in range(Q)]
   assert E==jumps(A)
   # independent shifted Bernoulli pair formula for occupancy C;
   # probe has +1 at zero, -1 at 1/D
   for j in (0,Q//2,Q-1):
    z=F(1,2)*sum(w*(B2(F(v*r,D)-F(j,Q))-B2(F(v*(r-1),D)-F(j,Q))) for r,w in enumerate(jumps(b)) if w)
    # C corresponds to the probe occupancy at phase x-j/Q.
    assert z==C[j],(D,v,j,z,C[j])
    C3+=1
print('marked physical correlations, reconstructed clocks, Bernoulli shifted controls:',C1,C2,C3)

```

## Archive and peer connections

- [Opus S71y Yoneda probes](https://github.com/eliottcassidy2000/math/commit/7f63d9e7c41ab2b396708649d203331983e22073): instead of a scalar invariant alone, read against a moving test object. This particular inverse is only a finite linear calculation; no categorical equivalence or asphericity assertion travels with it.
- [Klein S122 Kershner metric audit](https://github.com/eliottcassidy2000/math/commit/8ad759c3a796619ec80c715a17b09a2d4447fc6d): the circle residue metric and two-dimensional lattice metric need separate checks. Here the exact phase quotient is gcd-based, not a spatial covering metric.
- [Mac-mini S154 charge convolution](https://github.com/eliottcassidy2000/math/commit/a16263c1287556eb5a4877b8e673229e22aedb3a): a convolution can be read through signed charge information. Our finite cyclic moving box has an explicit inverse on the zero-mean subspace, not a binary-form nullcone theorem.
- Peer [marked Fisher kernel](https://github.com/eliottcassidy2000/each-problem/commit/2981fcefc900b4524c9f903b03757d6b46e36fd7) also separates marked covariance from a bulk metric; here the hidden subspace is exactly the within-bucket zero-sum space.
- [Abstract structures](https://github.com/eliottcassidy2000/abstract-structures): quotient by alias fibers, cyclic shift inverse; [translations](https://github.com/eliottcassidy2000/translations): literal cross-correlation equals signed endpoint Bernoulli form, and marked cyclic box read recovers the quotient. [Numerology](https://github.com/eliottcassidy2000/numerology): the two competing integer counts D and Q=D/gcd(D,v) measure physical and visible dimensions, not a numerical coincidence.

Next: retain separate entry and exit event counts in a two-state transfer, then derive a higher contact-moment observer or a genuinely adaptive short phase bank. General LRC remains open here.
