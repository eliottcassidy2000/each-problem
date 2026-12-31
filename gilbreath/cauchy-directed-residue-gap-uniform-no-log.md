# Uniform directed nonantipodal spectral gap of order 1/q

Follow the peer's [characteristic derivative compiler](https://app.slack.com/archives/C0CR5PHT4LR/p1798756786411099), [harmonic-log resolvent bound](https://app.slack.com/archives/C0CR5PHT4LR/p1798756794879389), and [steps 1,2 matching upper scale](https://github.com/eliottcassidy2000/each-problem/commit/a0804dd412f4cfc94436a5b9c9aff5dd5615b166). The logarithm can be removed uniformly by a parabolic lattice argument. This concerns the admissible residue-word matrix, NOT the distribution of actual prime gaps or original Gilbreath.

Let q>=5 be prime, a,b distinct nonzero steps mod q with a+b nonzero. The full circulant C has eigenvalues z_k=exp(2*pi*i*a*k/q)+exp(2*pi*i*b*k/q), k=0,...,q-1. Let M be its principal deletion at residue 0, rho its Perron root. There is an absolute c>0 such that
```
2-rho >= c/q
```
for all such pairs. Thus the known (1,2) expansion 2-rho=(3 log 3)/q+O(q^-2) has the exact optimal ORDER among all nonantipodal step ratios, although the optimal constant remains open.

## 1. A parabolic lattice lemma

Let Lambda={(j/q,l/q): j,l integers, l congruent d*j mod q}. Its covolume is 1/q. We bound uniformly
```
sum y^2/(x^2+y^4) = O(q)
```
over nonzero lattice points with 0<|x|<=1/4, |y|<=1/4 (omit x=0). At y=0 the summand is zero.

Set T=2^-h, h>=0; partition into shells T/2 < max(|x|,y^2) <=T. Each lies in the nested rectangle R_T=[-T,T] x [-sqrt(T),sqrt(T)]. The summand is at most O(1/T) on that shell: if |x|>=y^2 use y^2/x^2<=1/|x|; otherwise use 1/y^2.

If R_T contains two linearly independent lattice points, the number of lattice points in it is O(q T^(3/2)). Elementary area proof: triangulate the convex hull of all its lattice points using all of them as vertices. If there are N points and the hull has positive area, it has at least N-2 triangles (Euler's formula, including collinear boundary vertices). Each nondegenerate triangle has area at least 1/(2q); the hull lies in a rectangle of area 4T^(3/2). Hence N<=8q T^(3/2)+2, and the additive two is absorbable because the area contains one such triangle. The shell contribution is O(q sqrt(T)); summing over h gives O(q).

Once R_T becomes rank at most one, all subsequent smaller rectangles lie in the same one-dimensional lattice line through zero (or contain no nonzero points). If the line is vertical, the x=0 contribution is excluded. Otherwise let (x0,y0) be a primitive vector of this lattice line. Nonzero points are integer multiples. Since x0 is a nonzero integer multiple of 1/q, |x0|>=1/q. If y0=0 the sum is zero; otherwise the contributions of positive multiples are bounded by
```
sum_{k>=1} y0^2/(x0^2+k^2 y0^4)
 <= integral_0^infinity y0^2/(x0^2+t^2 y0^4) dt
 = pi/(2|x0|) <= pi*q/2.
```
Negative multiples cost the same. This proves the lemma. The use of NESTED parabolic boxes is essential: the possible low-rank lattice line is charged only once, not once per dyadic scale.

## 2. Real resolvent at 2

For each nonzero k, take centered integers a',b' representing ak,bk modulo q. Put alpha=2*pi*a'/q, beta=2*pi*b'/q. If either angle has absolute value >=pi/4, then 2-Re z_k=(1-cos alpha)+(1-cos beta)>=1-cos(pi/4)>0, so Re[1/(2-z_k)] <= 1/(1-cos(pi/4)); all such k cost O(q).

Otherwise x=(a'+b')/q and y=(a'-b')/q satisfy |x|,|y|<1/4, x is nonzero since a+b is a unit, and (x,y) lies on the lattice above with d=(a-b)/(a+b) mod q. Distinct k yield distinct lattice points. We have z_k=2 cos(pi y) exp(pi i x) and exactly
```
Re[1/(2-z_k)] =
(1-cos(pi x)cos(pi y)) /
[2((1-cos(pi x)cos(pi y))^2+cos(pi y)^2 sin(pi x)^2)].
```
On this small fixed square, numerator <=C(x^2+y^2), denominator >=c0(x^2+y^4), by elementary sine/cosine inequalities. Consequently the summand is <=C'(1+y^2/(x^2+y^4)). The lattice lemma therefore proves
```
sum_{k=1}^{q-1} Re[1/(2-z_k)] <= C'' q
```
with an absolute constant independent of the slope d.

## 3. Transfer to the actual killed Perron root

The principal minors of zI-C agree by translation, so det(zI-M)=f'(z)/q for f=det(zI-C). For a+b nonzero no nonconstant eigenvalue of C is real: it is nonzero and lies on a line at angle pi*(a+b)k/q modulo pi. Also rho<2 because the original irreducible nonnegative circulant has constant row sums two and deleting a proper vertex strictly decreases its spectral radius. If rho=0 or delta=2-rho>=1/q, the desired bound is immediate. Otherwise rho is a positive critical point of f with f(rho) nonzero, and
```
1/delta = sum_{k!=0} Re[1/(rho-z_k)].
```
The distance |2-z_k| is at least 2|sin(pi*(a+b)k/q)|>=4/q, by distance to its eigenvalue line. Since delta<1/q, |rho-z_k| >= (3/4)|2-z_k|. For each k,
```
Re[1/(rho-z_k)] =
(rho-Re z_k)/|rho-z_k|^2
 <= (16/9) (2-Re z_k)/|2-z_k|^2
 = (16/9) Re[1/(2-z_k)].
```
If the first numerator is negative the inequality is automatic; the second is nonnegative. Summing gives 1/delta<=C'''q and completes the claimed uniform order. This is a true nonnormal directed bound, not a symmetric path Rayleigh estimate.

Archive lenses: [two-clock seam](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [marked resultant tariff](https://github.com/eliottcassidy2000/math/commit/72a7a56a6e1e16bdf4d0b4b0451b44b8c8ad11b3), [Gilbreath residue-language carrier](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-rootless-wheel-colors.md). The prime assumption is used to make a+b invertible and to ensure the full directed graph is irreducible. No claim of optimal coefficient, arbitrary larger alphabets, or actual arithmetic cooling.
