# Pass 1093 — Negative Cayley–Dickson levels: a finite-part moment, not a signed probability

Source: [Kind-Pasteur March 22 S20bl](https://github.com/eliottcassidy2000/math/commit/d6b0630f8ec51b869218b0c40748a00b65b47388), immutable manifest index 829, raw 830. The archive continues the neutral-pair fraction
`f(n)=Γ(n−3/2)/(√π Γ(n−1))`. Its table correctly detects negative values just above 1, but the prose calls denominator poles poles of f, gives a finite value at 3/2, and treats 1<n<2 as wholly supercritical. Correct these: simple zeros are 1,0,−1,…, simple poles 3/2,1/2,−1/2,…, with residues binom(2j,j)/(π4^j) at 3/2−j. For 1<n<3/2 f<0; for 3/2<n<2 f>1 by the positive beta integral. The dyadic negative levels k≤−2 have f(1+2^k)=−2·2^k+O(4^k), while k=−1 is a pole. The half-step exact identity f(n)f(n+1/2)=1/[π(n−3/2)] accounts for the interleaving. These are analytic values, not fractional-dimensional tournaments or fields.

## The actual negative-sector object

Put 1≤n<3/2, a=n−3/2∈[−1/2,0), b=1/2, c=a+b=n−1. Define the linear functional L_n(t^j)=f(n+j) on real polynomials. It is exactly
```
L_n(p)= f(n)p(0) + (1/π) ∫_0^1 (p(t)−p(0)) t^(a−1)(1−t)^(-1/2) dt.
```
The integral converges because the bracket is O(t). Verify on each monomial using the beta integral for j≥1, and on the constant by definition. It is a finite-part endpoint distribution, not a finite signed measure. Indeed, if μ were such a measure on [0,1], tμ would be the positive beta measure t^a(1−t)^(-1/2)dt/π, by equality of all moments and polynomial density. On (0,1] μ must therefore equal t^(a−1)(1−t)^(-1/2)dt/π, whose total variation diverges at 0; no finite atom at 0 repairs it.

Every order-r Hankel matrix H_r=(f(n+i+j))_(0≤i,j<r) has precisely one negative and r−1 positive eigenvalues for 1<n<3/2. Its submatrix on positive indices is positive definite, via the positive beta integral on polynomials vanishing at 0. The constant coordinate is strictly negative, proving inertia by dimension (or Schur complement). At n=1 the constant is null but off-diagonal f(2)=1, so r≥2 still has exactly one negative and r−1 positive directions; H_1=0. For every positive index shift the entire matrix is positive definite. Thus the negative direction is a single endpoint obstruction in every finite bank, unlike MRB's bulk sign-inertia law.

## Sharp growth of the cost to simulate it by signed probabilities

For degree m, let V_m(n) be the minimum total variation of finite real signed measures on [0,1] matching f(n+j) for 0≤j≤m. Then for each fixed n in [1,3/2):
```
V_m(n) = Θ_n(m^(3−2n))   (m→∞).
```
In particular the apparent ground state f(1)=0 has linear, not zero, cost in the number of observable moments.

Proof. On the finite-dimensional polynomial subspace of C([0,1]), the dual norm of L_n equals V_m: extend without increasing the norm by Hahn–Banach and represent by a signed measure (Riesz); every representing measure bounds the dual norm from above. If |p|≤1 on [0,1], Markov's polynomial inequality gives |p'|≤2m². Hence |p(t)−p(0)|≤min(2,2m²t). Split the integral at m^-2 and 1/2. The small endpoint contributes O_a(m²(m^-2)^(a+1))=O_a(m^(-2a)); the middle contributes O_a(m^(-2a)); the far half is O_a(1). The constant term is bounded. This is the upper bound.

For the converse let t=sin²(θ/2) and take the normalized Fejér polynomial
```
p_m(t) = [sin((m+1)θ/2)/((m+1)sin(θ/2))]^2.
```
It is a polynomial of degree m in cos θ=1−2t, equals 1 at 0, lies in [0,1], and is ≤1/4 whenever t≥4/(m+1)². Since f(n)≤0 and p_m−1≤0 everywhere, the magnitude of L_n(p_m) is at least (3/(4π)) times the integral of t^(a−1)(1−t)^(-1/2) over [4/(m+1)²,1/2], which is Ω_a(m^(-2a)). This matches the upper bound. The exponent is therefore set by the quadratic endpoint resolution of polynomial observers, not by an arbitrary dimensional label.

For comparison the simpler Bernstein observation L_n((1−t)^m)=Γ(a)Γ(b+m)/(πΓ(c+m)) has growth only Θ_n(m^(−a)), by analytic continuation of the beta identity; at n=1,m≥1 it is interpreted using the same expression, at m=0 it is zero. Hence uniform bounded-degree signed measure approximations require the sharper angular endpoint resolution.

## Exact replay

For each k=2,…,10 take n=1+2^(-k). Compute normalized moments M_j=f(n+j)/f(n) using M_0=1 and M_(j+1)=M_j(a+j)/(c+j). Use exact reduced fractions and multiply by a common positive denominator before integer Bareiss elimination. Orders r=1,…,12 and shifts s=0,…,5 give 648 nonzero determinants; normalized sign is (−1)^(r−1) at s=0 and (−1)^r at s>0, agreeing with the actual inertia after multiplying by f(n)<0. For m=0,…,32 check the exact finite-difference identity sum_j (−1)^j binom(m,j) M_j=(b)_m/(c)_m: 297 rational equalities, all passed. Pseudocode:
```
for k in range(2,11):
 a=Fraction(1,2**k)-Fraction(1,2); c=a+Fraction(1,2)
 M=[Fraction(1)]
 for j in range(64): M.append(M[-1]*(a+j)/(c+j))
 for r in range(1,13):
  for s in range(6):
   sign=sign_of_exact_determinant([[M[i+j+s] for j in range(r)] for i in range(r)])
   assert sign == (-1)**(r-1 if s==0 else r)
 ratio=Fraction(1)
 for m in range(33):
  assert sum((-1)**j*comb(m,j)*M[j] for j in range(m+1))==ratio
  ratio*= (Fraction(1,2)+m)/(c+m)
```

Archive cross-index:
- [THM-3065 reciprocal beta Hankel wall](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/01-canon/theorems/THM-3065-reciprocal-beta-gap-contiguous-hankel-wall.md) is a generalized beta minor perspective; here we use a positive subspace and additionally quantify the variation cost.
- [Fejér root/sign phase synthesis](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/07-reflections/fejer-root-sign-phase-synthesis.md) supplies the angular endpoint localization lens.
- [Riemann's MRB arcsine inertia](https://github.com/eliottcassidy2000/math/blob/dfab5d0e7517e9d3114f5345c1d9ddc934cd612d/research/riemann-mrb-hankel-inertia-arcsine-sign-law.md) distinguishes true signed bulk density from this single negative endpoint defect. The new finite-part budget is not claimed for the MRB constant itself.

No theorem on F_1 arithmetic, physical spin, Fermat primes, or the actual integer tournament property-loss ladder follows. Next: can Riemann's bulk/endpoint split be made exact when one adds this finite-part defect to a signed MRB density, and can the sharp leading norm constant be found?
