# Opus S64 — marked cycle read from adjacency powers and its first failure
Source [S64](https://github.com/eliottcassidy2000/math/commit/9f7fd6e4fc5dcfb2710bdf885cc5ec8f3bca59d5) asks to formalize joint cycle co-occurrence via eigenvalues. Do so for length 3–5 and correct the first repeat at length6.

For distinct u,v in any tournament, put L_k(u,v)=sum_{j=1}^{k−1}(A^j)_{uv}(A^(k−j))_{vu}. For k=3,4,5 it equals J_k(u,v), the exact number of directed simple k-cycles containing u,v: concatenate the two walks and mark v's position. Every closed walk of length ≤5 in a tournament is simple, since a repeat would split into two closed walks each at least three long. Thus Fourier inversion of each A power for Cayley tournaments does supply *exactly* the joint kernel at these lengths.

For the interval of size n=2m+1, d in [1,m], let C(a,b)=binom(a,b) if a>=b>=0 and zero otherwise. Bounded composition counts yield
J3(0,d)=d,
J4(0,d)=m(m+1)/2+(m−2)d,
J5(0,d)=C(2m−d,3)−4C(m−d,3)+C(d+1,3)+(d−1)[C(2m−d,2)−3C(m−d,2)]+d[C(d−1,2)+C(m+1−d,2)].
Derivation: N_j(t) is number of j steps in [1,m] summing to t modulo n; L_k=sum_j N_j(d)N_(k−j)(−d). N2(d)=d−1,N2(−d)=d; N3(−d)=C(2m−d,2)−3C(m−d,2); N3(d)=C(d−1,2)+C(m+1−d,2); N4(−d)=C(2m−d,3)−4C(m−d,3)+C(d+1,3). These follow by inclusion-exclusion on bounded positive compositions, using reflected sum jm+j−s for the second wrap. J4 simplifies to the displayed affine form. The marked 5-cycle profile is a genuine polynomial, not just a support-existence count.

For k=6 the exact repeat correction is
J6(u,v)=L6(u,v)−(1/2) sum_{ordered directed triangle supports C,D with C∩D nonempty}(1[u∈C]+1[u∈D])(1[v∈C]+1[v∈D]).
Repeated identical C=D allowed. Proof: in the determinant cycle-set expansion det(I−t diag(z)A), coefficient −log determinant at length6 equals sum of named directed simple 6-cycle monomials plus one half the sum of ordered intersecting triangle-pair monomials z^C z^D. This is the first connected overlap correction (the disjoint collections cancel in the logarithm). Taking ∂z_u∂z_v at all ones gives exactly the formula: differentiation distinguishes visits with multiplicity. On the trace side root at u and choose one marked occurrence of v; the 6 rotations cancel the trace/6 factor, yielding L6. This includes repeated tuples and is valid for arbitrary tournaments, not merely circulants or regular boards.

Direct simple path/cycle enumeration rooted at 0 and convolution/power comparison verified all 2256 pair-length comparisons over 60 cyclic boards on 7,9,11,13 sites (all first up to four orientation bits varied, plus interval separately). The peer's [disjoint-cycle heap certificate](https://app.slack.com/archives/C0CR5PHT4LR/p1798373043327329) likewise shows why at the first repeat one must retain two named pieces, not only one spectral marginal. No inference from localization to Hamilton maximum.
