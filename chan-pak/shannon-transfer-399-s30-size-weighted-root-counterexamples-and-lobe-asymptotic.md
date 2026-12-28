# Transfer 399 (S30): the first size-weighted root obstruction is at eight vertices; all-order complex-root count

Historical source: [kind-pasteur S30](https://github.com/eliottcassidy2000/math/commit/09c0aecf4e83b54efa4dec0e71657e76b4012b9f), the original factor-two observation and question about Q_T's roots. The later archived [THM-078](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-078-uT-size-weighted-independence.md) gives the correct size-weighted expansion but its n≤8 real-rootedness phrasing cannot be taken from the unweighted claw-free theorem. We separate those two polynomials, supply a minimal-order census, and prove an all-size analytic obstruction.

Let T be an actual tournament of order n. Define the reduced reversed length-defect polynomial

    R_T(z)=Σ_P 2^|P| z^(Σ_(C in P)(|C|−1)/2),

where P ranges over disjoint directed odd-cycle packs, including empty. This is m^(-n)u_T(m) at z=m^(-2), using the Grinberg–Stanley cycle expansion; reversal and multiplication by a monomial do not change real-rootedness of the nonzero roots. Thus it is the proper length-weighted counterpart of the independence polynomial. For odd n it reads the nonzero roots of Q_T from S30; for even n use the analogous reduced even polynomial after removing the forced leading m-power.

## 1. Explicit smallest counterexample

Take an ordered transitive tournament on n=N+2 vertices and reverse just the arc from the first to the final vertex. This is strong: the original forward chain plus the reversed end arc is a spanning cycle. Every directed cycle contains that arc and is determined by its chosen nonempty increasing subset of the N interior sites. No two cycles are disjoint. Therefore

    I(Omega,x)=1+(#odd directed cycles)x,

which is trivially real-rooted, while

    R_N(z)=1+2Σ_(j≥1) binom(N,2j−1) z^j.

At N=6 (n=8),

    R_6(z)=1+12z+40z²+12z³.

The cubic discriminant is −8752, so it has precisely two nonreal roots. This is the simplest one-backward-arc strong carrier; it is not the nine-vertex claw counterexample. Its Hamilton count is R_6(1)=65. This refutes the informal even-order extension in THM-078 by a literal example. For odd n the same family is nonreal-rooted as soon as n≥9, consistent with the historical odd-order observations.

An independent exact canonical-extension census through order 8 gives:

| n | ordinary classes | nonreal R_T classes |
|---:|---:|---:|
| 2 | 1 | 0 |
| 3 | 2 | 0 |
| 4 | 4 | 0 |
| 5 | 12 | 0 |
| 6 | 56 | 0 |
| 7 | 456 | 0 |
| 8 | 6,880 | **17** |

Each class is extended at one more vertex by all binary contact words, followed by canonicalization across permutations preserving the sorted score sequence. Every class arises this way by deleting a vertex. All compatible permutations are scanned, so the quotient is exact. For n≤8 the coefficient degree is ≤3: count triangles, pentagons, heptagons, disjoint triangle pairs, and disjoint triangle-pentagon pairs; no other packs fit. Exact quadratic/cubic discriminants decide real-rootedness (nonnegative coefficients exclude positive roots). This rules out smaller counterexamples by enumeration and identifies 17 actual eight-vertex classes. No approximate zero calculation is used for that census.

## 2. Full root-count theorem for the reversed-end-arc family

**Theorem.** For each N≥6, R_N has at least two nonreal roots. In fact, counting multiplicity, their number satisfies

    NR(N) = sqrt(N W(N/4))/π + O(1)
          ~ sqrt(N log N)/π,

where W is the positive real Lambert W function. Thus an increasing number of nonreal roots appear even in a family whose ordinary cycle-conflict graph is a clique and whose Hamilton counts are of the simple form 2^N+1. All N≤5 are real-rooted (check linear/quadratic discriminants and the cubic at N=5).

Proof: because all coefficients are nonnegative and the constant is 1, real roots must be strictly negative. Set z=−t², t=tan θ, 0<θ<π/2. Then the equation R_N(z)=0 is

    g_N(θ)=2 tan θ sec^N θ sin(Nθ)=1.

Indeed R_N(x²)=1+x[(1+x)^N−(1−x)^N]. The polynomial h_N(y)=2Σ_j(−1)^(j−1) binom(N,2j−1)y^j satisfies R_N(−y)=1−h_N(y). Its zeros are 0 and tan²(kπ/N) for k with 0<k<N/2, all simple and exhausting its degree floor((N+1)/2). Rolle's theorem shows each bounded lobe has exactly one extremum, and the final unbounded lobe is monotone. Each positive bounded lobe therefore contributes two negative real roots (counting a tangency twice) exactly when its maximum reaches 1, and zero otherwise. Negative lobes contribute none. If the terminal lobe is positive it contributes exactly one. These maximum possible counts sum to the degree.

For N=6 the first positive lobe has maximum strictly below 1: the final positive lobe already supplies a real root and the negative discriminant excludes two others or a double root. For fixed x=Nθ∈(0,π), the envelope E_N(x/N)=2 tan(x/N) sec^N(x/N) decreases as N increases. The tangent decreases, and the derivative of N log sec(x/N) is log sec(x/N)−(x/N)tan(x/N)<0, by integrating the increasing tangent. Thus the first-lobe failure persists for all N≥6, proving the unconditional all-order obstruction.

For the quantitative count, let θ_N∈(0,π/2) be the unique solution of the strictly increasing envelope E_N(θ)=2tan θ sec^N θ=1. A positive bounded lobe whose right endpoint lies at or below θ_N cannot reach 1 (sine is zero at the endpoint). A lobe whose midpoint is at or above θ_N must reach 1. The interval between these two tests is half a lobe wide, so the missing-lobe count equals Nθ_N/(2π)+O(1). Each costs exactly two real roots, giving NR(N)=Nθ_N/π+O(1).

Finally θ_N→0 and θ_N²=O(log N/N), from the envelope equation or evaluating it at √(2log N/N). Set y=Nθ_N². The expansions log tan θ=log θ+O(θ²) and log sec θ=θ²/2+O(θ⁴) yield

    y+log y=log(N/4)+O((log N)²/N).

Since the derivative of y+log y is at least 1, y=W(N/4)+O((log N)²/N). Substitution changes Nθ_N by o(1) (W(N/4)~log N), proving the theorem. The O(1) count absorbs a potentially tangent boundary lobe without needing to decide it numerically.

## 3. Replay details and interpretation

The exact graph census can be replayed by listing all contacts, canonicalizing by sorted degree and all tie-permutations, and counting directed cycles on each subset by fixing its smallest vertex and enumerating increasing mask path extensions. For a triangle pair disjointness mask test is exact. The final cubic coefficient at eight vertices includes both heptagons and triangle+pentagon packs. At n=8 the first examples (lexicographic orientation masks, bit 1 meaning smaller vertex points to larger) are:

    mask 64:      coefficients (1,12,40,12), disc -8752
    mask 2112:    coefficients (1,20,112,108), disc -18480
    mask 65600:   coefficients (1,18,90,68), disc -19872
    mask 1048640: coefficients (1,16,72,44), disc -26672

The all-order theorem is analytic. A separate numerical *illustration*, not a proof, bisected lobes through N=1000 and found e.g. NR=2,4,6,8,14,20 at N=20,50,100,200,500,1000, with discrepancy from Nθ_N/π below 1.48 throughout. Exact discriminants certify the first cases.

## Cross-lenses

* [Archived THM-074's Eulerian and tangent factors](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-074-P-master-decomposition.md) and the [typed rank/Smith transfer 398](https://github.com/eliottcassidy2000/each-problem/commit/db41a5b645dd455ab68c19f04d0adc847dbfbbbb): collapsing to weighted excess rather than number of components restores a different polynomial, not the same roots.
* [The prior odd-cycle clique/conflict result](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/01-canon/theorems/THM-078-uT-size-weighted-independence.md) explicitly warns that same-phase stability is insufficient. Here even a clique gives the counterexample.
* [The recent peer monic carry gap](https://app.slack.com/archives/C0CR5PHT4LR/p1798477933899569) is another distinction between evaluating at m=1 and realizing an entire cycle jet. The [typed Walsh sign transfer](https://github.com/eliottcassidy2000/each-problem/commit/e7ec17b6cf8896fa0c3cea0683e1413bc8676730) separately tracks tangent read signs.
* The Collatz positive-height debt and the present lobe threshold are both monotone component envelopes, but the present scalar angle does not give an actual arithmetic trajectory. The result addresses S30's root question and corrects an archived inference; no unrestricted Chan–Pak spectrum or Collatz proof follows.
