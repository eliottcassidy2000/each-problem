# Sharp selective-port factorial filtration at every odd prime

**Status:** exact all-order sharpness construction for the selective-run divisibility theorem of [S295 atlas](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session295_construction_atlas_20261113/atlas.md). It concerns an individual Hamiltonian run sector, not a prescribed full Hamilton count or an unrestricted Chan–Pak construction.

For C a named core and at most q nonuniform exterior vertices, S295 proves

 max(k−1−q,0)! max(k−q,0)! divides N_k,

where N_k counts actual Hamilton paths having k nonempty maximal C runs. Its order-six example shows one sharp ternary cutoff. We show **this bound is exactly sharp at every odd prime p, for every k>=1 and every q>=0**. For each triple there is an actual tournament and core C attaining exactly the lower p-valuation. The tournament may depend on p. No sharp 2-adic assertion is made.

## Physical extremizing family

Put q'=min(q,k−1), m=k−1−q'. Take C transitive on k named vertices. Add 2m ordinary exterior vertices in order x1,y1,...,xm,ym, with C→x_i, y_i→C. Also add q' exceptional vertices z_1,...,z_q', each with independently chosen binary incidences to C. Their exterior-exterior arcs can be chosen arbitrarily once, consistently with the ordinary transitive exterior.

In the k-run sector each C vertex is a singleton. There are k−1=m+q' internal excursions. Every ordinary-only internal excursion needs at least two exterior vertices (a uniform vertex cannot both lose to and beat C). At most q' excursions can be singletons, each requiring its own exceptional vertex. The exterior size 2m+q' therefore forces every exceptional vertex alone in its excursion, and exactly m ordinary pairs with empty prefix and suffix. Each ordinary pair is x_i,y_j with i<=j, so the same perfect matching argument as S293 gives the unique matching i=j.

A path in this sector is now equivalent to a directed path forest on the k core names with q' directed edges distinctly labeled by the z's. Edges labeled z have source u losing? In the literal arc pattern u→z→v, u beats z and z beats v. If x_{z,v}=1 means z beats v, its indicator is (1−x_{z,u})x_{z,v}. The labeled-edge graph must have maximum indegree/outdegree one and no directed cycle, so its components are compound directed paths (including singleton core vertices). There are k−q'=m+1 components. For every allowed forest, ordering these compounds in (m+1)! ways and the ordinary excursions in m! ways gives all literal Hamilton paths in the sector, uniquely. Hence

 N_k=m!(m+1)! · R(x),

where R is the sum of the indicated products over all such labeled oriented forests. Failed uniform assignments give R=0; a nonzero value automatically truly realizes the required exceptional incidences.

## The coefficient that proves sharp odd-prime valuation

The polynomial R is multilinear in the Boolean variables x_{z,v}, because each labeled edge uses two distinct vertices and its own z label. If q'=0 then R=1. Otherwise choose distinct core vertices v0,...,v_q' (possible by definition). Consider the degree-2q' monomial

 M=product_(i=1)^q' x_(z_i,v_(i−1)) x_(z_i,v_i).

To contribute to M, an oriented labeled forest must use exactly the undirected path v0–v1–...–v_q' with the indicated edge labels, and each edge contributes its highest term −x_source x_target. The only orientations of this path that satisfy indegree/outdegree <=1 are its two consistent directed orientations. Both are acyclic. Thus [M]R=2(−1)^q'.

Fix all other variables to zero. Boolean inclusion-exclusion over the 2q' retained variables extracts this coefficient exactly. In particular for every odd prime p some assignment to those variables evaluates R to a p-unit; otherwise their inclusion-exclusion sum would vanish mod p, contradicting the coefficient ±2. This is a finite explicit construction: at most 2^(2q') incidence words need be tried. The rest of the exterior stays fixed.

For q<k, m!(m+1)! equals the source's divisibility factor; for q>=k−1 we used only k−1 exceptional vertices, and the bound is 1 as required. Therefore the p-valuation of this actual sector is exactly the universal lower bound at every odd p. This proves that the factorial cutoff given by the source cannot be improved at any odd prime without a further restriction on the physical objects or the particular lower sectors.

The proof does not show that the coefficient ±2 gives any 2-adic sharpness. Nor does isolating this sector determine the sum of all Hamiltonian paths, since other run sectors can contribute their own residues.

## Archive links and peer bridge

- [S189](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S189.md): original-module XOR retains the actual named module boundary. Here each exceptional port is a distinct coordinate even when its incidence row differs from another.
- [S222](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S222.md): two diagonals vs L-leg growth, with exact named cell traversal; our selected path uses literal consecutive contacts and two orientations rather than an unlabeled aggregate.
- [S233](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S233.md): endpoint cover state and three-state transfer preserve the necessary run interface.
- [Peer named-triangle minimum host theorem](https://github.com/eliottcassidy2000/each-problem/commit/ca8a844d494676617480da541c34f341aee60b2e) similarly uses a small edge-labeled physical support to certify exact capacity. Our path of exceptional links is not an induced odd-cycle conflict graph. [Peer positional Smith inversion](https://github.com/eliottcassidy2000/each-problem/commit/c134cd2912a98991dc169cd8ccc1c90d9705e00e) likewise shows why a named coefficient supplies an integral obstruction that a scalar total can lose.

Next: classify the dyadic content of the selective-forest polynomial R, and determine whether sharpness of one run sector can be turned into a controlled full-count repair with a renewable endpoint interface.
