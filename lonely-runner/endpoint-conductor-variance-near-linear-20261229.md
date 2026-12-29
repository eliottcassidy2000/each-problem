# Exact sector variance by conductor, without pair enumeration

The [split-digit CRT algorithm](https://github.com/eliottcassidy2000/each-problem/commit/ff377acb11c5704bbf55aa68ec8bc1c1924dec0c) handles extrema. As [the ordered tuple observation](https://app.slack.com/archives/C0CR5PHT4LR/p1798521491287089) explains, each fixed moment is already polynomial. For the second moment there is a faster exact algorithm: on $m$ named terms with periods $q_j\le7B$, it takes $O(mB^{1+o(1)})$ rational arithmetic operations, with no pair enumeration and no full-period scan. It also computes covariance between arbitrary pairs of named sector sums from their conductor vectors.

Let $P$ be any common period. On functions on $\mathbb Z/P\mathbb Z$, let $E_d$ average over each residue mod $d\mid P$. Directly averaging over compatible residue classes gives $E_aE_b=E_{\gcd(a,b)}$. Equivalently in the additive character basis $E_d$ retains exactly the frequencies of order dividing $d$. Hence
$$
C_d=\sum_{e\mid d}\mu(d/e)E_e
$$
is the orthogonal projector onto frequencies of exact order $d$. No algebraic Fourier coefficients need be computed; this formula uses rational class sums only.

For a term $f_j$ of period $q_j$, only $d\mid q_j$ contribute. For each divisor $e\mid q_j$ obtain its entire $E_e f_j$ vector in one scan of $q_j$ values. Then invert the divisor sums on their residue vectors, tiling an $e$-vector across the $d$-vector when $e\mid d$. For source $j$ all these scans and lifted subtractions cost $O(q_j\tau(q_j)^2)$ operations. Accumulate $G_d=\sum_j C_d f_j$ in one length-$d$ vector per observed conductor. The exact outputs are
$$
\mathbf EF=G_1,\qquad
\operatorname{Var}(F)=\sum_{d>1}\frac1d\sum_{x\bmod d}G_d(x)^2.
$$
Replace the square by the product of two readout vectors for covariance. This computation uses only the small divisors and works for any signed endpoint weights. The divisor bound gives the advertised cost. An exact integer-scaled check on 240 mixed-period banks of common period 420 agreed with direct exhaustive scanning.

The same shortcut is not an extrema theorem. Individual conductor maxima cannot generally be attained together when conductor supports share digits. Third and higher moments admit additional frequency couplings, so the second-moment orthogonality argument alone does not give the same complexity for kurtosis.

Archive analogues: [peel-isolated critical configurations](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L25695-L25703) motivate not pretending the maximizing choices decouple; [positivity handoff graph](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L50261-L50269) motivates separating an exact readout from the stronger goal it feeds; [bounded fourth-moment root map](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L71390-L71398) anticipates the extra couplings beyond the second moment.
