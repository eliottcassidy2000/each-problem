# Erdős #142: the exact observable response to the two shifts

The [dossier's signed-mean criterion](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5) asks for one pair (d,B) for both p=2 and p=3. This note eliminates the need to recompute shifted nonlinear means when varying these parameters. It does not establish the unshifted means for actual interval maxima.

Put g(n)=log(n/r_3(n)), q_p(n)=g(n^p)/g(n), and E_p^0(n)=g(n^(p²))−g(n^p)^2/g(n). Work past a fixed large n_0. Set S_p=avg E_p^0, U_p=avg(q_p−1), W_p=avg(q_p−1)^2, where avg means N^(-1) times the sum from n_0 to N. Then for each fixed d,B,

    avg E_p^{d,B} = S_p(N)+(d loglog N−B)W_p(N)−2d log(p) U_p(N)+o(1).     (1)

The error tends to zero uniformly for d,B in a fixed compact set. No first-order ratio convergence is assumed.

## Proof

The actual interval maximum gives elementary bounds 1≤q_p(n)≤p+p log(2)/g(n). The first is the disjoint partition of [0,n^p) into intervals of length n. For the second, use the p-fold base-n digit product of a maximum AP-free set in [0,ceil(n/2)). A digit defect has absolute value ≤n−1; reducing the AP equation modulo n and then dividing inductively kills every carry. Splitting [0,n) into two intervals gives r_3(ceil(n/2))≥r_3(n)/2, as needed. These are bounds on the actual extrema, not on a relaxation.

Write h=d loglog n−B, h_1=h+d log p, h_2=h+2d log p and q=q_p(n). Completing the square is exact:

    E_p^{d,B}−E_p^0
      = h_2−2q h_1+q² h − (h_1−q h)^2/(g(n)+h)
      = (q−1)^2 h−2d log(p)(q−1) − (h_1−q h)^2/(g(n)+h).

The [Kelley–Meka growth input used by the dossier](https://arxiv.org/abs/2302.05537) in particular gives g(n) much larger than (loglog n)^2, so the nonnegative square term is o(1) uniformly on compact shift sets. For averaging the first term, discard n≤N exp(−sqrt(log N)); its absolute contribution, and that of replacing loglog n there by loglog N, are O(exp(−sqrt(log N)) loglog N) by bounded q past n_0. On the remaining interval loglog n=loglog N+O(1/sqrt(log N)). This proves (1).

## What it rules out and what is still missing

- For a fixed p, if limsup S_p(N)=+∞, no d≥0,B can make its signed mean vanish: the W coefficient is eventually nonnegative for d>0, the U term is bounded, and the d=0 correction is bounded as well.
- If S_p stays bounded and W_p has positive limsup, d>0 is impossible for that p. A positive shift exponent must compensate a genuinely negative unshifted mean of logarithmic-logarithmic size along a nondegenerate subsequence.
- On any common subsequence where both W_p are bounded below, a candidate d must satisfy −S_p/(W_p loglog N)→d for both p. Once d is fixed, the expressions S_p/W_p + d loglog N − 2d log(p) U_p/W_p must have one common limit B. Their difference therefore gives an intercept-free two-power falsifier. If both W_p are bounded below eventually, convergence of these two expressions to a common B is also sufficient for the dossier's two mean hypotheses. Otherwise use the undivided equation (1); normalizing by a vanishing W is not justified.

None of these comparisons controls S_p for actual extremizers. The squared remainder being small does not imply the main term cancels. These [normalization](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session66_root27_aliquot_graph_interfaces_20261026/session66-audit-aliquot/DENSITY_AUDIT.md), [observation-map](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session72_even_graph_unifying_carriers_20261026/session72-root/UNIFYING_THEOREMS.md), and [false scalar identification](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/05-knowledge/results/session54_reframed_numerology_20261025/tangent-cm/RESEARCH.md) archive comparisons are reasoning aids, not imported number-theoretic assumptions.
