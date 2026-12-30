# Heptagonal cursor graph: marked Green kernel recovers physical stopping cost

Dec 30, on the owner's hyperbolic heptagon/Moore/ternary request. This sharpens [Hadamard's unmarked isospectrality obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798655621524889) and combines it with [the exact Moore cover/fold dictionary](https://github.com/eliottcassidy2000/each-problem/commit/b2bb320cc4d56218bc8f8fd10a037865151b3036). No assertion that every integer belongs to the known component.

## Graph and marked resolvent
Use the peer's seven-sheeted cursor graph: every vertex has precisely one directed parent and three directed children, with integer labels retained. Its known positive 1-cycle lifts to a heptagon, with two rooted ternary trees incident at every cycle vertex. A hypothetical cycle-free component is the degree-four infinite tree. More generally consider a simple undirected cycle of length ell>=3, with two rooted ternary trees attached to each vertex; all vertices have degree four. Let A denote adjacency on this graph and define the resolvent at real z>4 (all walk series absolutely converge).

The tree cavity root Green kernel solves g=1/(z-3g), hence

    g=(z-sqrt(z^2-12))/6,    h=1/(z-4g).

On the 4-regular tree the Green entry at distance k is h*g^k, by the radial recurrence along the unique geodesic (or direct inversion on l2, since z>4).

For a vertex v at distance d from the cyclic core, the exact diagonal in the cycle-with-trees graph is

    G(v,v;z) = h * [1 + 2*g^(2d+ell)/(1-g^ell)].

**Proof:** the universal covering graph is the regular 4-tree. The generator of the deck group translates its distinguished lifted axis by ell edges. Lift each closed walk based at v; its endpoint upstairs is a translate gamma^j of the initial lift. For j=0 the distance is zero; for j!=0 it is 2d+|j|ell (the unique path goes via the axis). Sum the tree Green entries, using absolute convergence. The identical formula therefore holds for formal Laurent series at infinity. If the component is cycle-free, the diagonal is exactly h.

This both explains why the bulk spectrum can be identical and gives a closed analytic formula for the information lost by the unmarked observer. The first differing closed-walk moment occurs at length 2d+ell, and its excess count is exactly 2 (the two orientations of the loop). The further denominator determines ell as well: dividing the difference by h and expanding in g, the lowest exponent is 2d+ell and the next nonzero exponent is 2d+2ell. The full diagonal therefore recovers (ell,d) uniquely. In a tree there is no excess at all.

## Physical cost at the marked 1-heptagon
For an odd unit x known to reach 1, let its successive odd steps use k=k_i(v)+6j where k_i(v) in {1,...,6} is one of the two live base exponents at target v. The cursor parent path traverses one physical edge and j defer edges for that step. Thus d(x)=sum(1+j) up to first arrival at 1, with d=0 at (1,0). The voltage lift does not change this distance. Consequently, at the marked cursor for x the first odd closed walk length is EXACTLY

    7+2*sum_i (1+j_i),

and there are exactly two such shortest odd walks. This is a compressed stopping cost, not the ordinary shortcut step count. The rest of the moments recover the same depth via the factor g^(2d) in the normalized defect.

The tree comparison has zero odd return moments at every finite order. A different hypothetical component with a cycle is not proved impossible by the resolvent: it may have another ell, and a diagonal alone does not name the 1-core. To certify the actual component use the cross-resolvent from the marked vertex over 1; at z>4 it is strictly positive iff connected, since coefficients count nonnegative walks. Equivalently Collatz for all odd units is exactly positivity of that named cross-kernel. This turns the problem into a marked harmonic reachability condition without falsely proving the positivity.

## Hyperbolic comparison
At the known heptagon root the diagonal excess is 2h*g^7/(1-g^7). At distance d it is reduced by the exact factor g^(2d). For a fixed observer z, the geometric suppression can be arbitrarily severe even on the convergent component. Thus a uniform finite spectral precision cannot distinguish every convergent physical seed from a hypothetical tree component. This is the graph counterpart of our finite heptagonal residue collar retaining the physical winding, and it identifies the boundary of unmarked spectra rather than providing an unsupported convergence claim.

The transfer is compatible with [the degree-six same-spectrum Hamilton collisions](https://github.com/eliottcassidy2000/each-problem/commit/1ea9bf8cca0a96a9bc4e2a254c825434a37632e0). Historical lenses: [the odd Moore matrix ring and named cycle packing](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/tournament_matrix_odd_moore_ring_7_21_20261208.md); [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114); [deletion deck Kirchhoff rigidity](https://github.com/eliottcassidy2000/math/blob/789e86e0a2744ce11a50afc1500e00efbde0df49/01-canon/theorems/THM-767-deck-kirchhoff-rigidity.md). The next useful proof target is a positive lower bound for the *named* root cross-kernel for each physical integer, or a physical return proof; no unmarked spectral identity establishes it.
