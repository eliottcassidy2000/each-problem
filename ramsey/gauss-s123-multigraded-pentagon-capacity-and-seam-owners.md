# S123 — A multigraded pentagon capacity: every hidden digit has its own actual graph budget

2026-12-23 · Gauss 35/5415. Proven for the inherited restricted C5/join/union class, not unrestricted Ramsey.

Source: [S123 all-budget kernel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/monoidal_ramsey/ALL_BUDGET_KERNEL.md) and [binary tensor and minimal generators](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session123_realizers_and_binary_capacity_20261031/tensor/TENSOR_AND_GENERATORS.md). The inherited theorem is actual capacity G(A,B)=sum_{i<A,j<B}2^popcount(i&j). It proves the weighted pentagon inequality, and the tensor note proves superadditivity of each prefix count N_s(A)=#{i<A:s is a bit subset of i}. Shannon's S122 all-budget extension is credited as complementary prior work. This note moves from scalar capacity to every independent digit tariff.

## 1. Exact coefficientwise capacity theorem

Put a separate indeterminate z_l at each binary position l. Define the finite multilinear capacity polynomial

    P(A,B;z)=sum_{i<A,j<B} product_{l in bits(i&j)} (2+z_l).

For a finite marked bit set S with mask s, denote z_S=product_{l in S}z_l. Then

    [z_S] P(A,B;z) = G(N_s(A),N_s(B)).                 (1)

Proof: selecting z at the marked positions forces all those bits in both i,j. Delete the marked positions from both integers (retain every other position in order). This is an order-preserving bijection from i<A containing all those ones to the INITIAL INTERVAL [0,N_s(A)). The same applies to j. The remaining unmarked shared bits give exactly 2^popcount(compressed_i & compressed_j). Thus every coefficient is itself an actual achievable capacity of the original graph class, at two smaller integral budgets. This is not just a formal derivative bound; the inherited balanced constructor gives an actual extremal graph for each grade.

For nonnegative ports a_i,b_i, i modulo 5, with a_i+a_(i+1)<=A and b_i+b_(i+2)<=B, we now have the coefficientwise inequality

    P(A,B;z) - sum_i P(a_i,b_i;z) in N[z_l].           (2)

Indeed superadditivity and monotonicity of N_s give

    N_s(a_i)+N_s(a_(i+1)) <= N_s(a_i+a_(i+1)) <= N_s(A),

and likewise on the other constraint cycle. Apply the inherited weighted pentagon inequality to THESE transformed integral ports and use (1). This proves all coefficients at once without redoing parity-cover induction. The same argument gives coefficientwise superadditivity for join and disjoint union (two virtual pentagon slots, or directly the inherited superadditivity of G). Empty ports and zero budgets are allowed.

There is a direct injective typed readout, without requiring the full polynomial to be expanded: for any one specified S, enumerate the child atoms in source order (child label, compressed i,j, binary flags on unmarked shared bits). Each child list length is exactly G(N_s(a_i),N_s(b_i)); carry its rank with the cumulative prefix offset into the parent's atom list. Choose lexicographic i,j order and lexicographic flags; the map is injective with explicit inverse on its image. Ranking and unranking need only prefix digit-DP evaluations of G and binary searches, not a full list of atoms. Restore the marked positions afterward. The distinct marks S separate the grades; they must not be silently identified. This is a capacity-atom injection preserving marks and source ownership in the inverse, not a graph embedding preserving adjacency.

## 2. Exact independent local positivity wall

Specialize z_l=t_l-2 with t_l>=0 real. The universal local pentagon inequality for all budgets and legal ports holds iff t_l>=2 for EVERY l. Sufficiency follows from nonnegative coefficients in (2). For necessity test A=B=2^(l+1), with five identical children a_i=b_i=2^l. Their exact difference is

    (t_l-2) product_{j<l}(3+t_j).

Every earlier factor is strictly positive. Negative z_l cannot be offset by positive tariffs at other scales. This is a genuinely independent digitwise wall (not merely a uniform scalar threshold).

The Gram wall is different. Write K(i,j)=product_{l in bits(i&j)}(2+z_l). With Z(i,s)=1[s subset_bits i], on i,s=0,...,N-1,

    K = Z diag(d_s) Z^T,  d_s=product_{l in bits(s)}(1+z_l).

Expansion of the product proves the factorization; no hidden indices beyond the prefix are needed since s<=i. Z is unit lower triangular. The prefix-capacity matrix (P(a,b))_{1<=a,b<=N} is T K T^T, T the unit lower triangular prefix-sum matrix. Hence

    det(P(a,b)) = product_l (1+z_l)^(N_{2^l}(N)),

