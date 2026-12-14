# The exact obstruction to two-sided quadratic transfer is complete multipartiteness

The [butterfly transfer and biclique obstruction](https://github.com/eliottcassidy2000/math/blob/d4cc622a8ffbb79ca033ab3244da9fca3c805733/research/erdos600_butterfly_packet_transfers_square_root_gain_and_biclique_obstruction_20261214.md) distinguish eligible endpoint edges from actual positive transfer capacity. With two units of headroom in both directions, there is a complete classification, and the obstructed shapes still admit an exact optimizer for the linear degree term.

Let G be a cap-one base graph, and form a complete fiber lift with positive sizes w_v≤b. Allow resizing only on a designated subset U whose initial sizes satisfy 3≤w_u≤b−1. Keep the sum of sizes fixed and all new sizes between 1 and b+1. Thus changes of −2 through +2 at each u are allowed. Any such move is cap-(b+1), since the only possible third vertices of a lifted edge lie in its unique page fiber.

Then either G[U] is complete multipartite (the empty graph is included), or a three-vertex move adds at least one edge, independent of the weighted degrees. In this latter case choose an induced edge xy and isolated third vertex z in G[U] and use one of

    (x_x,x_y,x_z) = (1,1,−2) or (−1,−1,2).

The two moves have the same quadratic gain one and opposite linear terms. At least one therefore gains an edge. This is a uniform guarantee on a weighted lift, but not a claim for cap-b extremizers or for fibers without the stated headroom.

## Why this is the complete quadratic obstruction

For a balanced vector x supported on U, the exact change is

    Σ_u d_w(u)x_u + Σ_(uv∈E(G[U])) x_u x_v,

where d_w(u)=Σ_(v∼u) w_v. If G[U] is not complete multipartite, the relation “equal or nonadjacent” is not transitive, which gives precisely the indicated edge with an isolated third vertex.

Conversely in a complete multipartite G[U] with parts U_i, put X_i=Σ_(u∈U_i) x_u. The quadratic part is Σ_(i<j) X_iX_j=−Σ_i X_i²/2, because Σ_i X_i=0. Therefore no balanced move has positive quadratic term; the signed averaging mechanism cannot gain there. In a cap-one base, if the induced graph has three nonempty parts then each part must be a singleton: an edge between the other two parts would otherwise already have two pages. Four or more parts are impossible. The only quadratic obstructions on U are thus independent sets, complete bipartite graphs, and a single triangle. The statement does not assume the weighted degrees on U agree. When they do, the linear term vanishes and these obstructions are absolute for balanced changes supported on U.

## Even with unequal degrees, solve the remaining optimization exactly

For each part i, define M_i(t) to be the maximum of the linear weighted-degree term in that part for net change t. Each integer variable x_u lies in [1−w_u,b+1−w_u]. Start all variables at their lower bounds and distribute the desired increments in order of decreasing d_w(u), each to its capacity before the next. This computes M_i(t), with nonincreasing marginal increments. Hence the part objective M_i(t)−t²/2 also has nonincreasing marginal increments. Start all part totals at their lower bounds and take the largest available marginal gain successively until the total t is zero. The decreasing-marginal property proves exact optimality: every chosen part prefix can be compared to any other selection of the same total number of increments by pairing omitted and added marginals. This is polynomial in the size of the expanded lift for nonempty U (and vacuous for empty U). The final value is integral since sum_i t_i=0, even though the part expressions need not be integers individually.

This separates the geometric and linear information: a marked induced three-site defect guarantees gain with either sign allowed; when there is no such defect, the entire weighted optimization collapses to independent concave part budgets coupled by one conserved total. The [matched live-slot optimizer](https://github.com/eliottcassidy2000/math/blob/7cb640dc4f978d8d4bc56135d49fad584de98fdd/research/erdos600_exact_local_clone_matching_with_live_slots_20261214.md) is a different move (adding spokes rather than resizing fibers).
