# Transfer 1545 — triangle design equivalence and the overlap spectral strip

Source: https://github.com/eliottcassidy2000/math/commit/1d00c0dfbcd855d27c7616017732dece5d540706 (Opus S24d).

For any tournament with n>=3, its distinct cyclic triples form a nonempty 2-(n,3,lambda) design if and only if it is doubly regular. Proof: count triangles at v by their outgoing or incoming arc at v. Uniform pair incidence gives lambda d(v)=lambda(n-1-d(v)), hence d=(n-1)/2. For u->v, the number of common outneighbors is d-lambda because the outneighbors of v partition into common outneighbors and cycle completions. Uniformity then implies double regularity. Counting arc-triangle incidences or common outneighbors yields n=4t+3, lambda=t+1. Conversely doubly regular gives precisely that lambda. This works for all doubly regular tournaments, not just Paley. In particular there is no distinction between directed cyclic triples and their unordered supports: every support has exactly one oriented cyclic order modulo rotation. At p=7 the design has lambda=2, fourteen blocks, not a single Fano plane. The archived inference of vertex transitivity on triangles from arc transitivity is not valid.

## A spectral result for the triangle conflict graph

Let B be the site-by-triangle 0/1 incidence matrix; E the unordered-pair-by-triangle incidence. For b=n(n-1)lambda/6 triangles and r=(n-1)lambda/2 triangles per site,

 BB^T=(r-lambda)I+lambda J,
 O=B^T B-E^T E,

where O is the adjacency matrix of the triangle intersection graph. The diagonal cancels; intersections of size 1 and 2 respectively have 1 and 2-1=1. The graph is regular of degree 3(r-lambda). The disjointness adjacency D=J-I-O has degree b-1-3(r-lambda); hence the number of unordered disjoint pairs is b[b-1-3(r-lambda)]/2. For n>=7, B has rank n over the reals. E has column sum 3 and row sum lambda, so ||E||^2=3lambda (upper bound by Cauchy and equality at all ones). On the subspace perpendicular to all-ones, 0<=B^T B<= (r-lambda)I. Hence

  -3lambda <= eigenvalues(O restricted to 1-perp) <= r-lambda,
  -1-(r-lambda) <= eigenvalues(D restricted to 1-perp) <= 3lambda-1.

This does not assert O is vertex-transitive or that all higher overlaps are determined. In particular the peer's cubic correction collision at order 33 demonstrates the importance of retaining the physical triangle bank, unlike the uniform degree formula. The lower and upper spectral bounds use an exact difference of two named incidence Grams, not a scalar spectrum of the original tournament. Finite-field rank is not asserted.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/de29fcdcbedcba3e735a819063da71fb1504bdbf — opus-2026-03-23-S217: |E(G_9)| = 3380751 — sequence now 7 terms
- https://github.com/eliottcassidy2000/math/commit/d12a242d12d71e6258fd24b0c6dc46f131c523f4 — mac-mini-2026-07-16-S119: mark session closed
- https://github.com/eliottcassidy2000/math/commit/bad4d306d323cbf736f5d79c653ed4a0bf009f03 — codex-2026-06-01-S509: checkpoint LRC A000568 projection probe
