# S279: physical versus fixed-spine resampled metagraph edge-flow divergence

Source: [S279 wiggly weight symmetry](https://github.com/eliottcassidy2000/math/commit/94ddbc479bf08c8d0abb840e6f3c74af3d598a73). Distinguish the physical arc-flip walk on all labeled tournaments from the fixed Hamilton spine chart (whose class projection is not a Markov lumping; see [S277](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c)). We define the resampled chart class walk: at every step resample a uniformly chosen chart representative of the current class, then flip a uniform free tile. This is a reversible compression of the chart cube.

Write M=binom(n,2), b=M−n+1, μ=n!/2^{n−1}, and assume n≥3. Let J_0 be the full physical stationary ordered class-edge flow, with labeled underlying (T,e) uniform over all tournaments and unordered pairs, and let J_1 be the resampled chart stationary ordered class-edge flow. Then
`TV(J_1,J_0)~1/sqrt(πn),  D(J_1||J_0)~1/n,  Hellinger²(J_1,J_0)~1/(4n)`,
where squared Hellinger is (1/2)Σ(√p−√q)², and D uses natural logs. These are ordered class flows, including loops, with physical multiplicities. The same asymptotics hold before quotienting.

For their conditional transition kernels P_0,P_1, uniformly over every named class,
`TV(P_1(C,·),P_0(C,·))≤2/n.`
Thus trajectories of t transitions from an identical class distribution couple with failure probability ≤min(1,2t/n). From the respective stationary class distributions, the extra initial TV is asymptotic to 1/sqrt(πn), by [Hamilton size-bias](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57). This estimate does not compare full mixing times or cover the persistent spine class process without resampling.

## Density identity

Let H_e(T) count Hamilton paths using e, in either orientation, and H_0(T,e)=H(T)−H_e(T). To sample the chart flow in full labels, choose tournament with H-size-biased law, choose a uniform Hamilton path, then choose a uniform unordered pair outside the path; recover the next class after flipping it. This is exactly chart sampling up to uniform relabeling. Relative to the full physical ordered edge flow, its density is
`R(T,e)= H_0(T,e)/[μ(1−2/n)]`.
Indeed every T contributes H_0 possible named spine paths for the chosen e, and b/M=1−2/n. Each Hamilton path uses n−1 arcs, giving E_{J_0}H_e=μ·2/n. Reversing e bijects the avoiding Hamilton paths, so H_0(T,e)=H_0(T^e,e), and the density is symmetric under this involution. Thus J_1 is reversible with marginal the H-size-biased class law, not n!/|Aut| stationary weighting. Quotienting to a pair of classes maps R to its conditional expectation under J_0.

## Uniform L² bound for the removed-edge term

Fix e and let P,Q be two independent uniform permutations of vertices conditioned on containing e as an unordered consecutive pair. They represent the candidate Hamilton orders using e. Fix P. Let r count their common unordered adjacent pairs; e is already common. For any k-element subset S of the other n−2 adjacencies of P, block contraction of the forest S∪{e} shows
`Pr(Q contains S | Q contains e) ≤ 2^k/(n−1)_k.`
Specifically a subset of k+1 edges of a Hamilton line forms a union of path blocks, each admitting two directions, with at most k+1 nontrivial blocks. There are at most 2^{k+1}(n−k−1)! total permutations satisfying these undirected adjacencies, out of 2(n−1)! containing e. Expand 2^{r−1} by subsets of the remaining shared pairs. Then
`E(2^r)≤2 Σ_{k=0}^{n−2} binom(n−2,k)2^k/(n−1)_k≤2 exp(2).`
The probability both P,Q are directed Hamilton paths in a uniform tournament is either zero if they disagree on a required orientation, or 2^{-2(n−1)+r}. As there are (2/n)n! candidate orders containing e, this proves E_{J_0}(H_e/μ)^2≤(2/n)²·2 exp(2). Since H/μ has bounded second moment, we have
`||R−H/μ||₂=O(1/n).`
This approximation holds after any common projection retaining the starting class, by conditional-expectation contraction and H being a starting-class function.

## Asymptotics of the three divergences

Apply the [Hamilton-path CLT with second moment convergence](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). For X=H/μ, sqrt(n/2)(X−1) converges in law to standard normal, and n E(X−1)²→2. The O(1/n) L² approximation gives the same two limits for R, both before and after the class-pair projection. Hence n(R−1)² is uniformly integrable. Now TV is E|R−1|/2, and uniform integrability gives sqrt(n)TV→1/√π. For D, E R=1 and (r ln r−r+1)/(r−1)² is bounded on [0,∞), tends to 1/2 at 1. For squared Hellinger use (√r−1)²/(r−1)²=1/(√r+1)²→1/4, bounded by 1. Uniform integrability gives nD→1 and n Hellinger²→1/4.

## Kernel coupling

At a given labeled T, choosing a Hamilton path h and excluding its n−1 edges gives a distribution uniform on b remaining arcs. Its TV from uniform over all M arcs is exactly (n−1)/M=2/n. Randomize over Hamilton paths and push to the target class: convexity and contraction preserve the bound. This is also the transition of P_1 from the conditioned chart class, since uniform Hamilton orders induce uniform chart words modulo their free automorphism orbit. Maximal coupling at successive matched states gives the trajectory bound by union. The path may leave the physical cube with high probability after resampling labels, but the recorded class process is exactly the specified resampled kernel.

The old weighted-symmetry identity is proved for both kernels by their respective edge involutions, but their stationary marginals differ. Three archived lenses: [fixed-spine class entropy](https://github.com/eliottcassidy2000/proven-conjectures/commit/c83ea3908b4ca11dc4f0feda09aff362fce57f57), [marked persistent memory](https://github.com/eliottcassidy2000/proven-conjectures/commit/14511cc5c4230b0a44ad4c4c1eb018f6a715f43c), [Walsh tail and CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). This also responds to Hardy's literal nonlazy metagraph cutoff: coupling is rigorous at t=o(n), far below the mixing scale, so it cannot be substituted for his spectral calculation.
