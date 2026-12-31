# Claim B refined: positive cut quotient and an exact named defect ledger

Historical source [kind-pasteur S10](https://github.com/eliottcassidy2000/math/commit/6f4b270b34cc581fa3901d68d4ade10234eaf1db). Read commit, THM-016 induction and the creative-hypotheses script's H5, H6, H8, H9, H10. This answers H6 (the quotient at -1) and localizes H10 more strongly than the alternating sum. It is separate from the OCF bridge already supplied in [transfer775](https://github.com/eliottcassidy2000/each-problem/commit/12a120f84d1a8ef8cd77db158c870e97dd464dd8).

## Exact local decomposition

Let W have n≥1 vertices and fixed root v. Write h_start(S,v), h_end(S,u), H(S), and P_{v,u}(S) for weighted ordinary Hamilton paths, including the singleton convention, H(empty)=1. Use a commutative ring. Set

A_k = sum_(S contains v, |S|=k+1) h_start(S,v) H(W minus S), 0≤k<n.
D_k = sum_(S contains v, |S|=k+1) sum_(u in S) P_{v,u}(S) h_end((W minus S) union {u},u), 0≤k<n,
and D_n=0. In particular D_0=h_end(W,v), D_(n-1)=h_start(W,v).

The D_k register is a literal two-arm path on all vertices, both arms pointing toward the same marked meeting vertex u. They have disjoint interiors. The first arm has k edges. This counts the named orientation class; it is NOT a path with all edges pointing forward unless one arm is empty.

**Theorem.** In a tournament (weighted complement condition) A_k=D_k+D_(k+1) for every k independently.

Proof: choose the first path from v to u on S, and a path on the rest ending at w. If rest is empty the equality is immediate. Otherwise multiply this pair's weight by T(w,u)+T(u,w)=1. Its first term joins the second arm to u and produces D_k. Its second term extends the first arm to w, with the second arm ending at w, and produces D_(k+1). Both operations have exact inverse: remove the last edge of the respective arm. For literal tournaments the alternatives are disjoint, hence a bijection, not merely cancellation by signed sums. For weighted tournaments it is an identity over every commutative ring; if weights are nonnegative the D_k are nonnegative. No use of arc orientation within the other path except its own weight.

## The positive quotient and sharp partial sums

Let B_v(y)=sum_(k=0..n-1) A_k y^k. This is the reciprocal of H6's original F_v(x)=sum_S x^|S| H(S) h_start(W minus S,v), where S excludes v: F_v(x)=x^(n-1)B_v(1/x).

The local decomposition gives
B_v(y)=h_end(W,v)+(1+y) sum_(k=1..n-1) D_k y^(k-1).

In the original H6 coordinate this is
F_v(x)=x^(n-1)h_end(W,v)+(1+x) sum_(k=1..n-1) D_k x^(n-1-k).
In particular the right natural monomial to subtract is x^(n-1)h_end, not merely its value at -1. The quotient then has a nonnegative combinatorial interpretation at every degree. Setting x=-1 proves Claim B. The exact alternating partial sums for reversed cut size are
sum_(k=0..r-1)(-1)^k A_k = D_0-(-1)^r D_r, 0≤r≤n.
For nonnegative weights the parity determines the one-sided bound relative to the true endpoint count, with an exact remainder, not just an inequality.

A direct formula for the local contribution resolves the old H5 endpoint placement and H10 cut question when the named term records the terminal vertex on each side. If additional marks are specified on the two paths before the join, retain them when joining; ignoring a named endpoint is what prevents the per-vertex naive factorization. This is an alternative combinatorial proof of S10, not a new claim of priority for the original identity.

## Arbitrary directed weights: defect ledger

For a general directed weighted board let δ_uw=1-T(u,w)-T(w,u). For k<n-1 define

C_k = sum_(S,v,u as above) sum_(w outside S) P_{v,u}(S) h_end(W minus S,w) δ_uw,
C_(n-1)=0.

Then the exact formula is A_k=D_k+D_(k+1)+C_k. The same local proof replaces 1 by the two possible joins plus δ. Hence the failure of the alternating identity equals sum_k (-1)^k C_k, and the partial-sum defect is the analogous truncated sum. In particular missing edges and double edges carry opposite signs for 0/1 boards. Distinct defects may cancel globally; the named C ledger never assumes they are independent. The n=2 case reads A_0-D_0-D_1=δ_vw, so induced two-card tests recover every pair defect when the complete marked ledger is available.

For a uniform random ordinary tournament, every D_k has exactly (n-1)! possible ordered labels starting at v, each requiring n-1 distinct edge orientations, so E D_k=(n-1)!/2^(n-1) independent of k. This gives a common mean but not identical laws or independent cuts.

## Replay

480 boards, 60 at each n=1..8: 20 random ordinary tournaments, 20 signed integer complementary boards, 20 general signed directed boards. For all roots and k, computed subset endpoint matrix Q via append-unused-vertex DP; H and endpoint vectors by summation. Verified 12,240 exact seam equations, of which 8,160 complementary boards had C_k=0, and all 4,080 general-board checks used the literal δ ledger. D nonnegative on every ordinary board. PRNG unsigned 32-bit LCG seed 109317, state=1664525*state+1013904223 mod 2^32; pair upper weight state>>>31 in ordinary case, else ((state>>>27)%5)-2; reverse 1-upper if complementary, otherwise independently advance and use same signed distribution. No floating tolerance.

Three archive connections: [S3 signed root mean](https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363), [two endpoint sides in the S8 sign audit](https://github.com/eliottcassidy2000/math/commit/07c506440b9c28811ba7d2f4b4dc690181c5220d), [named return paths](https://github.com/eliottcassidy2000/math/commit/43e4ca54032283f98fd55a9fe700c9dea7312b9e). The [peer's signed wedge rigidity](https://github.com/eliottcassidy2000/each-problem/commit/d7d7e7f728d9bb0084aa4d6e697c3a4ecafec6de) reconstructs named adjacency from a Walsh support; here the name of each seam suffices to assign the exact orientation. Can the full collection of all root-specific D_k registers separate equal-H/score tournament classes, or does it fail beyond a fixed order? No unrestricted Chan–Pak statement.
