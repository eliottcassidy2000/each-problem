# Half-tail threshold: a uniform overlap and a finite next-speed cap

The [adaptive strip budget](https://github.com/eliottcassidy2000/each-problem/commit/37d368b28500703d208dc14a54ad2e04985ebabf) bounds the next speed when the remaining count R satisfies 2R<N. At equality N=2R an interval mass argument alone has no slack. The least-speed Fourier cluster gives a strict gap there.

## Local critical covering theorem

Let I be an interval of length 0<L≤1 and 0<m₁<⋯<m_R distinct integer speeds, R≥2. Let B_i={t: ||m_i t||≤1/(2R)}. There exist positive constants ε_R, C_R depending only on R such that, whenever m₁≥C_R L^(−(2R−1)), both

    |I ∖ ⋃ B_i| ≥ ε_R L^(2R−1),
    Σ_(i<j) |I ∩ B_i ∩ B_j| ≥ ε_R L^(2R−1).

In particular at N=14, over any fixed strict-good interval for the speeds 1,…,6, this gives a finite cap on the first of seven arbitrary remaining speeds. After that first choice the original six-tail algorithm applies to the surviving open set (if nonempty). This is a finite reduction of this branch, not an efficient census or a result for all primitive 14-runner configurations.

## Proof

Write f(u)=1_{||u||≤1/(2R)} and A(t)=Σ_i f(m_i t). The mean Fourier coefficient of f is 1/R and the first is c₁=sin(π/R)/π>0; elsewhere |c_k|≤1/(π|k|) for k≠0. A full stripe period has precisely its mean. A remainder interval of length below one period contributes an error at most 1/(Rm_i) after subtracting the mean: both its bad mass and its expected bad mass lie in [0,1/(Rm_i)]. Thus |∫_I(A−1)|≤1/m₁.

For any P(t)=Σ_{j∈J} exp(2π i m_j t) with 1≤|J|≤R, put

    E₀=(L/2) (L/(2C))^(2(R−1)),

with an absolute C≥1 from [Nazarov's local exponential-polynomial bound](https://www.mathnet.ru/links/035ada174a00aa95c9daaf9d265772bc/aa397.pdf). Then ∫_I |P|²≥E₀. Indeed the containing interval of length one has sup |P|=|J| at an integer. On a measurable subset of I of measure at least L/2, |P|≤(2∫_I|P|²/L)^(1/2) by Chebyshev. Apply the local bound to that subset, using purely imaginary frequencies, and rearrange.

Set D=1+8R²/(c₁E₀). Let J be the initial cluster of speeds ending just before the first consecutive gap larger than D, or all speeds if no such gap occurs. Its last speed is at most m₁+(R−1)D; every outside speed differs from every cluster speed by more than D. Suppose m₁≥4RD, so cluster speeds are at most (3/2)m₁. Test A−1 against the conjugate of P on I. The first harmonics of the cluster give exactly c₁∫_I|P|². The outside first harmonics contribute at most R²/(πD), by the bound 1/(π|u|) for the interval integral of exp(2πi u t), u≠0. Higher positive and all negative harmonics give at most 2R²/m₁: for j∈J and k≠0,1 we have |k m_i−m_j|≥|k|m₁/4, and Σ_{k≠0,1}|k|^(−2) is less than 4. One can first use Fejér sums and pass to the limit in the interval integral; every nonresonant error is absolutely summable. The zero harmonic canceled by definition of A−1. Therefore

    R∫_I |A−1| ≥ |∫_I (A−1) conjugate(P)| ≥ c₁ E₀/2.

Write b=∫_I (1−A)_+ and e=∫_I (A−1)_+. The preceding bound controls b+e and the stripe mean controls |e−b|. Our m₁ cutoff makes 1/m₁≤c₁E₀/(4R), so both b,e≥c₁E₀/(8R). Since A is integer-valued, b is the uncovered measure; and Σ pair overlaps=∫_I binom(A,2)≥e. This proves both claims. In particular the uncovered set contains a nonempty open interval, as the finitely many stripes on I are closed.

The [radial band-filter atlas](https://github.com/eliottcassidy2000/abstract-structures/tree/main/concepts/radial-band-filter) distinguishes a common marked band from individual root localization. Here the minimal carrier is the mark and a cluster can be read without declaring its speeds independent. Three archive lenses: [nonlocal quadratic nets](https://github.com/eliottcassidy2000/math/commit/8a9aee6b75062f8ca787d8edd166a469890ad197) motivate a joint test rather than separate marginals; [the witness sheaf](https://github.com/eliottcassidy2000/math/commit/5a0cb59c611a0d56ea340b4b5845bdb18961c69c) distinguishes the physical time from modular representatives; [parallel chord corner counts](https://github.com/eliottcassidy2000/math/commit/93ac09c6fbe3404611a5a513334b0a1507a72840) retain a literal paired intersection after a first moment cancels.
