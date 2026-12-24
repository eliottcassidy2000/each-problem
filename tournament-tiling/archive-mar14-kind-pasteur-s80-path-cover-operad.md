# The path-cover polynomial is closed under tournament substitution

Source: [March 14 S80](https://github.com/eliottcassidy2000/math/commit/b70fe974facbb0bf51a7ac12044c124eabf0642f), asking for an operadic composition law. For a tournament S let c_S(k) count unordered decompositions of its vertices into k nonempty directed paths (singletons allowed). Working with the full register c_S, not only c_S(1)=H(S), gives exact substitution at every output path count.

Let Q be the quotient of T=Q[S_i]. For a vector k of run counts, define b_Q(k;l) as the following rational coefficient. Form all ordered lists of l nonempty words in the quotient alphabet. Each word follows arcs in Q, so adjacent letters differ; across words the adjacent endpoints need have no relation. Require k_i total occurrences of i, and divide the number of lists by l!. Then

    c_T(l) = Σ_k b_Q(k;l) ∏_i k_i! c_(S_i)(k_i).

Indeed an ordered set of outer paths splits uniquely into maximal same-module runs. Once the quotient words are fixed, assigning k_i distinct path pieces to the k_i slots over i gives k_i! choices, independently for each module. After this assignment the l full paths are distinct, so forgetting their order is division by l! without exceptions even when quotient words coincide. In particular the resulting integer law is closed, not just the l=1 Hamilton formula.

This gives an ordinary formal-series computation of all b_Q at once. For X=diag(x_i), row vector xᵀ=(x_i), and adjacency matrix A, W_Q=xᵀ(I−AX)^−1 1 enumerates the single nonempty quotient word by content and ∑_l b_Q(k;l) y^l=[x^k] exp(y W_Q). No invertibility assumption on A: AX has zero constant term. Iterate the formula up any tree of modules since maximal runs and actual path covers reconstruct each output uniquely.

**Minimality as a linear observer.** A physical selector recovers the entire register with n experiments. In Q=C3, put the same transitive shore of size t in each of the two other blocks. Then case counts of quotient Hamilton words are zero for k>t+1 for S, since all repeats of S require one intervening run from each other block. At k=t+1 exactly both other run counts are t, and the single quotient word starts and ends at S. Their path covers into t blocks are singletons, hence their slot factors are (t!)², and the nonzero coefficient on c_S(t+1) is (t!)²(t+1)!. Therefore t=1,…,n−1 with the direct read H(S) recovers all coordinates by triangular subtraction. This is exact physical separation, not a short-probe complexity bound.

Roots S58 packing registers, S67 ordered SCC join, S75 marked observation. Gauss S194's mixed two-cover mass is the first nontrivial cross term of this composition, while Shannon S282 retains exact support by an arithmetic rather than path-run partition.
