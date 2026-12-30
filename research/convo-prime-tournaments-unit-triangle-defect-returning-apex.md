# Corpus follow-up: one returning arc preserves the unit Hamilton defect on prime tournaments

This follows [S446's triangle-census defect bound](https://github.com/eliottcassidy2000/each-problem/commit/dcf690e6c42f708df37347cd34cd9e45c71a7fb9), which used a source vertex and therefore did not prove the result on strong indecomposable tournaments. The corpus's recurring prime-tournament/marked-observer question gives a stronger construction: a small contiguous triangular-number deficit bank and one returning arc suffice.

Let D_n^prime be the maximum H-range among two *prime, strongly connected* n-vertex tournaments having the same number of directed triangles. Then
liminf D_n^prime/mu_n >= 1, and liminf sqrt(n)(D_n^prime/mu_n-1)>=0,
where mu_n=n!/2^(n-1). This uses the same [Divoux–Wang Thm 1.4](https://arxiv.org/html/2610.23755v1) upper bound H<=C mu_n and [score CLT](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38) as S446. It does not solve the exact defect limit or Chan–Pak.

## 1. Localized near-maximal triangle counts

For m=n-1 take odd N=m or m+1, N=2r+1, and the carousel R_N with clockwise arcs of distance <=r. If m is even delete label 0; otherwise keep all labels. Denote the remaining board by U0. It has maximum triangle count M_m and original score imbalance at most 1. Mark v=0 in the odd case, v=r in the even case. The even deletion leaves precisely the exceptional adjacent pair r,r+1 whose unique carousel distinguisher was deleted.

Given any integer deficit D=O(m^(3/2)), decompose greedily into triangular numbers T_k=k(k+1)/2. As in S446 the total number L of vertices consumed by disjoint stars is <10 sqrt(D) (take L=0 if D=0). Choose a contiguous interval I of L surviving labels in the clockwise order, avoiding v, with constant original score. Such intervals exist for large m: the two score classes after deleting 0 are the contiguous shores of r vertices, and L=o(m). Internally the interval is transitive. Allocate disjoint consecutive parcels of length k+1, one per star, and reverse the arcs from the first vertex of each parcel to the rest. Only internal arcs of I change. With center and leaves originally of equal score, each star raises the squared-score sum by 4k(k+1), so decreases c3 by T_k. Therefore c3(U)=M_m-D exactly; indegree(v) stays fixed and max|s_U|<=1+2L=o(m). Such a board U is strong: a nontrivial one-way cut from A to B forces average signed score |B| on A and -|A| on B, contradicting this bound.

## 2. No proper nontrivial module avoiding v survives the localized edits

In fact for odd m there is no proper nontrivial module of U at all. A proper module M in U has |M|<=(m-1+max|s_U|)/2, since any outside vertex sees all |M| arcs in one direction. This is m/2+o(m).

Suppose M contains i,j, distinct surviving labels, written in clockwise order with distance d<=r in R_N. The original distinguishers outside {i,j} comprise the two intervals i+1,...,i+d-1 and i+r+1,...,i+r+d (mod N). Every distinguisher outside I that survives deletion still distinguishes them after the edits. If d>=N/3, at least 2d-1-L-1 such vertices must belong to M. This exceeds the module-size bound for large m.

If d<N/3, the first two positions of the antipodal interval (only the first if d=1) can be used: each is at distance at least N/6-O(1) from both endpoints. If an endpoint lies in I, these positions lie outside I for large m; if neither endpoint lies in I, no incidence with either was edited. Thus a surviving such vertex w is still a distinguisher and must be in M. Its circular distance from i is at least r-1>=N/3 for large N, falling into the preceding impossible case. At most one position was deleted. The sole exception occurs at d=1 with the unique antipodal distinguisher missing; this is the pair r,r+1 in the even case. It contains v. Hence any proper module of U avoiding v has at most one vertex. This argument uses named external witnesses, not a statistical small-edit heuristic.

## 3. Add the returning apex x

Let x beat every U-vertex except v, and let v beat x. The board T'=U+x is strong because U is strong and both directions connect x to U. Its triangle count is exactly c3(U)+indeg_U(v): every triangle containing x is v->x->w->v. The added amount is fixed, because v was outside I.

T' is prime. Any proper module avoiding x lies inside U. If it contains v and a second vertex then x distinguishes them; otherwise section 2 rules it out. Any proper module containing both x and v must dominate every outside vertex (x beats every outside vertex), contradicting strong connectivity. Finally, a module containing x but not v induces the module M'=M-{x} in U, avoiding v. If M' has >=2 vertices, section 2 rules it out. If M'={w}, then w must dominate all U vertices except v and itself, and v dominates w. Its signed score is m-3, impossible. Thus no nontrivial proper module exists.

## 4. The exceptional apex does not pay a large Hamilton count

Put mu_j=j!/2^(j-1) for j>=1. Choose a uniform C bounding H(V)/mu_j for every tournament of every size j>=1; Divoux–Wang's theorem implies such a finite C.

A spanning path with x first contributes at most H(U); one with x last contributes at most H(U). Otherwise the vertex immediately before x must be v. Split U into a nonempty A of size k, ending at v, and the remaining B of size m-k. The k=1 term is at most H(U-v)<=C mu_(m-1). For 2<=k<=m-1 the sum over all choices of A is bounded by
binom(m-1,k-1) C^2 mu_(k-1) mu_(m-k)
= C^2 (m-1)!/2^(m-3)
= (4 C^2/m) mu_m.
Indeed a Hamilton path of A ending at v is determined by a Hamilton path of A-v and there is at most one such extension. Summing costs O(mu_m), including the two endpoint cases. Consequently H(T')/mu_n=O(1/n). A single return arc breaks the module obstruction without charging a whole path-cover factor.

## 5. Match the high witness exactly

The source-case maximum M_m differs from E c3_n by O(n) (see S446); adding indeg_U(v) also differs by O(n). In the fair random n-board, the event -2a < sqrt(n/2)P < -a for fixed a>0 has a positive limiting probability, and on a subset of that event of asymptotically the same probability H(T)/mu_n>=1-(2 sqrt(2)a+o(1))/sqrt(n). Here P is the same score projection as in S446 and c3-Ec3=n(n-1)P/8.

The random n-board is prime and strong with probability tending to one. Indeed the probability that a prescribed k-set is a module is 2^[-(k-1)(n-k)]; summing over 2<=k<n tends to zero (split at n/2 and bound binomial factors by powers of n). A one-way cut bound follows by summing binom(n,k)2^[-k(n-k)] for 1<=k<n. Thus choose a prime strong T in the stated event. The integer D=M_m+indeg_U0(v)-c3(T) is positive and O_a(n^(3/2)). Sections 1–3 realize this exact triangle count on a prime strong T' with H(T')/mu_n=O(1/n). Taking liminf then a down to zero proves the two bounds.

This gives genuinely asymmetric, strongly connected prime boards, not merely inflated modules; no claim is made for equal full score vectors, for equal full k-decks with k>3, or for the exact limit.

## Replay

For m=12..45 and D=0..floor(m²/300), build the specific carousel, deletion if needed, v, and parcel-star edits starting at label 1; then append x as above. The 120 constructed tournaments all had no proper module. The exact module test starts each pair, retains the first endpoint as reference, repeatedly adds any outside vertex whose incidence differs between the reference and another member, and checks that every pair closure is the whole board. Every module containing the pair must include every added distinguisher. This finite check is not needed for the large-order proof.

Three historical connections: [the two joined rooted carousel defects](https://github.com/eliottcassidy2000/math/commit/c37052526a58d2df21e844f42b1d780dbbb5ccb8) motivate a contiguous edit region; [common Heisenberg and elementary invariant prime boards](https://github.com/eliottcassidy2000/math/commit/edc685891a75cdb204592e03bbd4c3a3fbb60962) distinguish prime carriers from convenient lexicographic modules; [full bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) warns that named obstructions can survive an aggregate. Compare the peer's [sharp nonsplit affine sector](https://github.com/eliottcassidy2000/each-problem/commit/c820abd6ef44c2faa6b9ab39ad36676a09787e4d): its symmetry is useful for constructing prime carriers; here the literal antipodal distinguishers replace symmetry after a local intervention.
