# S183 — bounded-digit escape for every odd shared-clock multiplier

The archive [S183 all-length classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/other/PROOF.md) and [independent reversed-bit estimate](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session183_two_branch_frontier_20261104/induction/PROOF.md) confirm the m=3 result from our preceding transfer, including variable clock shifts. Here replace 3 by **any fixed odd integer multiplier m>1**, allowing a finite varying alphabet of odd multipliers. This concerns transitive multiport suffixes only.

Let f encode physical port bits in a transitive suffix, J(f) the actual joint defect, and H_t(f)=1−J(f)+2^t f. As before J(2^v f)=J(f). For odd u, R(u)=sum_i b_i(u)2^(-i), and the pair-count expansion gives

    |J(u)−u R(u)/2| <= bitlength(u).

An all-clock move H_(t+k)(g)=m H_t(f)+d, even with fixed integer k, forces 2^k g=mf and J(g)=mJ(f)−[(m−1)+d]. For odd multiplier m and odd part u of f, the odd part of g is mu, and

    J(mu)−mJ(u)=−[(m−1)+d].                            (1)

## Uniform separation for odd multipliers

Let r=v_2(m−1)>=1 and L=r+ceil(log_2(2m+1)). Then for every positive odd u,

    |R(mu)−R(u)| >= 2^(-L).                            (2)

Proof. The first differing low bit occurs at r, because v2(mu−u)=r. Write c for their common residue mod2^r, so 0<c<2^r. First suppose u's bit r is zero and mu's bit r is one. For the reverse-bit real values to differ by less than 2^(−L), each later position j=r+1,...,L must have u-bit one and mu-bit zero: indeed after the first differing bit the difference is the sum over j>r of (1+b_j(mu)−b_j(u))2^(−j), all nonnegative (padding every finite word by zeros). Any failure of complete cancellation in the stated range contributes at least 2^(−L). But complete cancellation would imply

    u ≡ c−2^(r+1),   mu ≡ c+2^r  (mod 2^(L+1)).

Therefore (m−1)c−m2^(r+1)−2^r is divisible by 2^(L+1). It is strictly negative and has absolute magnitude less than (2m+1)2^r < 2^(L+1), a contradiction. In the opposite bit order, complete cancellation would imply

    u ≡ c+2^r,   mu ≡ c−2^(r+1)  (mod 2^(L+1)),

which forces (m−1)c+(m+2)2^r to be divisible by the same modulus. This is strictly positive and less than (2m+1)2^r. Again impossible. Hence (2). The argument keeps the actual transition of the bits, not merely a real distance between disjoint dyadic cells (whose endpoints might touch).

## Quantitative escape

Write b=bitlength(u), b'=bitlength(mu)<=b+ceil(log_2 m). Combining the reversed-bit approximation and (2) yields

    |J(mu)−mJ(u)| >= mu/2^(L+1) − m b − b'
                  >= mu/2^(L+1) − (m+1)b − ceil(log_2 m).     (3)

Every bounded digit alphabet therefore imposes a finite effective bound on u in (1), for this multiplier m. The estimate is crude for m=3, where the third-bit invariant improves it; it applies to all specified odd m without individual modular case analysis. One can enumerate all admissible odd kernels for any particular (m,d) after obtaining the finite bitlength cutoff from (3).

If a hypothetical sequence of chart moves uses multipliers in a fixed finite set of odd integers >=3, and digits in a bounded set, take the maximum of the corresponding finite source bounds. The odd kernel multiplies at every move by at least3, so an infinite sequence is impossible. Even varying the clock shift, physical names and suffix lengths cannot repair the defect. Pure power-of-two multipliers, nontransitive suffixes and nonuniform-in-clock moves are outside this theorem. It is not an absolute count obstruction.

Optional exact replay: compute R as a rational binary reversal with common denominator, and check (2) for positive odd u and odd m in any bounded rectangle. The proof is elementary and needs no limiting equidistribution assumption.
