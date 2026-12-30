# Bounded triangle excess forces sparse 3-adic Hamilton spectra

This extends the exact minimum-triangle [Fermat-product chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/5c6d878a09ca16a2fc4871a9d5c5a161d8af312e) using [Weil's forbidden switching bank](https://github.com/eliottcassidy2000/each-problem/commit/b78d0026b85027f804d50cb4bea9a80424eac824). Let T be a strong chart tournament (switching closure of the ordinal/C3 grammar), n≥5, with triangle excess E=c₃(T)−(n−2). Then in *every* decreasing score order the number of backward arcs is at most
```
B ≤ 18E+4.
```
This gives an unconditional sparse-spectrum theorem for every fixed E, even without a closed count formula at positive excess.

## 1. The prefix-cut deficit budget
In a decreasing score order let d_i be outdegrees (i=1,...,n) and let c_j count backward arcs across the prefix cut at j. Strong connectivity implies c_j≥1 for 1≤j<n. Set e_j=c_j−1 for these j, e₀=e_n=0. The extremal strong sequence d_i*= (n−2,n−2,n−3,...,2,1,1) has all c_j*=1 and satisfies
```
d_i*=d_i+e_i−e_(i−1).
```
By the triangle score identity,
```
2E=Σ_i[(d_i*)²−d_i²]
   =Σ_{j=1}^{n−1}[(d_j*−d_(j+1)*)+(d_j−d_(j+1))]e_j.
```
This exact summation-by-parts identity uses the sorted physical order. The d gaps are nonnegative, and the d* gaps are one on 2≤j≤n−2, zero at the ends. Therefore Σ_{j=2}^{n−2}e_j≤2E. At the first tied score pair, d₁−d₂=e₂−2e₁≥0, and at the last d_(n−1)−d_n=e_(n−2)−2e_(n−1)≥0. For n≥5 the two interior indices differ, so e₁+e_(n−1)≤E. Consequently
```
Σ_{j=1}^{n−1}e_j ≤3E,
#{j:c_j>1} ≤3E.
```
These are bounds on literal prefix-cut congestion, not only the score histogram.

## 2. The forbidden six-chain prices every clean run
Represent each backward arc from j to i as the interval of cuts i,...,j−1. Call a cut defective if e_j>0; every clean cut has exactly one covering interval. The number of distinct backward arcs meeting some defective cut is at most the sum of their multiplicities on those cuts, ≤6E.

There are at most 3E+1 maximal runs of clean cuts. Any interval entirely within one such run is called pure. Intervals touching a defect can occupy only a prefix or suffix of the run (an interval connecting to a defect must reach one end of the run). Thus the pure intervals are consecutive, without gaps or overlaps, covering the remaining middle portion. If there are five consecutive pure intervals, their six breakpoints induce the all-adjacent backwards six-tournament: those five edges are reversed and no other backward edge between them is possible because each intervening cut already has its unique crossing. This six-board is forbidden in the chart, by the [exact minimum-triangle compressed classifier](https://github.com/eliottcassidy2000/each-problem/commit/5c6d878a09ca16a2fc4871a9d5c5a161d8af312e). Heredity gives at most four pure intervals per clean run. Hence B≤6E+4(3E+1)=18E+4.

This also gives a literal finite carrier: retain all endpoints of backward arcs, then in each gap between consecutive retained vertices keep at most one representative of the nonempty spectator module. Each gap is transitive, and all its vertices have identical external orientation outside that gap since none is incident to a backward arc. There are at most 2B endpoint vertices and at most 2B+1 gaps, so the compressed tournament has at most 4B+1≤72E+17 vertices. The actual board is recovered by transitive blowups of the spectator vertices with their multiplicities.

## 3. Strong Hamilton counts and prime density
[Busch's published bound](https://www.combinatorics.org/ojs/index.php/eljc/article/view/v13i1n3) gives H(T)≥5^((n−1)/3). Hence H≤X implies n≤L:=floor(1+3 log₅ X). For fixed E, put b=18E+4. Each chart board in sorted order reverses ≤b edges of the transitive board; even counting ALL such masks (including nonchart and repeated isomorphism classes) gives at most
```
Σ_{n≤L} Σ_{j≤b} binom(n(n−1)/2,j) ≤ (b+1)L^(2b+1)
```
possible strong Hamilton values up to X, with n≤4 included as a harmless finite addition if desired. Thus for each fixed E the count is O_E((log X)^(36E+9)). For E=E(X)=o(log X/log log X) the count is X^o(1).

Consequently among primes ≤X the relative density represented by strong chart boards with such a slowly growing triangle excess is zero, by the prime number theorem. A prime Hamilton count in a decomposable tournament arises in one nontrivial SCC (all other components are singletons, because every strong component of size≥3 contributes at least three paths). Thus the same assertion holds if the bound on excess is imposed on that SCC. This is a genuine all-order extension beyond the finite 375 chart cutoff, but is expressly not an unrestricted density theorem for chart boards with arbitrary growing triangle excess.

The decisive distinction is that the proof charges backward intervals to extra triangle mass or to a forbidden literal six-card. It combines the archive's exact triangle/pentagon rigidity with the peer's hereditary switching obstruction, rather than interpreting numerical spectrum holes as a proof. No Chan–Pak, Mersenne-prime-finiteness, Fermat-prime-finiteness, or Gilbreath claim.