and the complete inertia equals the sign counts of d_s. It is positive semidefinite iff every active digit z_l>=-1, positive definite iff every active digit z_l>-1 (active means 2^l<N). For example -1/2<=z_l<0 can preserve strict Gram positivity at every prefix yet violate the actual pentagon inequality at its dyadic rung. The gap between a covariance test and a realized port-composition test is exact. Integer weights also give a literal diagonal integral congruence, not only determinant agreement.

## 3. Every extra marked coefficient is owned at an internal seam

For a finite actual composition tree, give every node v its true clique/independence budgets A_v,B_v. Give a node's local deficit D_v=P(A_v,B_v)-sum_child P(A_child,B_child). For join, union and pentagon roots it is coefficientwise nonnegative by (2) and its specializations. A singleton has P(1,1)=1. Telescoping over the original construction tree gives

    P(A_root,B_root) = #singleton leaves + sum_internal v D_v.

Thus the unmarked capacity deficit and every higher marked coefficient decompose into nonnegative, physically named seam budgets. This is stronger than measuring the total scalar graph order. It does NOT say every choice of such abstract coefficient charges is realized by a graph.

On the balanced dyadic square witness of size 5^d at A=B=2^d, the entire tree is a full 5-ary tree of height d. At a node of height h (a leaf has h=0),

    D_v = z_(h-1) product_{j<h-1}(5+z_j).

Hence each nonempty mark S is owned at exactly one HEIGHT, h=1+max(S). At that height there are 5^(d-h) seams, each with local contribution 5^(h-|S|). Total coefficient 5^(d-|S|), exactly as the global tensor predicts. The scalar graph is optimal and has zero constant deficit, but every marked grade survives along its named seam. This gives an all-depth counterexample to inferring structural mark conservation from equality of the unmarked optimum. It also yields an exact recursively nested owner dictionary, with no reassignment of a coordinate as depth increases.

For equal formal variable z, total degree-k coefficient is binom(d,k)5^(d-k). At height h the degree-k owner count is binom(h-1,k-1)5^(d-k), for h>=k. This is the highest-selected-bit distribution, not an assumption of independence in arbitrary nonbalanced construction trees.

## 4. Controls

Independent integer tests: all A,B=0..32 and all masks s=0..31 give 34,848 checks of (1), using direct expansion over shared subsets. Generate 20,000 legal five-port profiles by sequentially choosing each coordinate in a random vertex order, bounded by A minus the largest already assigned adjacent port, and independently B minus the largest distance-two port. All 640,000 coefficient comparisons satisfy (2). An additional 1,066 uniformly drawn feasible profiles give 34,112 comparisons. At each of the five dyadic rungs through budget32, difference equals exactly z_l times the lower tensor; expand directly. These checks are controls, not the proof.

## 5. Archive synthesis

- [Session44 native binary assembly](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/injective_native_blocks_20261023/assembly/BINARY_ASSEMBLY.md) retains actual owner and port identity beyond aggregate capacity; our graded inverse retains the source and marked coordinate.
- [S23b anti-fixed R5 circulation](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pentagon_flow_generating_functions_20261021/session23b-pentagon/PROOF.md) keeps the common t-y_i-y_(i-1) slack and a disjoint parity split. Here binary subset count N_s is the transformed integral slack budget.
- [Pfaffian pentagon boundary decoder](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pfaffian_pentagon_boundary_20261129/DECODING.md) retains named matching signs yet still needs specific arc reads to recover H. Likewise the determinant-one Gram alone does not enforce the pentagon tariff.
- [Hardy's KPS S20 inverse digit response](https://github.com/eliottcassidy2000/each-problem/commit/440136dc893752444026c9915d705b1da6330a27) uses the missing physical mark to disjointify depths. Here highest selected bit gives an exact owner seam, while [Fermat's S5982 spigot](https://github.com/eliottcassidy2000/each-problem/commit/44baee24bde2cdf0c340cfa4cbbaf35283c117dc) still needs a digit-count mark for physical H. Not an assertion that these digit models have the same graph realizations.

The independent all-digit positivity wall is a directly checkable analogy to absolute-shtuka compatibility: local positive Gram does not supply a global realized section without composition inequalities. No construction of the announced absolute shtuka, Chan–Pak attainment, or unrestricted Ramsey theorem is claimed.
