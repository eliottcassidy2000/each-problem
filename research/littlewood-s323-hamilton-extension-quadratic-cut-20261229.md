# S323 — exact Hamilton extension is a named quadratic cut functional

Source [S323](https://github.com/eliottcassidy2000/math/commit/6db2550ecf3e90d6779efebadcb0f1df9d253414). The inductive free-bit layer is exact as a bijection of marked tilings. The proposed compression by score or layer weight, and the inshat counting assertion, are not exact. We give the necessary additional register, which is only quadratic in the number of attachment vertices.

## 1. Two-path register and exact extension polynomial

Fix a tournament T on n named vertices and add v, with x_i=1 iff i→v, otherwise v→i. Let H=H(T); E_i and S_i count its directed Hamilton paths ending and starting at i respectively. For i≠j, let K_ij count ordered pairs (P,Q) of nonempty vertex-disjoint directed paths whose union covers T, with P ending at i and Q starting at j.

Every directed Hamilton path in T+v uniquely falls into three classes: v at the start, v at the end, or v in the interior cutting the remaining order into two paths P,Q. Hence
 H(x)=sum_i S_i(1−x_i)+sum_i E_i x_i+sum_(i≠j) K_ij x_i(1−x_j).
No arc between i and j is required: if i does not beat j, deleting v leaves an orphan order not counted by H(T). This is the missing register in the archive.

Set l_i=E_i−S_i+sum_(j≠i)K_ij and w_ij=K_ij+K_ji for unordered pairs. Then
 H(x)=H+sum_i l_i x_i−sum_(i<j) w_ij x_i x_j.
All w_ij are nonnegative. Insertion of v into every old Hamilton path is always possible at least once: insert at the front if v beats the first, at the end if the last beats v, otherwise at a consecutive i→v→j transition. Selecting one such insertion for each old path gives an injection because deletion recovers that old path. Thus H(x)≥H for all x, in particular l_i=H(e_i)−H≥0. By Rédei's parity theorem all H(x) are odd, so each l_i and w_ij is an even integer (take one-bit and two-bit finite differences).

This is an exact submodular Boolean function of the new layer: every mixed second difference is −w_ij, independent of the other bits. It has a weighted cut representation with a named linear field h_i=l_i−(1/2)sum_(j≠i)w_ij:
 H(x)=H+(1/2)sum_(i<j)w_ij|x_i−x_j|+sum_i h_i x_i.
Since H(1)=H(0)=H, sum_i h_i=0. In particular
 H(x)+H(1−x)=2H+sum_(i<j)w_ij|x_i−x_j|,
 H(x)−H(1−x)=sum_i h_i(2x_i−1).
Thus the complementary sum reads the exact weighted cut, and the complementary difference reads a signed endpoint field. These are different from the scalar weight of a layer. Optimizing the new-vertex count is a specific weighted cut-plus-field problem, without assuming arbitrary weighted cut instances can arise from tournaments.

Only 1+n+binom(n,2) exact evaluations at zero, singleton and pair attachment masks recover every coefficient; for a pinned chart first fix the mandatory base arc and take these evaluations on its n−1 free coordinates. The result is an O(n²)-size exact transfer register for a fixed named core. Its computation can still be expensive; it does not assert an efficient all-core enumeration or closure of updating that register after successive vertex additions.

## 2. Inshat parity was automatic, and exact counts can err in either direction

Use the archive's s_i=1 if v beats the i-th vertex on one old Hamilton path (complement of x along the path). Its inshat equals boundary s_1+(1−s_n) plus both directions of sign transitions. Modulo two the transition count is s_1+s_n, so inshat≡1 for *each individual old path*. Summing over old paths gives H(T) mod2=1, always equal to the odd H(T+v). This is no evidence of an exact numerical transfer.

Only 0→1 transitions of s are legal internal insertions. The other transitions counted by inshat are not legal insertions; the true extended count additionally has the orphan path pairs from K whose endpoints lack the joining arc in T. These two errors can have either sign. Explicit smallest witnesses (row mask bit j=1 means arc i→j, x mask bit i=1 means i→v):
- transitive core [6,4,0], x=4: H(T+v)=5 but the archive inshat sum=3 (there are 3 true orphan paths);
- cyclic core [2,4,1], x=1: H(T+v)=5 but inshat sum=7 (there are no orphan paths).
Thus the claim that the archive count simply overcounts is false as well. The ordered-cover formula counts exactly without cancellations.

## 3. Collision after score and layer weight, even with pinned base arc

Take the SAME core T with row masks [6,12,8,1], Hamilton order 0→1→2→3, scores (2,2,1,1). Append the new vertex 4. Both attachment masks x=9 (old vertices 0,3 beat v) and x=10 (1,3 beat v) have weight two and the mandatory base arc 3→4. Both new tournaments have sorted score (1,2,2,2,3), yet H=11 and H=13 respectively. This refutes a deterministic transfer from the full fixed parent class plus new-layer weight plus sorted new scores. It also refutes any coarser parent-score/H-only register with that layer information. The response depends on the named two-path contacts.

## 4. Exact mod-four extension law (parallel confirmation)

Compare the independent [signed 24-clock and general quadratic bias](https://github.com/eliottcassidy2000/each-problem/commit/01734defd3aa4c2276aa9a306dc992929a5ac319), which establishes this same general bias principle and the more explicit transitive-ear period. The new contribution here is the integral two-path coefficient and cut/field interpretation, not the quadratic bias theorem.

The normalized increment q(x)=(H(x)−H)/2 modulo two is a binary quadratic form, with polar alternating matrix M_ij=w_ij/2 mod2 off diagonal and zero diagonal. The signed bias E_x(-1)^q(x) under uniform independent free attachments is zero if q restricted to ker M is nonzero, otherwise it has absolute magnitude 2^(−rank(M)/2). Proof: on the radical q is linear; translating by a radical vector with q=1 flips the sum and proves zero. If q vanishes there it descends to a nonsingular alternating quadratic space. Squaring its Walsh sum and substituting y=x+a leaves the character sum over x, zero except M a=0. On the nonsingular quotient only a=0 contributes, giving the stated magnitude. Thus this named quadratic cut bank also gives an exact arithmetic detector, not merely the oddness of every extension. Fixing an adjacent mandatory bit restricts the polynomial to the remaining affine cube; the same magnitude statement applies after subtracting its constant, which affects only the sign.

Connections: [S322 interval derivative](https://github.com/eliottcassidy2000/each-problem/commit/644ba6b47fc4f9761c3164100689a25153ec26b6) explains how to keep named layer bits; [S319 marked score parity](https://github.com/eliottcassidy2000/each-problem/commit/8421d5edd1d67533e7dffaa541893b940d076984) separates the actual named read; [S317 signed Fourier bridge](https://github.com/eliottcassidy2000/each-problem/commit/062820fc4ff6f4752ae2da0db246cbdeead35240) represents class functions by explicit graph supports. The exact degree-two transfer concerns one appended vertex, not an all-height Chan–Pak compiler.

Independent review: PASS on the ordered-cover decomposition, integer coefficients, submodularity and complementary identities, and all three counterexamples.