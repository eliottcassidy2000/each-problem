# S325 — shifted triangle gluing, exact repetition chain and low-rank matrix law

Source [S325](https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18). The triangular-number identity is correct but its matrix code drops smaller range-two cells and leaves an upper strip empty, so the printed matrix determinant census is not a census of the advertised 512 distinct order-three squares. Independent-pair, shared-level, and nested-prefix constructions must be distinguished.

## 1. Corrected full square and compatibility equations

Put d=n−2. On the d×d square (zero-based indices), larger n-tiling tile (i,j), j−i≥2, maps to (j−2,i) in the lower triangle including diagonal. Smaller (n−1)-tiling tile (i,j) maps to (i,j−1) in the strict upper triangle. Both maps are bijections to their specified cells: j−2≥i, j−1>i, and the ranges are exactly the corresponding triangular regions. The source's upper formula (i,j−2) instead collides with the diagonal on each of the d−1 range-two tiles, loses those bits under its r<c guard, and never reaches column d−1. At d=3 the 512 independent pairs were actually measured with only 128 distinct binary matrices (four repetitions each); the last column's two upper slots are always zero.

With the correction, independent n- and (n−1)-tilings give every binary d×d matrix exactly once, by the identity binom(d+1,2)+binom(d,2)=d². Their matrix statistics are statistics of an encoding of two independent objects, not a dynamical relation.

If the smaller tiling MUST be the marked prefix obtained by deleting the last vertex, then it is precisely the first d−1 rows of the larger lower triangle. The square M satisfies
 M[i,j]=M[j−1,i]   (0≤i<j≤d−1).
These are independent pair-equality constraints on disjoint pairs of cells. The last lower row of d cells is unconstrained (the insertion layer); diagonal cells on earlier rows are range-two atoms, not insertion bits at the final level. Thus the compatible square space has dimension binom(d+1,2), while the independent space has dimension d².

The code is exactly binom(d,2) length-two repetition blocks and d singleton bits, on explicit named coordinates. The Hamming distance of any square to compatibility equals the number k of mismatched pairs, and exactly 2^k nearest compatible matrices occur (choose which entry to change for each). For a uniform independent square, k is Bin(binom(d,2),1/2); compatibility probability is 2^(-binom(d,2)). Exact deterministic physical entry queries to verify compatibility have worst-case budget d(d−1): on a compatible input every paired entry must be read, because a flip at an unqueried paired site destroys compatibility and leaves the transcript unchanged. No singleton read is necessary.

## 2. The nested square chain is an odd-length repetition code

A chain of squares S_1,...,S_D merely sharing each full tiling with its neighbor, with no restriction relation between levels, has independent tilings of sizes 1,...,D, hence dimension sum_r binom(r+1,2)=binom(D+2,3), not binom(D+1,2). The largest tiling determines all earlier ones precisely when imposing the nested marked-prefix relation at every step.

With that relation, index a newly introduced bit by insertion row r=1,...,D (there are exactly r bits in that row). It occurs once as a larger-tiling entry in each S_s with s≥r and once as a smaller-tiling entry in each S_s with s≥r+1. Total multiplicity 2(D−r)+1. Every square cell is a copy of exactly one such bit, so the literal concatenated physical chain is a direct sum of odd-length repetition codes. Total cells sum_s s²; independent bits sum_r r. Its exact Hamming weight enumerator is
 W_D(z)= product_{r=1}^D (1+z^{2(D−r)+1})^r.
For two compatible chains their distance is the weighted number of top-tiling flip positions, with each insertion row weighted by its physical multiplicity. All incompatible chains have a unique nearest nested compatible chain by taking the strict majority within each (odd-sized) repetition fiber. For ≤t arbitrary individual cell corruptions, each insertion bit with length 2(D−r)+1>2t is certified correct; bits in the newest rows do not have that protection. This is a history-dependent repair guarantee, not a compression of arbitrary labeled tournaments or a claim that 64 raw bits can universally replace a larger data bank.

## 3. Exact rank-extension border and full-rank flags

Now work over F2 and choose all independent larger-tiling bits fair. For compatible nested matrices the next border is exactly
 M_(d+1) = [[M_d, M_d^T e_d], [v^T,alpha]],
