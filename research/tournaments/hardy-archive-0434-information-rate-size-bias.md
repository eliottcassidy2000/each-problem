# Tournament information rate: finite constants are not asymptotic

Source [S79](https://github.com/eliottcassidy2000/math/commit/c6cd7a20784600770d69ceaf1b3b750076ce883f). Its rates 0.27 and 0.33 are for small boards. Let n be order, M=binom(n,2), T uniformly random over labeled tournaments, H the number of directed Hamilton paths, K the isomorphism class, and D the sorted score sequence. All entropies below use base 2.

There are at most n! Hamilton counts, at most (n)^n sorted score sequences (more sharply binom(2n−1,n)), and hence entropy(H,D) <= log2(n!)+2n−1 = O(n log n). Dividing by M gives zero, rather than the proposed positive constant. On the other hand H(K)=M−E log2(n!/|Aut(T)|) >= M−log2(n!), giving H(K)/M→1. Thus the gap between joint scalar information and the class is asymptotically maximal on this normalization. This does not determine the finer H-entropy scale; it rules out the stated quadratic-bit extrapolation.

## The exact tiling law is a size bias

Condition on the descending labeled Hamilton spine. For any class-invariant statistic Y, let P its distribution on uniform tournaments. The conditional law Q satisfies

Q(Y=y)=P(Y=y) E[H|Y=y]/E H,

because each of the n! labeled orders occurs with the same probability in a uniformly labeled representative. For Y=H, Q(h)=h P(h)/mu exactly. In particular

chi²(Q||P)=Var(H)/mu²,
TV(Q,P)=E|H/mu−1|/2,
D_KL,2(Q||P)=E[(H/mu) log2(H/mu)] <= log2(1+Var(H)/mu²).

For any coarsening Y the first two are upper bounds by conditional Jensen, and KL contracts by the log-sum inequality. Thus a normalized Fourier nonconstant fraction is not an entropy rate. Parseval gives signal energy / total energy = CV²/(1+CV²), whereas class bias has the exact chi-square value CV².

With the established uniform Hamilton variance asymptotic CV²=2/n+O(n^-3) ([proof](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38)), the tiling distribution of any invariant statistic differs from the labeled distribution by TV=O(n^-1/2), and the KL is O(1/n). Using the associated Gaussian limit and bounded second moments, sqrt(n) TV(Q_H,P_H)→1/sqrt(π). Indeed sqrt(n)(H/mu−1) tends to N(0,2), with uniform integrability of absolute value; its absolute mean divided by 2 is 1/sqrt(π). This compares physical measures, not noisy observation or discrete entropy itself. For joint (H,D), the entropy continuity bound gives |H_Q−H_P|=O(sqrt(n)log n), also negligible relative to M.

The exact count tilt parallels [Gauss's reciprocal Delannoy register](https://github.com/eliottcassidy2000/each-problem/commit/9484c10a18b959a5f33ebb271b646a5a13fa3c51) and [Parmenides' physical support TV](https://github.com/eliottcassidy2000/each-problem/commit/7ae6fe341bddf0038211d6642c9705374b24eb1d), but here the conditional class measure is tilted by the whole Hamilton count rather than component count. The scalar information deficit cannot be closed simply by a fixed small bank of bounded-range summaries.
