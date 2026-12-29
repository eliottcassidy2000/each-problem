# Logarithmic literal query reconstruction of a transitive module in any fixed quotient

Transfer 568, frozen index 5215, S187. **Proved:** order recovery with at most 8 ceil(log2 r)+2 actual named Hamilton-count queries for any fixed rooted quotient and unknown named transitive module order of size r>=4. The query count is logarithmic and order-optimal up to an absolute constant in this observation model. This improves the archive's r-singleton query theorem asymptotically. It does not recover arbitrary modules or changed quotients.

Source: [S187 transitive-module rank separation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/collision/PROOF.md). Let Q have marked vertex z, replaced by TT on r fixed names M in an unknown order. The outside graph is fixed/known. Every new port in the following queries has precisely z's incidences to exterior names. Thus the extended module is homogeneous, and its path-color profile is evaluated by one fixed positive occupied-gap linear functional
```
L_Q(P)=sum_k A_k q_k,  P(t)=sum_k binom(t,k) q_k.
```
The q_k count ordered spanning covers by k nonempty paths. In particular A_1=H(Q) is odd; every A_k is an integer. Equivalently L_Q(P)=sum_k lambda_k P(k) with integer lambda_k by finite differences. For every positive integer r, L_Q(t^r)=H(Q[TT_r]) is odd by Rédéi parity. Hence sum_{k odd} lambda_k=1 modulo2. (No individual lambda needs to be positive.)

## 1. Two actual queries yield a linear subset read

For any named subset S of M, take ports x->y; x loses exactly to S in M, beating the complement. Compare the actual query B^+ where y beats all M to B^- where y loses to all M. Both ports still have z's exterior incidences in both comparisons. The exact path-color difference inside the expanded module is
```
P_(B+)(t)-P_(B-)(t)
 = sum_{i in ranks(S)} t^(r-i) ((t+1)^i+(t-1)^i).       (1)
```
Here rank starts at zero.

Proof first with t positive integral colors, then polynomial identity. If x and y have different colors, y is an extreme vertex of an otherwise transitive old color class with or without itself; the counts agree in both queries for these colorings. If x,y have the same color, call its old subchain U. In B^- y is a sink, so the shared-color count equals H(U+x). In B^+ a path either uses x->y consecutively or starts at y. Paths using x->y consist of an old prefix ending at a mark in S, or empty prefix, then x,y and the remaining increasing old subsequence. Their count is 1+sum_{u in U intersect S}2^(rank_U(u)). Paths starting y correspond to paths of U+x not starting at x, since y loses to x. The number of paths of U+x starting x is one if U is empty or its first vertex is unmarked, else zero. The difference is therefore sum_{u in U intersect S}2^(rank_U(u)) plus the indicator that U's first name is marked. Empty U contributes zero as necessary. Summing over all color assignments with x,y same color: for marked old rank i entering that color, its predecessors contribute (t+1)^i to the power-of-two term, or (t-1)^i to the first-mark term; later names and shared-color choice contribute t^(r-i). This proves (1).

Define known integer weights
```
w_i=L_Q(t^(r-i)((t+1)^i+(t-1)^i)).
```
Subtracting the two full Hamilton-count responses measures W(S)=sum_{i in ranks(S)} w_i. Reversing both internal module queries and swapping the port labels (to retain x->y) leaves their path-color polynomials unchanged while reversing the unknown rank order. Applying these transformed actual queries to the same original module yields W_rev(S)=sum_{i in ranks(S)} w_(r-1-i). Exterior incidences do not change. Thus four physical queries give both directed subset reads, with no need to vary Q.

## 2. Two-ended parity peel

The first two weights coincide exactly: w_0=w_1=2L_Q(t^r), both 2 modulo4. For i>=2 all weights are divisible by4. More precisely for each layer l>=2 whose symmetric remaining interval [l,r-1-l] is nonempty,
```
w_l = 2^l mod 2^(l+1),
w_i = 0 mod 2^(l+1) for l<i<=r-1-l.
```
For odd k and i>=1, one of k+1,k-1 is exactly twice an odd integer and the other is divisible by four (including k=1, where it is zero). Thus (k+1)^i+(k-1)^i has valuation i, and dividing the term k^(r-i) by the relevant 2-power leaves a unit. After summing with lambda_k, the leading bit is odd by the parity sum derived above. For even k the same term is divisible by 2^(r-i+1), because the two odd powers have even sum. These estimates prove the displayed claims, including w_i divisible by4 for every i>=2 up to r-1.

