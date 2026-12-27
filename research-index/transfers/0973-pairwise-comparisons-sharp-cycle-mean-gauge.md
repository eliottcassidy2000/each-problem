# Transfer 973 — the actual universal comparison obstruction is a cycle-mean gauge

Source: [Kind-Pasteur March 21 S18x, Where the Tower Reaches](https://github.com/eliottcassidy2000/math/commit/e153c5379bc859af42de03f032e61d63b7a22cd1), raw 710, zero-based 709.

The eight-domain analogies are hypotheses, not derivations. Ordinary pairwise comparisons do not force Cayley–Dickson multiplication, the sedenions are not a division algebra, and ordinary matrix composition (including quantum gates) is associative. Contact maps can be undirected, dependency graphs sparse, and comparisons of scalar returns at a fixed time transitive. A mathematically common object for cardinal antisymmetric comparisons is an edge flow, not a forced CD tower. Here is a sharp quantitative transfer preserving the named consistency obstruction, complementing the classical L2 Hodge decomposition in [Jiang–Lim–Yao–Ye](https://arxiv.org/abs/0811.1067).

## Exact uniform repair and integer certificate

On a finite undirected graph with both directions available, let a_ij=-a_ji be real edge weights. Write

    R(a)=min_p max_ij |a_ij-(p_i-p_j)|.
    M(a)=max_C |sum_(ij in C) a_ij|/|C|,

where C runs over simple oriented cycles, with maximum zero on a forest (bidirectional two-edge cycles have sum zero). Then R=M. The lower bound follows by cancellation of potentials around a cycle. For t>=M, assign directed edge ij the cost t-a_ij. All directed cycles have nonnegative total cost (split a walk into simple cycles). Add a new source with zero-cost arcs to every vertex and take shortest-path distances p_i. Then p_j<=p_i+t-a_ij; reversing ij supplies the other inequality. Thus the minimum is attained. For integral a, if p is required integral the answer is exactly ceil(M): use t=ceil(M) in the same integer shortest-path construction. A single named maximizing cycle certifies the lower bound; the distance labels certify the upper bound. No global tournament enumeration is needed.

## Sharp complete comparison fence, equality and stability

For K_n, n>=3, set D=max_{i,j,k distinct}|a_ij+a_jk+a_ki|. Then

    D/3 <= R(a) <= (n-2)D/n.

Fan triangulation of an oriented k-cycle writes its circulation as the sum of k-2 oriented triangle curls, giving (k-2)D/k; a maximizing triangle gives the lower bound. The lower constant is attained by placing a directed triangle of unit weights and zero elsewhere. Upper sharpness: a_ij=D for i<j, -D for i>j. All canonically ordered triangle curls are D, and the ascending Hamilton cycle has sum (n-2)D.

More strongly, for D>0 **upper equality holds iff, after some permutation and adding a potential difference, the flow is this constant ascending sign board**. Indeed a maximizing cycle must have n vertices; orient it so its circulation is positive. Every triangulation of its cyclically ordered polygon has n-2 terms each <=D, so equality forces every triangle in any triangulation to have oriented curl D. Every triple extends to a triangulation. Consequently all oriented triple curls in that order agree with the constant sign board. Subtracting the board leaves zero curl, hence a potential difference, by using the anchored triples at the first vertex. The converse follows from gauge invariance and the displayed example.

Quantitative version: suppose D>0 and R>=((n-2)/n)D-epsilon with 0<=epsilon<2D/[n(n-1)] (n>=4). A maximizing cycle is Hamiltonian, since the best shorter bound is (n-3)D/(n-1). Every triangle, extended to a triangulation, has defect from D at most n*epsilon: the sum of nonnegative defects in that triangulation equals (n-2)D-nR. Anchor potentials to the first site of the Hamiltonian order. The flow differs from an ascending sign board plus this potential by at most n*epsilon on every edge, exactly zero on anchor edges. For n=3 the Hamilton cycle is automatic. This is a stability statement about a cardinal observer, not an edit bound for arbitrary tournament orientations.

## A clean ordinal/cardinal separation

Specialize to a unit tournament a_ij in {+1,-1}. If it is transitive, D=1 and R=(n-2)/n. If nontransitive, it contains a cyclic triangle, whose mean has absolute value1; the zero potential already gives R<=1. Thus the best uniform fit to raw unit margins has just two possible values:

    transitive: 1-2/n; nontransitive: 1.

It detects the existence of a Condorcet paradox exactly, but does not count paradoxes or identify their structure. In particular even transitive unit flows are not gradients for n>=3, in agreement with the archived L2 correction. A comparison graph missing chords may have all measured triangle curls vanish while a chordless cyclic flow has R>0. In general the implication from zero triangle curls to a gradient holds iff the real cycle space is spanned by the measured triangle boundaries (orthogonal-complement argument). This is the non-topological/partial-data distinction needed for the protein and syntax analogies. It is also the distinction between local additive consistency and global path product consistency for positive reciprocal rates after taking logarithms, not an empirical financial or biological prediction.

## Exact replay

Enumerate a_ij in {-1,0,1} for i<j at n=3,4,5. Enumerate simple cycles starting at their smallest site (both directions). Compare rational maxima by cross multiplication. 59,805 boards satisfy both bounds, all 446 positive-D upper-extremizers have the classified Hamiltonian order and every oriented triple curl D. All 1,096 unit boards satisfy the two-valued formula. Enumeration is a check, not the all-order proof.

## Cross-index

- [The corrected intransitivity reflection](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/07-reflections/tournaments-are-intransitivity-among-n-things.md) explicitly separates signs of differences from differences; the two-level uniform metric now gives a different observer from the corrected squared norm.
- [Hodge and chart information audit](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/05-knowledge/results/rank_geometry_metagraph_20261026/information/RESULT.md) has the correct triangle-energy formula and class masses. In contrast, a single maximum mean does not reconstruct anything beyond its two-valued ordinal test.
- [Three-ranking cohomology obstruction](https://github.com/eliottcassidy2000/math/blob/a7a3fc22a4ec373faedd5e2a2450d33c5c935413/research/hadamard-three-ranking-obstruction-cyclic-triangle-cohomology-20261223.md) uses only directed-triangle boundaries in characteristic two. Its missing dimension explains why a selected triangle bank cannot automatically serve as the complete real-flow oracle; different field and constraints remain explicit.
- [Parmenides' right-basis subgroup and two-head result](https://github.com/eliottcassidy2000/each-problem/commit/2b2597e38cc88a3ff72419784b298752014f1e43) is a genuine CD construction with a specified signed action. The universal comparison repair here needs only the edge-flow action. A next bridge: for a group-invariant edge flow, averaging an optimal potential over the finite group preserves the uniform bound, so no price is paid for equivariant repair in the convex real-potential model. This fails as an automatic argument for discrete potential lattices or orbit-limited nonlinear heads.

Searched abstract-structures (cycle mean), numerology (triangle curl), translations (difference constraints), each-problem (cycle mean); no matching indexed files on those exact queries. New transfer stays in each-problem, not the archive source. No claim about empirical CD application, optimal voting protocols, financial models, neuroscience, or an open conjecture.
