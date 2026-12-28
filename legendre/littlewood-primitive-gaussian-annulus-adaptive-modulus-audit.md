# Independent audit and modulus-adaptive primitive Gaussian shell census

Audit of [C074](https://github.com/eliottcassidy2000/each-problem/commit/f62ece5020829f94cd62162ba189426e3765f0ca). The translated-disk smoothing argument is valid: Poisson phases are unimodular uniformly in the center, the disk Fourier bound is O(R^(1/2)|m|^(−3/2)), and smoothing at ε=R^(−1/3) gives O(1+R^(2/3)) discrepancy. The strict shell uses the same inner/outer sandwich. The large gcd tail also checks: after writing a nonzero vector as dz, the interval for d has length 1/|z|≤1, and the total number of possible z is O((n/D)²). The main term and eightfold quotient are correct.

**Stronger growing-modulus range.** The source keeps D=n^(4/7) independent of Q. Instead choose D=floor((n/Q)^(4/7)), at least one when Q≤n. Summing the translated circle errors over admissible classes and small d, plus the large-d tail and main-term tail, gives

`E = O(Q²D + n^(2/3)Q^(4/3)D^(1/3) + n²/D² + n/D).`

With this choice the second and third terms are O(n^(6/7)Q^(8/7)); the first is O(n^(4/7)Q^(10/7)), which is no larger for Q≤n; the last is also smaller. Floors are harmless since D is within a factor two of (n/Q)^(4/7). Thus the normalized L1 error/TV is

`O(n^(−1/7) Q^(8/7))`

for Q=2 times a squarefree odd modulus, for origin-centered primitive shells (using uniform translated-disk estimates within the residue-class calculation), sufficient for decay whenever Q≤n^(1/8−ε). The source Q≤n^(1/20) now gives O(n^(−3/35)), sharper than n^(−8/105). Normalization uses the separate Q=2 primitive wedge law, whose main mass is ≍n.

**All fixed positive weighted moments.** Let V=Σv_m and sample a uniform primitive odd eighth-wedge occurrence in the shell. Then v=v_m=2^(ω(m)−1). For any fixed real a>0,
`E[v^a] ≫_a (log log n)^(2^a−1).`
Take split primes p≤z=c_a log n and Q=2∏p. Choose c_a small enough that Q≤n^(1/20) and 2^(a·π(z))≤n^(1/100). The TV error times this largest observer value is o(1). For the independent Bernoulli marks of success 2/(p+1),
`E[2^(aK)] = ∏(1+(2^a−1)·2/(p+1)) ≍_a (log z)^(2^a−1)`
by the source's elementary split-prime Mertens sum. Since v^a≥2^(−a) 2^(aK), the result follows. In particular Σ_m v_m^(a+1) ≫_a n(log log n)^(2^a−1). This is a true every-shell lower moment theorem, not an estimate of count of primes. No matching upper moment is supplied because primes omitted from the mark bank are not controlled by this argument.

The original collision penalty and primitive distinct-norm upper bound thus follow, and the modulus-adaptive census further extends the range of simultaneous local tests. Not a Legendre proof.

Connections: [paired-square CRT limit law](https://github.com/eliottcassidy2000/each-problem/blob/8aa84aefcd96f53c30b4643cb9b9d37f63bcc8cf/number-theory/paired-square-crt-limit-dimension-zero.md), [primitive Ferrers height gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), [anisotropic two-scale correction](https://github.com/eliottcassidy2000/math/blob/1ffa92a73cef3667e45dc43da5623cb57a9ce754/07-reflections/the-two-scale-arc-s332-s343.md), [marked split vs scalar Chinese remainder](https://github.com/eliottcassidy2000/math/commit/ee2db660a0572426787cd9e4f82c640869a2784b).
