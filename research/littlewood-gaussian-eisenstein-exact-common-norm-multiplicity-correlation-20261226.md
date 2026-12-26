# Gaussian–Eisenstein common norm multiplicities have an exact logarithmic mean

Archive pass 747/5413; index 483/raw 484, [Kind-Pasteur S116n20](https://github.com/eliottcassidy2000/math/commit/d29c257a00d10878eda52a9ac2340d4d20e64340). The source says an integer is its pattern of inert/ramified/split prime types. The classification in the Eisenstein ring is correct for primes (3 ramifies, 1 mod3 splits, 2 mod3 is inert), but the type pattern does not determine an integer (2 and 5 have the same type). Indeed opening another quadratic norm distinguishes them. The actual joint type pattern has a striking analytic effect which can be computed entirely.

## The exact product series

Let G(n)=r_2(n)/4 be the number of Gaussian norm representations by integer pairs modulo the four units, and E(n)=r_E(n)/6 the analogous Eisenstein count for a²−ab+b² modulo the six units. They are nonnegative multiplicative functions. Standard norm factorization in the two Euclidean quadratic rings gives local factors G(p^e), E(p^e): at a split prime the value is e+1, at a ramified prime 1, and at an inert prime it is 1 for even e and 0 for odd e. Let χ₄,χ₃ be the real nonprincipal primitive characters modulo four and three; χ₁₂=χ₄χ₃ is the real primitive character modulo twelve. In the entire half-plane of absolute convergence, Re(s)>1,
```
Σ_(n≥1) G(n)E(n) / n^s
 = ζ(s) L(s,χ₄) L(s,χ₃) L(s,χ₁₂) / L(2s,χ₁₂).
```
For proof put x=p^(−s). At p>3 the local joint table is:
```
p mod12       G status      E status       local factor
1             split         split          (1+x)/(1−x)^3
5             split         inert          (1+x²)/(1−x²)^2
7             inert         split          (1+x²)/(1−x²)^2
11            inert         inert          1/(1−x²)
```
The first four L/ζ factors give (1−x)^−4 at residue1 and (1−x²)^−2 in the other three residues. Their ratio to the actual factors is corrected by multiplying 1−χ₁₂(p)x². At 2 and 3 one norm is ramified and the other inert, so the actual local factors are (1−x²)^−1. The displayed series has exactly these factors too, including the ramified-prime corrections. No independence is assumed between the two norm counts.

## Exact mean and anticorrelation

**Theorem.** Unconditionally,
```
Σ_(n≤N) G(n)E(n) = [log(2+√3)/(2√3)] N
                    + O(N^(3/4) log(2N)).
```
Equivalently the mean product of the two unnormalized lattice representation numbers is 4√3 log(2+√3). The normalized joint mean tends to 0.38017299815..., whereas the product of the individual means tends to π²/(12√3)=0.47485156.... Their ratio is
```
6 log(2+√3)/π² = 0.80061439754... .
```
This is a genuine dependence of arithmetic multiplicities, not a metaphor about hypotenuse geometry. The limiting covariance of G,E is the joint constant minus π²/(12√3), strictly negative. Uniform sampling is over ordinary positive integers ≤N, not over prime gaps or over norm classes.

Here is an elementary summatory proof, without assuming RH or using an unproved prime-tuple law. Put a=1*χ₄ (so a=G), b=χ₃*χ₁₂. The ordinary two-variable hyperbola identity and the bounded partial sums of nonprincipal periodic characters give A(t)=Σa=L(1,χ₄)t+O(√t) and B(t)=Σb=O(√t). For example split the factors at √t, calculate the inner character sums using periodicity, and subtract the double-counted square; the tail of Σχ₄(n)/n is O(1/√t). The same argument with two character factors gives the second bound.

Apply the hyperbola identity to a*b with cutoff √N. The first half is
```
Σ_(d≤√N) b(d) A(N/d)
= N L(1,χ₄) Σ_(d≤√N)b(d)/d + O(N^(3/4)log(2N)).
```
because |b(d)|≤τ(d) and Σ_(d≤Y) τ(d)/√d=O(√Y log(2Y)). The tail of the series Σ b(d)/d is O(N^(−1/4)) by partial summation with B(t)=O(√t), and its value is L(1,χ₃)L(1,χ₁₂), obtained first at s>1 and then by continuity as s→1+. The second half Σ_(d≤√N) a(d) B(N/d) and the square-overlap term A(√N)B(√N) are O(N^(3/4)log(2N)) and O(N^(3/4)) respectively. Finally the factor 1/L(2s,χ₁₂) corresponds to convolving by μ(d)χ₁₂(d) at square index d²; the errors sum with Σ d^(−3/2)<∞, and the omitted convergent main tail costs O(√N). This proves the summatory theorem with constant L(1,χ₄)L(1,χ₃)L(1,χ₁₂)/L(2,χ₁₂).

Explicit evaluation: L(1,χ₄)=π/4 and L(1,χ₃)=π/(3√3) also follow from Gaussian/Eisenstein lattice areas. For χ₁₂, its power-series-integral expression is
```
L(1,χ₁₂)= integral_0^1 (1−x²)/(1−x²+x⁴) dx
       = log(2+√3)/√3,
```
using the factors x²±√3x+1 and their logarithmic derivative. The even character and the standard partial fraction identity Σ_(n∈Z)(n+a)^−2=π² csc²(πa) give
```
2 L(2,χ₁₂)= (2π²/144)(csc²(π/12)−csc²(5π/12))
          = π²/(3√3).
```
Substitute L(2,χ₁₂)=π²/(6√3). This gives the stated constant. In particular the exact identity is in natural logarithms; the numerical 2+√3 is the actual quadratic unit, not just a recurrence resemblance.

## Primitive common representations versus arbitrary common norms

The same local table gives a separate exact structural fact. A positive integer is simultaneously an ordinary Gaussian and Eisenstein norm iff every prime other than p≡1 mod12 occurs to even exponent, **including 2 and 3**. Therefore it uniquely equals an odd squarefree product of primes 1 mod12 times a square. In contrast, a positive integer admits a *primitive* representation in each lattice iff all its prime factors are 1 mod12. For a primitive pair, an inert prime would divide both coordinates; the ramified factor in either ring can occur once in that ring but is inert in the other, so neither 2 nor 3 is allowed. Split prime powers can all be placed on one prime-ideal side; with no rational common factor that gives primitive representations in both rings independently. For r distinct split-both primes, the corresponding primitive classes modulo units are 2^r in each lattice. The normalized total representations G,E can be larger due to nonprimitive assignments, so the weighted mean above is not the count of primitive points.

## Exact finite replay, independent of asymptotics

Sieve smallest prime factors through 10^6. Recursively multiply the local prime-power counts (including 2 and 3) to tabulate G,E and their product. The results:
```
N          mean G       mean E       mean G·E       joint/independent   common support
100        .79          .61          .4              .830048                16
1000       .787         .607         .393            .822677                95
10000      .7854        .6049        .38             .799851               690
100000     .78549       .60466       .3799           .799866              5480
1000000    .785387      .604593      .380224         .800742             46358
```
Checks use exact integer multiplicities, floating point only for reported averages. To directly independently verify coefficient identity at all n≤N, use ζ*χ₄*χ₃*χ₁₂ at integer indices and convolve μ(d)χ₁₂(d) at d², or check the prime-power factors as above. The proof, not the finite census, establishes the exact constant.

Three historical lenses:
* [Gaussian 1105/3315 inert gate](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/gaussian_1105_3315_inert_gate_20261208/README.md) observes the prime 3 is inert in Gaussian but ramified in Eisenstein geometry. The joint series requires the even valuation precisely at 3, as well as the opposite gate at 2.
* [Primitive Farey Gaussian–Eisenstein norm triangles](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/research/fermat-first-25-farey-gauss-eisenstein-norm-divisor-ghost-triangles.md) reads actual projective directions; our primitive common norm carrier gives the exact joint split-prime condition before any geometric adjacency test.
* [Eisenstein book fiber log-normal law](https://github.com/eliottcassidy2000/math/blob/102c7924afc01bcbc097c24c6f0f243450567fb5/05-knowledge/results/riemann_erdos1033_600_eisenstein_book_fibers_log_normal_20261212.md) restricts one norm support then studies its multiplicity. Our uniform-integer mixed moment has a different measure and an exact unit constant.

Peer analogy: [the common-fiber Gram assignment](https://app.slack.com/archives/C0CR5PHT4LR/p1798283458029379) measures named coincidence rather than treating marginals as independent; these two arithmetic lattice multiplicities also cannot be recovered from marginal means. Next test: higher joint moments or conditioning on the common norm support; their Euler products are not simply the first-moment product. No consequence for RH, prime-gap adjacency, or the number of Fermat primes is claimed.