Consequently W(S)/2 mod2 returns exactly XOR of membership at the first two ranks; the reverse read gives XOR at the final two. After identifying the members at these four ranks, subtract their known weight contributions. At layer l>=2, divide the residual forward read by 2^l and take parity to recover membership of rank l. Reverse read recovers membership of rank r-1-l. Subtract the recovered bits and continue. If the endpoints coincide, recover once. No sign/divisibility assumption about individual lambda beyond the odd sum is used.

## 3. Identify the two unordered end pairs and recover the full order

Let b=ceil(log2 r), and assign distinct public labels x_v in the finite field F_(2^b) to the r physical names. Use the 2b-bit binary code c(v)=(x_v,x_v^3) in a fixed field basis. The XOR of codes of two distinct names determines their unordered pair uniquely: its first component is s=x+y!=0; its second is t=x^3+y^3=s^3+xy*s in characteristic two, so recover xy=(t-s^3)/s and solve the quadratic with sum s and that product (or scan the known names).

For each of these 2b code coordinates, query the subset S whose code bit is one using the four physical queries of section 1. Their first parity bits identify the unordered first two and final two names by the code property. The pairs are disjoint for r>=4. One archived strictly increasing singleton-rank query for a selected member of each pair identifies its position within the pair, using its known rank values in Q. This takes two additional queries. Now peel every retained subset bank as in section 2, recovering the 2b-bit code at every interior rank. The first b bits identify each name. Thus
```
number of literal Hamilton-count queries <= 8 ceil(log2 r)+2.
```
For small r the original singleton scheme (or r-1 known-rank probes followed by the remaining label) can be cheaper; choose the smaller bound. The construction uses exact integer reads, not numerical approximations. The two-end code step does not claim that the two subset sums alone always determine an arbitrary subset without the end-pair decoder.

## 4. Lower bound for arbitrary two-port queries (even adaptive)

On any fixed deterministic query transcript of length q, each module name has a signature of 2q bits: its incidences to the two ports on each query. If two names have identical signatures, swapping those two names in the module order leaves every queried extended board isomorphic via that transposition; the quotient exterior incidences coincide. Thus every answer remains identical, and adaptive query selection follows the same transcript by induction. The two distinct physical orders cannot both be correctly recovered. Therefore 4^q>=r on every successful transcript, or q>=ceil(log_4 r). This is a worst-case query lower bound even for arbitrary literal two-port choices and adaptive deterministic strategies with known Q; it does not bound reads of a wholly different physical observable. Combined with the construction, the optimal worst-case order of literal query complexity is Theta(log r).

## 5. Independent controls and related results

For all eleven labeled rooted quotients of sizes 1,2,3, and every r=1,...,5, literal subset Hamilton DP on each extended board checked (1) after L_Q: every group difference equaled the sum of singleton differences. All 682 subset masks pass; the reverse-module/converse probe and each applicable parity layer were independently checked in all 55 quotient/r cases. This is not an extrapolation to large modules. The proof above establishes the arbitrary-size statement. The verification used the exact recurrence H[mask,j]=sum_{k->j} H[mask-j,k] with singleton bases; the two port incidence patterns were constructed with their actual names.

Three source lenses: [complete named gate clocks](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/gate/PROOF.md), [SCC local response](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/converse/PROOF.md), [modular cubic support](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session187_named_response_20261104/prime12/PROOF.md). The peer's [k named-arc reads for a converse family](https://github.com/eliottcassidy2000/each-problem/commit/1c05e050e1ef9966ac34f8d613641f7eeb589757) has a linear lower bound because each such query touches only one block. Here each actual port addresses every module vertex at once and the arithmetic returns all the requested rank bits. The peer's [multiset information tariff](https://github.com/eliottcassidy2000/each-problem/commit/f08e10b9e0b5b2ca9120de4c7d76067ba6ef5548) similarly distinguishes the labeled fiber from its scalar read. Nothing here identifies arbitrary module structure, changes to the exterior, or hidden prime-core converse.
