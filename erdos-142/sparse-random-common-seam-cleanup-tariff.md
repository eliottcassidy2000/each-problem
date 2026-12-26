# Sparse common-seam banks force the full cleanup tariff

Extends [the full common-bank obstruction](https://github.com/eliottcassidy2000/each-problem/commit/c7fb7479df8f1e850c1f74cf06b999a40ef7cd4d), the [aligned-lane histogram](https://github.com/eliottcassidy2000/each-problem/commit/ede92f9aa0d223ba9f8e7b40bf71554854355ad6), and [the quarter-power physical-bin energy estimate](https://github.com/eliottcassidy2000/each-problem/commit/45e1e9309e97848b67a90f92b9def7099472dcf5). The original proof uses all nearby odd moduli and permits omitting o(dH). A random bank of vanishing relative size suffices for the same sharp common-cleanup loss on those good shells.

## Finite lemma

Use the original aligned construction: q fixed, N=qM, L=2 lcm(1,...,q−1), M0 congruent to 1 mod L in the middle third of [M,M+H], T=M−qH, bin length floor(H/4). Each bin and residue mod L makes a group of q equal physical lane cells. Points in different lane cells i<j with offsets u,t collide at the unique named modulus M0+(t−u)/(j−i), an odd integer in the scan.

Suppose a good group has occupied sets A_i, each of size between m/2 and 2m, and E(A_i)≤theta*m³ in ordered integer additive energy. For subsets X⊂A_i,Y⊂A_j both of size at least eta*m, with 0<eta<1,

    |X−Y| >= |X|² |Y|² / E(X,Y) >= eta^4*m/theta.

The cross-energy is at most sqrt(E(X)E(Y)) by Cauchy–Schwarz on the difference-multiplicity functions; energy is monotone under restriction. Distinct differences give distinct named odd moduli, every one colliding an X-point with a Y-point.

Sample K moduli independently with replacement from H_odd≤H+1 scanned odd moduli. The probability of missing every such difference is ≤exp(−K eta^4 m/(H_odd theta)). There are at most 2^(4m) possible ordered subset pairs within the two cells. Hence if

    K >= 8 H_odd theta eta^(-4),

the probability that *some* such large pair has no collision is ≤exp(−5m), since 8−4 ln 2>5. Union bound over G good groups and binom(q,2) cell pairs gives failure probability ≤G binom(q,2) exp(−5m_min). Drop duplicate sampled moduli; at most K remain.

On success every independent set in a good group contains >=eta*m retained points in at most one lane. Thus it has at most max_i|A_i|+(q−1)eta*m retained points in that group. This controls every common-clean subset at once; no randomness in A is assumed. It does not assert the sparse graph has the complete q-clique packing of the full graph.

## Actual near-maximizers on the same good shells

Take exactly the source's simultaneous mesoscopic TV and widened-shell comparison hypotheses, H~M2^(−h/4) with h→∞ slowly, fixed q. Write R=|A|, d=R/N. In complete groups the equal ideal occupancy m~d floor(H/4)/L. The incomplete final bin and exterior gaps have o(N) physical measure hence o(R) occupied mass by the source TV. Discard groups in which any occupancy is outside [m/2,2m]. Each such group accounts for at least m/2 absolute cell discrepancy, so the total occupied mass of discarded groups is o(R) (bound total by q*m plus the sum of discrepancies). In remaining groups, sum of the largest occupancy in each group is at most (1/q+o(1))R, by the same TV.

The proved quarter-power estimate gives E(A∩I)≤(d|I|)^3 d^(1/4−o(1)) up to constants for physical bins of the specified length. The aligned residue cell is a subset of its physical bin, with L fixed for fixed q, so its energy relative to m³ is at most theta=d^(1/4−o(1)) including constants depending on q. Also m grows faster than log G under the slowly growing h and the source's subpolynomial density lower bound. Therefore the finite lemma's failure probability tends to zero.

For any fixed 0<delta<1/4 take eta=d^(delta/8). Then the sufficient K=O_q(H d^(1/4−delta/2−o(1))) is at most H d^(1/4−delta) eventually. On success the retained mass is ≤(1/q+o(1))R. Conversely the set A∩[0,M) is always independent at every scanned modulus and has (1/q+o(1))R points.

**Conclusion.** On the inherited good shells, a random bank of at most H d^(1/4−delta) moduli forces common cleanup of (1−1/q+o(1))R with probability tending to one. This is much smaller than the full H bank and is uniform over all cleanup choices for the chosen A. The sampled bank is not a prescribed arbitrary bank, and the conclusion does not assert a common cheap set for all individual seam optimizations. It is compatible with the previous cheap single-seam theorem. The lower bound on the minimum number of seams needed for this phenomenon is open, as are both signed means and the fixed-length equivalent.

Archive analogies: [local ternary tile blockers](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c), [named packing bases](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4), and [one-pass pair-score compression](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183). The proof depends on literal difference-support expansion, not on random occurrence or independence of occupied sites.
