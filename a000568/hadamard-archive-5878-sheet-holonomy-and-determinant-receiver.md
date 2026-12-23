# Exact sheet-holonomy compression and shortest obstruction from the odd determinant

Archive rotation 5878. Source [natural-number bucket ledger](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_natural_number_bucket_ledger_20261208/README.md), neighbors [Fano/Moore transport](../moore-degree-57/hadamard-archive-5877-matching-fiber-quotient-and-pentagonal-design.md) and [orbit-refined parity](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/metagraph_orbit_refined_parity_20261208/README.md). The source says X (the crossed count) changes to T-X under a sheet relabel. Here is an optimal compressed datum modulo that gauge, and an exact positive determinant certificate of its shortest nontrivial sign. Claims concern the abstract marked multigraph that the bucket format records, not existence of arbitrary sign assignments as actual tournaments.

## The smallest sheet-sign bank

Restrict to the two-sheet nodes. For every nonloop row between them with T ordinary twin pairs and X crossed pairs let delta=T-2X. Keep row labels, including (a,b,c) layers; parallel rows in distinct layers remain distinct edges. If delta=0 the row is gauge-fixed. For every other row retain its positive magnitude w=|delta| and a sign s=sgn(delta). Changing sheets at vertex i multiplies every incident nonloop delta by -1. Loops cannot change and must retain their full crossed count. Rows involving one-sheet nodes are already determined by the source format.

Let G be the multigraph of nonzero rows, v vertices, m edges and b connected components (include isolated vertices). In each component choose a spanning tree. A sheet gauge makes every tree sign positive by recursively selecting the sheet at its child. Remaining signs are exactly products along fundamental cycles. Therefore the data of all m-v+b fundamental cycle signs plus the magnitudes, loop and fixed-node data reconstruct the unmerged graph up to switching labels on the two sheets. They are optimal: there are exactly 2^(m-v+b) gauge classes among all abstract ledgers with fixed magnitudes and T (each sign choice gives integral X=(T +/- w)/2). Thus even adaptive yes/no probes require m-v+b in the worst case for complete gauge reconstruction. Distinct layer edges on the same endpoints allow a length-two cycle and can carry the first obstruction. This is a graph-level analogue of the [hidden pentagon sign](../absolute-shtuka/hadamard-archive-5875-hidden-mixed-pentagon-sign.md) (a different cohomological degree). The signed observer is not a new fast canonicalization algorithm.

## Odd sheet Laplacian is an exact positive matrix

Write e_i for the normalized odd difference coordinate of the two ordinary sheets of node i; at single-sheet nodes odd functions are zero. For a nonloop row its odd block contribution is

    (T-X)(e_i-e_j)(e_i-e_j)^t + X(e_i+e_j)(e_i+e_j)^t.

Indeed either physical twin consists of two lines on the two sheets, and normalization by sqrt(2) exactly cancels the factor two in its quadratic energy. Parallel loops give zero; crossed twins that are merged loops give 4X e_i e_i^t, and each mirror loop at a two-sheet vertex gives 2 e_i e_i^t. A black twin between a one-sheet and a two-sheet node gives one e_i e_i^t. This is a sum of positive rank-one blocks, not a signed scalar approximation. Denote the resulting symmetric odd matrix by L_s=D-A_s, D diagonal (row sum of T plus these pins), A_s offdiagonal sum of signed weights s_e w_e. Rows with delta=0 contribute diagonal pins via T. Set A_+ to the same layer bank with all signs positive; loops and all other data stay fixed. For every vertex D_i>=sum incident w_e.

For eta>0, define P_s(eta)=det(L_s+eta I). The following strictly sharp comparison holds:

 P_s(eta)>=P_+(eta)>0,

with equality iff every cycle in the nonzero row multigraph is positive (a gauge to all-positive). Quantitatively, for any negative simple cycle C,

 log(P_s/P_+) >= 4 product_(e in C)w_e / product_(i in C)(D_i+eta).      (1)

A two-edge cycle from parallel distinct rows counts as a simple cycle here.

Proof. Let B_s=(D+eta I)^(-1/2) A_s (D+eta I)^(-1/2). Its spectral radius is <1, since it is similar to row-normalized signed adjacency dominated by substochastic rows with strict deficit eta. Then

 log(P_s/P_+) = sum_(l>=1) [tr B_+^l - tr B_s^l]/l.

Every trace term expands into marked closed walks using actual rows. Each walk contributes zero to the difference if sign positive, twice its positive weight otherwise. Thus the series is termwise nonnegative, and a negative cycle produces a strict term. Rotations and two orientations of a simple negative cycle of length l yield 2l marked walks, giving (1). For parallel length-two cycles there are exactly four walks and the same formula. If every cycle positive every closed walk has positive sign (split at repeated vertices or retrace edges), so equality is exact. The log determinant thus reads a positive obstruction even though the raw merged degrees and unsigned multiplicities retain no sign itinerary.

## The determinant polynomial reads the shortest obstruction without knowing its location

Let g be the length of the shortest negative cycle, and W_g the sum of products w_e over all unoriented shortest negative cycles; include parallel length-two cycles. If all cycles positive then the determinant polynomials coincide. Otherwise P_s(eta)-P_+(eta) has exact degree v-g and leading coefficient 4W_g. In fact any negative closed walk splits at a repeated internal vertex into shorter walks, one necessarily negative; at shortest possible length it must therefore be a simple negative cycle (a two-edge retrace of one physical row is always positive). The trace-log series at large eta begins exactly at eta^-g with coefficient 4W_g, because each closed walk has its row product divided by (eta+D_i) at each step. All longer terms contribute O(eta^(-g-1)), justified by a geometric norm bound. Exponentiate and multiply by monic P_+ of degree v. This proves the coefficient claim exactly, not asymptotically as an approximation to an unknown coefficient.

Thus a single polynomial comparison detects the minimum length of lost sheet information and a positive weighted census at that length. It does not recover all cycle signs; the independent gauge bank remains necessary for exact reconstruction. In particular two identical unsigned row counts may hide a determinant deficit already at length two if different layers twist differently.

## Exact replays

80 deterministic weighted multigraphs on 3,4,5 nodes: path plus three additional possibly parallel edges. Choose integer positive w and row sizes T=w or w+2, with nonnegative integer diagonal grounding. Enumerated all 5,920 row-sign assignments. Independently compute both determinant polynomials by permutations and direct polynomial multiplication, and enumerate every simple cycle with distinct row edges by depth-first search; count each orientation once, including parallel pairs. For 740 balanced assignments the polynomial difference vanishes. For all 5,180 unbalanced assignments verified the exact leading degree v-g and coefficient 4W_g, and strict positivity at eta=2 with exact integer evaluation. No floating-point spectral tests were used.

This connects the [folded marked tree product](../gauss-circle/hadamard-archive-5862-folded-shell-tree-product.md), [fifth-root return frame](../moore-degree-57/hadamard-archive-5877-matching-fiber-quotient-and-pentagonal-design.md), and [two-apex signed circulation](../chan-pak/hadamard-archive-5876-two-apex-circulation-reader.md): reading a positive determinant and recovering a physical overlap are distinct operations. The old source's sigma-twin and unilateral parity cuts remain true with or without the hidden signs. Next determine which cycle gauges are achievable on actual tournament bucket layers, and how many sign-cycle bits can be inferred from cross-size marked shell records. The present theorem cannot supply the arithmetic absolute-shtuka positivity or the unrestricted A000568 count.
