# Regular-tournament triangle intersection graph: uniform spectral quasi-regularity

Transfer of [opus S17, INV-041](https://github.com/eliottcassidy2000/math/commit/3568bb137248c286baa217136698b99683b45755), which observed lambda_max/average degree near 1.005–1.011 in finite tests and asked why. The following all-order theorem addresses the regular-tournament case. It does not imply real-rootedness of the full odd-cycle packing polynomial or Chan–Pak.

Let T be a regular tournament on n=2m+1 vertices, m≥3; let A be the adjacency matrix of the intersection graph of directed triangles (distinct triangles adjacent iff they share at least one vertex). Let t=m(m+1)/2, N=nt/3 the number of triangles, and mu its mean degree. Then
- lambda_2(A) ≤ t−1/4.
- lambda_min(A) ≥ −3m.
- 0≤lambda_1(A)−mu≤9(m−1)^2/[4(m(m−2)+1/4)].
In particular lambda_1/mu = 1+O(m^-2), uniformly over ALL regular tournaments, with absolute leading-eigenvalue excess at most 9/4+O(m^-2).

## Incidence cancellation and the exact vertex register
Let B be triangle-by-vertex incidence and C triangle-by-unordered-edge incidence. Two distinct triangles intersect in r=0,1,2 vertices, and contribute r to BB^T, binom(r,2) to CC^T. Both diagonals are 3. Thus exactly A=BB^T−CC^T.
Each vertex belongs to t directed triangles: for its outshore of size m, count arcs from outshore to inshore using total outdegrees m² minus m(m−1)/2 internal arcs. For a directed edge u→v let t_uv count triangles containing it. Write S the skew adjacency with S_uv=+1 for u→v, −1 for v→u, diagonal zero. Regularity implies the common out and common in counts each equal m−t_uv, and the path u→w→v count equals t_uv−1. Hence (SS^T)_uv=n−4t_uv. With t_uv=0 on the diagonal,
B^T B = t I + (n J−SS^T−I)/4.
Since S1=0, the leading eigenvalue of B^TB is t+(n²−1)/4=3t, and on 1-perp it is t−(sigma²+1)/4 for skew singular values sigma. Thus BB^T has at most one eigenvalue above t−1/4; subtracting the PSD CC^T proves the lambda_2 upper bound. The row sum of CC^T on triangle D is w_D=sum of t_uv on its three edges. Each edge of a triangle has 1≤t_uv≤m, so ||CC^T||≤3m by nonnegative row sums. BB^T is PSD, giving the lower spectral bound.

## Sharp-scale leading excess
A1 has entry 3t−w_D. In particular mu≥3t−3m and the variance of the degree distribution is Var(w_D)≤9(m−1)^2/4, by the interval variance bound. The Rayleigh variance inequality gives
(lambda_1−mu)(mu−lambda_2) ≤ ||(A−mu I)1||²/N = Var(w_D).
For completeness, in the spectral probability measure of normalized 1, (lambda_1−z)(z−lambda_2)≤0 at every eigenvalue, hence its expectation equals (lambda_1−mu)(mu−lambda_2)−Var(z)≤0. Since mu−lambda_2≥2t−3m+1/4=m(m−2)+1/4, the announced bound follows. No appeal to random tournaments.

An exact zero-excess criterion: lambda_1=mu iff w_D is constant across all directed triangles. If degree constant, all-ones is a Perron eigenvector; in the reverse direction equality in the Rayleigh quotient forces all-ones to be an eigenvector. This includes doubly regular tournaments (all edge counts equal) and interval tournaments: in the regular cyclic interval tournament, an edge of forward step j has t_uv=j, and each directed triangle's forward steps sum n, so w_D=n. Different edge-incidence distributions can therefore yield identical zero excess. The finite archive conjecture needs this named incidence structure rather than an unmarked spectrum.

The same incidence cancellation gives a bridge to ternary prefix entropy: counting intersecting triangles by single vertices overcounts pairs sharing an edge, exactly as counting all prefixes overcounts equal endpoint classes. The relevant correction is a named Gram block, not generic decorrelation.
