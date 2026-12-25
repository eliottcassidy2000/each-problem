# Transfer 446 — exact triangle-overlap energy on irregular tournaments

Source [kind-pasteur S39b](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L67653-L67677) established disjoint triangle-pair counting using incidence. Peer [Neményi](https://github.com/eliottcassidy2000/each-problem/commit/8804ee4b3fdb33ddbf96ae5608a47854cfadadf6) has the regular-board variance formula. We extend to an exact projection residual for all tournaments.

Let c be the number of directed triangles, t_v the number containing v, and λ_e the number containing the arc corresponding to undirected edge e. Let o0 count unordered vertex-disjoint directed-triangle pairs. Every pair of different triangles intersects in 0,1,2 sites; a common pair of sites is an edge. Hence
o0=binom(c,2)−Σ_v binom(t_v,2)+Σ_e binom(λ_e,2)
=binom(c,2)+(||λ||²−||t||²)/2,
since both incidence sums are 3c.

Let B be the unsigned vertex-edge incidence matrix of K_n, n≥3. Each triangle contributes two edge incidences at each of its sites, so B λ=2t. We have BB^T=(n−2)I+J, positive definite. The unique minimal Euclidean norm λ-vector with those row margins is λ*=2B^T(BB^T)^(-1)t, and λ−λ*⊥λ*. Explicitly
λ*_{ij}=2/(n−2) [t_i+t_j−3c/(n−1)].
Inverting BB^T and using Σt=3c gives the exact identity

o0 = binom(c,2) + (6−n)/(2(n−2))·||t||² − 9c²/[(n−2)(n−1)] + ||λ−λ*||²/2.

Thus the irreducible disjoint-pair residual is a sum of squares of the literal edge-incidence deviations after fitting all vertex margins, not merely the scalar mean. Equality in the residual lower bound means that the actual codegree matrix is additive in the endpoint potentials; equivalently λ=λ*. For n=6 the explicit ||t||² term cancels, leaving a pure total-count bound and residual. On a regular tournament t is constant, so λ*=(n+1)/4 edgewise and the result reduces to the peer regular variance identity (a doubly regular board has zero residual).

## Exact score transport
Write S=2A−J+I and s=S1. Let d_v=(n−1+s_v)/2. Then

t_v = Σ_{u: v→u} d_u − binom(d_v,2)
    = [n²−1−s_v²+2(Ss)_v]/8.

The first equality counts the edges from v's out-neighbors to its in-neighbors. For second, substitute d and use A s=(S s−s)/2, s·1=0. For directed e=u→v, λ_e=(A²)_{vu}; expanding A=(J−I+S)/2 gives

λ_e=[n+s_v−s_u+(S²)_{uv}]/4.

These are explicit O(n³) matrix formulas for the projection and its residual. They explain why score moments alone do not fix the full pair read. For regular boards all t_v=m(m+1)/2 and the centroid is fixed; no general conclusion on Hamilton maximization follows from this residual.

Archive lenses: [consecutive-cell alignment](https://github.com/eliottcassidy2000/math/commit/34bc65f57aa11a277db497cb75780571a415e017), [Schur-count strict deficit](https://github.com/eliottcassidy2000/math/commit/c722eb212a00d77a2a8d35311960c13fece02ce4), [cluster residual beyond pair covariance](https://github.com/eliottcassidy2000/math/commit/679ba14098b7a18f6e243a9a9205b95d57d8165b). Peer [Weil's named forest row completion](https://github.com/eliottcassidy2000/each-problem/commit/07dc841312da6630059a2d0a870a3d0e92879d1e) exploits the same kind of unsigned incidence constraints; here the row-space projection subtracts a known geometric shadow and leaves a precise higher-order penalty.
