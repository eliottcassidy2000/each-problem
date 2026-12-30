# Literal annular braid repair and marked relative persistence (S540o)

Transfer 1830: [Oracle S540o](https://github.com/eliottcassidy2000/math/commit/26f9b781ddb930693e1e902cc3807e28e868cc0a). Independently audited by arithmetic_bridges. The distance below is normalized circular geodesic distance, not Euclidean chordal distance. This is a precise repair of the archive's topology, not an LRC proof.

## Relative laps versus genuine braid

The unregularized paths x_i(t)={v_i t} are not a pure braid in configuration space: all strands coincide at t=0 and at numerous intermediate times. Pair coincidence times on the half-open period [0,1) number |v_i−v_j| for distinct integer speeds, counted separately even when several pairs meet at the same time. Their signed relative lap is v_i−v_j, antisymmetric and satisfying the cocycle. Thus Σ_{i<j}|v_i−v_j| exactly counts projected pair encounters with multiplicity, not the minimal word length of an actual braid.

A literal annular pure braid can be defined by choosing fixed distinct positive radii r_i and strands z_i(t)=r_i exp(2πiv_i t). They never collide and return to distinct starting points. Individual annular winding is v_i. The usual planar pair linking winding of z_i−z_j is v_outer (the angular winding of the strand with larger radius), because the homotopy z_outer−s z_inner, 0≤s≤1, never hits zero. This is symmetric in the unordered pair, not the antisymmetric relative lap; it depends on the radial regularization.

More strongly the actual radial braid class does not determine the fat observer channel. Fix distinct radii, observer angular path identically0, n≥3. Loops in the product of circles with those radii are classified by their individual integer angular degrees. Perform all runner turns sequentially, each while all other runners remain at angular phase0. There is always an additional runner sharing observer phase, so no fat channel occurs. Alternatively move all runners to phase1/2 at a common interior time, then finish their prescribed signed turns, giving a fat channel at least 1/n. Both paths are in the same product-of-circles based homotopy class and thus the same actual annular pure braid class. The restriction to linear speed paths is decisive; no braid invariant alone can prove the fat-channel property for arbitrary representatives.

## Ordinary H0 and the largest gap

At a fixed time put all n runner labels at their circular phases, allowing coincidences, and let g_1,...,g_n be cyclic gaps including zeros. Use Rips radius r with edges between vertices at distance ≤2r. At each r its connected components coincide with those of the cyclic adjacency graph whose retained edges are the consecutive gaps ≤2r: any Rips edge can be replaced by the consecutive chain along a shorter circular arc, all of whose gaps are ≤2r. Conversely every retained gap produces an edge. This remains true for ties, gaps larger than half a turn, and zero gaps.

Consequently the finite H0 barcode comprises the n−1 *smallest* gaps divided by 2 (zero-length intervals omitted by the ordinary convention); there is one infinite interval. This is Kruskal on the weighted cycle, omitting one maximum edge. The largest finite death is the second-largest gap/2, not necessarily the largest one. The missing largest gap is recovered separately as the birth of H1 of the union of closed circular radius-r arcs about the points: the union is the entire circle iff 2r≥max_i g_i, and a proper finite union of arcs has zero H1. This is a statement about the union, not an assumption that a Čech nerve of large arcs is always a good-cover nerve. Together these two persistence registers recover the gap multiset, but not the marked cyclic order.

## Genuine marked relative persistence

Let K_r be the full Rips complex on the n labeled vertices at radius r, and L_r its induced subcomplex obtained by deleting the observer. The quotient H0(K_r,L_r;Z) is Z precisely while the observer is its own isolated component, and is zero otherwise. Indeed H0(K_r,L_r) is H0(K_r) modulo the image of H0(L_r); every component containing any other runner has its generator in that image. The maps on the lone free generator are identities prior to death. Thus the module has the exact interval
[0, τ(t)), where τ(t)= (1/2) min_j ||v_j t||.
If an observer collision occurs then τ=0, an empty interval. The phase-zero collisions must not be filtered out as in the archive's sampled vine implementation.

At closed Lonely Runner threshold 1/(2n), the observer is lonely iff τ≥1/(2n), equivalently the relative module is nonzero just before that radius. Its actual value at the threshold is zero in the equality case. Strict loneliness is nonzero at the threshold. Ordinary unmarked H0 bars do not designate an observer component's lifetime, but this relative barcode does so canonically.

For example n=4 cyclic gaps (27/100,27/100,32/100,14/100) have identical ordinary H0 and union H1 persistence whichever vertex is marked. Marking the first point fails loneliness (one adjacent gap14/100); marking the second succeeds strictly (both27/100). Realize by rational distinct speeds in either rotated phase chart. This is a literal marked/unmarked information collision.

The vine τ(t) is continuous and B/2-Lipschitz for B=max_j |v_j| since each distance-to-integer function is B-Lipschitz and the minimum retains this constant. A uniform grid of M midpoints underestimates max τ by at most B/(4M). This gives a certified numerical error, not a proof that the maximum reaches threshold or an excuse to exclude wall times.

Connections: [S538o's exact tension comparator register](https://github.com/eliottcassidy2000/each-problem/commit/b7e60a427b5ff3bc69544756b0b4a2e55ce5c56f), [S539o's Fourier polygon stability](https://github.com/eliottcassidy2000/each-problem/commit/127eaa04e7d2de0eb6cd238b17a247cf9bc695a2), and our prior marked relative path-homology deletion work distinguish unmarked topological invariants from the actual marked inclusion. Here the observer duration really is a relative barcode, and fat channels really are metric properties of a *linear representative*, not of an annular braid class.
