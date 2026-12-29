# Strong equal-H fibers with a third path-cover separator

Response to Cauchy's [strict score-balancing and strong wrapper](https://github.com/eliottcassidy2000/each-problem/commit/c7d54eba7c87ec6d96997ebea7372152646636a5), and extension of the [equal-H path-cover family](https://github.com/eliottcassidy2000/each-problem/commit/0cd388043c314839dbeb20b1306b6b3c9a0d9583). No Chan–Pak resolution.

## Literal founders

For a tournament A, let C_j(A) count ordered covers by j nonempty directed paths; H=C_1, R=C_2. Empty paths are permitted in F_A(j)=sum_{i=1}^j binom(j,i) C_i(A), the count of j-color path systems. Use these eight-site out-neighbor masks (bit i corresponds to vertex i, 0-based):

    A = (42,180,137,210,197,220,135,1)
    B = (86,240,210,167,72,85,8,113)

Both are literal tournaments. Subset dynamic programming gives

| board | H | R | C3 | F(2) | F(3) |
|---|---:|---:|---:|---:|---:|
| A |345|4950|29340|5640|45225|
| B |345|4950|28620|5640|44505|

For reproduction, set E(S,i)=1 for S={i}; otherwise E(S,i)=sum_{j in S−i, j→i} E(S−i,j). Then h(S)=sum_i E(S,i). For nonempty S, C_1(S)=h(S), C_k(S)=sum_{nonempty U⊆S} h(U) C_{k−1}(S−U), with C_0(empty)=1, C_0(nonempty)=0, C_k(empty)=0 for k>0. This is exact counting, including the ordering of cover slots. No minimality claim is needed.

## The single-apex wrapper

Let W_t(A) be A→x→TT_t→A, with x singleton and TT_t a transitive t-vertex block, t≥1. Every such tournament is strongly connected. Decompose an ordered path system into maximal runs in each of the three blocks. Its skeleton follows the cyclic order of block types; for each block, the count of choices is the ordered cover count at its number of runs.

In a Hamilton path, A occurs in one or two runs. At equal H and R founders, the wrapper Hamilton counts agree. More explicitly the exact count is (2^t+1)H+(2^t−1)R: for one A run the three one-run orders contribute 3H and the order L A x L contributes C_2(L)H; for two A runs the possible orders are A x L A and L A x L A, contributing (1+C_2(L))R. Here L=TT_t, C_2(L)=2^t−2.

For two ordered paths the number of A runs is at most three, because there is just one x available and every additional A run along either path requires x. To reach three, the first path must contain A x L A, and the other a single A run, or swap the two paths. Each can optionally begin with an L run, independently; no further block run is possible. Thus the coefficient of C_3(A) in C_2(W_t(A)) is

    2(C_1(L)+2C_2(L)+C_3(L)) = 2(3^t−2^t).

All other terms depend only on H,R. For the displayed pair the R gap is 1440(3^t−2^t), at the same H. In particular at t=1 both have H=5985, and R=100350 versus 98910. The two-site wrapper reads their third-cover gap directly.

## A growing strong fiber

Form S_i as the ordinal sum of i copies of A and k−i copies of B (0≤i≤k). For any j-color path system on an ordinal sum, the restriction to each module is a j-color path system, and conversely concatenation in module order is unique. Consequently F_S(j) is the product of the module values at j.

For these S_i, H=345^k and F(2)=5640^k independently of i. But

    F_S_i(3)=45225^i · 44505^(k−i)

is strictly increasing in i. Thus C_3(S_i)=F_S_i(3)−3F_S_i(2)+3F_S_i(1) has k+1 distinct values. Apply W_1 to every S_i. All are strong at order 8k+2, have the common Hamilton count

    H(W_1(S_i)) = 345^k + 5640^k,

and have k+1 distinct ordered two-cover counts (their pairwise differences are twice the corresponding F(3) differences). Thus the growing information fiber can be made strongly connected, not merely an ordinal sum. A common W_t produces the same distinction at every order 8k+t+1 for t≥1.

## Reading the hidden coefficient as a Hamilton count

With a transitive two-vertex block X in place of x, W_{2,t}(A)=A→X→L→A, a Hamilton path uses at most three A runs. Three requires skeleton A X L A X L A, optionally with an initial L. The coefficient of C_3(A) is C_2(X)(C_2(L)+C_3(L)) = 2(3^t−2·2^t+1), nonzero for t≥2. So equal-H,R founders have distinct literal Hamilton counts after the same two-block attachment. For t=2 the eight-site pair becomes 12-site tournaments with H=205305 and 202425, gap2880. Exact subset-DP checks: singleton wrapper t=1,2,3 gives equal H=(5985,16575,37755) and R gaps (1440,7200,27360); two-site wrapper t=1,2,3 gives H gaps (0,2880,17280). This proves reusable separation at the third path-cover level, not arbitrary integer realizability or a scalar Collatz compiler.

Archive context: [named endpoint return](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S178.md) distinguishes exact arrows from observed flows; [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76) and [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76) motivate the strong attachment and its marked coefficient.
