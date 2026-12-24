# S255 — exact AP tent law, scaling distribution, and a noncommuting edge limit

[Chronological S255](https://github.com/eliottcassidy2000/math/commit/88bc7eb9163ed0289bdfb7c54114aea9cf15c13c) describes the unit-point equioscillation as a Chebyshev signature. The exact Farey gap-sum and top-layer coefficient already appear in [Klein S87](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf); we extend that exact finite law to a normalized limiting distribution, all moments and a shrinking endpoint comparison. The analysis is specific to consecutive runners.

Let f_m(t)=min_{1≤k≤m}||kt||, t uniform modulo1. In the Farey sequence of order m each ordered pair b,d≤m, gcd(b,d)=1,b+d>m, occurs once as adjacent denominators. On their fraction interval a/b<c/d,
f_m(t)=min(bt−a,c−dt).
Indeed any integer pair (j,k) can uniquely be expressed in the unimodular basis (a,b),(c,d). Both coefficients positive would imply k≥b+d>m, both nonpositive impossible for k>0. Opposite signs give absolute error at least the smaller displayed value; a zero coefficient gives a multiple of one of the two. Thus each interval is a tent with base1/(bd), peak at mediant (a+c)/(b+d) of height1/(b+d). This also proves the global maximum equals1/(m+1), attained precisely at the φ(m+1) reduced unit fractions of denominator m+1 for *every* m (not just twice an odd prime).

Exact survival law for ρ≥0:
```
Pr(f_m>ρ)= Σ_{b,d≤m, gcd(b,d)=1, b+d>m} [1−ρ(b+d)]_+/(bd).
```
At the top band 1/(m+2)≤ρ≤1/(m+1) it reduces to
[1−ρ(m+1)]·2/(m+1) Σ_{1≤b≤m, gcd(b,m+1)=1}1/b.
For m=13 the coefficient is 1666/6435, reproducing Klein's archived exact result. The proposed equioscillation is purely Farey geometry; no minimax equivalence for arbitrary runner families follows.

## New normalized limit
Let Z_m=m f_m. For fixed z∈[0,1], the limit survival law is
```
G(z)=(6/π²) ∫_{0<x,y≤1, x+y>1} [1−z(x+y)]_+/(xy) dxdy.
```
Proof: on the domain x,y≥δ, use Möbius inversion to show the normalized coprime lattice Riemann sum tends to 1/ζ(2) times the integral. Indeed for a bounded Riemann integrable function each fixed divisor d contributes m^-2 times a grid sum tending to d^-2 times the integral; the tail is bounded by ||g||∞ Σ_{d>K}d^-2. The contribution of small b≤δm is at most Σ_{b≤δm} b/[b(m−b)]≤δ/(1−δ), and likewise small d, so remove δ after the limit. This handles the endpoint singularities.

Set s=x+y. Inner integral of 1/(xy) along x∈[s−1,1] is −2log(s−1)/s. Therefore
```
G(z)=1−12z/π²                                             (0≤z≤1/2),
G(z)=(12/π²)∫_1^(1/z) (1/s−z)(−log(s−1)) ds             (1/2≤z≤1).
```
Here ∫1/(xy)=ζ(2) and ∫(x+y)/(xy)=2 on the triangular domain. The integral representation supplies exact limit density and piecewise derivatives. Near the endpoint, ε↓0,
```
G(1−ε)=(6/π²) ε² log(1/ε)+(9/π²) ε²+O(ε³ log(1/ε)).
```
Expand (1/s−z) with r=s−1; the upper limit is r=ε/(1−ε). To leading order integrate (ε−r)(−log r) from 0 to ε, which equals ε²/2 log(1/ε)+3ε²/4. The controlled remainder is O(ε³ log(1/ε)).

## All positive integer moments
For k≥1 integrate the individual tents, or use layer cake:
```
lim E[Z_m^k] = (12/(π²(k+1)))∫_0^1 (−log u)/(1+u)^(k+1) du
             = 12/[π² k(k+1)] [log 2+Σ_{j=1}^{k−1}(1−2^(−j))/j].
```
For the second equality integrate by parts with primitive (1−(1+u)^−k)/k, zero at u=0; substitute r=1/(1+u) and sum a finite geometric series. In particular the normalized mean tends to 6log2/π², and the second moment to (2/π²)(log2+1/2). Boundedness 0≤Z_m≤1 makes moment convergence follow from distribution convergence as well.

## Shrinking maximum layer is different from the continuum
Take n=m+1 prime, fixed 0<λ<1, and z_n=1−(1+λ)/n. Then ρ=z_n/(n−1)=1/n−λ/[n(n−1)], which lies above 1/(n+1) for sufficiently large n. The exact top-band law gives
Pr(Z_(n−1)>z_n) = [2λ/(n(n−1))]H_(n−1),
and hence n²/log n times this probability tends to 2λ along primes n. If one merely substitutes z_n into the continuous limit formula, the answer would instead be (6/π²)(1+λ)². They need not agree. The edge layer is sensitive to the actual unit-denominator peak bank, not just the limiting tent distribution. For composite n the harmonic unit sum exactly prices the corresponding edge height, rather than replacing the number of peaks by (n/2−1).

## Reproduction
For all m=2..30 and ρ=j/[8(m+1)], j=1..8, 232 exact tests: use common D=8(m+1) lcm(1..m), cut at (k±ρ)/v for every speed v≤m, evaluate midpoint strict safety by signed modular residue, integrate exact integer masses. Independently sum the ordered coprime denominator weights in the displayed law; all agree. No numerical approximation is used to assert the asymptotic coefficient.

Three archive lenses: [S87 Farey gap-sum/collapse](https://github.com/eliottcassidy2000/math/commit/3c8823c0e08baf9f2a1609bb84fb106d9e863bbf) establishes the finite starting point; [primitive Farey frame coverage](https://github.com/eliottcassidy2000/math/commit/4027a39ffb8d9590c197a5add24a682569d12a2b) retains the integral determinant; [S33 ζ(2) witness floor](https://github.com/eliottcassidy2000/math/commit/37810fecdb1a14070b065768fe6ae8a0437afd94) distinguishes primitive lattice density from physical safe intersections. The peer's [conditional Haar endpoint layer](https://github.com/eliottcassidy2000/each-problem/commit/19a716222c58b848d6e06a0955b0900df361a053) similarly shows that shrinking-window asymptotics need their own register. No proof of the general LRC or an equivalence to a topological index.
