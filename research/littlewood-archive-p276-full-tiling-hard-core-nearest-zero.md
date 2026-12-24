# S13 hard-core zero boundary: pi²/2 scaling and first finite-size correction in the Tribonacci carrier

Read [March 5 S13](https://github.com/eliottcassidy2000/math/commit/5c8edd32f63b42a394eb23c77f8417ccd3088fc6), hard-core/statistical physics report, and [March S11](https://github.com/eliottcassidy2000/math/commit/0d9376b78be7b9581444509d0615551f3757a67f). Historical caution: positivity of any independence polynomial at nonnegative activity is trivial by coefficients, not an OCF consequence; a worst-case degree uniqueness threshold does not assert a phase transition or convergence failure for a particular graph. We actually calculate the nearest complex zero for the full tiling family, rather than applying a generic degree bound. This also relates the prior [full tiling run-weight tail](https://github.com/eliottcassidy2000/each-problem/commit/b2483d744eb3ef836149c024acd4e460ad9879bd) to its hard-core gas.

## Exact rods and activity series

In full tiling tournament on ordered sites 0..n-1, arcs i->i+1 are forward, all other arcs backward. A directed cycle can be split into maximal ascending consecutive runs. If more than one run, consider the interval with the largest labels; its predecessor interval would be strictly below it and cannot make the necessary backward jump into it. Thus there is a single ascending run and one closing backward arc. Each odd cycle is precisely one consecutive interval of odd length >=3. (For a cyclic run decomposition choose a cut at a downward jump; disjoint runs are intervals.) Collections are disjoint odd rods, with uncovered singleton sites. Let Z_n(lambda)=I(Omega(T_n),lambda). Exactly,
sum_n Z_n(lambda) z^n = 1/[1-z-lambda*z³/(1-z²)]
= (1-z²)/(1-z-z²+(1-lambda)z³).
At lambda2 this recovers Tribonacci, at lambda0 Z_n=1.

Writing alpha_k=[lambda^k]Z_n, the generating function in n is
sum_n alpha_k(n) z^n = z^(3k)/[(1-z)^(2k+1)(1+z)^k].
Equivalently choose 2k distinct ordered physical endpoints for the rods, requiring each pair endpoints same parity and diff>=2. Hence alpha_k(n)<=binom(n,2k), and positive for k<=n/3.

## Scaling limit (every complex compact set)
For fixed k>=1, binomial coefficient extraction at z=1 gives
alpha_k(n) = 2^(-k) n^(2k)/(2k)! [1+(k-3k²)/n+O_k(n^-2)].
The contribution from the z=-1 pole is O_k(n^(k-1)). Thus
Z_n(w/n²)=F(w)+G(w)/n+O_K(n^-2), uniformly for w in any fixed compact K,
F(w)=cosh(sqrt(w/2)) (entire power series in w),
G=(D-3D²)F, D=w d/dw.

For full uniformity, write partial fractions of z^(3k)/[(1-z)^(2k+1)(1+z)^k]. Its pole coefficients at z=1 are A_j=2^-k [t^j](1-t)^(3k)(1-t/2)^-k, 0<=j<=2k, with A_0=2^-k, A_1=-(5k/2)2^-k. For j<=2k, |A_j|<=2^-k (5k)^j/j! by replacing signed binomial coefficients with positive and bounding rising factorials. The ratio binom(n+2k-j,2k-j)/binom(n+2k,2k) <=(2k/n)^j. For k<=log n, the remainder j>=2 has relative O(k^4/n²), using the exponential series. The other pole coefficients B_j=2^(-2k-1)[t^j](-1+t)^(3k)(1-t/2)^(-2k-1), j<=k-1, have analogous bound 2^(-2k-1)(5k)^j/j!. The binomial ratio there is <=(2k/n)^(k+1+j), so this pole also has relative O(k^4/n²). Expand the leading binomial product through order1/n, uniform for k<=log n. For k>log n, the endpoint binomial bound gives contribution <=sum_{k>log n}|w|^k/(2k)!, smaller than n^-M for every fixed M, as are the tails of F and G with their k² factors. Hence the claimed uniform O_K(n^-2). At k=0 the coefficient1 is exact.

## Nearest root and all fixed low roots

The zeros of F are simple real negative w_j=−2 pi²(j+1/2)², j=0,1,... . Uniform analytic convergence and Rouche's theorem imply exactly one nearby zero w_(n,j) for each fixed j, and no additional zeros of smaller scaled modulus than the first. Because coefficients are real and the limiting root simple, each nearby zero is real. At any such root use s=sqrt(w/2), D=(s/2)d/ds, so D²F=(1/2)DF there. Consequently G(w_j)=−(1/2)w_j F'(w_j) and the implicit root expansion yields
w_(n,j)=w_j[1+1/(2n)]+O_j(n^-2).
The closest zero of the physical activity polynomial is therefore, for all sufficiently large n, negative real:
lambda_min(n)=−pi²/(2n²) [1+1/(2n)+O(n^-2)].
The Taylor radius of log Z_n at zero (its nearest zero distance) has this exact asymptotic. Lambda2 is far beyond it for this family, even though its partition function is an explicitly solvable positive recurrence. This is an actual nearest-zero calculation; no claim of a positive-real-axis phase transition.

Numerical checks by bisection of the scaled recurrence (illustrative, not proof):
```json
[
  {
    "n": 20,
    "w": -5.118277579595665,
    "scaledShift": 0.7435977029869001
  },
  {
    "n": 40,
    "w": -5.01108406569859,
    "scaledShift": 0.6183175094271576
  },
  {
    "n": 80,
    "w": -4.969248807780247,
    "scaledShift": 0.558427362811269
  },
  {
    "n": 160,
    "w": -4.951119345153643,
    "scaledShift": 0.5290471697419008
  },
  {
    "n": 320,
    "w": -4.942736189616426,
    "scaledShift": 0.5144839448030325
  },
  {
    "n": 640,
    "w": -4.938713280398588,
    "scaledShift": 0.5072323073507334
  },
  {
    "n": 1280,
    "w": -4.936743789767206,
    "scaledShift": 0.5036137425244647
  }
]
```
The scaled correction n*(w/w0-1) tends to 1/2 as predicted. Pi, odd rod endpoints, half-step scaling, and sparse square-root deviations are now linked through literal finite transfer, not numerical coincidence. Other fixed j follow the identical proof; nothing is asserted about zeros with j growing with n, global tournament spectra, or digit normality.
