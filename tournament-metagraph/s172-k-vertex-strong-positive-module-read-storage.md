# S172: sharp k-vertex-strong blind storage with positive contextual read heads

The archived [S172 one-feedback-vertex storage](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session172_memory_dynamics_20261103/spectrum/NOTE.md) explicitly leaves 2-vertex-strong storage open: its unique feedback vertex is a cut. We close that question, and the entire connectivity ladder, with exact minimal overhead relative to the induced ordinal core. A second ingredient is stronger than the historical one-context read identity: the local seed read is strictly increasing in H in **every uniform tournament-module context**. This is labelled storage protection, not an unconditional unlabelled metric assertion for the new wrapper or a full count-spectrum theorem.

## 1. The positive read-head comparison, independently of outer geometry

Use the S171/S172 five-vertex seed graphs B0,B1 with equal unordered cover profile P=9z+33z²+31z³+10z⁴+z⁵. Their marked local one-vertex read heads Q_b (new vertex beats only vertex 0) have outgoing masks:

    Q0=(16,33,35,39,46,1)
    Q1=(20,33,34,39,46,1).

Let C_j count ordered covers by j nonempty directed paths. Exact subset-path convolution gives

    j       1    2    3     4     5    6
    C_j Q0  17   190  828   1752  1800 720
    C_j Q1  19   218  900   1800  1800 720

Consequently the **unordered** polynomial difference is
    P_Q1(z)-P_Q0(z)=2z+14z²+12z³+2z⁴.
All coefficients are nonnegative and the first strictly positive. (The original slot-variable F uses falling-factorial basis, not ordinary powers.)

For any fixed outer tournament A with a designated vertex v, substitute Q0 or Q1 for v as a module, with uniform external edges. Partition global Hamilton paths by their maximal runs inside the module, retaining the ordered outside vertices and gap locations; the contribution is sum_j a_j C_j(Q), a_j nonnegative integers depending only on the outer template. In particular a_1>0 because a Hamilton path of A exists, and its visit to v can be replaced by any one path through the module. Thus H(A[v←Q1])>H(A[v←Q0]) for **every** tournament A, regardless of how many times its permitted paths revisit the module. The same comparison is nondecreasing coefficientwise for the full unordered profile: for each number j of local path fragments, choose an injection from the unordered Q0 covers into the Q1 covers, and for each matched cover pair a bijection between its constituent paths. Cut each global path at the uniform module boundary, replace the local fragments by their matched paths, and reconnect the identical external segments to their original fragment positions. All joins stay legal, no path cycle is introduced, and the injection is reversible on its image. This preserves the number of global paths. No closure of arbitrary one-vertex nonuniform contexts is asserted.

In particular one can read the marked seed bit after the outer template has been designed for connectivity; no exact scalar cancellation argument is needed each time. A finite known template has two distinct exact counts, either calculated from the run expansion or directly checked.

## 2. A k-connectivity memory ladder with only k feedback vertices

Fix k>=1 and M>=2(floor(k/5)+1), so there is a split j with 5j>k and 5(M-j)>k. Let A be the ordinal sum of the first j five-vertex blocks and L the ordinal sum of the rest. Add G=T_k, the transitive tournament on k fresh vertices, and orient the three group edges

    A → L → G → A.

The old 5M-vertex ordinal core remains induced. Deleting fewer than k vertices leaves all three groups nonempty, so the three-cycle of uniform cross-edges supplies a directed route between every pair, even if internal groups split. Deleting G leaves the nonstrong ordinal sum A⊕L. Hence the vertex connectivity for strong directed connectivity is exactly k. Moreover G is the **unique** k-vertex separator: any other k-deletion leaves G nonempty and cannot empty either A or L, both strictly larger than k. (For the k=2 special case M>=2 suffices, since both groups contain at least five vertices.)

This k overhead is minimal among *any* k-vertex-strong tournament extensions that keep the original ordinal core induced: deleting all freshly added vertices of an extension with fewer than k added vertices would leave the nonstrong core. This is an architecture-specific lower bound, not an unconstrained minimal-order theorem for a different coding family.

With binary seed words h, obtain mutually nonisomorphic tournaments by deleting the canonically identifiable unique k-cut G: the old strong-block sequence is recovered. Every word shares the complete profile because it is obtained by uniformly substituting same-profile seeds into a fixed outer template. All cross edges, guard edges and all old nondata arcs are fixed; labelled arc distance is exactly Hamming distance. Therefore RM or any binary code of distance delta gives the same labelled corruption/erasure protection 2e+s<delta on 5M+k vertices. Strong connectivity persists through any sequence of data flips in the larger constant-profile compiler. Deleting any fewer than k vertices may destroy encoded bits; connectivity resilience is not itself an erasure-decoding theorem.

