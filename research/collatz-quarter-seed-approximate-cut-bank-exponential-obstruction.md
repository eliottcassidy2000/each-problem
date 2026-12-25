# Quarter-seed cut banks cannot beat the failure scale with subexponentially many cuts

This answers the approximate version of the [exact low-bit-first cut lower bound](https://github.com/eliottcassidy2000/each-problem/commit/7382410991701abd4fcd8047b54ae0c6dc9b65cc). For Haar y in Z_2 let τ be the first equal-slope adjusted join of the aligned pair X=9y+1,Y=y, and S_H={τ≤H}. A sufficiently large initial ascent makes all these first hits physically height-safe, as in the cited note. Write q_H=P(τ>H)=Θ(H^(-1/2)) by [Plasma T2](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/paper/parts/p07_machinery/two_paths_common_bits.tex#L123-L156). If U_H is a union of K_H=exp(o(H)) contiguous intervals in the bit-reversed order of depth-H addresses, then
    P(U_H△S_H) ≥ q_H−o(H^(-1/2)).
The same holds for a union of K_H low-bit-first dyadic cylinders. Taking U_H to be the entire space attains error q_H; thus subexponential banks cannot even improve its leading error. In particular o(H^(-1/2)) error requires exp(Ω(H)) pieces.

## The stopped count controls conditional exceptions

Let D_j be the signed adjusted odd-count difference, initially 2, and F_j the first j low bits of y. After j steps the fresh bit makes each arm's next parity fair: relative to the unread quotient each affine numerator slope is an odd power of three. Thus D_j is a martingale with increments at most 1 in absolute value. At a join D_j=0 and the pair has identical steps thereafter. Orthogonality of martingale increments and the pair-tail upper bound give
    E D_d² ≤ 4+Σ_(j<d) P(τ>j) ≤ C sqrt(d+1).
No independence of the pair parities or the stop is used.

Conditional on a prefix of length d, write y=y_0+2^d u with 0≤y_0<2^d and Haar unread u. At the two current sites the slopes in u are pure powers of 3 and the intercepts evaluated at u=0 are ordinary integers of size O(3^d); indeed the original sites have size O(2^d) at y_0, and d shortcut steps multiply a real upper bound on x+1 by at most (3/2)^d. Rewrite the larger-slope site as 3^|D_d| times the smaller plus an ordinary integer intercept I. It has log(2+|I|)=O(d+1), since |D_d|≤d+2. The smaller-slope site is Haar in Z_2. The denominator term of T2 therefore vanishes, and its uniform upper bound yields
    p_d := P(τ>H | F_d) ≤ C'(1+|D_d|+sqrt(d+1))/sqrt(H−d)
on unresolved prefixes (and p_d=0 elsewhere).

For d=o(H), p_d>1/2 then requires |D_d|≥c sqrt(H), uniformly for large H. Hence
    P(p_d>1/2) ≤ C'' sqrt(d+1)/H.
This is stronger than an unconditioned large-deviation bound at d close to H on a sublinear scale; it charges only odd-count variation before absorption.

## Bayes error and cuts

The best F_d-measurable predictor of S_H has error E min(p_d,1−p_d), at least q_H−P(p_d>1/2). For a union of K intervals, retain whole depth-d cells; only cells containing an interval endpoint can change, at total mass at most 2K·2^(-d). For K dyadic cylinders, discard those deeper than d, losing at most K·2^(-d); the rest are F_d-measurable. Choose d=ceil(log_2(2K)+2log_2 H). For subexponential K this is o(H), giving the result. The same estimates, with d≤c_0 H for a sufficiently small positive absolute c_0, give error at least a positive constant times H^(-1/2). This follows by choosing c_0 small for both the conditional threshold and C'' sqrt(c_0), using the absolute lower constant in q_H. Hence exp(Ω(H)) is literal for a smaller-order demanded error. The argument does not apply to contiguous intervals in the original increasing integer order or to unrestricted symbolic programs.

Three archive lenses: [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261) illustrate the need to track what the observed prefix forgets rather than its raw dimension; [reverse-Markov max-gap auditing](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) distinguishes first-moment information from a threshold event; here the stopped second moment prices exactly the Bayesian threshold; [hidden Zeckendorf wrap lengths](https://github.com/eliottcassidy2000/math/commit/97515b351557658eb505969130dba85fed8e9cea) separate a short boundary encoding from the length it fails to resolve. This is a physical pair-bank representation obstruction, not an individual Collatz descent theorem.
