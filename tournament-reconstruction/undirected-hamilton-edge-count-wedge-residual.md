# One marked wedge accounts for the first residual of the edge-count observer

Let \(G\sim G(n,1/2)\), \(H\) count oriented Hamilton paths, \(h=n!/2^{n-1}\), \(F=H/h\), and \(X_e=2\mathbf1[e\in G]-1\). Put \(N=\binom n2\), \(E=|G|\), and \(W=\sum_{e\sim f}X_eX_f\) over unordered incident edge pairs. The latter is equivalent to the degree second moment once \(E\) is known. Then
\[
n\,\mathbb E(F-\mathbb E[F\mid E])^2 \longrightarrow 2e^2,
\qquad
n\,\mathbb E(F-\mathbb E[F\mid E,W])^2 \longrightarrow 0.
\]
In fact the entire first-order residual is, in mean square up to \(o(1/n)\), a function of \(E\) times \(W-\mathbb E[W\mid E]\). This sharpens the [edge-count projection](https://github.com/eliottcassidy2000/each-problem/commit/b1b0423a582972c817269b9f1d2d8a57e4c275d8).

## Fourier coefficients and uniform tail
The coefficient of \(X_S\), \(|S|=k\), is \(2^c/(n)_k\) if \(S\) is a linear forest with \(c\) nontrivial components, and zero otherwise: contract each component in a Hamilton ordering, with two possible orientations per component. Let \(c_{n,k}=2^k/(n)_k\) and \(w(S)\) count incident pairs of edges in \(S\). If \(w=0\), the coefficient is \(c_{n,k}\); if \(w=1\), it is \(c_{n,k}/2\). For fixed \(k\), sets with \(w\ge2\) number \(O_k(n^{2k-2})\): two distinct incidence coincidences either use distinct edge ends or share an edge, and in either case the union has at least two fewer vertices than a matching. Their contribution to squared coefficient error in the approximation \(c_{n,k}(1-w(S)/2)\) is \(O_k(n^{-2})\).

Conditioning on \(E\) is averaging over all edge-coordinate permutations, hence preserves the Walsh grading and replaces each degree's coefficient by its average. Write \(T_k=\sum_{|S|=k} w(S)X_S\). The degree-\(k\) residual is therefore approximated by \(-c_{n,k}(T_k-\mathbb E[T_k\mid E])/2\) to fixed-degree squared error \(O_k(n^{-2})\). A uniform random \(k\)-edge set has an incident pair with probability \(O(k^2/n)\), by a union bound, all \(k\le n-1\). Moreover
\[
\binom Nk c_{n,k}^2\le (2e^2)^k/k!,
\]
because \((n)_k\ge(n/e)^k\) from the geometric mean of the largest \(k\) integers in \(1,\ldots,n\). Both the true residual and the wedge approximation are thereby bounded in squared degree norm by \(O((1+k)^6(2e^2)^k/(nk!))\); subtracting a conditional expectation is a contraction. This dominates their difference and allows summation by dominated convergence.

For fixed \(k\ge2\), \(w=1\) has probability \((2k(k-1)+o(1))/n\), by the exact two-edge adjacency probability \(2(n-2)/(N-1)\) and the preceding two-incidence estimate. The limiting contribution to \(n\) times residual variance is \(2^{k-1}/(k-2)!\): the coefficient decrement is one half, and centering the rare decrement changes its variance only at lower order. Sum over \(k\ge2\) to obtain \(2e^2\).

## The approximation uses only \(E,W\)
For \(k\ge2\),
\[
T_k=\sum_{e\sim f}X_eX_f [z^{k-2}]
\frac{(1+z)^E(1-z)^{N-E}}{(1+X_ez)(1+X_fz)}.
\]
For fixed \(E\) the bracket is symmetric in two sign bits, hence of form \(A+B(X_e+X_f)+C X_eX_f\). Its constant bit coefficient is \(A=[z^{k-2}](1+z)^E(1-z)^{N-E}/(1-z^2)^2\), obtained by formal averaging of the two reciprocal factors. After multiplication by \(X_eX_f\) and summation, the \(B,C\) terms depend only on \(E\): each edge meets exactly \(2(n-2)\) others. Thus \(T_k-\mathbb E[T_k\mid E]=A(E)(W-\mathbb E[W\mid E])\). The full approximator is the sum of these terms weighted by \(-c_{n,k}/2\). Its total squared error is \(o(1/n)\) by the degree argument; the true conditional mean given \(E,W\) cannot do worse. This is an undirected random graph result, not a tournament maximization theorem.
