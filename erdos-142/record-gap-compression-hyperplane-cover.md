# Erdős #142: gap-deletion boxes force many distinct progression witnesses

Let A={x_0<...<x_(s−1)} be an integer 3-AP-free set of size s≥2 and span length N=x_(s−1)−x_0+1. Write L_s=min{m:r_3(m)≥s}, g_i=x_(i+1)−x_i−1, and select any bank I of gaps. Shrink each selected gap by independently chosen integers 0≤u_i≤g_i. Unselected u_i are zero. Then any bank of distinct progression hyperplanes detecting every compression of total size >N−L_s has size at least

    max(0, Σ_(i∈I) g_i − (N−L_s)).

Here the hyperplanes must be actual named progression tests, not a tally of how many raw triples repeat the same test. At a record N=L_s, the bound is the *whole empty capacity* of the selected gaps. For all gaps this is N−s. A gap with g holes at a record has a crossing witness for each defect size 1,...,g. With several gaps, one witness can block many simultaneous deletions, but the distinct equations cannot jointly cost less than the sum of the capacities.

## Proof

The compressed positions y_j=x_j−Σ_(i<j)u_i stay strictly ordered. The named triple a<b<c in rank gives a progression exactly on the hyperplane

    Σ_(b≤i<c) u_i − Σ_(a≤i<b) u_i = x_a + x_c − 2x_b.

The right side is nonzero. Discard empty grid intersections, and identify proportional equations on the selected variables. A compressed span of length N−Σu_i<L_s is impossible without a progression. The same proof allows any subfamily of the hyperplanes still detecting every such short compression.

Let P be the product of the chosen affine equations. Since P(0)≠0, choose a grid point v where P(v)≠0 having largest coordinate sum. Its sum is at most N−L_s. On the upper subbox ∏_[i∈I]{v_i,...,g_i}, P is nonzero only at v. The unique interpolation polynomial with coordinate degrees at most g_i−v_i is P(v) times the product of the univariate Lagrange indicators of v_i. Its total degree is exactly Σ(g_i−v_i). Reducing P modulo the monic vanishing polynomial of each coordinate does not raise total degree, so the product has at least that many factors. This is the rectangular-grid argument of [Alon and Füredi](https://doi.org/10.1006/eujc.1993.1011), applied after shifting to the maximal surviving compression.

Sharp at the smallest nontrivial record: {0,1,3} has one hole, one witness, and L_3=4. The lower bound for larger records need not be tight. Exact finite check: 1,459 AP-free endpoint-normalized sets in intervals through length 16; 80,051 legal compression vectors. For every vector the direct AP test agreed with the named equation test. The lower bound was also checked counting all distinct nonconstant tests, including harmless tests missing the grid. The proof gives the stronger form using only grid-active tests.

## Comparisons and limit

The [rank shear](https://github.com/eliottcassidy2000/each-problem/commit/c8de0c48b6b82af5f189d53799d1e5f256232909) moves all ranks together. This box retains independent gap slack. The [mesoscopic owner argument](https://github.com/eliottcassidy2000/each-problem/commit/ac9359dc09234290a62b71f2ad1495a9e0644012) counts literal pair completions for insertion. Here three old points block movement of a cut; no extra point is inserted.

Archive viewpoints: [structure versus allowed width](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27037-L27049); [AP rows surviving only on certain type atoms](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L51596-L51608); [support labels surviving projection](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L72727-L72739).

This is a necessary condition even on actual first-record extremizers. It neither bounds the frequency of those records nor estimates either [signed mean](https://github.com/0thernes/erdos-142-frontier-dossier/issues/5). A next test is whether the two consecutive, opposite-signed rank intervals in each row force an excess over the arbitrary-hyperplane cover bound for dense records.
