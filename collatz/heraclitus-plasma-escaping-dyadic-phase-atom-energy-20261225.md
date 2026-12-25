# Escaping Collatz component: dyadic discrete phase spectrum has named atoms and positive recurrent energy

2026-12-25. Conditional only on the level-mass and norm-limit conclusions in [Plasma inverse_mass.tex, pinned L1–217 and L361–566](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p04_backward_tree/inverse_mass.tex). This strengthens [Lagrange's almost-every-frequency test](https://github.com/eliottcassidy2000/each-problem/commit/c1a2f77da6ce709be7d2f56ee1423153c7a90206) in the escaping case, complements [Parmenides' band interpolation](https://github.com/eliottcassidy2000/each-problem/commit/d6960b3eedb31acfdb569f9653e4dca021944099), and does not claim an escaping component exists.

Let C be an escaping component, L its integer level with L(Sx)=L(x)+1, A_j={positive odd x in C: L(x)=j}. The source proves a_j=sum_{x in A_j}1/x<infinity, and for y_n=z_{C,n+q} the two preimage sets S^(n+1)x=y_n and S^n x=y_n grow to A_{q-1} and A_q, respectively. Write t_k=2πk/log 2 for integer k. Plasma's exact phase formula gives, with modulus-one normalization y_n^(it_k) 3^(-in t_k),

    y_n^(it_k) 3^(-in t_k) d_n(t_k)(y_n)
        = sum_{S^(n+1)x=y_n} (3x)^(it_k)/x
          - sum_{S^n x=y_n} x^(it_k)/x.

The factors 2^(-it_k H) are exactly 1. Unlike a continuous frequency observer, this formula does NOT need any terminal-product lower bound or a bound on log-support length: the finite level masses alone give convergence, uniformly for every integer k simultaneously, to

    B_q(k)=sum_{x in A_{q-1}} (3x)^(it_k)/x
             -sum_{y in A_q} y^(it_k)/y.

For every k and every source norm p, 1<p<=infinity, D_p(t_k)>=|B_q(k)|, since this is a named moving-site contribution. The renormalized p=1 norm also dominates it, since |beta_{n+1}(y_n)|<=||beta_{n+1}||_infty->0.

## Exact atom collision law and quantitative energy

Put θ(a)=log_2 a mod 1. Distinct positive odd integers have distinct θ: equality would identify two odd integers differing by an integral power of 2. Consequently this signed circle measure is

    μ_q=sum_{x in A_{q-1}} (1/x)δ_{θ(3x)} -sum_{y in A_q}(1/y)δ_{θ(y)}.

A cross-level overlap can only occur at y=3x. When it occurs, the surviving coefficient is 1/x−1/(3x)=2/(3x), never zero. There is no within-level alias. In particular every nonempty named lower level yields a nonzero measure, even if its zero-frequency signed mass happens to vanish. Every upper atom either remains negative or shares the stated positive coefficient; there is no cancellation of its entire coefficient either.

Let c_a be the signed coefficient at odd address a (a=3x or y). For every interval of N consecutive integers beginning at any integer K,

    (1/N) sum_{k=K}^{K+N-1}|B_q(k)|² -> E_q=sum_a c_a²,

uniformly in K. Indeed, truncate the absolutely convergent atom series; every unequal-address geometric sum is O(1/N) uniformly in K, and replace the tails uniformly in k. Thus E_q is exactly

    sum_{x in A_{q-1}, 3x not in A_q}1/x²
    + sum_{x in A_{q-1}, 3x in A_q}4/(9x²)
    + sum_{y in A_q, y/3 not in A_{q-1}}1/y².

For any named x in A_{q-1}, E_q>=4/(9x²). Choosing a ray site as x supplies a witness without the component density. With V=a_{q-1}+a_q, |B_q(k)|<=V. Uniformly over all starting samples K, sufficiently long blocks contain at least (E_q/2)/(2V²) of their indices satisfying |B_q(k)|>=sqrt(E_q/2): the mean for a sufficiently long block is >=3E_q/4, while a smaller fraction would make it < E_q/2+E_q/4. In particular the sampled observer cannot die eventually or along arbitrary long contiguous frequency windows. This is stronger than mere almost-every-real-frequency detection, which need not control a prescribed discrete lattice. For a ray site x the threshold sqrt(2)/(3x) is valid by the lower bound on E_q.

## Recover a named mass by a finite high frequency bank

For positive odd a, let W_N(a)=(1/N)sum_{j=-(N-1)}^{N-1}(1-|j|/N) B_q(j) exp(-2πijθ(a)). This equals the convolution with normalized Fejér kernel F_N/N (nonnegative, peak 1), so W_N(a)->c_a. The same extraction works from a shifted band centered at K by dividing out exp(2πiKθ(a)); convergence is uniform in K, since only a modulus-one phase is added to every other coefficient.

If a<=R and the other odd address b<=R is unequal, choose a dyadic multiple making their ratio closest multiplicatively to one. After swapping a,b if necessary we compare a with 2^j b (j>=0); both are integers <=2R and differ by >=1, so their log_2 distance modulo 1 is >=1/(2R log 2) (or a fixed positive constant). Hence the error is at most C V R²/N² + sum_{b>R}|c_b|, for absolute C. A uniform additive error epsilon per complex sample costs at most epsilon because the normalized Fejér weights sum to one. The unknown tail is a genuine limitation: this does not furnish a source-independent finite sample count. The phase modulo 2 requires preserving the named moving site and phase normalization, not merely its scalar norm.

## Scope

These arguments detect escape in the existing limit, not a bound forcing its absence. At cyclic sites the level classes may have infinite reciprocal mass; the two terms cannot then be individually expanded into absolutely summable atom measures. Do not extend this proof to cycles. The discrete spectrum retains more structure than an arbitrary signed compact-support measure, but the positive orbit conjecture stays open.

Fresh archive links, read from pinned math revision d741deb8ef853868d39e14bfce04fc7b38378658: [recurrent overdue prime bands](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/snaky19_prime_late_area_20261207/RECURRENT-BANDS.md) use almost periods after a spectral comparison; here absolute atomic variation directly gives uniform geometric-sum means. [Clipped divisor cusp Fourier readout](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/polynomial_divisor_cusp_finite_fourier_readout.md) recovers known addresses with Fejér smoothing; here the odd-integer separation gives the sharper R²/N² tariff and signed cross-atom groups. [Four-chart complete collision floor](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/05-knowledge/results/nemenyi_four_chart_complete_collision_floor_20261211.md) separates joint collision energy from its projected marginals; here an exact overlapping atom survives by arithmetic rather than positivity of all weights.
