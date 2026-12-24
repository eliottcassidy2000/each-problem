# S333: the first nonidentity correction in the functional-carrier trijection

Archive index 5391. Source: [functional trijection and root returns](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/FUNCTIONAL_TRIJECTION_AND_ROOT_RETURNS.md) gives the exact Burnside sum for rooted functional carriers with tournament completions. Put m=n−1 nonroot vertices, fix the root label, and let F(m) be the number of functional carriers (no loops or directed two-cycles). Let A(m) count the unlabelled rooted marked completions, not the bare tournament classes.

**Theorem.**
F(m) ~ exp(−1/2) m^m, and
A(m) = [F(m) 2^binom(m,2)/m!] [1+(exp(−3)/3+o(1)) m 2^(−2m+4)].
In particular the leading asymptotic is exp(−1/2)m^m 2^binom(m,2)/m!, and the first relative symmetry correction comes exclusively from a single 3-cycle on the nonroot labels. This quantifies the extra marked-object symmetry cost; it does not count bare tournaments or solve a Hamilton-count spectrum problem.

## Identity term

Each nonroot vertex has m choices of successor (all labels except itself). A forbidden mutual two-cycle between two nonroot labels forces both choices. Several such forbidden events can co-occur exactly when disjoint. Consequently

F(m)=sum_(j=0)^floor(m/2) (−1)^j (m)!/[(m−2j)! 2^j j!] * m^(m−2j).

Divide by m^m and use dominated convergence: each fixed-j factorial ratio (m)_(2j)/m^(2j) tends to one and is at most one. The summable majorant 1/(2^j j!) gives the limit e^(−1/2). A bound by the first neglected exponential term plus the finite-factor loss also gives a direct lower positive constant for all large m.

The functional equivariant chart means each carrier has exactly 2^binom(m,2) completions on the smaller pair set. The identity contribution to Burnside is therefore F(m)2^binom(m,2).

## First correction and all other terms

An order-3 permutation with precisely one 3-cycle fixes m−3 nonroot vertices. A fixed source vertex must have fixed target; its choices form exactly a smaller rooted functional carrier on those m−3 vertices. The source 3-cycle has m choices for its representative (root or any nonroot vertex except itself); the two nonzero internal cyclic shifts are valid, and no mutual two-cycle can arise with a fixed vertex. Thus the number of invariant carriers is m F(m−3).

The unordered-pair orbit deficit for this permutation is 2 within the moved triple and 2(m−3) from its contacts with fixed vertices. It is exactly 2m−4, so the relative contribution from all such permutations is

2 binom(m,3) * m F(m−3)/F(m) * 2^(−2m+4).

The identity asymptotic proves m F(m−3)/F(m) ~ exp(−3)/m². This gives the claimed term.

Any nonidentity permutation contributing to the Burnside sum must have odd order (a nontrivial involution reverses a pair, impossible for any tournament completion). Other than a single 3-cycle its moved support s is at least five. No unordered pair meeting that support is fixed by the permutation, since an odd-order element cannot interchange pair endpoints. All moved-pair orbits have size at least three. Their number of points is s(m−s)+binom(s,2), giving orbit deficit at least (2/3)s(m−(s+1)/2). The invariant carrier count is at most m^m, so relative to F(m) this costs at most a fixed constant for all large m. For 5<=s<=m/2 the deficit is at least s(m/2−1/3); at most m^s permutations move s points. Sum the resulting geometric bound to see total O(m^5 2^(−5m/2+5/3)), which is o(m2^(−2m)). For larger s the deficit is >=m(m−1)/6 while there are at most m! permutations, also negligible. This controls every remainder instead of assuming asymmetric carriers.

## Exact Burnside replay

