# Odd-depth first visits: marked duration is asymptotically negative binomial on the whole lattice

Fix an odd positive target y. At odd depth n let eta_(n,y;t) put reciprocal weight 1/x on the terminal mark of each odd start x whose first visit to y occurs at odd depth n and shortcut time t. This refines [Plasma's odd-clock columns](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/odd_first_visits.tex#L96-L154), conditional on its reciprocal first-visit recurrence. Write Q_n for the law on integers of a sum of n independent geometric(1/2) variables supported on {1,2,...}, with Q_0 at zero. Then
```
sum_t sup_(J interval) |eta_(n,y;t)(J) − Q_n(t) kappa mu_y(J)| -> 0.
```
This is total variation on the duration coordinate combined with interval norm on the mark coordinate. It is not total variation on the mark itself, since the actual measures there are atomic. Unlike moment convergence, this conclusion does not require a finite suffix-time moment.

## Exact kernel, then removal of shifts

Use B_G(a,i) for the signed reciprocal defect at shortcut length a and odd count i in the notation of [Plasma's reciprocal recurrence](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/first_arrivals_uniform.tex#L1143-L1310). For any mark interval write B_(a,i)(J)=B_(1_J)(a,i). The sum of their interval norms is finite, and their sum is kappa mu_y(J). Allowing all starting integers inserts the exact initial-halving factor sum_{r>=0}(z/2)^r: every odd x has starts 2^r x, which add r to shortcut time and scale the reciprocal weight by 2^(-r). Thus multiply the shortcut recurrence's time generating function by (1−z/2). For h>=0,
```
(1−z/2) sum_{l>=0} p_l(h) z^l = (z/(2−z))^h .
```
The right side is the generating function of Q_h. Therefore the exact coefficient identity is
```
eta_(n,y;t)(J) = sum_(a,i<=n) B_(a,i)(J) Q_(n−i)(t−a),
```
where the notation means a>=0 and 0<=i<=n. This manipulation can be made coefficientwise, or by absolute convergence for |z|<1.

Take a finite bank of defect shifts first. For each fixed (a,i), the L1 norm on t of Q_(n−i)(t−a)−Q_n(t) tends to zero. In fact if i<=n/2, unimodality gives ||Q_m(.−1)−Q_m||_1=2 max Q_m=O((1+m)^(-1/2)); the maximum bound follows from its explicit binomial probabilities. Couple Q_n=Q_(n−i)*Q_i and telescope translations, giving an upper bound C (|a−2i|+sqrt(2i))/sqrt(n). The full error on the lattice is bounded by the sum of interval norms of B_(a,i) times these translation errors, capped by 2, and by the omitted norms when i>n. Dominated convergence proves the claimed strong mixed norm. It also makes explicit why a very late defect can spoil a moment without spoiling this approximation.

## Sharp modulus transition

For a fixed target of positive basin density, normalize by the actual reciprocal mass F_n(y). The theorem remains valid after projecting the duration onto any chosen modulus m_n, with the mark norm unchanged and mu_y normalized by d(y). Relative to uniform on that modulus, the duration's total variation distance has these limits:
* If m_n/sqrt(2n)->0, the distance tends to zero, jointly in the mixed mark norm. To bound the pure Q_n discrepancy, partition the line into consecutive m_n-blocks, replace each by its per-slot average, and use that its range is bounded by its variation. The total L1 error is O(m_n max Q_n)=O(m_n/sqrt(n)).
* If m_n/sqrt(2n)->lambda in (0,infinity), center residues by 2n and divide by m_n, viewing them on the unit circle. The limiting wrapped-normal density is f_lambda(u)=lambda sum_(k in Z) phi(lambda(u+k)), with phi the standard normal density. The distance tends to (1/2) integral_0^1 |f_lambda−1|, strictly positive (its first nonconstant Fourier coefficient is exp(−2pi²/lambda²)). The local normal theorem for Q_n follows from Stirling's formula for binomial coefficients; on any compact scaled interval the error summed across lattice sites tends to zero, and the omitted tails are small by Chebyshev. Periodization cannot enlarge the L1 error. Periodizing the sampled Gaussian gives a Riemann sum for the displayed density, uniformly on the unit circle when lambda stays away from zero and infinity, by Gaussian tails.
* If m_n/sqrt(2n)->infinity, the distance tends to one: a band of O(sqrt(n)) residues captures arbitrarily close to all the mass but has vanishing uniform mass.

For joint weak tests the limiting terminal mark is independent of the centered Gaussian (and its wrapped version). None of these statements proves eventual visits, or their clock moments for physical sharp cutoffs.

Archive parallels: [Pascal boundary price mixtures](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9) distinguish a binary recurrence kernel from how its boundary is fed; [Pillai shell clock](https://github.com/eliottcassidy2000/math/commit/6e133307857a88dc335528ee3c6159d9fe6a37d2) keeps arithmetical phase separate from a coarse time label; [marked height compactification](https://github.com/eliottcassidy2000/math/commit/3e797b779d16eb40e80ad01ccb222ab109137e1e) preserves positive-start information before taking a boundary limit. The [height-weighted local grammar](https://github.com/eliottcassidy2000/each-problem/commit/ad9dff225b6dd0ebae1630560fec6938608ae9ed) is a useful peer contrast: height can bias a residue law; here only reciprocal fixed-depth weighting gives the exact geometric kernel, not a physical uniform cutoff.
