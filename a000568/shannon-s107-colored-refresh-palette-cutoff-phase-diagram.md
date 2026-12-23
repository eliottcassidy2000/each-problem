# S107: marked-color palette size changes the exact refresh mixing clock

Source [S107 colored recurrence and spectrum](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/colored/COLORED_RECURRENCE.md). Its colored gap is 1/n for q≥2, versus 3/n without colors. Extend [S105's exact uncolored cutoff](https://github.com/eliottcassidy2000/each-problem/commit/f524ad513773e8b9b1dc7114e1a1e05c9c4079c6) to an arbitrary palette q=q_n of named feasible colors. The process resamples a uniformly selected vertex's color and all incident arcs independently and uniformly. Stationarity is uniform labeled colored tournaments, pushed to classes with reciprocal automorphism weights. No claim about prime character colors under actual arithmetic dynamics is made.

## Two sharp regimes and the exact critical labeled profile

1. If q=o(n), let L_n=log₂(n/q)→∞. Put t_n=n log(n/(2L_n)) and w_n=n/√L_n. On the unlabelled, color-name-preserving class chain the worst-case TV at t_n+c w_n tends Φ(−√2 c), attained by a monochromatic transitive starting tournament. The same limit holds for the worst-case labeled chain. In particular a fixed palette has the same leading cutoff and Gaussian window as the uncolored chain despite its smaller gap.
2. If q/n→∞, the worst-case class TV at n(log n+c) tends 1−exp(−e^(−c)). A monochromatic start attains it, and the same labeled result holds. The surviving mark is now a single untouched color, so the coupon collector rather than the induced-subgraph memory governs cutoff.
3. If q/n→λ∈(0,∞), the labeled chain has an exact limiting profile at n(log n+c), independent of initial orientation or colors. Set a=e^(−c), let M∼Poisson(1/λ); conditional on M, sample a fair undirected graph G on M vertices, with N_k(G) its k-clique count, N_0=1. Define

       Z = e^(−a) Σ_(k=0)^M (λ a)^k 2^binom(k,2) N_k(G).

   The profile is E|Z−1|/2. For the class chain this is an upper bound; the TV between Poisson(1/λ+a) and Poisson(1/λ) is a lower bound from a monochromatic initial color's population. The exact worst-case unlabeled critical profile is not asserted.

## Proof: the complete colored conditional memory

Given an untouched set S of size k, its initial colors and internal edge orientations are retained; all others are independently uniform, by their last refresh. Conditional on k, S is a uniform k-subset. Two independent forced sets S,S' produce the exact likelihood overlap

    1+χ²(P_(T,k),π_label) = E[q^R 2^binom(R,2)],       R=|S∩S'|.

Indeed shared forced colors cost q per common vertex and shared forced edges cost 2 per common pair. There are no conflicting constraints since both refer to the same initial T. This identity retains the named color and physical overlap, rather than assuming uniform distributions across unlabeled classes.

For q=o(n), k≤k_-=floor(2L_n−6log₂L_n), the bound Pr(R=r)≤(k²/(n−k))^r and 2^binom(r,2)≤2^[r(k−1)/2] gives a geometric base q k² 2^((k−1)/2)/(n−k)=O(1/L_n). Thus χ²=o(1) uniformly for those k and any T; the r=1 term is now included. Upper TV ≤Pr(|S|>k_-)+o(1). From monochromatic transitive T, if |S|≥k_+=ceil(2L_n+6log₂L_n), there is a transitive k_+-set of the initial named color. Stationary probability of this is ≤(n/q)^k_+ 2^−binom(k_+,2)=o(1), by counting transitive orders. This is a class-invariant detection event. Poissonize the t draws, giving untouched Bin(n,e^(−t/n)) with mean 2L_n−2c√L_n+O(1) at t_n+c w_n, variance∼2L_n. The binomial CLT gives the stated profile. As S105, couple Poisson and deterministic numbers of draws using the same iid sequence; their difference is at most n^(3/4) with probability 1−o(1), and expected change in untouched count over that envelope is O(L_n n^(−1/4))=o(1). This transfers the limit to integer times.

For q/n→∞, conditional on no untouched vertices the state is exactly stationary, giving upper bound Pr(|S|>0). For monochromatic T use the event that at least one vertex still carries that named color; stationary probability ≤n/q→0. The coupon count at n(log n+c) tends Poisson(a), by the same Poissonization and coupling, proving the profile.

## Proof of the critical labeled formula

Under labeled stationarity and any chosen initial T, let matched vertices be those whose current color equals their own initial color. Their count M_n is Bin(n,1/q), independently of the orientations. For every edge among these vertices, agreement with the initial orientation is an independent fair bit. Thus the undirected agreement graph is exactly G(M_n,1/2); compatible forced k-sets are precisely its cliques. Write p_{n,k}=Pr(|S|=k). The *exact* likelihood ratio of time-t distribution with respect to labeled stationarity is

    Z_n = Σ_(k=0)^n p_{n,k} q^k 2^binom(k,2) N_k(G_n)/binom(n,k).

This derivation avoids a second-moment integrability claim when the rare memory can be detectable. At t=n(log n+c), p_{n,k}→e^(−a)a^k/k!, M_n→Poisson(1/λ); for fixed k, q^k/binom(n,k)→λ^k k!. Since M_n is tight and only k≤M_n contribute, Z_n converges in distribution to Z. Also E N_k(G)= (1/λ)^k 2^−binom(k,2)/k!, hence E Z=1 by summing nonnegative terms. Total variation is 1−E[min(1,Z_n)], and the bounded continuous minimum function gives convergence to 1−E min(1,Z)=E|Z−1|/2. This works for every starting labeled T, and data processing gives the class-chain upper bound.

For a monochromatic starting color on the class chain, its population is conditional on |S|=k equal to k+Bin(n−k,1/q). The limit is Poisson(a)+Poisson(1/λ) independent, while under stationarity it is Poisson(1/λ). The limiting count-TV is the stated lower bound; convergence of these integer count laws yields TV convergence. Distinct initial class structures may contain extra detection information, so do not identify this marginal lower bound with the exact class profile.

## Three archive distinctions

* [Named character structure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/characters/CHARACTER_STRUCTURE.md): feasible sign colors number 32 rather than 64 when a base is a square; the process uses the actual named palette size.
* [Conditional cancellation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/CONDITIONAL_CANCELLATION.md): independently uniform marginals need not imply independent overlapping constraints. The factor q^R2^binom(R,2) explicitly prices the joint support.
* [Nineteen-cycle prime-power lift](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session107_quasirandom_arithmetic_20261029/recursions/RECURSIONS_AND_19.md): uniformity in a full period does not imply a mixing trajectory. The cutoff here uses actual independent vertex refreshes, not a deterministic orbit or prime Haar heuristic.
* S105 uncolored and S98 rare-symmetry laws concern different equilibrium marks; here the large palette itself reveals the untouched point before its edge pattern becomes visible.

Next: resolve the critical class quotient's optimal detection statistic; prove or disprove that monochromatic transitive initial classes attain the labeled profile at finite λ. The q≪n and q≫n regimes above have matching class-invariant lower bounds already.