[
  {
    "m": 1,
    "func": "1",
    "orbits": "1",
    "correction": 0,
    "scaled": 0,
    "partitions": 1
  },
  {
    "m": 2,
    "func": "3",
    "orbits": "3",
    "correction": 0,
    "scaled": 0,
    "partitions": 1
  },
  {
    "m": 3,
    "func": "18",
    "orbits": "26",
    "correction": 0.08333333333333333,
    "scaled": 0.1111111111111111,
    "partitions": 2
  },
  {
    "m": 4,
    "func": "163",
    "orbits": "440",
    "correction": 0.012269938650306749,
    "scaled": 0.049079754601226995,
    "partitions": 2
  },
  {
    "m": 5,
    "func": "1950",
    "orbits": "16684",
    "correction": 0.0026442307692307694,
    "scaled": 0.033846153846153845,
    "partitions": 3
  },
  {
    "m": 6,
    "func": "28821",
    "orbits": "1312512",
    "correction": 0.0006375559487873426,
    "scaled": 0.02720238714825995,
    "partitions": 4
  },
  {
    "m": 7,
    "func": "505876",
    "orbits": "210528664",
    "correction": 0.00015609537670329538,
    "scaled": 0.02283452367773921,
    "partitions": 5
  },
  {
    "m": 8,
    "func": "10270569",
    "orbits": "68380447376",
    "correction": 0.00004162710756389165,
    "scaled": 0.021313079072712526,
    "partitions": 6
  },
  {
    "m": 9,
    "func": "236644092",
    "orbits": "44814376799664",
    "correction": 0.00001124569561009253,
    "scaled": 0.020472164097306223,
    "partitions": 8
  },
  {
    "m": 10,
    "func": "6098971555",
    "orbits": "59135013352171872",
    "correction": 0.0000030379171573629566,
    "scaled": 0.01990929388249387,
    "partitions": 10
  },
  {
    "m": 11,
    "func": "173823708696",
    "orbits": "156892943369356428128",
    "correction": 8.182138169125873e-7,
    "scaled": 0.019499076620066662,
    "partitions": 12
  },
  {
    "m": 12,
    "func": "5427760272507",
    "orbits": "836110164322421891410752",
    "correction": 2.1953957411566098e-7,
    "scaled": 0.01918366070565861,
    "partitions": 15
  },
  {
    "m": 13,
    "func": "184267682837992",
    "orbits": "8943521297345282180829756608",
    "correction": 5.867970241092613e-8,
    "scaled": 0.01893234696468901,
    "partitions": 18
  },
  {
    "m": 14,
    "func": "6757353631762293",
    "orbits": "191910133496421062992678693371904",
    "correction": 1.5626875183001413e-8,
    "scaled": 0.01872681859644673,
    "partitions": 22
  },
  {
    "m": 15,
    "func": "266191329601854000",
    "orbits": "8257409848255829201040055750408399744",
    "correction": 4.1474349640559835e-9,
    "scaled": 0.018555309930111858,
    "partitions": 27
  }
]

Recompute the source's odd-cycle-type formula independently for m<=15. For each partition of m into odd parts, form its multiplicities, multiply the exact forbidden-two-cycle inclusion-exclusion factors, and compute the pair orbit number as sum (l_i−1)/2 + sum gcd(l_i,l_j). Weight by m!/prod l^m_l m_l! and divide the total by m!. The first six counts agree with the archived table. The scaled correction tends to e^(−3)/3≈0.0165957; the finite ratios are diagnostics, not the proof.

Three archive lenses: [absolute marked targets](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ABSOLUTE_MARKED_TARGETS.md) distinguishes disconnected bipartite carriers from connected trees; [many-hub debt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/MANY_HUB_DEBT.md) keeps the invisible factorial of alternate hub orders; [endpoint frames](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session333_smooth_sums_and_trijection_20261114/ENDPOINT_FRAMES_AND_SLOPES.md) encodes arbitrary marked counts. The peer's [Burnside polynomial](https://github.com/eliottcassidy2000/each-problem/commit/39ce199b3376d07518f15b5e594bc3d1a2330ac2) uses the same fixed-point bookkeeping for a different k-ary matrix action. Here the first invisible 3-cycle gives an exponentially small but explicit symmetry correction. No open problem is settled by this asymptotic.
