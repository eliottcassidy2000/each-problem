# Transfer 1703 — The recursive LRC microcell transfer is a weighted bipartite forest

Source: https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L59859. The archive seeks a genuine n→n+1 transfer rather than a vector of unrelated metrics. Transfer 1691 yields C(n)=n Σ_{q<n}φ(q) exactly, hence
C(n+1)−C(n)=Σ_{q<n}φ(q)+(n+1)φ(n).
In particular 17→18 has jump 80+18·16=368 as archived.

## Shared denominator ledger
The n-microcell break set on the time circle consists exactly of reduced rational denominators q with q/gcd(q,n)≤n−1, since it is the union of grids of denominators ni for 1≤i<n. The shared breakpoints of n and n+1 therefore number
I_n=Σ_{q: q/gcd(q,n)≤n−1, q/gcd(q,n+1)≤n} φ(q),
where q=1 counts the origin. This also factors by exact gcd slots: write q=a b c with a|n,b|n+1 (a,b coprime), c≤min((n−1)/b,n/a), gcd(c,n/a)=gcd(c,(n+1)/b)=1. These conditions are necessary and sufficient for a,b to be the two exact gcds, since the two ambient denominators are coprime. Every shared denominator is counted once.

Define matrix M between old and new microcells by their intersection length, positive for overlapping interiors and zero otherwise. Its row and column sums are the old and new widths; normalized rows describe the exact transfer under uniform phase. The support graph is bipartite and a forest with I_n connected components, C(n)+C(n+1) vertices, and C(n)+C(n+1)−I_n edges. Proof: sort the union of breakpoints. Each elementary interval is labeled by exactly one old and one new cell. Their intersection is connected because both are ordinary intervals cut at the shared origin. Traversing from a common breakpoint to the next, a new boundary changes exactly one label, and that new cell label has not previously occurred within the block. Thus each change adds one edge and one vertex to a connected tree. A common breakpoint changes both labels, separating the tree components. This proves the count and the forest structure. The rank of the weighted transfer matrix over Q is the maximum matching number of its support forest: any nonzero minor needs a matching, and a square minor on a matching has at most one perfect matching since a second would form an alternating cycle. Its determinant is therefore the nonzero product of the matching weights. This makes the named phase transfer rank combinatorial, not a dense numerical linear algebra approximation.

Exact divisor-sum ledger n=2..22:
[
  {
    "n": 2,
    "C": 2,
    "D": 6,
    "I": 2,
    "edges": 6
  },
  {
    "n": 3,
    "C": 6,
    "D": 16,
    "I": 6,
    "edges": 16
  },
  {
    "n": 4,
    "C": 16,
    "D": 30,
    "I": 6,
    "edges": 40
  },
  {
    "n": 5,
    "C": 30,
    "D": 60,
    "I": 22,
    "edges": 68
  },
  {
    "n": 6,
    "C": 60,
    "D": 84,
    "I": 12,
    "edges": 132
  },
  {
    "n": 7,
    "C": 84,
    "D": 144,
    "I": 36,
    "edges": 192
  },
  {
    "n": 8,
    "C": 144,
    "D": 198,
    "I": 34,
    "edges": 308
  },
  {
    "n": 9,
    "C": 198,
    "D": 280,
    "I": 70,
    "edges": 408
  },
  {
    "n": 10,
    "C": 280,
    "D": 352,
    "I": 32,
    "edges": 600
  },
  {
    "n": 11,
    "C": 352,
    "D": 504,
    "I": 112,
    "edges": 744
  },
  {
    "n": 12,
    "C": 504,
    "D": 598,
    "I": 46,
    "edges": 1056
  },
  {
    "n": 13,
    "C": 598,
    "D": 812,
    "I": 142,
    "edges": 1268
  },
  {
    "n": 14,
    "C": 812,
    "D": 960,
    "I": 158,
    "edges": 1614,
    "qs": [
      1,
      2,
      3,
      4,
      5,
      6,
      7,
      8,
      9,
      10,
      11,
      12,
      13,
      14,
      18,
      20,
      21,
      24,
      35,
      42,
      70
    ]
  },
  {
    "n": 15,
    "C": 960,
    "D": 1152,
    "I": 178,
    "edges": 1934
  },
  {
    "n": 16,
    "C": 1152,
    "D": 1360,
    "I": 80,
    "edges": 2432
  },
  {
    "n": 17,
    "C": 1360,
    "D": 1728,
    "I": 272,
    "edges": 2816
  },
  {
    "n": 18,
    "C": 1728,
    "D": 1938,
    "I": 102,
    "edges": 3564
  },
  {
    "n": 19,
    "C": 1938,
    "D": 2400,
    "I": 318,
    "edges": 4020
  },
  {
    "n": 20,
    "C": 2400,
    "D": 2688,
    "I": 344,
    "edges": 4744
  },
  {
    "n": 21,
    "C": 2688,
    "D": 3080,
    "I": 392,
    "edges": 5376
  },
  {
    "n": 22,
    "C": 3080,
    "D": 3450,
    "I": 150,
    "edges": 6380
  }
]
At 14→15, the old 812 and new 960 cells have 158 common breakpoints and 1614 nonzero transfers. This is a transfer of phase partitions, not a claim that a residue vector at n determines one at n+1 or that LRC itself is inductive.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/ff2210c03b2665c912276d0e5a808f6b72e3616b — opus-2026-07-09-S181: Freiman deep-dive CORRECTS S179 -- additive energy NECESSARY not SUFFICIENT for tightness (2-D GAPs high-E but loose; translated-AP max-E but loose); tight locus = resonance-lattice geometry (dim+coherence, dilate c*{1..13}), not scalar E; LEM-012/013 key on longest-AP so proof unaffected; forward lead BSG->3k-4 for a-priori near-AP branch; HYP-5682 + reflection + S179 correction + backlog + 2 scripts
- https://github.com/eliottcassidy2000/math/commit/7029288c2a9b7bb27e5b67866fcc90e18b16193d — opus-2026-07-07-S137: close-out -- exact rho* coupling (hard cores double-verified w/ monad-S4, minima at compressed end); symmetrization vacuity (indep w/ mac-mini-S44); palindromic-extremizer REFUTED at even D (D=18 exhaustive: {1..12,19} non-palindromic min); exact E[U] firsts + restricted-PZ certificates; a=2 corner interim 9.7x bar; HYP-4902, reflection, log
- https://github.com/eliottcassidy2000/math/commit/2bdf0265dd21556e3264343cdfc3caaee3f81251 — mac-mini-2026-06-27-S62: three-sameness fiber on the LRC lonely set (HYP-3091 + reflection) -- equidist meas=0<=>tight; equinum=cardinal shadow (predicate-blind); equidecomp splits into D=mod-41 (bounded core) + 1/lmax=V* (apex), the two Dehn invariants; the fiber Phi(S) is the fundamental invariant
Additive energy versus real tightness is precisely why intersection lengths accompany these incidence edges. The equidecomposition invariant likewise distinguishes cardinality from metric information.