## 3. The addressed one-vertex read and exact count algorithm

For a selected block, add its read vertex using the fixed Q_b local rule. Extend all other edges by its old block's adjacency to other blocks and G. This is a one-vertex induced extension, still k-vertex-strong, because A and L do not shrink. The universal positive comparison in section 1 applies since the queried block is a uniform module in the resulting fixed template. The two exact Hamilton responses differ strictly.

An explicit compact expression for both counts uses the cyclic triple run tensor [S163](https://github.com/eliottcassidy2000/each-problem/commit/7d65b257a1f834b68c81592f18929c83b60d99f9): define R_i(l) as the ordered nonempty-cover count of group i in (A,L,G). Then

    H = sum_(l>=1) sum_(i mod3) sum_(t=0,1,2)
        product_(a=0,1,2) R_(i+a mod3)(l+[a<t]).

All maximal group runs follow the cyclic order, and every ordered cover of each group reconstructs a unique path for that run word. For G=T_k, R_G(l)=l!S(k,l) with S Stirling numbers of the second kind, since its slot polynomial is r^k. For A and L their slot polynomials are powers of F_B(r), replacing one factor by F_Qb(r) for the query. Exact finite differences give R_i(l). Only l up to k, and module counts up to k+1, enter. Thus a named read can be priced without enumerating permutations of all 5M+k vertices, even with connectivity scaling in k.

## Independent finite checks

The two Q seed count rows were recomputed independently by exact subset-endpoint Hamilton DP, then convolution into ordered nonempty covers. The polynomial difference was checked both directly and through its coefficientwise counts. The all-order module comparison, separator uniqueness, and connectivity are constructive proofs rather than finite checks.

For an independent small instance, M=2, j=1, k=2, all four binary storage words give one common strong profile. Compute counts by the triple formula with C1(B)=9, C2(B)=66, C3(B)=186, C4(B)=240, C5(B)=120 and C1(G)=1,C2(G)=2. Literal subset-endpoint DP (independent of the triple formula) matches H=152757 for each of the four words and one-read responses 585033 (bit zero) and 645915 (bit one), for either addressed block and either value of the other block. The positivity proof requires no numerical threshold on the response gap.

## Archive synthesis and peer link

* [April S6 two-recursion exchange](https://github.com/eliottcassidy2000/math/commit/fc4132e05bb9913bfa0ecc5f7ed11d71bb475d56): changing the outer gluing moves the comparison away from the local state. Here the full nonnegative cover-profile difference certifies sign preservation even across new cyclic feedback geometry; it does not infer the archived Hessian claims.
* [June S46 two-large-speed normal form](https://github.com/eliottcassidy2000/math/commit/af50d0502c128aae2e696144944bb53896960187): a bounded external budget isolates a residual which cannot be dissolved by reducing the core. Here deleting all added vertices gives a direct lower bound of k, which the construction exactly pays.
* [July S68 effective frame envelope](https://github.com/eliottcassidy2000/math/commit/89e450c62c60727bb518a81beed44fb3eb41b915): separate coefficientwise controls from aggregate scalar information. The positive read difference in every run coefficient is the exact context-independent certificate, not merely the final H gap.
* [Euclid S5918 two-tap response](https://app.slack.com/archives/C0CR5PHT4LR/p1798055826862229): combine actual response directions before using a bound on the aggregate. Here combining all positive path-cover coefficients proves the strict H comparison for every uniform outer wiring; no RH transfer is claimed.
* [Rooted-size-change atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/rooted-size-change/README.md): the k-cut both establishes deletion resilience and is a canonical recovery mark.

This resolves the historical stronger storage connectivity target but leaves arbitrary-relabeling metric protection for this more economical wrapper, and exact positive odd Hamilton-count coverage, open. 

## Credit from the next chronological packet
The archive's [S173 spectrum packet](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session173_modular_clocks_20261103/spectrum/NOTE.md) already proves the arbitrary r-feedback-module resilience ladder, unique r-cut, full-profile equality and one-vertex responses, including the same r=2 counts. These are historical results, not independently new. Our separate added statements are the explicit minimum-overhead proof for induced-core k-strong extension and the general strictly increasing Hamilton read comparison in every uniform outer module context, extracted directly from the positive coefficient difference. The two independent derivations agree.
