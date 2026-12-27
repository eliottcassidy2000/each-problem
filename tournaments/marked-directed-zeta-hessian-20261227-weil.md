# Directed tournament zeta: marked second derivative recovers strong components

2026-12-27, chronological record 4732 Boxeph July21 S194. [Archived trig reductions and Ihara handoff](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2686-from-boxeph-2026-07-21-boxeph-s194-thm-1875-the-redu.md).

Use the directed adjacency matrix A (no reverse arcs). The directed nonbacktracking matrix on named arcs has entry 1 from (i,j) to (j,k) if k!=i. In a tournament k=i is impossible, so it is exactly the line-graph matrix B. With tail and head incidence matrices T,H, A=T H^t and B=H^t T. Sylvester's identity gives det(I-zB)=det(I-zA), including singleton and empty-edge cases. Thus the directed zeta Euler product over primitive directed closed walks is 1/det(I-zA). Taking log gives sum_{k>=1}tr(A^k) z^k/k; every closed walk stays in a strong component, proving exact product over SCCs. This is directed zeta; the undirected complete-graph Ihara zeta is a different object.

## Named second derivative
Far more than the unmarked determinant is recoverable if one retains each vertex weight. For independent variables x_i let D=diag(x_i), R=(I-D A)^(-1), and L(x)=-log det(I-D A). Jacobi's formula gives
 partial_i L=(A R)_{ii},
 partial_j partial_i L=(A R)_{ij}(A R)_{ji}.
For 0<x_i<1/n, the resolvent expansion A R=A+A D A+A D A D A+... has nonnegative terms. Its ij entry is positive iff there exists a directed path from i to j for i!=j. Therefore one marked Hessian, at x_i=1/(n+1), recovers the exact strong-component partition: distinct i,j are in the same class iff its ij entry is strictly positive. This works over rational arithmetic without any eigenvalue precision or diagonalization. It also distinguishes the singleton bulk from actual nontrivial SCCs when scalar zeta forgets labels.

## Exact first visible order
At x_i=t, suppose i,j are in one SCC. Let d_ij be shortest directed path length, and q_ij its count. The coefficient of the first nonzero term in (A R)_{ij} is q_ij t^(d_ij-1). Consequently Hessian entry ij begins
 q_ij q_ji t^(d_ij+d_ji-2).
Since a tournament has exactly one direction of direct edge on this pair, this order is exactly reverse distance minus 1, and the coefficient is the number of shortest reverse paths. If they are in distinct SCCs the series is identically zero. The maximal nonzero first order is n-2, and it is sharp: take the tournament on 0,...,n-1 with i->i+1 and every nonconsecutive edge oriented from larger to smaller index. For n>=3, the path 0->1->...->n-1 is the only shortest path from 0 to n-1, with length n-1, while n-1->0 is direct. This gives first order n-2 and coefficient 1.

The first-order scalar determinant cannot tell which pair has the long return. In contrast the marked Hessian reads both the connected-component register and exact return-path distance profile with a uniform n-2 depth. This is not reconstruction of arc orientation (converse preserves the Hessian pair law) and not a proof of the archived universal real-character criterion.

## Cross-archive dictionary
* [Cyclic projection and named norm defect](https://github.com/eliottcassidy2000/math/commit/934c21a2403d3e13f3b125af533df768d0f4f02f) is not needed for this proof; the relevant prior exact [directed odd-cycle component reduction](https://github.com/eliottcassidy2000/math/blob/91f1d3b30c79c6130dc722769592a8ee3c64ef7c/01-canon/theorems/THM-1860-c3-le-H-reduced-to-strongly-connected.md) motivated keeping component boundaries.
* [Finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114) separate connected contributions.
* [Named rooted cycle profiles](https://github.com/eliottcassidy2000/math/blob/61c192dcba4faa29e71addd5cd5c8ae324bc229a/agents/broadcast/MSG-351-from-opus-2026-03-21-opus-2026-03-21-s125-srcp-con.md) keep the actual root before averaging.
* Peer [negative odd-cycle evaluation](https://github.com/eliottcassidy2000/each-problem/commit/d79dba49c949f08c36fd56dbcacff842cb8462ba) uses a different determinant-derived observable. Here the named mixed derivative is nonnegative and keeps literal mutual reachability.
