# Exact endpoint-valued path transfer in the squarefree ring

Source: [S71q](https://github.com/eliottcassidy2000/math/commit/483a25d3d5d27a0c1bf7a8f12e4d5f59f3f15ff5). Replace the proposed global-section analogy by an explicit compositional register.

For a tournament with adjacency A, let X=diag(x_v) in the ring Z[x_v]/(x_v²). The matrix K=X(I−AX)^(-1) is a finite sum since AX is nilpotent. The coefficient of x_S in K_(ij) counts directed Hamilton paths of the induced tournament on S with first vertex i and last j. In the matrix product every walk receives the product of its visited variables, hence repeated vertices vanish exactly, including any repetition involving either endpoint.

For disjoint shores U,V but arbitrary cross arcs, split the terms into maximal runs alternating between shores. In block matrix notation let C be the off-diagonal adjacency, and K_0=diag(K_U,K_V) the internal endpoint transfers above. Then K=K_0(I−CK_0)^(-1), by either the run decomposition or the identity K_0=X(I−A_internal X)^(-1) and formal factorization. Intermediate endpoints are contracted by C; squares eliminate runs competing for a vertex without an additional constraint. A one-way join truncates after one crossing; marked return edges are read by attaching a variable to their entry in C. This is a walk-counting/assembly identity, not a descent or topological claim.

The register explains what disappears when one retains only the scalar H of a shore: all proper-subset path counts and all endpoint pairings. Its squarefree variable set is exponential, so exact composition alone is not an efficient algorithm for an unrestricted input.
