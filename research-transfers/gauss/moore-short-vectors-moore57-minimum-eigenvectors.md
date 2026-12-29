# Conditional Moore57 eigenlattice minimum and equality geometries

This extends the prior [integral gluing law](https://github.com/eliottcassidy2000/each-problem/commit/bc70d270fe3be3023646684ff938f5f3e0634521). Suppose a diameter-two degree-57 Moore graph exists; it has 3250 vertices, girth five, adjacency eigenspaces L_+, L_- of eigenvalues 7 and −8 on the integral zero-sum lattice.

Every nonzero integral vector x in L_+ has squared Euclidean norm ≥100, and in L_- ≥114.

Proof. Choose a maximum absolute coordinate, changing the overall sign so x_v=M>0. The 57 neighbors of v have values y_i; each has 56 other neighbors, the disjoint second-layer branches covering every remaining site (Moore equality). Put l=|λ|, z_i=sgn(λ)y_i; then Σ z_i=lM. Branch sums are l z_i−M. Since integer u²≥|u|,
 ||x||² ≥ M²+Σ|z_i|+Σ|l z_i−M|.
For M≤l, letting t count positive z_i gives Σ|l z_i−M|=57M+lΣ|z_i|−2Mt. Also 2t≤Σ|z_i|+lM, and Σ|z_i|≥lM, so
 ||x||² ≥ (57+l²+l)M+(1−2l)M².
For l=7 the concave expression on integer M=1..7 has minimum 100 (other end 154); for l=8 on M=1..7 minimum 114 (other end 168). In the remaining M≥8, M²+lM is already at least 120 or 128 respectively. Equality can only occur at M=1; all coordinates then 0,±1, each nonzero vertex has exactly l same-sign neighbors for λ positive, or l opposite-sign neighbors for λ negative, and no other supported neighbors. Equal sign counts follow from sum zero.

For norm 100 in L_+, the positive and negative sets each consist of 50 vertices inducing a 7-regular girth-five graph. They are anticomplete. Each attains the Moore bound and hence is a Hoffman–Singleton graph. Every outside vertex has at most one neighbor in either support, since two neighbors within a shore have internal distance at most two, creating a triangle or 4-cycle. The eigenvector equation at zero sites requires equal counts on both shores. Every pair of vertices across shores has unique common neighbor outside; consequently exactly 50²=2500 outside vertices are named by these pairs, leaving 650 without support contacts.

For norm 114 in L_-, the positive and negative sets each have 57 vertices, inducing an 8-regular bipartite graph of girth≥6. Each vertex has 8·7=56 other same-shore vertices at distance two, exhausting the shore. This is the incidence graph of a projective plane of order seven. Outside vertices again have at most one neighbor in each same-sign shore; equality at zero sites pairs those contacts. Every nonincident cross pair has its unique common neighbor outside, giving 57·49=2793 such outside vertices and leaving 343=7³ with no support contact.

Conversely each of these induced support configurations with balanced outside incidence yields the corresponding minimal eigenvector by subtracting the two shore indicators. Thus the exact lower norms have literal internal geometries if attained. Existence of either configuration is not implied by the bounds; excluding or forcing them, and relating this to discriminant-form information, are separate questions. No contradiction to Moore57 existence is asserted.
