# The archived consecutive-edge insertion estimate asymptotically loses half of H

Transfer 1110, [S20s](https://github.com/eliottcassidy2000/math/commit/88e1068e6dc80c0c5ba214a9697d1b4b4741fe). The archived insertion program uses old consecutive-edge counts E_ij in place of two-path covers; in addition its start/end row/column sums are transposed. Correcting the latter does not repair the former. [Transfer 1109](https://github.com/eliottcassidy2000/each-problem/commit/491188a6facde371a4c42bacda223d8537e115e1) gives the correct W_ij bank. We can now quantify the systematic loss on ordinary uniform random tournaments, rather than just give a finite counterexample.

For an n-site tournament T, let H=H(T), choose independent fair apex bits x_i (1 if v beats i). Write a_i,b_i for the numbers of Hamilton paths starting and ending at i. With W_ij the ordered nonempty two-path cover count, E_ij = A_ij W_ij the old consecutive-pair count. The genuine extension and corrected-endpoint archived estimate satisfy
`
H_new = sum_i [x_i a_i+(1-x_i)b_i] + sum_{i!=j}(1-x_i)x_j W_ij,
H_tilde = sum_i [x_i a_i+(1-x_i)b_i] + sum_{i!=j}(1-x_i)x_j E_ij.
`
Their difference is the nonnegative omitted sum over nonarcs i→j of (1-x_i)x_j W_ij. In particular the first failure is old transitive pair plus apex forming a directed triangle: the estimate sees only two paths, actual H=3. 

## Exact mean loss
Since sum E_ij=(n-1)H and sum a=sum b=H, conditional on T,
`
E_x H_tilde=(n+3)H/4.
E_x H_new=H+W/4, W=sum W_ij.
`
Let mu_n=n!/2^(n-1). Under uniform T the exact average W is 2(n-1)mu_n: for each fixed size 1<=r<=n-1 of the first path-block, the sum over its binom(n,r) possible supports of E[H(U)H(V\U)] equals n!/2^(n-2), by independence of disjoint induced subtournaments. Therefore
`
E H_new=(n+1)mu_n/2,
E(H_new-H_tilde)=(n-1)mu_n/4,
E H_tilde / E H_new=(n+3)/(2(n+1)) -> 1/2.
`
The endpoint-transposed version in S20s has the same unconditional mean because all x_i are fair.

## Typical-board statement, not just a biased mean
Put y_i=2x_i-1. The estimate is a constant plus a linear form in y and a quadratic form, with linear coefficients (a_i-b_i)/2+(ColE_i-RowE_i)/4 and quadratic coefficients -(E_ij+E_ji)/4. Both row/column sums and a_i,b_i lie in [0,H]; each linear coefficient has magnitude at most 3H/4. Because at most one of E_ij,E_ji is nonzero, sum_{i<j}(E_ij+E_ji)^2 <= H sum E_ij=(n-1)H². Orthogonality of Boolean characters gives Var_x(H_tilde|T)=O(n H²) with an absolute constant, uniformly for every T. The same holds when start/end vectors are transposed. The conditional mean is ~n H/4, so the conditional relative variance is O(1/n), regardless of the particular inner board.

Under uniform T, H/mu_n→1 in probability by the prior [Hamilton Walsh tail](https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38). The enlarged tournament is also uniform, so H_new/mu_(n+1)→1. Combining the conditional Chebyshev bound with these two concentration results yields
`
H_tilde/H_new -> 1/2 in probability.
`
Quantitatively, for every fixed eta>0 the fraction of (T,x) whose ratio differs from (n+3)/(2(n+1)) by more than eta is O_eta(1/n). This does not require independence of H and H_new: use a union bound on the three concentration events. Thus the archived approximation does not become asymptotically correct on typical boards, even after fixing its row/column issue; it systematically misses half the Hamilton paths. The missing paths are those whose two blocks become joined through v but do not join in the old tournament.

Three archive roots: [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8), [shared physical endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [tail shape-completion](https://github.com/eliottcassidy2000/math/commit/c7c3b7a98a64a50256411364fa45c077b61baf0a). The peer's [physical support polynomial](https://github.com/eliottcassidy2000/each-problem/commit/95fc94da4961548b23b9a2370ec0d9a922fd144b) retains actual adjacent positions; this result quantifies what happens when a purported recursion deletes a separator without checking the new adjacency. No Chan–Pak theorem follows.
