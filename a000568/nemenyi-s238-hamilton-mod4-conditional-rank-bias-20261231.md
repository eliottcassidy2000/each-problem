# Transfer 1421 — exact conditional Hamilton mod-four flip bias

[Actual S238 source](https://github.com/eliottcassidy2000/math/commit/650f57668c7186b145bf24399c02f6b7ae111951) reports near-even split of ΔH modulo four. Its hardcoded SC counts at n3 and n8 are incorrect (actual 2 and176; merged counts 2 and3528). The earlier degree theorem [transfer 1324](https://github.com/eliottcassidy2000/each-problem/commit/33b4492936acdaad26c6bc1519fa40e75da63086) shows the mod-four bit is not of bounded Boolean degree. Here a two-mark separation reduces its derivative to a bilinear form of *all-degree* path information, proving one-sided exact bias even after conditioning on every edge outside the two named vertices.

Fix distinct endpoints u,v and condition on their deleted tournament B of size m=n−2. Over F2 form Q, with Q_ij the parity of even-length simple directed paths from i to j in B, including the singleton path Q_ii=1. Let M=Q+Q^t, l=Q^t 1, r=Q1 and c=1^t Q1. All are computed from the named deleted board. M is alternating. Then for independently fair remaining arcs,

P(H(T^uv)−H(T) = 2 mod4 | B) =
- 1/2, if l is not in im(M);
- (1−2^(-rank M))/2, if l is in im(M).

Thus the conditional probability NEVER exceeds 1/2, not merely on average. No unresolved approximation of the sign of a Gauss sum remains.

## Proof

Use the odd-cycle packing formula (e.g. [Mitrović, Rédei–Berge function in noncommuting variables](https://arxiv.org/abs/2504.20968), Theorem 3.10, as audited in [the mod-four support law](https://github.com/eliottcassidy2000/each-problem/commit/3546cb2c223773b087819d56dc8550f68885c3fa)). It gives H odd and (H−1)/2 mod2 as parity of the number of odd simple directed cycles. An edge reversal changes this bit by parity of odd cycle candidates using the named edge in either direction. Deleting that arc from such a cycle leaves an even-length simple directed path between u and v in either direction; each has a nonempty interior in B.

Set x_i=1[u→i] and y_i=1[i→v]. These are independent fair binary vectors, independently of the orientation u-v. A forward even path consists of x_i, an even-length B path i→...→j, and y_j. A reverse one contributes (1+y_i) Q_ij (1+x_j). Summing gives the exact Boolean flip indicator
g(x,y) = x^t M y + l^t x + r^t y + c.

For fixed y, summing (-1)^g over x vanishes unless My=l; if this holds, conditional sign expectation is (-1)^(r^t y+c). Since r+l=M1 and M is alternating, on any solution y:
r^t y = l^t y + 1^t My = y^t My + 1^t l = c.
Thus every surviving y has sign +1, independent of kernel ambiguity. If there are no solutions bias is zero; otherwise their fraction is 2^-rank M, proving the formula. In particular balance can hold with rank deficiency and a nonzero affine linear obstruction, not just through high rank.

A further concrete interpretation: x and y are endpoint incidence vectors. The matrix rank and the image test are essential; an isolated number of odd cycles or degree of the deleted tournament does not generally supply them. This suggests a modular or elimination compiler for Q itself, rather than estimating the full Hamilton function.

## Census and quotient transfer

Independent F2 subset-path DP over all m-site labeled B through m=6 gives the histogram of (rank M, solvability flag), and exact overall crossing probabilities:

m=1: (0,0):1; crossing 1/2.
m=2: (0,0):2; crossing 1/2.
m=3: (2,0):6, (2,1):2; crossing 15/32.
m=4: (4,1):64; crossing 15/32.
m=5: (4,0):560, (4,1):464; crossing 995/2048.
m=6: (4,0):15840, (6,1):12288, (4,1):3680, (2,0):720, (0,0):240; crossing 16173/32768.

Exactly 33,867 middle boards counted. Independent whole-Hamilton subset DP on all 33,864 full boards through n=6 and their 502,168 directed flips confirms crossing fractions as above (n=3,4,5,6: respective crossing counts 12,192,4800,230400). This distinguishes physical probabilities from the archived finite simple-class edge ratios (e.g. 12/21 at n5), because those have exceptional orbit multiplicities and loops.

The [radius-two near-symmetry transfer](https://github.com/eliottcassidy2000/each-problem/commit/b5f349fc37b5bcaadb0b5a6e091b8a7e2c1c751e) yields
fraction of simple ordinary or converse-merged metagraph edges with Delta H=2 mod4 <= 1/2 + exp(−Omega(n)).
Indeed the physical directed edge indicator is bounded and invariant under vertex permutations and converse; the normalization after discarded exceptional vertices follows from the same degree estimate. A matching lower bound asymptotic to 1/2 still requires control of rank/solvability for random deleted B. Small-board values tending toward 1/2 are not a proof. No claim of exact rank growth.

Three archive lenses: [paired endpoint-marginal loss](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05), [binary cut/cycle chart](https://github.com/eliottcassidy2000/math/blob/484e61c81f70e3a2a9fbfed08d68f6807c394ff5/07-reflections/tournaments-and-even-graphs.md), [pair read tariff](https://github.com/eliottcassidy2000/math/commit/34f32bd11c4e4d4eef4ff6719934f6449c550ab0). The [forced-edge odd-cycle read](https://github.com/eliottcassidy2000/proven-conjectures/commit/2fd5852be75b9a5d4c00924d79e5e6300a3138e2) also preserves actual marked signs. The theorem is an exact local mod-four balance statement, not a Hamilton extremal result or Chan–Pak solution.
