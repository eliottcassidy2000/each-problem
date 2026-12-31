# S108f: exact top-succession deficit, not the false level identity

Source: [actual S108f code and output](https://github.com/eliottcassidy2000/math/commit/a04ec8f0aed3c23f3795ab9d6dd96fc60defecff). The archived proposed identity fails in its own output already at n=3. Distinguish anti-free marked successions from squared Walsh coefficients: the latter include opposite-direction signs before cancellation.

Let N=n-1, j>=1, d=N-j. Write M(n,j)=sum over anti-succession-free permutations pi of binom(s(pi),j). For a subset A of j forced ascending value-edges on the path of N edges, let e(A) be the number of edges outside its closed neighborhood. Inclusion-exclusion on descending edges gives
M(n,j)=sum_A sum_b (-1)^b binom(e(A),b)(d+1-b)!.
Indeed opposite adjacent forced edges are inconsistent, while every compatible signed edge set contracts to directed blocks with exactly (n-|A|-|B|)! orders. Same-sign adjacent marks are legal.

**Exact fixed-deficit coefficient:** put E=1+z/(1-z(1+y)), I=1+z+z^2/(1-z(1+y)). Then
M(n,N-d)=sum_b (-1)^b(d+1-b)! [z^d y^b] E^2 I^(N-d-1).
There are j+1 blank gaps among the j ascending marks; endpoint gaps of length l leave max(l-1,0) eligible descending edges, internal gaps max(l-2,0). Summing binomial choices gives the stated factors. All computations for fixed d use truncated polynomials of degree d, regardless of n (binary powering takes O(log n) multiplications). This replaces the archive's incorrect putative decoration bijection by literal blank runs.

**Sharp first relative loss for fixed d as n grows:**
M(n,N-d)/[(d+1)! binom(N,d)] = 1 - d^2(d-1)/[(d+1)N^2]+O_d(N^-3).
The singleton descending-edge term counts 2 binom(N-2,d-2)+(N-2)binom(N-3,d-3), times -d!. Divide by the baseline and expand. For b>=2, cluster B's indices by gaps at most two. For N>2d+2, no relevant cluster touches both endpoints. With c interior clusters and e endpoint clusters, their closed neighborhoods require at least b+2c+e blank sites. There are O_d(N^c) placements, so the contribution is O_d(N^(d-b-c-e))=O_d(N^(d-3)). This proves the remainder. d=0,1 are exact equality. d=2 gives 6 binom(N,2)-4 exactly. This is a top succession statistic, not an estimate of deterministic high Walsh degrees.

Independent full-permutation checks n=2..9, all j>=1, 36 matches. Example n=9, j=1..8: 165016,88088,29752,7064,1240,164,16,1. Replay enumerate permutations, then for each j sum (d+1-b)! with sign and binom(e,b) across all j-subsets of the N-edge path.

Connections: the [position-neighborhood transfer](https://github.com/eliottcassidy2000/each-problem/commit/bbc623dc670455cc15e227055ff6f8969496252c) fixes a named opposite-mark set; the [height-ratio-free clipping](https://github.com/eliottcassidy2000/each-problem/commit/4d9c4597e5a39887055f23a58f76b10d1f5ec707) similarly retains only a bounded local register but does not imply this combinatorial law. [No-revisit vs independent modes](https://github.com/eliottcassidy2000/math/commit/3564d8cbed535ffb1a7a803687bbd3256e3e17d9), [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943).
