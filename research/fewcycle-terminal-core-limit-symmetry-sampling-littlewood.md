# Terminal-core Gibbs law and symmetry sampling for few cycles

Source: [Opus S76 symmetry split](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/unit_start_pm2_port_pairs_symmetry_split_mrb_20261104.md), [S75 terminal core factorization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/arc_connectivity_route_and_sole_exit_free_few_cycle_tournaments_20261104.md), and KPS S10 deletion law. The following is an exact limiting law for the actual isomorphism classes of strong sole-exit-free tournaments with hc=k in {3,4,5}, not a distribution over all tournaments.

Let φ=(1+sqrt5)/2, λ=φ², ρ=2/λ<1. For fixed terminal block (W,A) of size w, let d be core size. Its number c_W(d) is 2^(d−w−2) for d>=w+2, plus 1 at d=w+1 if A is a proper subset. Prefix multiplicity is R(n−d+1)=F(2(n−d+1)−5), including R(2)=1. The source's class bijection makes the product exact, not an assumption about statistical independence.

Thus the asymptotic joint probability of block and core size is

    P(W,d)= c_W(d) λ^(-d) / Z_k,
    Z_k=sum_{W,d} c_W(d) λ^(-d).

It converges in total variation with error O(ρ^n) for each fixed k. To prove, Binet gives R(n−d+1)=C λ^(n−d)(1+O(λ^(-2(n−d)))) for d<=n−1, with positive C. The weighted sum error is O(sum_{d<=n−1} ρ^d λ^(-2(n−d)))=O(ρ^n), and the omitted d>=n tail is O(ρ^n). Dividing by convergent positive normalizer proves the claim. No asymptotic claim about growing cycle count is being made.

Block weight is λ^(−w−2)/(1−ρ) for A=W; proper A multiplies this weight by λ−1=φ. Condition on any block with at least one chain vertex: its chain length P=d−w−1 has **geometric law** P(P=p)=(1−ρ)ρ^(p−1), p>=1. Given p, the p−1 free chain arcs are exactly uniformly independent bits, independently of the prefix and block interiors by the class decomposition. A proper-A block additionally has chain-empty mass (1−ρ)/(1−λ^-1)=φ^-2. The positive-chain conditional mean is 1/(1−ρ)=φ³, so the core remains finite in distribution even as the tournament order grows.

## Three cycles: size is an informative symmetry sensor

The two blocks are C3 (all marks) and W4 (proper marks). C3 gives Aut=C3; W4 gives trivial group by S76. For core size d=5 there is one of each, so exact class probability of nontrivial symmetry is 1/2 conditional on d=5 at every n>=6. For every feasible d>=6 the counts are 2^(d−5) versus 2^(d−6), so the conditional symmetry probability is 2/3 independent of d or n. This is a sharp two-bin symmetry read, stronger than the unconditional Fibonacci split. Specifically

    P(d=5) -> 2(1−ρ)/(2−λ^-1) = 0.2917960675...,
    P(d=5+j) -> (1−P(d=5))(1−ρ)ρ^(j−1), j>=1.

The total symmetry mass tends to φ^-1, the golden split of S76.

Uniform labelled sampling WITHIN THIS SAME SECTOR weights each class by n!/|Aut|, and therefore the symmetry probability is instead exactly F(2n−10)/[F(2n−10)+3F(2n−11)], tending to

    φ/(3+φ) = 0.3503729060....

At fixed size d5 the labelled tilt gives probability 1/4, at d>=6 gives 2/5. This is also the symmetry law of uniform *isomorphism classes of tournaments with a distinguished directed Hamilton cycle*: a nonidentity automorphism preserving a cycle as a cyclic order acts by rotation, and all C3 core symmetries fix the nonempty prefix, so their action on cycles is free. Every asymmetric class contributes3 pointed classes, every symmetric class contributes1. Thus the cycle-pointed measure agrees exactly with the labelled sector's type tilt. Do not confuse it with uniform unpointed classes.

## Four and five cycles, and a numerical connection made exact

For k=4 the two W4 proper blocks have equal weight and hence each probability 1/2, in fact at every n>=7. For k=5, W4 all-marks block versus three different W5 proper-mark blocks have limiting probabilities

    W4: φ/(φ+3);  each W5: 1/(φ+3).

Exactly one W5 block is the AT5 port pair; by KPS S10 it is the sole block giving three uniquely Hamiltonian deletions. Thus the deletion-count-3 probability tends to 1/(φ+3) and the deletion-count-2 probability to (φ+2)/(φ+3). The W4 mass for k5 equals the LABELLED three-cycle symmetry probability in the limit: both are φ/(φ+3), from the exact relative factor three in their rooted block weights. This is a genuine equality of two typed probability formulas, not a relationship merely from matching a number. Moreover the exact W4 mass at n is F(2n−12)/[F(2n−12)+3F(2n−13)], identical to the labelled three-cycle symmetry mass at order n−1, for n>=7. The finite order-shift identity is purely the Fibonacci core-convolution law.

Proof of the latter: the W4 all-mark block contribution is F(2n−12), each W5 proper block F(2n−13), by S75 or the convolution above. S76's symmetric/asymmetric counts at order n−1 are these exact two terms.

## Controls and archive links

BigInt convolution over all 4,560 feasible (n,d) pairs for n6..100 verifies the separate three-cycle counts F(2n−10), F(2n−11). At n10, uniform-class symmetry 0.6179775281 vs labelled/cycle-pointed 0.3503184713. The block-level formula and Binet give the infinite-distribution statements; no brute-force census of order100 claimed.

S193 stabilizer tariff, S197 path-pointed converse measure, Opus S74 Gaussian cut-arc clock and S75 binary-chain classification provide complementary physical interpretations. Here the core-size microcosm has geometric law and typed golden weights, while the whole prefix can grow without bound. This does not classify all k>=6 or prove Chan–Pak.
