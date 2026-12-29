# Mixed three-monomial Gaussian supports: exact sparse certificates and a factorial boundary transition

Historical [boxeph S168](https://github.com/eliottcassidy2000/math/commit/dfc5d2b229053449a984307043eaf129bcb937bf), corrected in [higher-moment audit](https://github.com/eliottcassidy2000/math/commit/90394666aea093f191cb4e897decad9f75085235), found three numerical truncation artifacts. This transfer supplies exact certificates for all three, then a quantitative asymptotic for distinct-charge supports. The later [Wilson preprint](https://arxiv.org/abs/2607.23887) claims full planar GMC via Newton-face isolation; our result is a restricted direct calculation of the leading and first subleading residues, not priority for that classification.

Write Z=X+iY,W=X−iY for independent standard real Gaussian X,Y. Set R=ZW, so E[R^k]=2^k k!. A monomial Z^u W^v has charge u−v.

## 1. The archive's three artifacts are all ruled out by moments 3 and 6

For P=A Z+B W²+C ZW³ (all coefficients nonzero), moment 3 is 3A²(8B+48C); hence B=−6C. Moment 6 is then 15 A⁴ C² E[R⁴(R−6)²]=207360 A⁴ C²≠0.

For P=A Z²+B W+C ZW², moment 3 is 3A C²·8(x²+12x+48) with x=B/C. Moment 6 is 15 A²C⁴ times
```
384x⁴+15360x³+276480x²+2580480x+10321920.
```
Reduction modulo x²+12x+48 leaves 516096(x+8). Since x=−8 does not solve the quadratic, the two moments cannot both vanish.

For P=A Z²+B W+C Z³W, moment 3 forces A=−6C, and moment 6 becomes 207360 B⁴ C²≠0. The coefficients here follow the literal Wick rule, not a least-squares tolerance.

These are cases of a general two-charge finite test. If the grouped side is used once in the primitive charge-balanced product, the first possible moment forces the ratio of its two radial monomial coefficients to a real value; the second is a strictly positive integral times a nonzero complex scalar, so cannot vanish. This works for ANY radial exponent difference. If the grouped side is used twice and its radial monomials differ by one power, rescale radius to exponential mean 1. The primitive moment is a nonzero constant times E[S^L(x+S)²], L a nonnegative integer and S~Exp(1). Its only possible roots are x=−(L+1)±i sqrt(L+1). The second balanced moment is proportional to E[S^(2L)(x+S)^4]; under Gamma(2L+1) the imaginary part divided by ±4 sqrt(L+1) is exactly L³+5L²+6L+2>0. Indeed the shifted variable S−L−1 has mean L, variance 2L+1, central third moment 2(2L+1). Thus first two eligible moments always detect these supports. This strengthens the older [two-weight asymptotic](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42) on this sparse subclass.

## 2. A distinct-charge factorial-gap theorem

Let P=U M_A+V M_B+W0 M_C with all three coefficients nonzero, monomial exponents (u_i,v_i) and charges a,b,−c with a,b,c>0 and a≠b. Choose A to be the endpoint of the zero-charge convex segment giving the larger radial exponent per factor (if tied see note below). Let
```
g=gcd(a+c,b+c), r=(a+c)/g, s=(b+c)/g,
alpha=c/(a+c), gamma=a/(a+c), ell=alpha u_A+gamma u_C,
Delta=s u_A−r u_B−(s−r)u_C.
```
Then Delta is a positive integer. The first endpoint uses alpha*m copies of A and gamma*m of C. Along the zero-charge count segment, adding r copies of B removes s copies of A and adds s−r copies of C; the radial index falls by Delta per move. The following sufficient conditions exclude a nullcone member:
- Delta>r, or
- Delta=r and r=1 or r=2, or
- Delta=r and gcd(c/gcd(c,g),r)=1.

The proof gives quantitative information even when Delta=r and leading coefficient cancellation happens. No conclusion here for the remaining small-gap mixed supports.

For positive m divisible by a+c, write A0=alpha*m,C0=gamma*m,L0=ell*m, integers. The Gaussian moment divided by its nonzero A,C-only endpoint term is
```
H_m= sum_{j>=0, admissible} R_m(j),
R_m(j)= (V^r W0^(s−r)/U^s)^j
       A0!/(A0−sj)! · C0!/(C0+(s−r)j)!
       · 2^(−Delta j)(L0−Delta j)!/L0! / (rj)!.
```
All factorial arguments are literal nonnegative integers. On the entire segment both C counts and both endpoint radial degrees are bounded below by a positive constant times m; charge-nonzero monomials have total degree at least one, so every zero-charge product has radius index >=m/2. Consequently a fixed K>0 independent of m,j bounds
```
|R_m(j)| <= K^j m^((r−Delta)j)/(rj)!.
```
This follows by bounding each falling factorial by (Cm)^length and every inverse rising factorial by (cm)^(-length), including the case s−r<0. For Delta>r dominated convergence gives H_m→1.

At Delta=r define
```
lambda = (V^r W0^(s−r)/U^s) · 2^(−r) · alpha^s gamma^(r−s) ell^(−r),
F_r(lambda)=sum_{j>=0} lambda^j/(rj)!.
```
Each fixed-j factorial ratio tends to its leading power, and the same majorant proves H_m→F_r(lambda). For r=1 this is exp(lambda)≠0.

### Accessible phase sections

More generally the equation (a+c)k_A+(b+c)k_B=cm forces k_B≡h mod r, with h determined by s h≡cm/g mod r. On every admissible arithmetic progression with chosen h in [0,r−1], use the endpoint having h copies of B instead of zero. Its count proportions tend to alpha,0,gamma. The normalized moment tends to
```
F_(r,h)(lambda) = h! sum_{j>=0} lambda^j/(h+rj)! .
```
The same factorial majorant applies. The possible h values run over the subgroup generated by c/gcd(c,g) times the inverse of s modulo r. If the displayed gcd is 1, all phases occur. For any nonzero zeta with zeta^r=lambda,
```
sum_{h=0}^{r−1} zeta^h F_(r,h)(lambda)/h! = exp(zeta) ≠0.
```
Hence at least one of the actual admissible moment progressions survives, even if the zero phase vanishes.

### The two-sheet critical boundary: first-order term rules out cancellation

For r=2, regardless of available phases, use h=0. Since gcd(r,s)=1, s is odd. Expand the logarithm of the three fixed-j factorial ratios to order 1/m:
```
R_m(j) = lambda^j/(2j)! [1+(a1*j+a2*j²)/m+O_j(m^−2)],
a1=s/(2alpha)−(s−2)/(2gamma)−1/ell,
a2=−s²/(2alpha)−(s−2)²/(2gamma)+2/ell.
```
This is termwise summable: for j<=m^(1/8), all count fractions stay away from zero and the remainder after exponentiation is O((1+j)^4/m²), with constant depending only on the fixed support and coefficients. For j>m^(1/8), the factorial majorant makes the whole tail and every fixed polynomially weighted tail smaller than any inverse power of m. Thus, with theta=lambda d/dlambda,
```
H_m=F_2+(a1 theta+a2 theta²)F_2/m+O(m^−2).
```
Now F_2=cosh(sqrt(lambda)), and theta²F_2=(theta F_2)/2+(lambda/4)F_2. Its zeros are simple and nonzero. At such a zero the subleading coefficient is (a1+a2/2) theta F_2, where
```
a1+a2/2 = s(2−s)(1/alpha+1/gamma)/4 ≠0
```
because s is odd. This rules out an all-moment nullcone on the critical two-sheet boundary. The first-order cancellation theorem is stronger than merely observing that the dominant terms have equal scale.

### Explicit cancellation example and replay

Take P=Z⁴+i sqrt(8) pi Z+W². Then a=4,b=1,c=2,r=2,s=1,Delta=2,alpha=1/3,gamma=2/3,ell=4/3,lambda=−pi²/4. Only phase h=0 is needed; its cosh leading term is exactly zero. Nevertheless m H_m→−9 pi/32. A numerical (not proof) check via the exact factorial ratio recurrence gives mH_m ≈ −0.9159169505, −0.8866852860, −0.8837279321 for m=30,300,6000, tending to −0.8835729338. Proof is the preceding expansion.

If the radial indices of the two endpoints tie (Delta=0), the radial factorial is the same for every zero-charge composition at a given m. The Gaussian vanishing question reduces to unweighted angular constant terms of a Laurent polynomial with both signs, excluded by [Duistermaat–van der Kallen 1998](https://webspace.science.uu.nl/~kalle101/powers.pdf). The intermediate range 0<Delta<r is not controlled by this endpoint expansion.

## Cross-links and scope
- [S168 sparse support audit and radial lock](https://github.com/eliottcassidy2000/math/commit/dfc5d2b229053449a984307043eaf129bcb937bf).
- [Klein S343 exponential-moment principle](https://github.com/eliottcassidy2000/math/commit/a830a326ba3ff2c7d606cbca41e9afe54e21ff42): factorial dominance on a different two-weight carrier.
- [Death-star Bessel charge boundary](https://github.com/eliottcassidy2000/math/commit/6771ca024c2900835c642b491c72c9f1d5838502) compares even/odd modes, as the residue sections do here.
- [Weil sharp Gaussian moment horizon](https://github.com/eliottcassidy2000/each-problem/commit/27eb500e61c38633c915f256fed188243fb900f3) separates finite first-read thresholds from asymptotic nonvanishing.

No implication to general JC2/DC1, Collatz or Hardy follows from the restricted result. For higher r when only a proper subgroup of phases is accessible, lower-order cancellation needs further analysis.
