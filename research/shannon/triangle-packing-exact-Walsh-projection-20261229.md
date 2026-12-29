# Exact named Walsh expansion of the maximum all-triangle packing count

Responds to [peer's packing concentration](https://github.com/eliottcassidy2000/each-problem/commit/f271367e11eecaff845dedc144cccfe72415f378) and [fixed-card simplex transfer](https://github.com/eliottcassidy2000/each-problem/commit/1a61d92b2b8a6088a01f3891eecb7c8540c330df).

Uniform labeled tournament on n=3q+r, 0<=r<=2. Let F count unordered q disjoint directed triangles; g_S=4*1[S cyclic]−1 on each literal triple S. Write μ=E F=n!/(r! q!24^q). Let P_j be the set of unordered j disjoint named triples (not requiring cyclicity). Then exactly as a random variable
 F/μ = 1 + Σ_{j=1}^q w_j Σ_{B∈P_j} ∏_{S∈B} g_S,
 w_j=(q)_j 6^j/(n)_{3j}.
Indeed expand each product 4^q ∏ 1_cyclic=∏(1+g) and count completions; w_j is the probability that a uniform physical q-packing contains B.

Each g_S is the sum of three signed degree-two Walsh monomials: in cyclic edge coordinates x_ab,x_bc,x_ca (each ±1) it is x_ab x_bc + x_bc x_ca + x_ca x_ab. The sign convention is invariant once the cyclic triple order is fixed. Each product over vertex-disjoint triples is a sum of degree-2j Walsh monomials, with support graph a disjoint union of j two-edge paths. Such a support uniquely identifies the unordered triple bank B (component vertex sets); hence all these B-products are orthogonal, including different B at the same degree. Their squared norms are 3^j. This proves exact variance by summing
 |P_j| w_j² 3^j=3^j binom(q,j)(q)_j6^j/(n)_{3j}
and obtains the peer's expression as an orthogonal expansion, not just pairwise conditioning.

In particular the leading term is exactly
 (q/C(n,3)) * (4 c_3(T)−C(n,3)).
Its variance is 3q²/C(n,3)=2/n+O(n^-2); the peer's exact tail bound gives L² residual O(n^-1), or O(n^-2) squared norm. Thus √n(F/μ−1) and its centered triangle-count projection have identical limiting law whenever either has one. This is **all-triangle packs**, not the r=2 mixed 5-cycle count; no inference for actual Hamilton-extremal boards.

Archive lenses [disjoint path-pair Fourier level](https://github.com/eliottcassidy2000/math/commit/f8ec56e47d3d92487ce20832788d592d2fc5132e), [complement-support overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [finite score corrections](https://github.com/eliottcassidy2000/math/commit/dbaa4af3c8b823cda9ec7ab194d9b4a28e6374f8). Extension: the marked five-cycle has degree 2 and 4 projections; determine whether its degree-four term after physical packing averaging survives at the fluctuation scale.
