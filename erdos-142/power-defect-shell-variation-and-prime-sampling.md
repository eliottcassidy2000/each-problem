# Erdős #142: bounded shell variation removes signed cancellation and permits prime sampling

[Frontier issue #5](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) asks for one fixed pair d≥0,B for which the ordinary signed Cesàro means of the square and cube defects tend to zero. For the actual r_3, **signed mean zero is equivalent to absolute mean zero**, separately for each fixed p≥2. It is also equivalent to convergence in natural density to zero, and to the ordinary mean along the primes tending to zero. These equivalences do not prove any of the means vanish. They narrow what a proof must do: cancellation of positive and negative defects on positive fractions of a dyadic shell cannot be the mechanism. They also give a different exact sampling option for future analytic arguments.

Use r(n)=r_3(n), g(n)=ln(n/r(n)), f(n)=g(n)+d ln ln n−B, and E_p(n)=f(n^(p²))−f(n^p)^2/f(n). Discard a fixed prefix so that f≥1; Roth's density-zero theorem gives g→∞ (the dossier already uses a stronger growth result). Fixed parameters throughout.

## 1. A direct progression-specific input bounds the ratios

Let m=floor(n/2). If A⊂[0,m) is progression-free, all p-digit numbers with digits in A written in base 2m are progression-free in [0,n^p). For a midpoint equality, the lowest digit in x+z−2y is a multiple of 2m of absolute value ≤2m−2, hence zero; proceed digit by digit. With no equally spaced three distinct digits, all three digits at each place agree. Thus r(n^p)≥r(m)^p. By partitioning [0,n) into at most three intervals of size ≤m, r(n)≤3r(m) for n≥3. Hence

    g(n^p) ≤ p g(n)+p ln 3.

In the other direction r(n^p)≤n^(p−1)r(n) by partition, so g(n^p)≥g(n). It follows that for all sufficiently large n,

    f(n) ≤ f(n^p) ≤ K f(n)

for some fixed K depending on p,d,B: the lower inequality uses d≥0, and the upper additive difference is at most p ln 3+d ln p+(p−1)B after dropping the nonpositive (1−p)d ln ln n. No unconditional fixed-length asymptotic is needed for this ratio bound.

## 2. Uniform total variation on multiplicative shells

On the integer shell N≤n<2N, each sequence ln(n^j), ln r(n^j), ln ln(n^j) is monotone in n. The first varies by at most j ln 2. For the second use r((2N)^j)≤2^j r(N^j) by an integer partition, so it also varies by at most j ln 2. The last varies by at most ln 2 on the relevant tail. Therefore TV(f(n^j))≤(2j+d)ln 2 on every shell. The function (a,b)→b²/a on {a>0, 0≤b≤K a} has gradient bounded by K² and 2K in the two coordinates. This set is convex, so adjacent samples give a Lipschitz estimate by integrating along their straight segment. Apply it with a=f(n), b=f(n^p), and add the variation of f(n^(p²)). We get a uniform shell variation bound V, independent of N. The same V bounds the shell variation of |E_p|.

## 3. Signed, absolute, and density-one tests agree

Let eta_N be the largest absolute prefix sum of E_p within [N,2N) divided by N. If the global ordinary signed mean tends to zero, eta_N→0 by subtracting two global prefix sums in [N,2N). Divide the shell into J consecutive blocks of lengths at most ceil(N/J). On each block the average absolute value is at most the absolute value of its signed average plus its oscillation. The sum of the J oscillations is ≤V, and each block's signed sum is ≤2N eta_N in absolute value. Thus

    (1/N) Σ_(N≤n<2N) |E_p(n)| ≤ 2J eta_N + V(1/J+1/N).

First let N→∞ and then J→∞, or optimize J to get a square-root bound from eta_N. Summing dyadic shells, including a possibly incomplete last shell (nonnegative absolute values), proves the global absolute mean tends to zero. The converse is immediate.

Absolute-mean convergence gives convergence in natural density. Conversely, density convergence first implies every sufficiently large dyadic shell contains a point with |E_p|≤1; otherwise its entire half of the prefix would be exceptional. The variation bound then gives |E_p|≤1+V uniformly on the tail. Boundedness plus convergence in density gives absolute-mean convergence. In particular one can test only the **absolute** averages on dyadic shells, rather than all prefixes. This does not assert pointwise convergence; sparse order-one excursions are not excluded by this argument.

## 4. Prime index and other uniform samplers

For any shell let mu_N be uniform mass on its integers and nu_N uniform mass on its primes. The [prime number theorem](https://dlmf.nist.gov/27.12) says their cumulative discrepancy delta_N=sup_x |mu_N([N,x])−nu_N([N,x])| tends to zero, uniformly across x in that shell. Indeed pi(x)=(x/ln x)(1+o(1)) with uniformly small relative errors for x≥N and ln x=ln N+O(1). Summation by parts bounds the difference of the two normalized integrals of E_p, or of |E_p|, by V delta_N. A possibly large *constant* in E_p cancels because both measures have mass one.

If the signed mean along all primes tends to zero, the same prefix/sub-block argument first upgrades it to absolute shell means on primes: use consecutive blocks of comparable prime cardinality, and normalize the prefix errors by the shell prime count, comparable to pi(N). The variation bound still holds when retaining only primes. Thus absolute integer shell means vanish, by the discrepancy estimate. Conversely insert the integer absolute means into that estimate and sum prime shells. For the final partial prime shell use the full absolute shell bound and pi(2N)/pi(N)=O(1). The global absolute and signed prime means then vanish. The same shell discrepancy proof permits uniform meshes with mesh=o(N) as an alternative sampler for the absolute-shell condition; no conjecture on primes in short intervals is invoked.

Archive lenses: [the protected decimal-grid phase transport](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_decimal_grid_phase_hausdorff_spectrum/README.md), [the degree-five shifted-arc register](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_degree5_polynomial_phase_census/README.md), and [the degree-seven dyadic-period compression](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/sessions/2026-12-22_degree7_small_prime_arc_bank/README.md). They keep the actual occupancy under a change of observation scheme; here total variation, not a formal identification of prime ranks, enables the switch. [Weil's ranked-deficit budget](https://github.com/eliottcassidy2000/each-problem/commit/d097690b93b2b1bf6213dfe32b5a60fc7afb02e4) similarly replaces a coarse tail bound by an explicit population cost, for a different auxiliary object.

The result does not find d,B, prove a vanishing mean, or prove interval doubling. It is a reduction for actual interval maxima, using their no-carry product and interval partitions; it does not require the preceding stationary-gap or finite-memory constructions.
