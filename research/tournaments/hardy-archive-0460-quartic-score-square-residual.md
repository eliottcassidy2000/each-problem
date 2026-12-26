# The first non-Gaussian residual of the degree-four Hamilton shell

Source [S105](https://github.com/eliottcassidy2000/math/commit/101a043a330314f9c8164c2c3f0bc373227a810e) observes two level-four support types at six sites. The degree sequence claimed for the five-site support is incorrect: the live shape is a four-edge path (1,1,2,2,2), not a branching tree. The [level-four energy](https://github.com/eliottcassidy2000/each-problem/commit/4f8d869677f41ccb49a42b19a0b55da9a31dc389) divides between single paths and two disjoint wedges in ratio 1:(n−5); equality at n=6 is exact but not persistent.

We can go further and measure the exact part of this shell not reproduced by the degree-two score statistic squared. Let W2,W4 be Walsh homogeneous parts of normalized X=H/μ, and Pi_4 projection onto degree four. Set

R = W4 − [(n)_2²/(2(n)_4)] Pi_4(W2²).

Then for n>=4 the exact Parseval energy is

E R² = [1920 binom(n,5)+192 binom(n,4)]/(n)_4² ~16/n³.

## Motif proof

A wedge has normalized coefficient ±2/(n)_2, with sign equal to minus its two signed endpoint incidences at the central vertex. For a four-distinct-edge support, Pi_4(W2²) has coefficient 8/(n)_2² times the signed sum over partitions of the four edges into two wedges. The coefficient of the rescaled square is consequently 4/(n)_4 times that signed sum.

There are only the following possibilities if a wedge partition exists. A two-disjoint-wedge support has one partition and W4 coefficient ±4/(n)_4: it cancels exactly. Connected five-site trees are a four-edge path (60 per 5-set, one partition, W4 magnitude 2/(n)_4), a four-edge star (5 per set, three same-sign partitions, W4 zero), and the tree of degrees 3,2,1,1,1 (60 per set, one partition, W4 zero). The residual numerator magnitudes are 2,12,4 respectively. Four-site connected supports are a quadrangle (3 per 4-set, two same-sign partitions) or a triangle with a pendant edge (two opposite-sign partitions cancel). Their W4 coefficients vanish, and residual magnitudes are 8,0. No other support admits a partition: every component needs an even number of edges and at least one wedge. Squaring and counting gives 60·4+5·144+60·16=1920 and 3·64=192, proving the stated exact energy.

Replayed every four-edge subset for n=4..9 using signed incidence and forest tests. Numerator energies:
4: 192
5: 2880
6: 14400
7: 47040
8: 120960
9: 266112.

This is a sharp refinement of the asymptotic degree-four centered-square law: nR vanishes in L2, but the residual has a named four-motif spectrum at the next scale. It does not address degree two and constant parts of W2² because the projection explicitly separates them. The three/four-way marked difference is comparably the issue in [Erdős-style pair-law collisions](https://github.com/eliottcassidy2000/each-problem/commit/4f4cc371048bd8aaad80effda63150443638f8b9) and the [Hadamard reflected three-gate quadratic](https://app.slack.com/archives/C0CR5PHT4LR/p1798245931550519). The present formula is on the uniform orientation cube, not the regular-conditioned distribution or an arbitrary deterministic high-degree tail.
