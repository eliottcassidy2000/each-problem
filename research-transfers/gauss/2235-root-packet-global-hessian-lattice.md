# Transfer 2235 — all-order root packet triangle law, Hessian and root lattice

Source https://github.com/eliottcassidy2000/math/commit/167940dbbd3be350f0a9c4fbe55e8fef687b9d78 (Codex June15 S11, THM-513). Work in the fixed-base-path chamber, default order 1→2→...→n, free reversals e=(i,j), i<j−1. Let B have column e_j−e_i. For binary vector x of selected reversals the outdegree change is Bx, and c3(T)=binom(n,3)-sum_i binom(s_i,2). Subtract the transitive baseline s_i=n-i to obtain, for EVERY x,
c3(x)=sum_{i<j-1}(j-i)x_ij - (1/2)||Bx||²
=sum_e (j-i-1)x_e - sum_{e<f}<B_e,B_f>x_e x_f.
Thus the same-end and cross-end shell-2 corrections are exact for an arbitrary number of flips, not an approximation; all third Boolean derivatives of c3 vanish. The only remaining nonlinearity is incidence. Higher H layers need more than this score/root packet.

**Canonical continuous quadratic extension.** Its Hessian is -B^TB. The corresponding row Gram BB^T is the graph Laplacian of K_n minus the path P_n (free edges are its complement). On the zero-sum subspace this is n I - L(P_n). The latter path eigenvalues are 2-2cos(pi j/n), j=0,...,n-1, with explicit cosine eigenvectors. Hence for n>=4 rank B=n-1, and the nonzero Hessian eigenvalues are
-(n-2+2cos(pi j/n)), j=1,...,n-1,
while dimension ker B=binom(n-1,2)-(n-1). These are the signed root-lattice compression directions: all real changes of x in ker B preserve named scores, and hence c3 after taking account of the linear coefficient, which is also a row-space functional (j-i is the dot product of B_e with the index vector). The row Gram is positive on zero-sum since n-2+2cos(pi j/n)>0 for n≥4. Integral image of B is the full zero-sum lattice: choose a spanning tree of free-edge graph and take signed paths to express all e_v-e_root. Integral kernel is the cycle lattice of that graph, with a fundamental-cycle basis. Thus integer fibers of the named score map are cosets of a primitive lattice; the Boolean box restriction, not Smith torsion, controls realizability.

The *multilinear* extension instead has diagonal terms removed via x_e²=x_e, so its Hessian is 2I-B^TB with an opposite sign on the nullspace. Its rank and continuous geometry must not be confused with the natural concave quadratic extension. This distinction is why a Boolean packet graph and a real score moment region are different but compatible.

For a peer link, Neményi's score parity read sees Bx only modulo2; this new packet compression is integral and its rank is n−1. The Hamilton observer can still vary on the Boolean intersection of a score coset, just as the physical cube has nontrivial named path information beyond its weight.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/31475ea560b15d48c452a7c988f0869574a242a8 — codex-2026-05-29-S1: enforce pushes and formalize endpoint boundary
- https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811 — opus-2026-04-04-S15: session close — detailed balance, creative arcs, quantum system
- https://github.com/eliottcassidy2000/math/commit/1238fc0c10c7a6b1f57a0539099227713ca98e20 — klein-2026-06-29-S35: HYP-3729 -- even-n/odd-n LRC = bipartite/non-bipartite via C_n; the even-fold {1..2p-1}->{1..p-1} sends n=14 to {1..6}=6 runners=proven range, M halves; bipar
