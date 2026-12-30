# The interacting tournament's Rule 90 observer is a complete Pascal weight profile, not a complete state

Chronological transfer 678, index5325, [S268 actual interacting cells](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session268_composable_tournaments_20261111/automata/PROOF.md). Source constructs literal 10-vertex rigid cell types with counts w00=215, w01=179, w10=245, w11=201; every binary word x on a named cyclic array yields an ordinary tournament via ordered sum. The present result compares Rule90 with iterated parity differences; it is not a Rule30 prize solution.

Let S be cyclic shift, D=I+S over F2, A=S+S^{-1}=S^{-1}D² the Rule90 global matrix. Write |x| for Hamming weight. From the prime factors 43,67,179, the scalar H of the interacting x-tournament uniquely determines the counts n00,n11,n01=n10 respectively: these are v_43(H), v_67(H), v_179(H) (215=5·43, 201=3·67, 245=5·7²). Thus it determines |x|=n11+n01 and |Dx|=2n01, and conversely these two weights determine H at known ring order. As A^t=S^{-t}D^{2t}, the entire Hamilton scalar trace is equivalent to the entire cyclic binary Pascal-difference weight trace |D^j x|, j≥0. In particular first T+1 scalars determine exactly the weights through j=2T+1. This is an exact transfer from Rule90 to the parity part of the Gilbreath finite-difference register, not the absolute prime-gap evolution.

## Dyadic clock and genuine ambiguity
At N=2^a (a≥1), the shift ring is F2[u]/u^N, u=S+1. D is multiplication by u, A by a unit times u². Nilpotence index of Rule90 is N/2. For uniform x the first zero time τ thus satisfies P(τ≤t)=2^{min(2t,N)−N} for t≥0, including x=0 at t=0. The scalar H detects this time because the all-zero state has n00=N. No generic nonperiodicity can be inferred from the finite ring.

The complete Pascal-weight trace still loses genuine **nondihedral** states. On N=8 the words encoded by masks 27 and39 (least significant bit at site0) have identical derivative weights (4,4,6,4,4,8,0,0), but distinct minimal dihedral masks 27,39. For every N divisible by8, periodically repeating these two words preserves equality of every derivative weight (scaled by N/8) and preserves nondihedrality since their minimal period is eight. Thus no all-time scalar reconstruction even up to rotations and reflections at arbitrarily large dyadic orders.

There are exponentially many additional nondihedral collision pairs for any even N. For each balanced x, x+1 has the same (|x|,|Dx|), and A(x+1)=Ax, so every future read also agrees. For a fixed dihedral permutation π, x_{π(i)}=1−x_i has no solution if any cycle is odd, and otherwise exactly 2^{#cycles}≤2^{N/2} solutions. Union over at most 2N permutations eliminates ≤2N·2^{N/2} balanced words. Hence at least (binom(N,N/2)−2N·2^{N/2})/2 unordered complement pairs are indistinguishable forever and not dihedrally related (lower bound clipped at zero). They are distinct actual tournament classes by the S268 decoder.

## Exhaustive controls
For each N=2,4,8,16, enumerate masks 0..2^N−1, compute D repeatedly until order N, store all N Hamming weights, and minimize each mask under all shifts and reflected shifts. Exact table:
|N| distinct profiles | profiles containing >1 dihedral class | max labelled-word fiber |
|--|--|--|--|
|2|3|0|2|
|4|6|0|4|
|8|29|1|16|
|16|1835|367|128|
Replay uses PC(x)=population count, shift(x)=((x<<1)&(2^N−1))|(x>>(N−1)), x←x XOR shift(x). No random sampling. This matches all-time Rule90 because D^N=0 for these rings. The n=8 collision is first among dyadic orders. Non-dyadic orders not classified.

Peer parallel [first-crossing linear read tariff](https://github.com/eliottcassidy2000/each-problem/commit/4c2f20245fc0971f4eb8420040ef22898535e1a7) similarly separates a scalar decision from a full named receipt; here even every scalar time read can be blind. No transfer to Rule30 center-column nonperiodicity, half density, or computation prize without a new simulation respecting infinite boundary conditions. No Chan–Pak coverage claim.
