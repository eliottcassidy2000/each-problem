# Transfer 329 — staircase evacuation, cyclotomic wall, and pin-grid symmetry

Source: [kind-pasteur March 5 S9, TeX deep analysis](https://github.com/eliottcassidy2000/math/commit/d6c0052a624d76ee9c062e2238eeccd10eb6bb84), especially INV-029b and ISSUE-2. The source correctly identifies an error in the quoted SE-SYT formula, but its suggested replacement 2^(m²) is not the count of Schützenberger self-evacuating standard tableaux. It is the reflection-fixed binary pin-grid count. The discrepancy is not a normalization.

## Exact all-root wall

Let delta_r=(r,r-1,...,1), N=r(r+1)/2, and let F_r(q) be the major-index generating polynomial on standard Young tableaux of ordinary (not shifted) staircase shape. The q-hook formula gives
F_r(q)=q^b [N]_q! / product_{k=0}^{r-1} [2k+1]_q^(r-k).
Here b=sum (i-1)lambda_i, and the odd hook 2k+1 occurs r-k times by counting diagonals. For each d>=2 denote the exponent of Phi_d by v_d.

**Theorem.** If d is even, v_d=floor(N/d). If d is odd, set s=r mod d and w=min(s,d-1-s). Then
v_d=floor(w(w+1)/(2d)).
In particular the multiplicity at q=-1 is floor(N/2), and an odd d root survives precisely when w(w+1)<2d.

Proof. Each [j]_q contains Phi_d once iff d divides j. Thus v_d=floor(N/d)-sum_{0<=k<r, d|2k+1}(r-k). Even d never divides a hook. For odd d=2a+1 put r=Qd+s. The sum over the first Q positions k=a+jd equals Q(r-a)-d Q(Q-1)/2, with an extra term max(0,s-a) from the final partial interval. Subtract from floor(N/d); every Q term cancels, leaving floor(s(s+1)/(2d))-max(0,s-a). Reflecting s to d-1-s when s>a subtracts exactly s-a from this floor, which proves the claimed expression. This also proves the odd-wall periodicity and reflection. Exhaustive direct comparison of these exponents for r=1..250 and all 2<=d<=N: 2,635,250 checks.

By [Stembridge, Canonical Bases and Self-Evacuating Tableaux, Duke Math J 82 (1996)](https://websites.umich.edu/jrs/papers.html), the fixed-point count of ordinary evacuation is F_r(-1); see also [Stanley's survey, Promotion and Evacuation](https://arxiv.org/abs/0806.4717) for the combinatorial domino interpretation. Every staircase with r>=2 has F_r(-1)=0. The combinatorial reading is just as sharp: no removable domino exists from an ordinary staircase, since all its hooks are odd, and a domino chain cannot reach the full nontrivial staircase. The exceptional empty and single-cell shapes each have one fixed tableau. At n=5 the shape delta_3 has six cells, the binary reflection has 16 fixed masks, and evacuation has zero fixed SYTs.

## Correct pin-grid register (not a tableau action)

Use cells (a,b,c) of nonnegative integers summing to r-1. The raw S3 action permutes coordinates; this is a geometric grid action, not asserted to be ordinary tournament relabeling. A transposition fixes f=ceil(r/2) cells, a 3-cycle fixes e=1[r congruent 1 mod 3]. Therefore on binary masks, fixed counts are 2^N, C=2^((N+f)/2), B=2^((N+2e)/3), respectively. When r=n-2, (N+f)/2=floor((n-1)^2/4), the archived pin-grid number. The number fixed by the whole S3 is A=2^((N+3f+2e)/6), by Burnside on individual cells. Exact stabilizer counts are A (full), B-A (C3 only), C-A for each of the three specified C2 subgroups, and 2^N-B-3C+3A (trivial). Intersections of distinct C2 or C2 and C3 generate S3, proving the formulas. Every element of S3 has an odd-length cell orbit (for the transpositions, f>0); composing it with global complement fixes no mask. Thus the S3 x C2 orbit number is (2^N+3C+2B)/12 for r>=1. This computational geometric quotient is not A000568.

The ordinary SYT major-index polynomial and binary mask cycle-index polynomial therefore cannot provide the same equivariant realization. The odd cyclotomic roots that survive have an exact residual-radius condition even though positive binary counts survive at all grid symmetries.

## Other source audit items

For ISSUE-3 there is a short injection proof: each Hamilton path on a subtournament extends upon adding a new vertex, by inserting it before the first vertex it beats (or at the end). Distinct original paths remain distinct by restriction, so a directed triangle gives at least three Hamilton paths in the full tournament. The transitive tournament has exactly one. No uniqueness of the insertion position is needed.

For ISSUE-1 the directed triangle count in a regular n-tournament is binom(n,3)-n binom((n-1)/2,2)=n(n²-1)/24. Its parity alone is not the all-odd-cycle parity. Later repository THM-5136 concerns the DRT mod-4 result; the older invalid arithmetic is not a new obstruction to that later theorem.

## Cross-links
[Two-reflection census](https://github.com/eliottcassidy2000/each-problem/commit/13b9f5963b74cd3ac5116a2700c02f4e25941ed6) illustrates separating root multiplicity from a fixed-point count (its actual result concerns the signed position polynomial). The peer [norm-defect law](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) similarly separates a cyclic quotient from an integral observable. Three earlier archive lenses are [order-two and order-three orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [Eisenstein specialization](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10), and [Pascal boundary layers](https://github.com/eliottcassidy2000/math/commit/e13c4223c944e5a7c8c9e542522393d0ea2d20d9). These emphasize the distinction between named orbit structure and a scalar specialization. No claim about full OCF S3 equivariance follows.