where e_d picks the last row of M_d, and (v,alpha) is a fresh uniform (d+1)-component row. Thus the added upper column is determined by the old last row, not a new independent random vector.

If r=rank M_d and eps=1[M_d^T e_d not in col M_d], then the already determined top block has rank r+eps. The random bottom row lies in that row space with probability 2^(r+eps−d−1), giving conditional next rank r+eps; otherwise next rank r+eps+1. In particular:
- if M_d invertible, next full-rank probability exactly 1/2; the Schur complement must be 1, i.e. alpha=1+v^T M_d^(-1)M_d^T e_d in F2.
- if rank d−1, a next invertible rung is possible iff eps=1, then probability 1/2;
- below rank d−1, no one-step full-rank repair.

Consequently the probability that every leading square S_1,...,S_D is nonsingular is exactly 2^(−D), and the number of corresponding nested top tilings is 2^binom(D,2). Choose each fresh row's d earlier coordinates freely and its final bit uniquely to keep the Schur complement 1 (base S_1=[1]). This is an exact border-constrained flag count, not the probability that only the final matrix is invertible.

## 4. Closed rank-one count

For d≥1 a nonzero rank-one matrix over F2 has its unique factor form M=u v^T with u,v nonzero binary vectors. Compatibility says u_i v_j=u_(j−1) v_i for all i<j. Let a be the first nonzero index of u.

If a=d−1 then u is the last unit vector; all compatibility constraints are automatic and v can be any nonzero vector, giving 2^d−1 matrices. If a<d−1, every v_i before a must vanish (use j=a+1), and v_a=1: if v_a=0, the first nonzero v must be after a, violating the equality with i=a. The equalities for i=a then give v_j=u_(j−1) for j>a. For a<i<j the remaining equations become u_(j−1)(u_i−u_(i−1))=0. In particular a 0→1 step on u between positions a and d−2 is forbidden by setting j=i+1. The condition is exactly that this suffix consists of an initial nonempty run of ones followed by zeros; all remaining equations hold, since a 1→0 step has no later nonzero u before d−1. The last entry u_(d−1) is unrestricted. For this a there are 2(d−1−a) choices. Summation gives the exact count
 # compatible rank-one squares = 2^d−1+d(d−1).
The zero matrix is unique. This is a literal rank count inside the compatibility space, not the usual generic square rank distribution.

Exact binary enumeration through d=6:
- d=1 ranks 0..d: 1, 1.
- d=2 ranks 0..d: 1, 5, 2.
- d=3 ranks 0..d: 1, 13, 34, 16.
- d=4 ranks 0..d: 1, 27, 192, 564, 240.
- d=5 ranks 0..d: 1, 51, 704, 6124, 17888, 8000.
- d=6 ranks 0..d: 1, 93, 2082, 38464, 361664, 1167488, 527360.
The enumeration generated each lower-triangular bit once, copied it to the shifted upper counterpart whenever its lower row index was <d−1, and performed F2 Gaussian elimination. This counts 2,131,018 matrices across all six sizes; the explicit small-rank formula is independent of enumeration. A rank-only Markov design at higher ranks still needs the named col-space test above; we do not assume eps is a function of rank.

Connections: [S322 triangular derivative](https://github.com/eliottcassidy2000/each-problem/commit/644ba6b47fc4f9761c3164100689a25153ec26b6) describes the actual insertion row; [S323 named extension](https://github.com/eliottcassidy2000/each-problem/commit/1618b196a26283abd18f336d9f16081e81d72a20) retains its attachment bits; [S324 compression audit](https://github.com/eliottcassidy2000/each-problem/commit/0c34f4aa4b11dc08e4c7ed89cbfbc03d420c807e) distinguishes raw information from a repeated chart. The peer's [reflection-fixed odd-part polynomial](https://github.com/eliottcassidy2000/each-problem/commit/a3705086a91195c5fcb6a0eb723211d3f3acd37b) arises from mirrored inversion weights; our odd powers instead arise from literal duplicated row histories. No global Chan–Pak or Collatz proof follows.

Independent review: PASS on indexing, disjoint compatibility constraints, exact query cost and nearest-point code, nested weight enumerator, and rank-extension/flag formula. The rank-one count is proved separately and agrees with the full small census.