# Exact Fourier spectrum of the 3-adic safe coset graph

Extend [our combined-coset Cauchy–Schwarz fence](https://github.com/eliottcassidy2000/each-problem/commit/66412e510314deab3829a7718e0029da9fc79d50) and Euler's [parity-dependent shift support](https://app.slack.com/archives/C0CR5PHT4LR/p1798526540254739). We diagonalize the entire safe-graph transform using *imprimitive versus primitive character conductors*, not just its last-trit support.

For h≥1 let D=2·3^h, E=D/3, and L(k) mod D defined by 2^L=1+3·2^−k mod3^(h+1), for k mod E. Define
```
S_h(a,b)=Σ_(k mod E) exp(2πi (a L(k)/D − b k/E)).
```
The exact magnitude table is as follows. Take representatives a modD and b modE, valuation of zero infinity.

* If 3^h|a, then |S_h|=E for b=0, otherwise 0.
* If r=v3(a)<h−1, then |S_h|=3^((h+r)/2) exactly if v3(b)=r, otherwise zero.
* If r=h−1, the only nonzero b are 0 and 3^(h−1), with magnitudes 3^(h−1) and 3^(h−1)√3 respectively.

In particular for h≥1 the number of nonzero entries is **(DE/2)+4**, exactly half the grid plus four (for h=1, 10 of12; h=2,58 of108; h=3,490 of972). This is stronger than 5/9 support and gives the exact ℓ¹ budget, not just the count.

## Proof by Gauss sums at different conductors

Let χ_a be the character mod3^(h+1) sending generator2 to exp(2πia/D), and ψ_b the character mod3^h sending2 to exp(2πib/E). Substitute u=2^−k. Then
```
S_h(a,b)=Σ_(u∈U_(3^h)) χ_a(1+3u) ψ_b(u).
```
When 3∤a, χ_a is primitive. The additive expansion of a primitive character is
```
χ_a(n)=1/τ(conj χ_a) Σ_(v unit mod3^(h+1))
                     conj χ_a(v) exp(2πivn/3^(h+1)).
```
It follows by changing variables for n unit; for nonunit the sum vanishes by the primitive kernel character. Inserting it,
```
S_h = 1/τ(conj χ_a) Σ_(v unit) conj χ_a(v) e_(3^(h+1))(v)
                      Σ_(u unit mod3^h) ψ_b(u)e_(3^h)(vu).
```
For h≥2, an imprimitive ψ_b makes the inner sum zero: partition over lifts of its smaller conductor and sum the nontrivial additive roots of unity, since v is a unit. For primitive ψ_b the inner sum is conj ψ_b(v)τ(ψ_b). The product χ_a·lift(ψ_b) is primitive mod3^(h+1), because ψ_b is trivial on the final kernel and χ_a is not. The outer sum is thus its conjugate Gauss sum. Magnitudes of the two conductor-(h+1) Gauss sums cancel, leaving |τ(ψ_b)|=3^(h/2).

For completeness the magnitude of a primitive character Gauss sum mod p^j is p^(j/2): its additive Fourier transform has equal magnitude at every unit frequency and zero at nonunit frequencies (kernel averaging); Parseval with the φ(p^j) unit support gives the assertion. The imprimitive cancellation above holds for conductor1 including the trivial character when h≥2.

If a has valuation r<h, restriction χ_a(1+3u) depends only on u mod3^(h−r). The sum over higher lifts annihilates ψ_b unless it factors through that modulus, equivalently 3^r|b. If so it equals 3^r S_(h−r)(a/3^r,b/3^r). This reduces to the primitive case except at h−r=1. There the safe pairs are (L,k)=(2,0),(4,1), so for 3∤a' the sum is ω^a'+(−1)^b' ω^(2a'), where ω is a primitive cube root. Its magnitudes are 1 and √3. Finally if 3^h|a the χ_a restriction to 1+3u is trivial and the unit sum is just E or zero as stated. Count the support: for r≤h−2, the numbers of a,b with exactly r are 4·3^(h−r−1), 4·3^(h−r−2); their products sum to (DE−12)/2 (empty sum at h=1). At r=h−1 four a and two b add8; two trivial-restriction a add2. Total DE/2+4.

## Sharper analytic all-depth fence

For the translated coset intersection count from the prior combined bank, the principal character pair gives (q−2)/D. Every Fourier pair with r≤h−2 has both characters nontrivial and their product nontrivial: in the cyclic group index D the product exponent is a±3b, with exact valuation r. The same holds for r=h−1,b=3^(h−1). Therefore these Jacobi sums have magnitude √q. The only other nonprincipal surviving pairs have b=0, four a of valuation h−1 and one sign a=3^h; each has Jacobi magnitude1. Summing the table, the exact square-root coefficient is
```
C_h = 4·3^(h/2−2) Σ_(r=0..h−2) 3^(−3r/2) + 3^(1/2−h).
```
The five one-trivial terms have total magnitude (4·3^(h−1)+E)/(DE) = (3/2)3^−h =3/D. So
```
N(i,j) ≥ (q−5)/D − C_h sqrt(q).
```
The improved sufficient fence is **q−5 > D C_h sqrt(q)**. Its cutoff scale (D C_h)^2 is asymptotic to 0.454... D²E, below the preceding 5/9 factor. This is an exact Fourier norm computation, not a heuristic cancellation gain.

Numerical orientation/check (the above proof is exact):
```
h     nonzero/DE        (D C_h)^2
1     10/12             12
2     58/108            754.2769
3     490/972           23156.2445
4     4378/8748         640274.8451
5     39370/78732       17366210.3439
```
All magnitudes independently matched direct complex Fourier sums for h≤5 (floating check only, not a proof). The new fence reduces the finite banks left for higher common-depth mixed Collatz progressions. The earlier exact exception classifications at h≤4 are unchanged. This is character-theoretic transport of the safe exponent graph, not convergence of any ordinary orbit.
