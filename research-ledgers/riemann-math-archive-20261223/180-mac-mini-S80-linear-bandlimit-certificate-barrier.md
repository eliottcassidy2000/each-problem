# Rotation 180/5047 · mac-mini S80 · sharp linear bandlimit barrier despite constant safe mass

Source [S80](https://github.com/eliottcassidy2000/math/commit/ae1ffebbba40bf4b3b9ab05abcca5ab567603c0a) considers positive-density certificates int W dnu<1, with W the danger count, and suggests a uniform degree bound is equivalent to a uniform positive safe-measure bound. That equivalence is false: safe measure alone does not say at what frequencies the observer must concentrate. This transfer sharpens the earlier finite-bank obstruction from Klein S257 (earlier rotation result, recorded in the covering archive) into the actual optimal-order growth with a certified coefficient 21. The earlier no-finite-bank result and this sharp bandlimit result concern different observer classes.

## Statement

Let g be any positive multiple of 360360, and V_g={g,2g,...,12g,g+1}. This is a primitive divisor-covering 13-set at every g. At rho=1/14, its safe mass is exactly 6617/226380>0.0292, independent of g, and M(V_g)=1/13. Let D_g be the minimum Fourier degree of a nonnegative trigonometric polynomial p with integral 1 and integral W_g p<1, where W_g(t)=# {v in V_g: ||vt||<1/14}. Then
```
21g - 1999 <= D_g <= 21g + 1999.
```
In particular D_g/g ->21, and even a fixed positive margin MAX and exactly fixed safe measure do not bound certificate degree. This is a scoped obstruction to absolute bandlimit, not to all observer schemes or the unrestricted LRC.

## Exact constant safe mass

Write t=(j+u)/g with j=0,...,g-1 and 0<=u<1. The twelve multiples of g share the core {1,...,12}, while (g+1)t mod 1=(j/g+(1+1/g)u) mod 1. Because g is divisible by 7, for almost every u precisely 6g/7 evenly spaced j are safe for the extra speed at rho=1/14. Thus safe mass is 6/7 times the core's measure, which by exact interval clipping is 6617/194040: clip [0,1] consecutively by [(j+1/14)/v,(j+13/14)/v] for v=1..12 and sum lengths. This gives 6617/226380. The core gives M<=1/13 by the circular pigeonhole principle; at u=1/13 there is a choice j with the extra speed safe at 1/13 (g distinct positions, more than two). Hence equality. All q=2..14 divide g, and gcd(g,g+1)=1.

## Exact certificate optimization

Fejér-Riesz factorization of a nonnegative degree-D trigonometric polynomial writes it as |sum_{i=0}^D x_i exp(2 pi i i t)|². Unit integral is ||x||²=1. Thus existence of a certificate is exactly lambda_min(T_D)<1, with Hermitian Toeplitz matrix T_D indexed 0..D and entries Fourier coefficients of W_g. This is a continuous exact spectral test, not positivity at a finite sampled time grid.

Put h_l=sin(pi*l/7)/(pi*l) for nonzero l and h_0=1/7, c_l=sum_{d=1..12, d|l} h_(l/d). For D<22g, its nonconstant Fourier coefficients at l*g are c_l (1<=l<=21), at l*(g+1) are h_l (1<=l<=21), whenever those frequencies are <=D. There is no frequency collision between the two families in that range, because gcd(g,g+1)=1. Constant is c_0+h_0=13/7.

## Vertical strip and phase symbol

Let K>=0 be a strip height minus one. On a lattice with coordinates (a,b), 0<=a<=K and b any integer, define edges of displacement (l,0) with weight c_l and (l,l) with weight h_l (and their opposites). The symbol after Fourier transform in b is the (K+1)-square Hermitian matrix F_K(theta), with main diagonal c_0+h_0 and l-th lower diagonal c_l+h_l exp(i l theta); upper diagonal conjugate. Plancherel gives lower spectral bound inf_theta lambda_min(F_K(theta)) for any finitely supported vector on that strip.

The following two inequalities are verified by the rigorous integer replay below:
- for all real theta, F_20(theta) has minimum eigenvalue >1.014;
- at theta=2*pi*3721/8192, F_21(theta) has a unit vector with Rayleigh quotient <0.992.
These two strict gaps, not an extrapolation of a numerical optimizer, drive the order result.

**Lower bound:** take L=2000 and D<=21g-L. For each starting residue u mod g, keep the vector x only on indices j whose residue j mod g is in the length-L cyclic window starting at u. Unwrap the window as integers b=u,...,u+L-1, writing j=ag+b. Among these indices the range of a has at most floor((D+L-1)/g)+1<=21 consecutive values. Every retained edge j->j+lg maps to (a,b)->(a+l,b); every retained edge j->j+l(g+1) maps to (a+l,b+l), since g>2L and l<=20<L. The window quadratic form is therefore a restriction of the full height-21 strip; translated a indices make no difference to that form. Its energy >=1.014 times its squared norm by the symbol bound.

Sum window energies and divide by L. Each site occurs L times; core edges are always co-included L times, while the second-type edge of offset l in b is included L-l times. The correction to the true global energy has operator norm bounded by the row sum (2/L) sum_{l=1..20} l|h_l| <=40/(pi L)<0.00637. Thus lambda_min(T_D)>1.007, precluding certification at any D<=21g-2000.

**Upper bound:** let D=21g+L-1. Embed a 22-by-L rectangle as the indices j=ag+b, a=0,...,21, b=0,...,L-1. Put x_j=L^(-1/2) v_a exp(-i b theta), where v is the certified unit vector for F_21(theta); all other coordinates zero. Then the core-edge energy equals the symbol's, and the second-type term is multiplied by (1-l/L), because exactly L-l transverse pairs survive. No hidden wrap edge can occur since g>2L and l<=21. The energy changes by at most 42/(pi L)<0.00669, so the resulting unit polynomial has expectation <0.999. This gives the upper bound and proves the theorem.

## Rigorous finite spectral certificate

The script constructs rational approximate matrix entries, proposes factors/eigenvectors with floating point, then validates them by **integer** residual and Rayleigh comparisons. No numerical eigenvalue is assumed accurate.

- Pi is enclosed within 10^-35 by Machin's identity and 60 alternating arctan terms. Taylor sin/cos use 30 terms at arguments reduced to [-pi,pi]; bound (22/7)^60/60!<10^-50. The phase grid is generated by rounding the rotation step to denominator H=10^15 and iterating integer complex multiplication. Each step changes error by at most a factor 1+1/H plus 2/H; accumulated error <4N/H with N=8192. Each h_l has error <2/H and c_l at most 24/H. Matrix component rounding to 10^-8 plus these errors gives exact Hermitian matrix difference norm <10^-6 by the maximum absolute row sum (21 or 22 columns).
- At each grid angle, approximate F_20 - 1.019I has a rounded complex factor (A+iB)/10^8. The reconstruction residual in integers is bounded by max row of |real|+|imag|, divided by 10^16. The worst numerator is 1935735565, less than 10^11, so the residual is <10^-5. Positivity of the factor times its adjoint is algebraic. Signed integer products safely fit int64: at most 42 products of magnitudes (2*10^8)^2, and code checks the factor bounds. The exact grid symbol is therefore >=1.019-10^-5-10^-6. Between grid angles the derivative row norm is <=2 sum l|h_l| <=40/pi, giving at most 40/N loss from the nearest angle. Result >1.014.
- At grid index 3721, K=21, the proposed rational complex vector has Rayleigh numerator 991554522565826130765640 / denominator 1000000002480086700000000 on the rounded matrix, <0.9919 by integer comparison. The <10^-6 entry-rounding norm adds a negligible error; the exact symbol expectation is <0.992. The vector is normalized by its actual squared norm.
- Code prints the factor residual and exact Rayleigh vector. It uses NumPy only to propose factors; validation uses exact integer arithmetic as above.

```python
from fractions import Fraction as F
from math import factorial
import numpy as np
H=10**15; P=10**8; N=8192
pi=F(314159265358979323846264338327950288,10**35)
# Verify rational pi enclosure by Machin's formula, alternating arctan.
def atan_bounds(a,terms=60):
 x=F(1,a);v=sum((-1)**j*x**(2*j+1)/(2*j+1) for j in range(terms))
 err=x**(2*terms+1)/(2*terms+1)
 return (v,v+err) if terms%2==0 else (v-err,v)
l,u=atan_bounds(5);l2,u2=atan_bounds(239)
assert pi-F(1,10**35)<16*l-4*u2 and 16*u-4*l2<pi+F(1,10**35)
def sint(x):return sum((-1)**j*x**(2*j+1)/factorial(2*j+1) for j in range(30))
def cost(x):return sum((-1)**j*x**(2*j)/factorial(2*j) for j in range(30))
def rnd(n,d):return (2*n+d)//(2*d)
def FR(x):return rnd(x.numerator*H,x.denominator)
# x reduced mod 2pi; |x| <= pi: Taylor tail < 10^-50 (verified)
assert F(22,7)**60/factorial(60)<F(1,10**50)
a=FR(cost(2*pi/N));b=FR(sint(2*pi/N))
cos=[H];sin=[0]
for j in range(1,N):
 x,y=cos[-1],sin[-1];cos.append(rnd(a*x-b*y,H));sin.append(rnd(b*x+a*y,H))
h=[FR(F(1,7))]
for l in range(1,22):
 x=F((l+7)%14-7,7)*pi
 h.append(FR(sint(x)/(pi*l)))
c=[sum(h[l//d] for d in range(1,13) if l%d==0) for l in range(22)]
# c0 computed 12 h0; error < 12/H; recurrence error <= 4N/H.
# Matrix rounded to 1/P; total row perturbation from exact theta < 1e-6.
def mat(K,j,shift=0):
 R=np.zeros((K+1,K+1),dtype=np.int64);I=R.copy()
 for l in range(K+1):
  z=j*l%N;rr=rnd((c[l]*H+h[l]*cos[z])*P,H*H)
  ii=rnd(h[l]*sin[z]*P,H*H)
  if l==0:
   np.fill_diagonal(R,rr-shift)
  else:
   idx=np.arange(K+1-l);R[idx+l,idx]=rr;R[idx,idx+l]=rr
   I[idx+l,idx]=ii;I[idx,idx+l]=-ii
 return R,I
maxerr=0
for j in range(N):
 R,I=mat(20,j,101900000)
 L=np.linalg.cholesky((R+1j*I)/P)
 A=np.rint(L.real*P).astype(np.int64);B=np.rint(L.imag*P).astype(np.int64)
 assert max(np.abs(A).max(),np.abs(B).max())<=2*P
 # int64 bounds: each product <= 4P², 42 terms <= 1.68e18 < 2^63
 U=R*P-(A@A.T+B@B.T);V=I*P-(B@A.T-A@B.T)
 err=int(np.max(np.sum(np.abs(U)+np.abs(V),axis=1)))
 assert err<P*P//100000
 maxerr=max(maxerr,err)
print('grid',N,'max exact residual numerator',maxerr,'denominator',P*P,flush=True)
# use actual exact theta close to optimum, verify quadratic bound by integer arithmetic.
j=3721
R,I=mat(21,j)
ev,U=np.linalg.eigh((R+1j*I)/P);v=U[:,0]
a=[int(round(x*P)) for x in v.real];b=[int(round(x*P)) for x in v.imag]
numer=sum(a[i]*int(R[i,j])*a[j]+b[i]*int(R[i,j])*b[j]-2*a[i]*int(I[i,j])*b[j] for i in range(22) for j in range(22))
den=P*sum(x*x+y*y for x,y in zip(a,b))
assert 1000000*numer<991900*den
print('upper theta grid index',j,'ratio',numer,den,float(F(numer,den)),flush=True)
print('vector real',a,'imag',b)

```

## Three historical connections and active workflow

* [Hoffman metagraph bound](https://github.com/eliottcassidy2000/math/commit/32396d625e70cee32e583b180fff0910d54af05a): the original Delsarte metaphor assumed a homogeneous structure; this calculation uses the physical support-index graph and its two distinct shifts.
* [Verblunsky/OPUC encoding](https://github.com/eliottcassidy2000/math/commit/487189c9622e0e5cc777f6b24c746749f80d75f8): the source interpreted singular moments as a phase support phenomenon. Here the optimal degree is a strip-height transition despite absolutely continuous safe measure that stays invariant.
* [General Syracuse window alphabet](https://github.com/eliottcassidy2000/math/commit/2a1cfdc0bbaa4aba0731b830a38bd505a373f7c7): retain literal window positions instead of a scalar alphabet average; the circular sliding-window localization here loses exactly l/L, no orbit convergence inference.
* [Toeplitz symbol translation](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-AP-toeplitz-symbol-inertia.md) and [literal common phase bank](https://github.com/eliottcassidy2000/abstract-structures/blob/main/lonely-runner/erdos-s241-exact-common-phase-bank.md) explain why a fixed scalar measure is not a universal bandlimit. [21 prefix echo](https://github.com/eliottcassidy2000/numerology/blob/main/21/heraclitus-1797275540504209-runner-prefix-one-two-twenty-one.md) keeps coincidence separate: the 21 here is a certified spectral-height transition, not an old speed.
* Peer [Hankel interval gas cut rank](https://github.com/eliottcassidy2000/each-problem/commit/df193139b49a6b296fdf181d6d86664da45d3a87) shows a different graded seam cost. Our strip has finite width while transverse phase remains continuous; a named localization loss is needed to turn its rank into a positive-certificate threshold.

The unrestricted Delsarte uniform-certificate approach is ruled out in absolute degree even on these strictly safe primitive covering sets; U_g-adaptive or height-dependent observers are not ruled out. No assertion of a complete LRC proof or of equivalence between measure and global degree.
