# Erdős #142: the signed cube mean has a continuous phase profile after the square test

Write R(n)=r₃(n), f(n)=log(n/R(n))+d log log n−B and E₃(n)=f(n⁹)−f(n³)²/f(n). Assume the square-mean hypothesis and the growth input in [dossier issue 5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). In particular there is a positive nondecreasing v=f+o(1) in the integer tail with v(n²)=Av(n), A>1. Set t=log₂ A. Neither signed mean is proved here.

The ordinary cube mean has an exact leading phase:
```
(1/N) Σ_{n=n₀}^N E₃(n)
 = 9^t (log N)^t [G(log₂ log N)+o(1)],
G(s)=P(s+2α)−P(s+α)^2/P(s),  α=log₂ 3.
```
Here P is the continuous positive one-periodic profile of v, as constructed below. Either P is constant and the target equivalent holds, or the normalized signed mean has strictly positive limsup and strictly negative liminf. Consequently, *either* one-sided estimate of o((log N)^t) for the signed mean, holding for all large N, suffices after the square test. This is weaker than proving the cube mean tends to zero directly.

## The no-carry product removes jumps

For extremizers in [0,m) and [0,n), the mixed-radix product a+2m b is 3-AP-free: a low-digit second difference has absolute value <2m, so a zero integer second difference forces both digit second differences to vanish. It fits in [0,2mn). Partitioning that interval into two intervals of length mn gives
```
R(mn) ≥ R(m)R(n)/2.
```
For log m,log n≥2, their sum is at most their product. Since d≥0, this implies f(mn)≤f(m)+f(n)+log 2+B with one uniform constant.

On D={2^(-k) log n : n in the integer tail, k≥0} put W(2^(-k) log n)=A^(-k)v(n), as in the [previous Jensen-gap note](https://github.com/eliottcassidy2000/each-problem/commit/af9aecfe90cfe2a6c6b5c81b4957412e07337ab0). It is well-defined, nondecreasing and dyadically homogeneous on D. The set D is dense and closed under addition. For x,y∈D and all sufficiently large K, 2^Kx and 2^Ky are logs of integers in the tail. Apply the product inequality to those integers, replace f by v, divide by A^K and let K→∞. This yields W(x+y)≤W(x)+W(y) exactly.

Dyadic homogeneity and monotonicity bound W(h)≤C h^t on D. For x<y in D choose h∈D just above y−x. Then W(y)−W(x)≤W(x+h)−W(x)≤W(h)≤C h^t. Taking h down to y−x gives a Hölder modulus and hence a unique continuous extension, still subadditive and homogeneous. Thus P(s)=2^(-ts)W(2^s) is positive and continuous periodic, with a uniform Hölder modulus on the phase circle.

## The mean follows the terminal phase

Writing s_n=log₂ log n, dyadic homogeneity and the definition of P give v(n)=(log n)^t P(s_n) exactly. Since P is bounded and bounded away from zero, substituting f=v+o(1) in E₃ gives E₃(n)=9^t(log n)^t G(s_n)+o(1). For N exp(−√log N)≤n≤N, one has (log n)/(log N)=1+O((log N)^(-1/2)) and the corresponding phases differ uniformly by O((log N)^(-1/2)). This range supplies 1−o(1) of the natural mean, and the discarded range is o((log N)^t) by the global O((log n)^t) bound. This proves the claimed phase formula.

The sign of G is the sign of Δ²_α log P(s)=log P(s+2α)−2 log P(s+α)+log P(s). This continuous second difference integrates to zero. If identically zero, the first difference is invariant under irrational rotation and hence constant, and its integral makes it zero. Irrational invariance then makes P constant. Otherwise G takes both signs on open intervals. Every phase is a limit of log₂ log N mod 1 (choose N nearest exp(2^(j+s))). Thus the extrema of G are exactly the normalized limsup and liminf, with the factor 9^t if that factor is left in the normalization. If P is constant, v=C(log n)^t and f=v+o(1) gives the target equivalent.

For a second useful normalization, the phase-average of G is exactly −∫[P(s+α)−P(s)]²/P(s) ds. It is strictly negative in the oscillatory case even though the natural signed means have both signs. Natural averaging retains a terminal phase, rather than averaging around the phase circle.

Archive parallels: [two-block endpoint residual](https://github.com/eliottcassidy2000/math/commit/3a1bd8bbbc7ee06dcf32259d100ee00eda2049fe), [discrete shear boundary ledger](https://github.com/eliottcassidy2000/math/blob/0de1615015decdc5f46f7997b9b376a1173bc35e/05-knowledge/reference/COLLATZ-SCAFFOLDING-2026-09-21-SOURCE.md), [fixed versus varying Pollock moments](https://github.com/eliottcassidy2000/math/commit/da2fd2de1bb647b92039846503fc18ab00e44b70).
