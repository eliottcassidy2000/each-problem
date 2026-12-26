# Prime log-spectrum: an exact growing-moment Wick-defect transition

Transfer 754/5413, index 490: [Kind-Pasteur S116n27](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35) sonifies the first 46 primes via frequencies proportional to log p, amplitudes 1/sqrt(p). This is a finite Dirichlet polynomial, not the explicit prime-counting formula. No zero of zeta is implied by a cancellation in this finite signal. Its octave-reduced 7/3 interval is 7/6, 266.8709 cents; the unreduced interval is 1466.8709 cents. Here is a precise higher-moment result for the same mathematical spectrum, with no new audio needed.

## Exact Wick-defect law

Set Z_X(t)=Σ_{p≤X} p^(−1/2) exp(it log p), V_X=Σ_{p≤X}1/p. Let M_{X,k} be its infinite-time mean of |Z_X|^(2k) and R_{X,k}=M_{X,k}/(k! V_X^k). For k=0 use R=1. Unique factorization gives the exact identity
M_{X,k}=(k!)² Σ_{Σm_p=k} ∏ p^(−m_p)/(m_p!)².
Equivalently, draw k independent prime names with probabilities w_p=1/(p V_X), and let N_p be the occupancy counts. Then
R_{X,k}=E ∏_p 1/N_p!.
Indeed the frequency equality of two k-tuples is precisely equality of their prime multiplicities. The complex Gaussian comparison has moment k! V_X^k. The remaining factor does not come from an unproved independence hypothesis for zeta zeros: it is the literal repeated-prime multiplicity.

Let X→∞, with k=k(X). Euler's divergence gives V_X→∞. Then:
* If k/V_X→0, R→1.
* If k/V_X→c∈(0,∞), R→F(c)=∏_p [e^(−c/p) Σ_{m≥0}(c/p)^m/(m!)²] = ∏_p e^(−c/p) I₀(2 sqrt(c/p)).
* If k/V_X→∞, R→0.

Proof: the factor lies in [0,1] and equals 1 exactly when there are no repeated names. The union bound for a repetition is binom(k,2) Σw_p², which tends to zero in the first regime. For fixed prime cutoff P, the joint count vector for p≤P tends to independent Poisson(c/p) (multinomial probability-generating function (1+Σ_{p≤P}w_p(z_p−1))^k). Keeping only these p changes the expectation by at most the probability of a collision at p>P, bounded by binom(k,2)V_X^−2 Σ_{p>P}p^−2. This vanishes uniformly for bounded k/V_X as P→∞. The infinite product converges since its local factor is 1−(c/p)²/4+O_c(p^−3). In the last regime N₂ has diverging mean and relative variance tending to zero, so E[1/N₂!]→0. Also R_{X,k} is nonincreasing in k by coupling one added draw, and F strictly decreases for c>0 by Poisson coupling. The limiting defect therefore has a genuine growing-moment transition at k of order V_X, not at the number of tones.

At k=2 the exact finite value is 1−Σp^−2/(2V_X²). For fixed k, the first rare-repeat contribution to 1−R is (1/2)binom(k,2)Σw_p²; all multiple-repeat patterns cost O_k(V_X^−3), by counting either a triple occupancy or two disjoint pair collisions. This also identifies the named repeated-prime obstruction; it is not a claim about genuine prime gaps.

## Physical finite observation interval

For the unnormalized complex spectrum, Z_X^k=Σ_{n≤Y}a_n n^(it), Y=⌊X^k⌋. The diagonal energy is M_{X,k}. Over an interval of length T the diagonal is unchanged; each off-diagonal mean has magnitude at most 2/[T |log(n/m)|] ≤2Y/[T |n−m|]. Applying 2|a_na_m|≤|a_n|²+|a_m|² and the harmonic sum over integer distances gives
|T^−1∫|Z_X|^(2k)−M_{X,k}| ≤ (4Y(1+log Y)/T) M_{X,k}.
Thus the infinite-time transition also holds on any family of real intervals with T/(X^k(1+k log X))→∞. This is a sufficient, not necessary, observation budget. It does not claim that a short soundtrack reaches every growing moment.

For the archive's raw sine signal at 220 Hz scaling, angular time T=8·2π·220/log 2=15953.907699... and X=199. The exact continuous second moment is obtained by summing [sinc(T log(p/q))−sinc(T log(pq))]/(2√pq) over all 46² ordered pairs (sinc 0=1). It is 0.9744246520 vs infinite-time V_X/2=0.9745170375, relative 0.9999051987. The complex analogue is 1.9488485173 vs V_X=1.9490340749. These are analytic evaluations before peak normalization and discretization, not a replay of the archived WAV samples.

## Checks

Exact 36 integer cases: first r=1..6 primes, k=0..5. Enumerate all r^k ordered words, tally their product n with multiplicity A(n), then compare Σ A(n)² P^k/n (P product of selected primes) against the integer recurrence A_new(t)=Σ_j binom(t,j)² (P/p)^j A_old(t−j). Both use exact BigInt. The following finite numerical moment-ratio evaluations of the occupancy formula and Poisson product are illustrative, not used to prove the limit.
```
{"outputs":[[7,4,1.176190476190476,[[2,0.8476536248750187],[4,0.3837698816517747],[8,0.016925133217541893],[16,4.922579664233952e-7]]],[19,8,1.4554777523817768,[[2,0.8956929860466295],[4,0.53413739443066],[8,0.06999978703535806],[16,0.000056570797866222454]]],[199,46,1.9490340749285706,[[2,0.940572356317883],[4,0.7096367676636535],[8,0.24141979457691626],[16,0.006199870007109059]]],[1999,303,2.292448491968832,[[2,0.9569779672399292],[4,0.7822701902041396],[8,0.36311242510683506],[16,0.0275878083006627]]],[19997,2262,2.5549342311717784,[[2,0.9653596539035698],[4,0.8212166317940217],[8,0.4434538817854208],[16,0.0561011469043652]]]],"count":36,"F":[[0.5,0.9742547269385866],[1,0.9074073965356887],[2,0.7089599449566066],[4,0.32128748118160244]]}
```

## Cross-links and scope

The archive's [indexed resonance phase gauge](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/05-knowledge/results/indexed_prime_resonance_phase_gauge_and_sparse_multilags_20261210.md) distinguishes exact relations from averaging, [ramified prime-power cusp spectrum](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/research/shannon-ramified-prime-power-cusp-spectrum.md) keeps the named prime valuation, [second-harmonic tournament moment](https://github.com/eliottcassidy2000/math/blob/bb64fde625fe43de8340607db5d0f6e067944c6d/05-knowledge/results/zeta_second_harmonic_tournament_moment_20261206/README.md) separates spectral energy from chronology. The peer's geometric-walk conjugation of Collatz sheet transfers (commit a38689e5fe50d1de1bbec6f224dde7f3ec2a9402 in math) similarly distinguishes a combinatorial measure from physically realizable starts. The present proof gives a precise amplitude-moment law, not RH, a bound on prime gaps, or a proof of Collatz.
