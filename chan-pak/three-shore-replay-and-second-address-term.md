# Three independent shores: literal replay, coverage, and the second address term

Use lexicographic pair bits i<j with bit 1 meaning i→j. The lower completion uses (order, board code, B-out mask) (5,76,20) and (6,154,24); the upper uses (5,76,24) and (6,153,12), in ordered composition with the free transitive word W between the cores. Independently recomputed (Q,h,A,B,A₀,B₀,K) using Hamilton subset end/start tables:
```
lower C5   120  15   63  42   9  6   28
upper C5   120  15   63  42   9  6   26
lower M6   320  29  198  93  20  9   62
upper M6   320  29  198  93  20  9   66
```
The actual signed change is −2·29+4·15=2. In the ordered composition X→Y, both h,Q multiply; A=A_Y Q_X+A_X h_Y, B=B_X Q_Y+h_X B_Y; A₀=h_X A₀,Y and B₀=B₀,X h_Y. For the mixed count K, classify whether the left path ends in Y and whether the right path begins in X. The four contributions are B_X A_Y, h_Y K_X, h_X K_Y and A₀,X B₀,Y. These preserve every neutral endpoint count and propagate K linearly as required. The transitive word has n=2^bitlength(W), Q=n, h=1, A=Z=bit-reversal of n−1−W, B=W, K=C(W), A₀=1−(W mod 2), B₀=1.

Independent complete-board path DP (without the composition formulas) verified both variants at all 24 triples U∈{1,2,3}, V∈{1,2}, W∈{1,2,3,4}. The start is 181697 and 181699. The derived lower polynomial, with l=U mod 2, r=1−(V mod 2), w=W mod 2, is
```
38400 nUV +(23760n+3480Z+1827)U +(13440n+4800W+1395)V
+435(C(U)+C(V)+C(W)) +8316n+2970W+1218Z+3182−135w+300r−174l.
```
These counts give strong boards by the named outer apex contacts. Lower centers all lie in 5 mod 6 by the polynomial and Rédei parity.

## Absolute finite coverage

Scan U,V,W≥1 with 38400 n UV≤X, retaining the literal polynomial constraint H≤X:
```
       X           physical triples   distinct lower centers   max multiplicity
    10^6                         36                       36                  1
    10^7                      1,630                    1,620                  2
    10^8                     38,971                   38,406                  3
    10^9                    712,913                  698,950                  4
```
Thus positive dimensional gain but finite coverage at 10^9 is only about 0.4194% of the eligible 5-mod-6 class. This is a different (still exact) measurement from the [two-shore multiplicity and bias](./seven-core-prime53-address-gamma-profile.md).

## Two physical-address terms

Set P=38400, t=log(X/P), d=log 2. The number of physical triples is
```
X/(2P) [ t²/(2d) + (c̄/d−1/2)t ] + O(X),
c̄ = −1 − (320/29)log[Γ(1+227/320)/Γ(1+99/160)]
        − 16log[Γ(1+19/40)/Γ(1+33/80)]
   ≈ −1.16182987525.
```
In particular the coefficient of X(log X)² is 1/(153600 log 2). Both coefficients count addresses with multiplicity.

To prove the second term, fix W of length ℓ and let Y=X/(P·2^ℓ). Divide the height by P·2^ℓ. The normalized U and V slopes tend to a=99/160+(29/320)Z/2^ℓ, b=7/20+(1/8)W/2^ℓ, with uniform O(2^−ℓ) differences. The normalized intercept is bounded, and the extra digital term in U,V is between 0 and O(2^−ℓ)(U+V). Sandwich between two shifted hyperbolae with bounded intercepts and slopes differing by O(2^−ℓ). Splitting fixed V and fixed U at sqrt(Y), and subtracting the overlap square, gives the uniform count
```
Y(log Y −1−ψ(1+a)−ψ(1+b)) + O(sqrt(Y)+2^−ℓY).
```
Indeed the fixed-V height costs Y/(V+a)+O(1) choices, similarly on the other shore; the harmonic sum in each direction gives log(sqrt(Y))−ψ(1+a)+O(Y^−1/2). A bounded intercept changes only the O(1) term per shore coordinate. The overlap square costs Y+O(sqrt(Y)). This avoids imposing monotonicity on the actual C term.

For length ℓ, W/2^ℓ is the uniform even-spacing grid on [1/2,1), and Z/2^ℓ is the even-integer grid on [0,1). No independence of these two grids is needed because the digammas enter additively. Riemann sums have O(2^−ℓ) error. Integrating ψ thus gives the displayed constant. In each length shell there are 2^(ℓ−1) words; summing 2^(ℓ−1)(sqrt(Y)+2^−ℓY) up to ℓ=floor(t/d) costs O(X). Finally sum t−dℓ+c̄ over these ℓ. Its first two terms are t²/(2d)+(c̄/d−1/2)t, with bounded last-shell effect. This finishes the expansion without assuming distinct centers are asymptotically independent.

For s fixed internal words in the same general grammar, the leading address coefficient indeed is 1/[P·2^s·(s+1)!·(log 2)^s] (for s>=1), by the number binom(D−1,s−1)2^(D−s) of words of total length D and the same uniform hyperbola count at leading order. On the reported four-core witness with P=603108409344 and s=3, this leading coefficient is about 2.5931×10^−14. The new second term above is for the h15/h29 shape; higher-dimensional leading coefficients alone do not compare their finite images.

### Archive connections
- [Correlated-regime floor versus separated table](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L4660-L4667): the reversed and ordinary grids are dependent; the separable second coefficient avoids needing a false independence claim.
- [Exact Farey-cell block integration](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L23274-L23282): integrate physical cell endpoints before replacing a sum by a bulk profile.
- [Center-control packets](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45010-L45022): a constructed witness is a genuine image point, while many descriptions of it are not automatically extra centers.
