# S312: fixed-prime charts stay thin after switching

[Source: Paley residue-chart grammar](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session312_cluster_pythagorean_symmetry_20261113/README.md).

Fix p≡3 mod 4 prime. There are at most C_p^n ordinary chart classes on n vertices. The archived characterization uses a finite template alphabet of arity at most p, with ordinal joins encoded by the binary transitive template. A plane substitution tree with n leaves and no unary nodes has at most 2n−1 vertices. There are at most 4^v plane trees on v vertices by balanced-parenthesis encoding, and finitely many possible labels per internal node. Distinct presentations may coincide; this is an upper bound. Taking the switching closure multiplies it by at most 2^(n−1), since any switch on an isomorphic copy can be pulled back to the representative and complementary switch sets agree.

Put N=binom(n,2). For a fair labelled tournament the probability that its arc distance to this class is at most αN, for fixed 0≤α<1/2, is at most n! C_p^n 2^(−N(1−h₂(α))) by the binary Hamming ball bound and the union bound. This tends to zero. Conversely the two opposite total orders are chartable and their distances from any tournament sum to N. The normalized distance to the chart class therefore tends to one half in probability. Any fixed finite bank of primes has the same limit.

This extends S271's finite-catalogue result to the switching closure: one incidence bit per leaf cannot supply a typical tournament's quadratic arc information. It does not bound the number of scalar Hamilton counts in a chart, nor exclude primes growing with n.
