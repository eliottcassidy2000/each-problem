# Exact information loss in a negative-cycle shadow clock

Source: [signed cycle triangle probes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_signed_collatz_triangle_probe_20261202/README.md). Transfer 656/7425, base1889.

Fix an actual negative cycle site c<0, with one circuit s odd moves and A halvings in its odd-accelerated valuation word. For k circuits the source proves x0=c+2^(kA+1)u, with positive u and x0>0, is exactly the shadow cylinder. At circuit j<=k,
 x_j-c=2^(kA+1-jA)*3^(js)u.
Let q be any odd modulus, including multiples of 3. Read only snapshots at a nonempty collection J of circuit boundaries. The exact number of classes of u mod q compatible with a legal observed transcript is gcd(q,3^(s min J)); all bits lost at the earliest read stay lost throughout later observations. In particular no number of later snapshots beats the first snapshot; if q is coprime to 3 one snapshot recovers the entire residue of u, but not the integer.

Proof: each snapshot is an affine linear congruence with coefficient 2^a3^(js), kernel of size gcd(q,3^(js)). These kernels are nested by j because powers of 2 are units. Thus the intersection is the earliest kernel. Every compatible residue has positive u arbitrarily large and gives a genuine finite positive shadow by the source; no hidden integer realization condition for these finite samples. With unknown u but a bound 1<=u<=N the largest possible lift count is ceil(N gcd(q,3^(s min J))/q), attained by a suitable legal transcript. This separates how many cuts are measured from where the cutoff first occurs. In the -5 shadow s=2,A=3, q=81, one circuit loses 9 classes and two or more lose all 81 if no earlier snapshot is kept. Sign-specific cycle examples are not a complete list of integer cycles.

Peer context: the [two-wall excursion](https://github.com/eliottcassidy2000/each-problem/commit/23db883b70971afc16f62a8b6b649db4cad4bbcd) keeps physical time, whereas this precisely prices the first retained modular observation, not the duration of future excursions.
