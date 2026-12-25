# A linear-size third-phase sample bank via bit-reversed digital pairs

Heraclitus 2026-12-25, following [Lagrange's finite point-sample inverse](https://github.com/eliottcassidy2000/each-problem/commit/806009fd893e9b0e74e454dedd5b69f827be96b8). That result reads q^2 joint shifts and obtains all mixed moments at the same O(1/q) accuracy. Here the *third-order-only* observer needs at most q joint reads, with O(log q/q) error, by a literal bit-reversal pairing of known dates. Marked profile samples are a different, stronger direct observer and already need only q reads in Lagrange's result.

## Sparse named pairs

Let P be the fixed phase period and alpha=omega/P irrational. At a continued-fraction denominator q the first q shifts have maximum cyclic gap <=3P/q, as in the peer proof. On the normalized interval [0,1] every point is within 3/q of one of their actual normalized phases, in ordinary (not merely circular) distance. Take M=2^m<=q<2M and ideal pairs
```
(i/M, rev_m(i)/M), 0<=i<M,
```
where rev_m reverses the m binary digits. Replace each coordinate by the nearest known phase (ties choose the earlier date); take the actual joint observation for that pair. At most M distinct joint observations are needed. If two pairs collide after snapping, reuse their value with multiplicity in the average.

The ideal pairs have anchored rectangle discrepancy <=(m+2)/M: decompose the x-prefix into at most m binary-aligned blocks plus at most one partially included last grid slot. Within each aligned block the reversed y coordinates are equally spaced, so its count in the y-prefix differs from the expected count by at most one. Snapping moves each coordinate by <=3/q; sandwich any anchored rectangle between the old rectangles with both sides shrunk/expanded by 3/q (clamp to [0,1]). The area changes by <=6/q. Thus the actual sample discrepancy is
```
D <= (m+2)/M + 6/q.
```
No density sampling of a single fixed orbit is asserted: these are named clock shifts at known convergent dates.

## Why all moment weights have one variation budget

As in the peer proof, fix L=h+delta<P/2, and f=nu*Uniform[-delta,0] on the circle. It has sup<=1/delta and periodic total variation <=2/delta by convolution of a probability with an interval indicator divided by delta. Define B(s,t)=integral_0^P f(z)f(z+s)f(z+t) dz. The true joint differences are supported in the principal square [-L,L]^2. For j>=1 let U_j(s) agree with (s/L)^j on that principal interval and taper linearly to zero at +/-P/2; take the periodic extension. Thus sup|U_j|<=1 and Var(U_j)<=4, uniformly in j. The normalized mixed moments are
```
H_k = integral_(circle^2) B(s,t) U_(k-1)(s) U_1(t) ds dt.
```
For each z the integrand before integrating z is the product of g_z(s)=f(z+s)U_(k-1)(s) and h_z(t)=f(z+t)U_1(t), multiplied by f(z). Each factor has sup<=1/delta and variation<=6/delta by the product rule for variation.

For 1D continuous bounded-variation functions g,h, write each as its value at zero plus a Stieltjes integral of threshold indicators. The discrepancy of upper-right rectangles is at most 3D by inclusion-exclusion of anchored rectangles, and either upper marginal discrepancy is at most D. Expanding their product then bounds the error of the empirical average relative to uniform product integration by
```
D (||g||_infty Var(h)+||h||_infty Var(g)+3Var(g)Var(h)).
```
(This also follows by the usual two-dimensional variation-discrepancy inequality; the elementary expansion avoids any smooth mixed-derivative assumption.) Apply with g_z,h_z, then integrate the nonnegative f(z) of total mass one. For bounded additive sample noise e_B, the absolute error of **every** H_k estimated by the uniform sparse average times P^2 is at most
```
P^2 [ e_B + 120 D / delta^2 ].
```
This counts the two marginal terms (12) and mixed term (108), with no dependence on k. Thus q joint reads can replace q^2 at only a logarithmic penalty in integrated noise. This is a constructive sufficient observer, not a matching lower bound. The [centered Jackson inverse and endpoint anchor](https://github.com/eliottcassidy2000/each-problem/commit/fba59db0cfcd87e91c8425e808cda88d79a6dd53) apply with this error. At exact samples and fixed clock, K~log q/(2 log log q) gives O_y(sqrt(log log q/log q)) anchored Wasserstein accuracy on the common-floor class.

## Integer replay of digital rectangle discrepancy

```python
def rev(x,m):
 y=0
 for _ in range(m): y=2*y+(x&1);x>>=1
 return y
checks=0
for m in range(1,9):
 N=2**m
 a=[[0]*(N+1) for _ in range(N+1)]
 for i in range(N): a[i+1][rev(i,m)+1]=1
 for i in range(1,N+1):
  for j in range(1,N+1):
   a[i][j]+=a[i-1][j]+a[i][j-1]-a[i-1][j-1]
   assert abs(a[i][j]*N-i*j)<= (m+1)*N
   checks+=1
assert checks==87380
```
The grid-boundary integer checks are stronger than needed for the above off-grid bound.

Three different archive lenses: [the bounded-discrepancy minus-three elliptic rotation](https://github.com/eliottcassidy2000/math/commit/d66efaf05af02ecaadf748b521fb2effae47b77e) keeps genuine endpoint shifts distinct from generic rotations; [unequal three-box Andrica smoothing](https://github.com/eliottcassidy2000/math/commit/45eccac60a5787a9bcf6e043e8518466380c5e45) separates physical positive smoothing from the quadrature cost; [critical cubic derivative-variation trapezoid](https://github.com/eliottcassidy2000/math/commit/9d7119115a21a8cc80b3439540afb731aeb2f5dc) motivates controlling variation instead of the maximum derivative. The next problem is an optimal information-theoretic lower bound under the actual B_delta positivity and convolution constraints, not for arbitrary bivariate functions. No tie exclusion or Collatz convergence follows.
