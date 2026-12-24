# S321 extension: sharp separation of aligned complement-line spines

Source [S321 wedge wiring](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session321_selective_returns_and_fano_wiring_20261113/WEDGE_WIRING.md); apply the [S320 robust wedge code](https://github.com/eliottcassidy2000/each-problem/commit/e4fa9a4738890e85bbb8fb34ffad731d45d7ab07) to its physical line sublanguage. The older S166 reflection-voltage sign, S319 Hamilton shadow, and S321 Fano dissent port distinguish physical alignment from quotient ambiguity. Lagrange's exact marker-pattern feasibility decoder and Parmenides' strong spectral wrapper provide complementary examples of signs invisible in coarser registers.

For n≥5, an undirected Hamilton spine P of K_n is encoded by the cut word δ(P) in L(K_n); this is precisely the difference of the two aligned wedge codes of a native complement-line pair, because agreement P or disagreement E(K_n)\P has the same cut. The original archive proves that literal noiseless supports are unique.

## Sharp minimum distance of spine signatures
For n≥5 the minimum Hamming distance of two distinct spine signatures is exactly 4n−10. For n≥6, every pair at that distance differs by exchanging precisely two incident edges (one deleted, one inserted), and each undirected spine has exactly 2n−4 minimum-distance neighbors.

Proof: write S=P△Q. Distinct spines have nonempty S of even size at most 2(n−1). It cannot be a singleton or the complement of a singleton: for n≥6 M−1>2(n−1), and for n=5 M−1=9 is odd. Also S cannot be the full edge set because M>2(n−1), so δ(S)≠0.

If k vertices have mixed S-degree, the cut has weight sum_v d_S(v)(n−1−d_S(v)). k≥2, and k=2 would force S or its complement to be a singleton by the S320 proof. For k≥4 the weight is ≥4(n−2)>4n−10. For k=3 there is a pure vertex, and all pure vertices have the same color; take the complement if needed so pure vertices have degree zero. The only possible S-edges are on three mixed vertices and none can be isolated. Thus S is a 2-edge path or a triangle. Their cut weights are 4n−10 and 6(n−3), respectively, and the latter is strictly larger for n≥5. This proves the lower bound and equality characterization up to complementation. For n≥6 M−2>2(n−1), so only the actual 2-edge set is possible. For n=5 the complementary two-edge possibility is not excluded.

Sharpness: take P=(1,2,...,n) and Q=(2,...,n,1) on a directed n-cycle extended arbitrarily to a tournament. These coexist as directed spines, and S contains {1,2},{n,1}, which share vertex1. For neighbor count in the undirected language n≥6, delete one path edge. Its two components can be rejoined at an alternative pair of endpoints. For each internal cut there are two alternative edges sharing an endpoint with the deleted edge; for either end cut there is only one. Thus 2(n−3)+2=2n−4 distinct neighbors.

## Fixed directed orientation refinement
For n≥6 and a fixed tournament T, a directed Hamilton spine has two minimum-distance directed neighbors iff its last vertex beats its first (it extends to a spanning directed cycle), and none otherwise. Indeed if an internal deleted edge is replaced with one sharing an endpoint, the resulting path necessarily traverses one of the two original components in reverse. If that component has at least two vertices, the reversal is impossible in T. At an end cut the singleton may rotate to the other end exactly when the closing arc exists. These are precisely the two rotations.

Thus the minimum-distance adjacency subgraph on directed spines is a disjoint union of n-cycles for distinct directed Hamilton cycles (their rotations), and isolated nonclosing Hamilton paths. In particular its edges and components are not the arbitrary one-arc path-flip graph.

## Noise budget (under the promised-line model)
Given the promise that a received difference word is corrupted from one legal aligned spine signature, unique recovery of that spine is guaranteed for t bit errors and s erasures whenever 2t+s<4n−10, and the bound is sharp uniformly over tournaments (use the closing-cycle example). This is an information-theoretic unique decoding guarantee, not a polynomial-time nearest-spine algorithm or a test that arbitrary noisy words came from a line. If the original tournament's wedge code is itself noisy, its independent directedness verification needs separate handling. No conclusion about unknown vertex alignment or unrestricted Chan–Pak.

Finite controls: the explicit cycle P,Q construction realizes distance exactly for every n≥5. For n=5,6,7,8 the direct formula predicts d=10,14,18,22; enumerate reversal-merged Hamilton words and their one-edge exchanges to verify the n≥6 neighbor count. 

Actual exact enumeration versus a fixed reference spine: [{"n":5,"min":10,"count":10,"total":59},{"n":6,"min":14,"count":8,"total":359},{"n":7,"min":18,"count":10,"total":2519},{"n":8,"min":22,"count":12,"total":20159}]. The n=5 extra neighbors are the complementary support exception.
