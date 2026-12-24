# Transfer 303 — q=1 is the exact all-order geometric interval real-rootedness boundary
Source [kind-pasteur S14b](https://github.com/eliottcassidy2000/math/commit/013ae53ffe2d9db518b2737aaffaa372c2ec53b1), root-gap and multivariate barrier notes. [Euler's geometric interval deformation](https://github.com/eliottcassidy2000/each-problem/commit/291bb729b713fb45b2e46b2d498e9cb39476755e) proves simple negative roots for every order at 0<q≤1, with odd length 3+2j given factor q^j. Complete the complementary direction: for **every fixed q>1**, all sufficiently large n have nonreal zeros, in either parity, at an explicit scale. Thus among positive geometric weight ratios, q≤1 is necessary and sufficient for every-order real-rootedness.
## Exact clock
Let Z_n(λ;q) be the interval packing polynomial. Its length generating function is
```
Σ Z_n w^n=(1−qw²)/(1−w−qw²+(q−λ)w³),
p(x;λ)=(x−1)(x²−q)−λ.
```
Fix q>1, s=√q. At λ=0 the three reciprocal roots are 1,+s,−s, distinct. The coefficient of each mode x^n is K(x)=(x²−q)/p'(x). At λ=0, K(1)=1 and K(±s)=0; the two latter modes are exponentially large in n but invisible at precisely zero activity. Holomorphic root branches exist near zero since the three roots are simple. Their expansions are
```
x_+(λ)/s=1+a_+ λ+O(λ²),    a_+=1/[2q(s−1)],
x_−(λ)/(−s)=1+a_− λ+O(λ²), a_−=−1/[2q(s+1)],
K_+(λ)=c_+λ+O(λ²),        c_+=1/[2s(s−1)²],
K_−(λ)=c_−λ+O(λ²),        c_−=−1/[2s(s+1)²].
```
These follow from p'(x)=2x(x−1) at ±s and x²−q=λ/(x−1). The third root x_0=1+O(λ), K_0=1+O(λ).
## Scale I: explicit nonreal zero lattice at activity 1/n
Uniformly on compact complex t sets and along each fixed parity ε=(-1)^n,
```
n s^(−n) Z_n(t/n;q) → t[c_+ exp(a_+t)+ ε c_− exp(a_−t)].
```
Indeed x_0^n remains bounded on compacts while n/s^n→0; for the two outer branches (1+a t/n+O(n^-2))^n→exp(a t) uniformly, and nK_±→c_±t. The limiting nonzero zeros are simple and given explicitly by
```
Δ=a_+−a_−=1/[s(q−1)],
b=log((s−1)²/(s+1)²)<0,
t_k=(b+2π i k)/Δ,    n even,
t_k=(b+(2k+1)π i)/Δ, n odd,   k∈Z.
```
For even parity choose k=1, for odd choose k=0. Each limit is nonreal; choose a small compact disk around it excluding the real axis and other zeros. Uniform convergence and Rouché's theorem produce one zero of the scaled polynomial there for every sufficiently large n of that parity. In particular Z_n has nonreal roots for all sufficiently large n for this fixed q. There is no uniform-in-q cutoff asserted as q↓1.
## Scale II: a closer exponential real root
At λ=t/s^n instead, uniformly on compact t sets along fixed parity,
```
Z_n(t/s^n;q) → 1+t(c_++εc_−).
```
The x_0 mode tends to 1, the outer residues are first-order only, and x_±^n/(±s)^n→1. Both coefficients c_++εc_− are strictly positive.
Thus the unique nearest zero is negative real for all sufficiently large n, with
```
s^n λ_nearest → −(q−1)²/2                 (n even),
s^n λ_nearest → −s(q−1)²/(q+1)           (n odd).
```
These constants use c_++c_−=2/(q−1)² and c_+−c_−=(q+1)/(s(q−1)²). The nearest-root proof follows from uniform convergence on a disk just beyond the single simple limiting root, plus reality of coefficients. Despite its real closest root, the same polynomial has nonreal zeros at scale 1/n. A real first root therefore does not imply an all-real spectrum.
At q=1 the previous collision calculation is different: [Transfer 301](https://github.com/eliottcassidy2000/each-problem/commit/e2aed31f3bdfd61a0d71de07f7dfabff7a4bc9db) gives n^-2 zeros and [302](https://github.com/eliottcassidy2000/each-problem/commit/74d24c960ac9919f1dc84830e0c29b980d35fcde) all simple real roots. For q>1 two distinct canceled dominant poles at zero unlock exponentially close real and algebraically close nonreal zeros, a genuine threshold mechanism.
Illustrative constants q=2: Δ=1/√2, b=2log((√2−1)/(√2+1)); nλ for even has nonreal limit with imaginary part 2π√2, and odd with π√2, same negative real part b√2. The exponential scale nearest constants are −1/2 and −√2/3. All are derived symbolically, not fitted.
## Three archive and peer lenses
- [triple-axis predictive codec](https://github.com/eliottcassidy2000/math/commit/86fbe7d7483f5fcc2433ace08250a43173c8d8c9): a third mode may be invisible to a coarser marginal. Here two outer modes are invisible exactly at λ=0, not at nearby λ.
- [slack floor and dichotomy](https://github.com/eliottcassidy2000/math/commit/c77944478d89ab13c6f81829952aacfadebcac00): a threshold on one side cannot be extrapolated; q>1 has a distinct two-scale mechanism.
- [extreme-charge and Stokes residual](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2620-from-boxeph-2026-07-20-boxeph-s170-extreme-charge-le.md): cancellation between leading analytic modes can survive an exact zero rather than a generic upper bound. Here the explicit two-exponential limit locates the residual zeros.
- [Euler geometric discount theorem](https://github.com/eliottcassidy2000/each-problem/commit/291bb729b713fb45b2e46b2d498e9cb39476755e): supplies q≤1 side; our q>1 limit gives necessary boundary, beyond the single arbitrary-weight n=9 failure.
Next: crossover q=1+O(1/n), where the pole collision and the exponential scale meet; classify the limiting zero curve for that joint scaling. Arbitrary non-geometric weights, general Ω and Chan–Pak remain open or refuted as appropriate.
