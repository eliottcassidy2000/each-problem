# Archive S417: quartic critical-value collisions are reciprocal inversion, not rotation alone
31 December 2026. Archive source: [THM-1625](https://github.com/eliottcassidy2000/math/blob/3c6da38a82b67ed7ae80ae8bc979c484933c3cab/01-canon/theorems/THM-1625-tnc-vandermonde-and-descent.md) and both [Vandermonde](https://github.com/eliottcassidy2000/math/blob/3c6da38a82b67ed7ae80ae8bc979c484933c3cab/04-computation/tnc_vandermonde_opus_S417.py) and [descent](https://github.com/eliottcassidy2000/math/blob/3c6da38a82b67ed7ae80ae8bc979c484933c3cab/04-computation/tnc_descent_opus_S417.py) scripts read in full. The same named session also has a [Keller plane-slice close-out](https://github.com/eliottcassidy2000/math/commit/24edd910d9614fe3faa1244a5b0ff5eaaadb0936); read the session record, but its cited sheet script was not located under the guessed path. This note addresses the toral quartic line of that archive key.

Work over C with Laurent polynomial W(u)=a u²+b u+c+d/u+e/u², a e≠0, i.e. R(u)=u² W(u) of degree four with nonzero constant coefficient.

## Exact criterion for two distinct finite critical points sharing a value

If u,v≠0 are distinct critical points with W(u)=W(v)=t, then R(z)−t z² is a quartic with double roots u,v, so necessarily
```
R(z)−t z² = a(z−u)²(z−v)².
```
With P=uv≠0, S=u+v, coefficient comparison gives
b=−2aS, d=bP, e=aP², c−t=a(S²+2P).
Hence
```
W(P/z)=W(z).
```
Conversely, if P≠0 satisfies d=bP, e=aP², write W(z)=a(z+P/z)²+b(z+P/z)+c−2aP. Its two preimages of −b/(2a) under z+P/z are distinct iff b²≠16a²P, and have the same critical value t=c−2aP−b²/(4a). If t=0 they are algebraic critical points but not nonzero logarithmic saddles. When b=d=0 the two possible signs of P account for the rotation-symmetric case; at least one common value is nonzero since ae≠0. For b≠0 the exact inversion condition is ad²=eb², with P=d/b and this distinctness/nonzero check. Thus all the ARCHIVED quartic collisions that were called asymmetric because the exponent-gcd symmetry is one are actually reciprocal-inversion symmetric. A higher degree rational map may genuinely have nonsymmetric collisions; this classification is explicitly degree four.

## Collision case detected in at most three moments

Scale z=√P v, so an inversion-symmetric W takes the form
A(v²+v⁻²)+B(v+v⁻¹)+c, with A=aP≠0. If c≠0, the first moment CT(W)=c detects it. Otherwise CT(W²)=2(A²+B²). If this vanishes, B²=−A² and CT(W³)=6AB²=−6A³≠0. This proves the exact residual quartic collision closure independently of any saddle approximation. More generally every two-sided Laurent polynomial on the five charges −2,…,2 is detected by moment at most four: when c=0 and CT(W²)=2(ae+bd)=0, its fourth moment is 6(ae)²+24aebd+6(bd)²=−12(ae)²≠0 (and the third may already detect it). This is a scoped finite moment computation, not an unrestricted Gaussian nullcone theorem.

## Correct interpretation of the S417 asymptotic and descent claim

Even if an expansion is valid asymptotically, it does not imply the displayed exponential sums are exactly zero at the first k indices. The rigorous replacement is the Cesàro argument: if distinct λ_j of unit modulus have Σ_j c_j λ_j^m=o(1), multiply by conjugate(λ_i)^m and average over m=1,…,M. All geometric averages off the diagonal tend to zero, so c_i=0. For repeated λ_j it gives zero only for each GROUPED sum of coefficients. This fixes the linear-algebra step *conditional on the asserted actual dominant-saddle expansion*; it says nothing about which criticals contribute to the contour or about branch choices in prefactors. The exact quartic closure bypasses that analytic dependency entirely.

Also correct the source's explanation for m=2: in its example R=u⁴−2u²−2, N=k=2, divisibility k|Nm holds for EVERY m, including m=2. The observed zero CT(W²)=0 is coefficient cancellation, not a missing congruence class. The actual descent identity is correct. For example W=u²−2−2/u² has CT(W)=−2, already nonzero.

## Exact reproduction of the source census
On the literal 500 monic quartics e∈{−2,−1,1,2}, b,c,d∈{−2,−1,0,1,2}, the algebraic inversion and distinctness/nonzero criterion detects 58 polynomials with some equal nonzero distinct critical value (20 rotation-symmetric, 38 nonrotation). To test whether the repeated value is dominant compare against the two fixed-point values c+2P±2b√P. For b=0 there is always a dominant repeated nonzero value; for b≠0 the only possibilities in this bank are P=±1, so magnitudes are compared by exact integer squares. There are precisely 30 dominant-collision polynomials (20 rotational, 10 nonrotational), independently reproducing the archive's numerical 30. Direct integer polynomial multiplication shows first nonzero moment counts 400,88,10,2 at degrees 1,2,3,4 respectively. The full 58-collision bank has counts 46,10,2,0. No floating roots or inferred saddle prefactors were used.

Three archive links: [two-root inverse charts and named returns](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [same-frame height](https://github.com/eliottcassidy2000/math/commit/c32339b42f1c827212b5e5b6be84154a300d83fd). Next test: a degree-five/six rational map with repeated critical values not accounted for by either rotation or inversion, and the exact contributing contour marks; do not assert all collisions admit a symmetry.
