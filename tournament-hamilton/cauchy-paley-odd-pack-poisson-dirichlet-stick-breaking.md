# Weighted Paley odd packs have Poisson–Dirichlet(1) cycle masses

Dec 30, 2026. Extension of [the weighted root uniform law](https://github.com/eliottcassidy2000/each-problem/commit/db097b5ef302924a8bf07b8736e5c4623036d0b5) with its actual two-shore imbalance correction. The analytic dependency remains Divoux–Wang [arXiv:2610.23755v1](https://arxiv.org/html/2610.23755v1). No annealed independence, no unrestricted deterministic tournament claim.

Let P_p be Paley p≡3 mod4, p prime, and sample an odd-cycle pack with weight 2^(# cycles)/H(P_p). Treat each unused vertex as a singleton block. Discover blocks in size-biased order: repeatedly choose a uniformly random remaining vertex, reveal its block and delete that block. Write L_i for block lengths, padded by zeros after exhaustion, and M_i=p−sum_{j<=i} L_j, M_0=p. Then the normalized size-biased block sequence (L_i/p) converges in distribution in l1 to GEM(1), i.e.
(U_1,(1-U_1)U_2,(1-U_1)(1-U_2)U_3,...)
for independent U_i uniform on [0,1]. Decreasing rearrangement converges to Poisson–Dirichlet(1). In particular singleton mass disappears at this scale. This does not assert the finer number-of-cycles or singleton law.

## Exact several-shore convolution

Fix k and odd lengths ell_i>=3 with positive residual R=M_k. Sample uniformly an ordered partition of vertices into k labeled subsets A_i of sizes ell_i and the remaining subset A_0 of size R. The exact probability of the given discovery sizes is

2^k/H(P_p) * product_{i=1}^k C(M_(i-1)-1,ell_i-1) * E[H(P_p[A_0]) product_{i=1}^k C(P_p[A_i])].

To verify, a fixed ordered partition has probability product ell_i/M_(i-1) of being discovered in that order, independently of its internal directed cycles. Its total pack weight is 2^k times the product of its k Hamilton-cycle counts and the residual Hamilton-path count, by OCF. The number of partitions is product C(M_(i-1),ell_i), giving the displayed expression. No need to choose a deterministic minimal root or assume conditional independence of the tournaments.

## Bulk asymptotics and exact cancellation

On a region where all ell_i/p and R/p stay bounded below by a fixed delta>0, each A_i is marginally a uniform size-ell_i subset of the same Paley tournament. The concentration and scaling proof in the root-cycle law applies to EACH of these k+1 shores, jointly in probability by a finite union bound. Its normalized Hamilton-cycle constant on shore i is e^(ell_i/p)+o_P(1), and normalized residual Hamilton-path constant is e^(R/p)+o_P(1). Consequently the product converges in probability to e (the exponents sum to one). The universal Divoux–Wang bounds give a common constant for all k+1 normalized quantities; thus the product expectation tends to e. This is uniform in bulk fractions by sequential compactness. Factorials and powers of 2 cancel exactly in the convolution since

C(M-1,ell-1)*(ell-1)! = (M-1)!/(M-ell)!,

and the residual path factorial is R!. With H(P_p)~e p!/2^(p-1), the probability of the exact odd length vector is

(1+o(1)) product_{i=1}^k 2/M_(i-1),

uniformly in the bulk.

## Limit and tails

On any compact box of stick fractions ell_i/M_(i-1) in (0,1)^k all normalized shore sizes are bounded below. The grid spacing in i-th stick fraction, given previous lengths, is 2/M_(i-1). Riemann sums with the preceding uniform relative errors give the product uniform measure on every such box. Boxes exhausting the open unit cube have masses tending to one, hence joint weak convergence to k independent uniforms, including vanishing probability of singleton discoveries or premature exhaustion in these k steps. Continuous stick-breaking gives convergence of the first k normalized lengths, for every fixed k.

The l1 tail is exactly M_k/p, in [0,1]. Its expectation converges to E product_{i<=k}(1-U_i)=2^-k by bounded finite-dimensional convergence. Markov's inequality gives uniform tail tightness as k increases. Finite-prefix convergence plus this tail estimate yields convergence in distribution in l1. Decreasing rearrangement is l1-nonexpansive for nonnegative summable sequences (finite matching inequality and approximation), so the ranked limit is Poisson–Dirichlet(1) by its standard definition from GEM(1).

## Scope
This is a non-annealed Paley specialization. Its joint factor cancellation is between all actual sample-shore Hamilton normalizations e^(shore fraction), not a product of independent tournament samples. The single-cycle count omits order p with high probability under the weighted pack, in contrast to the raw-cycle Poisson-even deficit. It neither proves uniform cycle statistics for arbitrary tournaments nor claims Paley maximizes Hamilton counts (its asymptotic constant is strictly below the maximum). Relevant separate registers: [peer uniform-tournament mod-Poisson](https://github.com/eliottcassidy2000/each-problem/commit/5a85a627a877928a4c38ef4e68745faec97062f3), [staircase two-scale saddle](https://github.com/eliottcassidy2000/each-problem/commit/0327ea70c3f866355780085ba87c7b76876019cc), and [named triangle overlap correction](https://github.com/eliottcassidy2000/each-problem/commit/1c6d9f5561b0475e32ef05b1f24f9943e854173e).
