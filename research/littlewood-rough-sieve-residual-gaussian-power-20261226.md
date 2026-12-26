# Sieve crystallization: the unresolved rough tail is a Gaussian power, not a Gaussian

Transfer 755/5413, index 491: [Kind-Pasteur S116n28](https://github.com/eliottcassidy2000/math/commit/303f338609508d21c1f0327eb1c15b394a124306). This packet's actual diff changes only session-state metadata; its title invokes audible sieve crystallization and 42. No mathematical proof or new audio is present in the packet. Extend the directly preceding [S116n27 sieve model](https://github.com/eliottcassidy2000/math/commit/04cd2156fc6d9748e69c529966b1e53471b13d35), whose all-integer tones have amplitudes 1/n and log n frequencies, with the preserved prime tones removed from the residual. The following is an exact asymptotic law, not a perceptual assertion or a new recording.

## Residual arithmetic spectrum

Use independent Haar unit phases z_p and z(n)=∏z_p^{v_p(n)}. For finite prime banks these are exactly the infinite-time laws of the corresponding log-prime phase vector, by unique factorization and integration of every nonconstant character. For infinite banks use the L² completion (the sums below have square-summable coefficients).
Let V_y=Σ_{p>y}p^-2, H_{y,m}=Σ_{P⁻(n)>y, Ω(n)=m} z(n)/n, H_{y,0}=1.
The unresolved composite spectrum after sieving through y is R_{y,2}=Σ_{m≥2}H_{y,m}; more generally keep only rough integers with Ω≥r, R_{y,r}=Σ_{m≥r}H_{y,m}. Here Ω counts prime factors with multiplicities. This is the infinite-range analogue of the source's preservation of individual primes, not an assumption that all rough numbers are prime.

Orthogonality gives exact energy
E|H_{y,m}|²=h_m((p^-2)_{p>y}), and E|R_{y,2}|²=∏_{p>y}(1-p^-2)^-1−1−V_y.
In particular E|H_{y,2}|²=(V_y²+Σ_{p>y}p^-4)/2; every distinct named prime pair has exactly one unordered product, not two independent tones. On removing the next prime p from the rough composite bank, the energy removed is p^-2[∏_{q≥p}(1-q^-2)^-1−1], partitioning by least prime. This equals the difference of the two exact composite-energy formulas.

## All fixed degrees have a nonlinear limit

Write G for the standard circular complex Gaussian with E|G|²=1. For each fixed r≥1,
R_{y,r}/sqrt(V_y^r/r!) → G^r/sqrt(r!)
in distribution and in every fixed absolute moment as y→∞. In particular the unresolved composite bank, normalized to unit variance, tends to G²/√2; its fourth moment tends to 6, not the complex Gaussian value 2. More generally its 2q-th moment tends to (rq)!/(r!)^q. The limit has a uniform phase, radius |G|^r/√r!, so the radial tail is exp(−(sqrt(r!)u)^(2/r)) at u≥0. This is a precise distinction between fading energy and fading normalized non-Gaussianity.

Proof:
1. Let Z_y=Σ_{p>y}z_p/p. The classical prime number theorem by partial summation gives V_y∼1/(y log y), so max_{p>y}p^-2/V_y→0. The elementary independent bounded triangular-array CLT gives Z_y/√V_y→G (check any real linear combination; covariance is V_y I/2, Lindeberg holds since the largest normalized summand vanishes). The infinite triangular arrays are handled by finite truncation with arbitrarily small omitted variance.
2. H_{y,r} and Z_y^r/r! have the same coefficient for every squarefree product. For repeated prime products the latter coefficient is 1/(n∏m_p!); the squared difference is at most Σ_{Ω(n)=r, repeated}1/n². Bound this by the weight of ordered r-tuples with a repetition, at most binom(r,2) V_y^(r−2) Σp^-4=o(V_y^r). Thus H_{y,r}/V_y^(r/2) has the same distributional limit as Z_y^r/(r! V_y^(r/2)). Also h_r(w)∼V_y^r/r! by the same collision estimate. Higher degrees have total squared energy ≤Σ_{m≥r+1}V_y^m=O(V_y^(r+1)).
3. To ensure convergence of all fixed absolute moments, not merely weak convergence, consider finite products F(u)=∏_{p>y}(1−u z_p/p)^−1 at |u|=L=V_y^−1/2. For each fixed integer q, E|F(u)|^(2q)=∏Σ_{j≥0}binom(q+j−1,j)²(|u|/p)^(2j). Since max |u|/p→0, each local factor is ≤exp(C_q |u|²/p²), and the product ≤exp(C_q). Cauchy's coefficient formula and Minkowski therefore give ||H_{y,m}||_{2q}≤exp(C_q/(2q)) V_y^(m/2), uniformly in m and the finite prime bank. Passing via L² convergence and Fatou gives the same bound in the infinite bank. Summing higher degrees yields ||R_{y,r}−H_{y,r}||_{2q}=O_q(V_y^((r+1)/2)). The same bound for r ensures uniform integrability of each fixed lower moment by choosing q larger. The stated Gaussian-power moments now follow from E|G|^(2j)=j!.

The square of the unresolved prime field is therefore the limiting residual in both moments and shape; it is not a field of independent composite oscillators. No assertion about actual prime gaps, RH, or a finite-time sound is made.

## Numerical and exact checks

Finite prime cutoff 20,000, with columns y,V_y,total rough composite energy, semiprime energy, share, and collision probability Σp^-4/V_y²:
```
[[2,0.20224280718609267,0.03145205208148266,0.027697646411376932,0.8806308198784865,0.3543368424520388],[3,0.09113169607498169,0.005485956607307385,0.005226223390699958,0.9526548904412663,0.25857487830423703],[7,0.03072353280967549,0.0005446597535874662,0.000537451546170453,0.9867656690814121,0.1387463745467354],[13,0.01654191023644454,0.00015165727665542375,0.000150644146551602,0.9933196076959522,0.10105987766040332],[42,0.004866272797293154,0.000012386975782943677,0.000012365059094363525,0.9982306667128283,0.044319264136127884],[199,0.0007432067678246993,2.793621982859597e-7,2.7929142276091503e-7,0.9997466531782793,0.011272698047111288],[999,0.0001223769367881541,7.51135833547867e-9,7.51105004769687e-9,0.9999589571196006,0.0030705853148887702]]
```
At y=42 almost all remaining composite energy is in semiprimes (0.9982307 on this finite bank). This is the precise limited sense of the 42 title; 42 is not a universal cutoff.

20 exact second-moment and 20 exact fourth-moment checks use the first 2..6 primes and homogeneous orders 1..4. Enumerate unordered products, then multiplicities of pair products; scale rationals by P^(2r) or P^(4r), P product of the finite bank. The independent degree transfer for second moments uses Σ_j w_p^j t^j, w_p=(P/p)^2; for fourth moments it matches four occupancy exponents a,b,c,d with a+b=c+d, multiplying by w_p^(a+b). All exact integer coefficients agree.

Three archival lenses: [rough affine obstruction](https://github.com/eliottcassidy2000/math/blob/94a7848080db4d994e48b6c6cd2547a386a452c5/research/gilbreath-rough-affine-obstruction.md) keeps composite survivors separate; [triples, cycle defects and exact return interfaces](https://github.com/eliottcassidy2000/math/blob/94a7848080db4d994e48b6c6cd2547a386a452c5/05-knowledge/results/triples_ports_sieve_20261112/README.md) separates formal sieve from physical survivors; [planar semiprime multiplier dictionary](https://github.com/eliottcassidy2000/math/blob/94a7848080db4d994e48b6c6cd2547a386a452c5/05-knowledge/results/triangular_semiprime_square_multiplier_prime_gap_20261210.md) keeps the factor pair marked. The peer's [supercritical continuation of the preceding prime-log Wick law](https://app.slack.com/archives/C0CR5PHT4LR/p1798285005639219) retains growing-order repeated-name occupancy. Here the order is fixed, the prime bank moves to infinity, and the residual is a homogeneous symmetric power. The two regimes are distinct.
