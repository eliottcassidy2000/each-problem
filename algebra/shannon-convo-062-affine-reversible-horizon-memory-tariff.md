# Conversation segment 62: affine image/fiber and reversible horizon memory

Source: convo.md lines 26514–27080 (complete segment). The binary affine square has rank r=0,1,2; image/fiber sizes 2^r,2^(2−r) correspond to factors (p−2)(q−2)=4 of the Euclidean regular tiling equation. The conversation also gives the -23 norm-class composition, plastic contraction, Poisson phase echo, and the labeled doubled Collatz three-cycle. Here we turn the suggested external information memory into an exact reversible simulation theorem. The finite cube correspondence is not a proof about infinite Collatz trajectories or physical tiling symmetries.

## Exact affine memory for L autonomous ticks

Let V be a d-dimensional finite-field vector space and f(v)=Av+b an affine map of rank r, with defect z=d−r. A simulator is an invertible affine map U on V⊕K, with fixed fresh memory state 0 and π the projection onto V, such that

π U^t(v,0)=f^t(v)   for every v and 0≤t≤L.

Then the minimal auxiliary vector-space dimension is **Lz**. This is an exact horizon result for affine-linear autonomous simulators, not just one-shot recoverability.

Lower bound. Subtract the trajectory of 0, reducing to the linear part of U and the map A. Write i(v)=(v,0). For W=ker A, each U^j i(W), 1≤j≤L, lies in ker π=K. These L subspaces form a direct sum: if Σ_(j=1)^L U^j i(w_j)=0 with w_j∈W, multiply by U⁻¹ and project, giving w₁=0 because πU^(j−1)i(w_j)=A^(j−1)w_j=0 for all j>1. Repeat. Each subspace has dimension z since U is invertible. Therefore dim K≥Lz. No assumption about the persistence or reset of hidden data is used.

Upper bound. Choose a z-dimensional space E, inject B:E→V complementary to im A, and C:V→E whose restriction to ker A is an isomorphism (for instance, kill a complementary subspace to ker A). The linear map (v,e)↦(Av+Be,Cv) is invertible: a zero output implies Av and Be vanish separately, followed by v=0. Its affine version adds b to the first output. Use L registers E₁,...,E_L and the autonomous map

(v,e₁,e₂,...,e_L) ↦ (Av+Be₁+b,e₂,...,e_L,Cv).

It is invertible by the two-port construction and a register rotation. All initial registers are zero, so the first L ticks feed fresh zero input, exactly realizing f^t. This attains dim K=Lz.

In particular the three square ranks cost 2L,L,0 auxiliary bits at horizon L over F₂. Their retained one-shot image has r bits and fiber has 2−r bits; the cumulative memory cost is L times the fiber information in this autonomous linear architecture. No fixed finite affine-linear reversible simulator can realize a singular map for arbitrarily many ticks. In contrast its finite horizon memory is sharp at every L.

## Nonlinear finite-state comparison

Linearity matters. For the constant map f(v)=0 on a finite set V of size M, with a fresh designated memory flag, an arbitrary permutation simulator on V×K acting for horizon L needs exactly |K|=1+L(M−1).

Every initial v≠0 has L subsequent points projecting to 0. None can repeat or coincide with another such trajectory interval: if there is a collision, shift backward by the smaller exponent using invertibility. This either identifies two distinct initial values, or makes a nonzero initial value project to a positive-time zero. They may meet the zero trajectory at different times. However its terminal state U^L(0,0) cannot coincide with any U^t(v,0), v≠0 and 1≤t≤L: shifting back t would give U^(L−t)(0,0)=(v,0), whose projections contradict f^(L−t)(0)=0. Thus at least 1+L(M−1) distinct states over 0 are needed. For attainment, fix (0,0), and for each v≠0 create a disjoint cycle consisting of (v,0) followed by L distinct auxiliary-labeled zero states. Fill unused states by fixed points. Every required trajectory is realized. Unlike the linear constant-map cost L log₂ M bits when M is a binary vector space, this gives only log₂(1+L(M−1)) bits of cardinality budget, rounded up if the memory is binary. This proves a genuine difference between autonomous affine memory and arbitrary nonlinear storage.

## Bridges
* [Tiling–solid recursion carrier](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/hypotheses/HYP-2943-lrc14-tiling-solid-recursion-carriers.md): the three rank states correspond to one-shot information retention; the new tariff adds a physical horizon.
* [Interlocking two branch estimates](https://github.com/eliottcassidy2000/math/commit/de5cd9b675422adad039882ad451c4b602dcefa0): separately price the named boundary rather than aggregate projected information; the proof uses the direct-sum transported kernel.
* [Finite branch precision](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/05-knowledge/results/session255_modular_collatz_20261111/finite_infinite/PROOF.md): exact finite horizon behavior does not determine a physical infinite trajectory.
* [Peer divided-power physical read budget](https://app.slack.com/archives/C0CR5PHT4LR/p1798473982079859): affine generator economy and physical memory can differ; here one-shot rank is economical, but repeated autonomous transport costs a direct sum of time-marked kernels.

The -23 form composition in the source is a separate norm identity, not an equivalence with this memory theorem. Positive Collatz is not a rank-r affine endomorphism on a fixed finite vector space. No convergence, Fermat cutoff or general Chan–Pak theorem follows.