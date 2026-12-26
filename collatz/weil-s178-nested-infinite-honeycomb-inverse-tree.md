# S178 transfer — a nested, infinite nearest-neighbor subdivision of rooted inverse trees

Source: [S178 constructive honeycomb](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session178_prime_flow_honeycomb_20261104/honeycomb/RESULTS.md). Its efficient finite layouts explicitly are not nested. The following construction closes the nested-subdivision question at a larger wire budget. It is not a unit-edge embedding or a Collatz convergence result.

## 1. A single infinite square-grid tree

Use square grid coordinates (x,y). At depth t let m=2^t and put branch vertices

    v_(t,j)=(4j+2,Y_t), 0<=j<m,
    Y_t=2^(t+1)-2+t.

Thus Y_0=0 and Y_(t+1)-Y_t=2m+1. Each parent sends its two children a one-cell horizontal branch from x=4j+2 to x=4j+1 or x=4j+3. Index the 2m child wires by k=2j or 2j+1; their initial x coordinates are x_s=2k+1. Their targets on the next layer are x_d=4k+2. Route child wire k as follows:
- the one horizontal edge from its parent to (x_s,Y_t);
- vertically up to row y_k=Y_t+2m-k;
- horizontally right to (x_d,y_k);
- vertically up to (x_d,Y_(t+1)).

The horizontal shift occurs rightmost-first: k=2m-1 shifts at Y_t+1, then decreasing k. At the moment wire k shifts, all not-yet-shifted wires have smaller source x, and all already shifted wires have larger target x. Therefore the moving horizontal segment avoids all other vertical wires. Distinct moving segments have distinct rows. Initial one-cell branches occupy disjoint three-site intervals at parent row except for the intended parent, and the old strip meets the new strip only at the branch vertices on their common layer. This proves all path interiors disjoint globally. No re-layout is needed at any depth, since each strip is fixed once and for all.

For k, the grid path length is 1+(2m+1)+(2k+1)<=6m+1. The entire drawing through depth d lies in a box of width O(2^d) and height O(2^d), with O(4^d) total grid wire sites. This is a simple nested construction, not an optimal wire budget. The source's finite nonnested construction has a smaller budget.

## 2. Transfer to degree-three honeycomb without crossings

In the brick-wall model, contract horizontal pairs V_(x,y)={(2x,y),(2x+1,y)}. Each pair has two horizontal external edges, one left and one right. Exactly one of its two vertices has an upward external edge and the other a downward external edge, by the alternating parity rule. These edges connect the corresponding pairs V_(x,y±1). Thus the pair-contraction quotient is literally the square grid.

For the square-grid subgraph constructed above, every vertex has degree at most three. Lift each grid edge by its actual external honeycomb edge between its endpoint pairs. Within a pair, include the internal horizontal edge only when used external ports lie at both endpoints. If there are three external ports, two meet one endpoint and the third meets the other; choose the endpoint with two ports as the branch vertex. If both ports of a degree-two grid vertex meet the same endpoint, no internal edge is needed, otherwise use it. Degree-one and the root's degree-two marked branch can be placed at either used endpoint as appropriate. These choices give a topological embedding: contracted grid vertices have disjoint pairs, no unrelated paths share interior vertices, and original branch vertices correspond to single honeycomb sites of the correct incident-wire count. Extra host edges are omitted. For a grid path of e edges there are e external edges and at most e+1 internal pair edges, hence length <=2e+1. Each depth-t tree edge therefore has honeycomb length <=12*2^t+3.

Because the construction is defined at all levels, finite restrictions are nested. The root-to-depth-d graph distance is bounded by 12(2^d−1)+3d. No unit-edge representation is claimed; growth obstructions still apply.

## 3. Literal Collatz application

For ordinary T(n)=n/2 on even n, 3n+1 on odd n, each n has at most two distinct inverse children: always 2n, and (n−1)/3 precisely when n≡4 mod6 and that child is positive. Fix a nonperiodic root, e.g. 5. Every inverse ancestor has a unique depth and unique forward chain to the root: if the same ancestor occurred at two depths, the root would be periodic. Thus the inverse ancestor graph is a rooted subtree of the full binary tree, with doubling and odd-child labels distinguishing branches. Restrict the single infinite drawing to this subtree; mark branch vertices by their arithmetic labels, point all wires toward the root, and retain auxiliary lattice sites as wire sites rather than integers.

This supplies a nested infinite nearest-neighbor *subdivision* of every rooted nonperiodic inverse tree. It does not embed all positive integers into a single uniformly local coordinate chart or identify which component a given number belongs to. In particular an infinite inverse tree is consistent with convergence of every ancestor, with a divergent orbit elsewhere, or with another cycle. The construction neither proves nor refutes Collatz. Endpoint bit/carry checks of S178 can be attached to finite selected wires, but their physical storage and endpoint synchronization remain separate costs.

A direct finite check can generate the level rectangles and confirm pairwise disjoint wire interiors and endpoint placement; the proof above establishes the infinite nesting and requires no compactness argument. The significant tradeoff is the larger exponential width/height and variable wire length.
