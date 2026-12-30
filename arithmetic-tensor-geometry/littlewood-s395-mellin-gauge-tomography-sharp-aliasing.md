# Equal-area triangle gauges: sharp Mellin-lattice aliasing and the missing mixed mark

[S395](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59604-L59614) gives the equal-area triangle family q_L(x)=x/L² on [0,L], zero elsewhere, with integral 1/2 and Mellin moment integral x^s q_L(x)dx=L^s/(s+2). We extend this to exact recovery and finite observer failure, in the spirit of the named phase/tiling work. The calculation is about the gauge itself, not a Hardy bound.

## Positive mixtures and marked frequencies

Let mu be a finitely supported probability measure on the log cutoffs t=log L. Define q_mu(x)=sum_t mu(t) q_exp(t)(x). Its integral remains 1/2 and for Re(s)>-2,

    (s+2) integral x^s q_mu(x)dx = sum_t mu(t)e^(s t).

In particular at s=i omega this is the full characteristic function of the named log-cutoff mixture. A single frequency lattice omega=2pi k/P, all integers k, determines precisely the pushforward of mu to R/PZ (ordinary Fourier uniqueness, or finite Vandermonde). It cannot distinguish distinct log cutoffs with the same phase modulo P.

## Sharp aliasing with multiple incommensurate Mellin lattices

Let P_1,...,P_m be positive rationally independent periods, m>=1. Suppose two finite positive mixture measures are distinct but have identical Mellin moments at every frequency 2pi k/P_i, for each i and every integer k. Then, after removing common atoms with their common mass, EACH measure has at least 2^(m-1) atoms. This bound is attained by equal-weight mixtures on complementary parity vertices of a rectangular log-cutoff box.

Proof. Their signed difference sigma has zero pushforward to each circle. Partition its finite support by cosets of Lambda=sum_i Z P_i. No cancellation on a projection can cross these cosets; equal phase mod P_i means the support difference is an integer multiple of P_i. Inside any one nonzero coset, rational independence gives unique integer coordinate labels z in Z^m. Zero pushforward along P_i is exactly zero sum of coefficients along every line parallel to the i-th coordinate. Thus the Laurent polynomial of the signed array is divisible by every X_i-1, equivalently by their product: evaluate at X_i=1, clear monomial denominators, and use their relative primality. This is the complete kernel description on a named finite lattice coset.

For the cardinality bound, induct on m. For m=1 any nonzero real line with sum zero has at least one positive and one negative coefficient. For m>1 slice perpendicular to the last coordinate; every nonzero slice retains zero line sums in the first m-1 directions, hence contains at least 2^(m-2) positive and equally many negative sites. At least two slices must be nonzero to allow the last-coordinate cancellation. This proves the sharp lower bounds separately on each sign support, independent of coefficient magnitudes and of unmarked histograms.

For attainment take all binary vectors epsilon in {0,1}^m, cutoff log t=t_0+sum_i epsilon_i P_i. Equal-weight mixtures on even and odd total parity each have 2^(m-1) distinct atoms. In every coordinate direction a pair disappears after folding mod P_i, so all the stated marginal Mellin ladders coincide. Choose t_0 sufficiently negative if every L must fit inside [0,2], leaving the finite-part area log2+1/2 unchanged. Equality of the q_mu functions themselves fails, since Mellin transforms determine these distinct finite support measures.

For example periods 1 and sqrt(2) give the two-atom mixtures on {t_0,t_0+1+sqrt(2)} versus {t_0+1,t_0+sqrt(2)}. Both entire individual lattice banks agree, even though the periods are incommensurate. Merely invoking an irrational ratio thus does not justify joint recovery. Four independent periods require eight surviving atoms on each side, not merely eight unmarked phases.

## One mixed mark repairs the extremal box

For the above box, the difference of the normalized Mellin moments at s=i omega is exactly

    2^(-(m-1)) e^(i omega t_0) product_i (1-e^(i omega P_i)).

It vanishes precisely when omega lies in at least one of the individual frequency lattices. ANY extra frequency outside their union distinguishes this parity pair. This is the exact overlap of factors rather than a numerical resemblance to Rule 90 or the RGB signed checkerboard: independent directions have to be coupled in one read. For arbitrary larger signed measures, one extra frequency need not suffice uniformly.

The direct connection to Cassidy's proposed discrete/continuous epsilon is the distinction between phase aliasing and literal cutoff recovery: even irrational log periods together with arbitrary precision on each separate lattice do not imply an injective multitrack observer. A named mixed sample resolves the minimal collision. Consequently any proof strategy based on the equality of triangle-counterterm areas, or separate Mellin ladders, needs an additional reconstruction hypothesis before inferring an unsmoothed arithmetic error. No Hardy, Riemann, or Collatz conclusion follows.
