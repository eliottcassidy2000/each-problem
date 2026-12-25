# S24 transfer: exact sparse-support criterion for marked cover parity

Historical source [kind-pasteur S24](https://github.com/eliottcassidy2000/math/commit/6928755c7af86695f08f476e50063dbba2f12de9) asks whether deleting edges or using bipartite support destroys even r-powers. In the S23 [tail-swap proof](https://github.com/eliottcassidy2000/each-problem/commit/4b1d0401023c54f4be5f20a89aa20de780ba2724) and S23b [Pfaffian-resolvent expression](https://github.com/eliottcassidy2000/each-problem/commit/8ba4c0155abd698c51f75395ce2860b24023f2df), rank-one symmetric arcs allowed arbitrary skew entries. Here we classify support when BOTH the symmetric and skew parts are physically deleted. The result concerns parity on every induced nonroot subset, not merely the full-board polynomial.

## Theorem
Fix distinct roots a,b of a finite undirected simple graph G. Let C be a symmetric coefficient matrix, nonzero exactly on its edges and zero diagonal. K is an independent skew-variable matrix supported on the same edges (one algebraically independent variable per undirected edge, over a characteristic-zero field). For each subset S of nonroots take the disjoint two-root path cover polynomial F_S(r), with weights K+rC on paths starting at b and K-rC on paths starting at a, terminal weight 1. It equals the archived signed incoming/outgoing cover after reversing the incoming path and absorbing its sign. Then F_S(r) has only even r-powers for every S iff:

1. C_av=C_bv=d_v for every nonroot v.
2. For N={v:d_v != 0}, all nonzero d_v are one constant c, N is a clique whose every edge has C_vw=c, and no edge joins N to the remaining nonroots.
3. The root-root edge and its weight are completely unrestricted (it is never used). Outside {a,b} union N the graph is unrestricted.

In the unweighted support case this means common-neighbor twins, a clique on their common neighbors, and no edge from that clique to other nonroots. Complete graph minus the root-root edge is therefore as good as the complete graph. For K_{2,3} with roots on the size-two shore, the full polynomial may vanish for cardinality reasons, but the induced two-leaf card already has a nonzero odd coefficient.

## Proof
For S={v}, F is K_av+K_bv+r(C_bv-C_av), so parity forces condition 1. For S={v,w}, after condition 1 its linear coefficient is
(C_vw-d_w)(K_bv-K_av)+(C_vw-d_v)(K_bw-K_aw).
This follows by listing the two same-root two-edge paths and the two split single-edge paths; the K_vw coefficient cancels exactly under condition 1. If v in N, K_av and K_bv exist and are independent, so C_vw=d_w. If both v and w in N, interchanging them gives C_vw=d_v=d_w. If just v lies in N, this forces C_vw=0. Thus condition 2 follows; when N is empty or a singleton its constant convention is automatic. Roots never meet each other in any admissible path, proving 3.

Conversely the two rooted components lie entirely on {a,b} union N. If S meets the remaining nonroots, F_S is identically zero. Otherwise all usable symmetric edges are the common constant c, and the balanced tail-swap proof applies with parameter cr. It gives even r-powers as an actual polynomial identity (hence over any coefficient ring by specialization). No positivity assumption. In particular one- and two-site cards are ALL the required tests: if an induced counterexample exists at all, one has <=2 nonroots with a visibly nonzero linear coefficient. This is stronger than the earlier finite K4-minus-edge test, which did not identify the root edge as invisible.

## Census / proof replay
Enumerated all 10,650 graph/unordered-root pairs on n=2,...,5. Exactly 434 are certified by the one- and two-nonroot coefficient criterion. On these safe pairs evaluated F(+2)=F(-2) on every induced nonroot set (3,146 exact evaluations); K_ij=(i+2j+1)C_ij for i<j, K_ji=-K_ij. This evaluation is supplementary; the algebraic necessity and sufficiency above do not depend on a numerical skew specialization.
Replay: loop over every edge bitmask on n sites, every root pair. Set common-neighbor indicator N from row a. Check equality of root rows on nonroots, then for every v in N, every w != v nonroot verify C_vw=C_aw. Equivalently independently check the coefficients C_bv-C_av and, after that, the independent K edge coefficients in the displayed two-site polynomial. For certified cases evaluate rooted path sums by subset DP P(v,mask,r)=sum_j (K_vj+r C_vj)P(j,mask-j,r), P(v,empty)=1, and F=sum_{T subset S} P(a,T,-r)P(b,S-T,r).

## Archive cross-links
- [S21 gate-frontier Hall deficit](https://github.com/eliottcassidy2000/math/commit/d69f8dfac3933f61c2e93e0f280c1f581b6fd81f): keeping all coarse rows rather than a local cover. Here we prove one- and two-site rows suffice in the specific hereditary parity model.
- [S20 single terminal fold](https://github.com/eliottcassidy2000/math/commit/11329b44e84dd72ab75de637badbc0fa9fa3a02e): repeated complement folding does not give a new independent symmetry. Here removing the root-root edge gives no new test at all.
- [S289 arc-count bound failure](https://github.com/eliottcassidy2000/math/commit/a3c9c41548ab470a7f5427cdf2202b892f217fc2): scalar endpoint counts can hide the binding label; the two-site formula identifies exactly the missing physical contact.
- [Littlewood's weighted Pfaffian interpolation](https://github.com/eliottcassidy2000/each-problem/commit/b1c3d08046d722beb02347e052458d5a38cd8035) also preserves induced cards. Unlike its determinant/Hamilton inequality, our sparse-support statement is an exact parity criterion, not a lower bound on H.

The next problem is parity on ONLY the full nonroot set without heredity. There are vacuous zeros (e.g. too many independent leaves for two roots), so the criterion is not necessary there. The result is relevant to Chan–Pak constructions using deletions, but does not prove odd-count coverage or the Pfaffian endpoint inequality.
