# Exact detectability of a planted random Hamilton path

Source: [March 14 S106j](https://github.com/eliottcassidy2000/math/commit/8ae158d51f41161d382aeb1f28b9d21e4832f00f). Its variance question has a concrete statistical interpretation, with sharp constants. Under P choose a uniform labelled tournament. Under Q choose a uniform vertex permutation, force its consecutive edges forward, and orient all other pairs independently and fairly. Then Q/P=H/M, where M=n!/2^(n−1): each of the H possible planted orders has the same conditional probability. This is a mathematical comparison of random tournament laws.

The exact chi-square divergence χ²(Q||P) is Var(H)/M²; at n=7 it is 5/21+3/140+1/2520=131/504. Here the degree-four part is 3/140 and degree-six part 1/2520 by S73. As n grows, the same second moment together with S105b gives sharper predictions:

    TV(P,Q) ∼ 1/√(πn),        KL(Q||P) ∼ 1/n     (natural logs).

Put D=H/M−1. Then √(n/2)D converges in law to N(0,1) and its squared mean tends to one. Its absolute value is uniformly integrable by bounded second moments. Thus TV=(1/2)E|D|∼(1/2)√(2/n)E|Z|=1/√(πn). For KL, set g(x)=(1+x)log(1+x)−x on x≥−1, with 0log0=0. The ratio g(x)/x² is bounded on that entire interval and tends to 1/2 at zero. Also nD² is uniformly integrable: it converges in law to 2Z² and its expectations converge to E[2Z²], so tails vanish uniformly (truncate and pass expectations). Since D→0 in probability, E[g(D)]=(1/2+o(1))E[D²]. This proves the stated forward entropy without any tail approximation beyond the distribution and second moment.

Thus even a uniformly forced complete spine is only Θ(n^−1/2) distinguishable in total variation if its identity is forgotten. A named spine is a different observation: any fixed proposed spine appears with probability 2^(1−n) under P and with probability one when that spine is forced. The difference is the random unobserved mark, not a generic law of graph reconstruction.

Roots S73 exact variance, S75 named observation, S105b Gaussian limit. Shannon S292's named terminal banks also distinguish conditioning on a physical mark from averaging over the name.
