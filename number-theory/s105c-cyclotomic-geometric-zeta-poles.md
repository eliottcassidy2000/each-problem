# S105c transfer: exact meromorphic continuation of the cyclotomic geometric zeta

The [actual S105c source](https://github.com/eliottcassidy2000/math/commit/ffd90aa256b05e02e8d3db38042ad26d6026f30b) computes partial sums of its proposed Phi_3 zeta, but does not continue it beyond the half-plane of convergence. The following is a genuine analytic theorem about that series, not an identification with the Riemann zeta or a proof of forbidden Hamilton values.

For any integer q>=2 (in fact any real algebraic q>1), define
```
Z_q(s) = sum_(k>=0) (1+q^k+q^(2k))^(-s).
```
It converges for Re(s)>0. Let c_j(s)=[t^j](1+t+t²)^(-s), with the holomorphic logarithm normalized to zero at t=0 for |t|<1. Then Z_q has a meromorphic continuation to all C:
```
Z_q(s)=3^(-s)+sum_(j>=0) c_j(s)/(q^(2s+j)−1).
```
Its poles are EXACTLY all the lattice points
```
s = −j/2 + pi i l/log q,     j>=0, l in Z,
```
each simple, and the residue is c_j(s)/(2 log q). In particular none of the putative real half-integer poles cancels. The real residue sequence has an explicit even/odd law derived below.

## 1. Continuation and complex pole noncancellation

For k>=1 factor q^(2k) and expand at q^(-k), then sum the geometric progression in k. In Re(s)>0 the interchange is absolutely convergent: on a compact s-set take a circle |t|=r with 1/q<r<1; Cauchy gives uniformly |c_j(s)|<=C r^(-j). For any compact s-set in C away from the stated denominator zeros, the large-j denominators have size bounded below by C' q^j, so the displayed series again converges normally. Each candidate pole comes from just one j (its real part determines j), the other terms being analytic nearby. Thus its residue, if nonzero, is as displayed.

Every c_j(s) is a nonzero rational polynomial in s of degree j with leading coefficient (-1)^j/j!, by the coefficient expansion of exp(−s log(1+t+t²)), whose linear t coefficient in the logarithm is 1. For l!=0 the candidate pole is transcendental: otherwise the number a=2s+j=2pi i l/log q would be an irrational algebraic exponent with q^a=1, contrary to Gelfond–Schneider for algebraic q!=0,1. Consequently a nonzero rational polynomial cannot vanish there. This proves all the complex nonreal poles are genuine. For q merely real (not assumed algebraic) the continuation still holds, but that transcendence argument is not asserted.

## 2. Closed real-residue sequence

At s=−j/2 let d_j=c_j(−j/2)=[t^j](1+t+t²)^(j/2). Let w(z) solve w=z phi(w), phi(t)=sqrt(1+t+t²), w(0)=0. Lagrange inversion for j>=1 gives
```
[z^j] log(w/z) = d_j/j.
```
Indeed log(w/z)=log phi(w); the coefficient is (1/j)[t^(j−1)](phi'/phi)phi^j = (1/j)[t^j]phi^j. Thus D(z)=sum d_j z^j = 1+z (d/dz)log(w/z). Solving the quadratic equation for w on the branch w~z,
```
w/z = (z+sqrt(4−3z²))/(2(1−z²)) = 2/(sqrt(4−3z²)−z).
D(z) = (1 + z/sqrt(4−3z²))/(1−z²).
```
The derivative simplification is literal; no asymptotic interpolation is used. Consequently
```
d_(2m) = 1,
d_(2m+1) = (1/2) sum_(k=0..m) binom(2k,k) (3/16)^k.
```
All odd values are positive, strictly increasing from 1/2 toward 1, since the full binomial sum is (1−3/4)^(-1/2)/2=1. The initial sequence is 1,1/2,1,11/16,1,... . Thus the real pole residues at negative integers are exactly 1/(2 log q), while those at negative odd half-integers increase to the same value. This supplies a completely explicit noncancellation proof for every real pole.

## 3. Finite part at zero and the actual Lambert/q-product bridge

Only the j=0 term is singular at zero, since c_j(0)=0 for j>=1. Hence
```
Z_q(s) = 1/(2 log q * s) + 1/2 + s C_q + O(s²),
C_q = (log q)/6 − log 3 − sum_(k>=1) log(1+q^(-k)+q^(-2k)).
```
For the coefficient of s, expand 1/(exp(2s log q)−1)=1/(2s log q)−1/2+s log q/6+O(s³) and c_j'(0)=−[t^j]log(1+t+t²). Interchange the absolutely convergent derivative bank using the same Cauchy bound; summing by k gives the displayed logarithmic product. With u=1/q,
```
prod_(k>=1)(1+u^k+u^(2k)) = prod_(k>=1)(1−u^(3k))/(1−u^k).
```
This is an exact q-product (hence a standard eta-product after reparameterization), not just a resemblance to a modular form. At s=1 the original elementary decomposition also yields
```
Z_q(1) = 1/3 + sum_(r>=1) [1/(q^(3r−1)−1) − 1/(q^(3r)−1)].
```
These are identities of absolutely convergent positive terms or differences; no rationality or transcendence of Z_q(1) is claimed.

One secondary correction to S105c: in Z[omega], omega=e^(2pi i/3), the norm is a²−ab+b², so Phi_3(b)=N(1−b omega²) as the source eventually derives. The rational prime 2 is inert, not ramified (Phi_3 is irreducible mod2); the ramified rational prime is 3, with N(1−omega)=3. The [peer's literal ternary conductor gcd theorem](https://github.com/eliottcassidy2000/each-problem/commit/84a0e972d7a904d25861cf46c1662dcde88da1a5) already isolates the actual 7/21 norm collision. Neither the ramification nor the zeta poles prove a Hamilton exclusion.

The analytic continuation transforms a numerical geometric series from the archive into an exact complex pole lattice with closed real residues. It is unrelated to the conjectural fixed uniform-board variance 1/3, which the actual Walsh tail disproves.
