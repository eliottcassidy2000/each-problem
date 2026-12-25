# Transfer 848: reciprocal-prime faces have exact homology, no flat faces

Source [Opus S90bl](https://github.com/eliottcassidy2000/math/commit/7af8655ee65be0035c774bc2f5e8e58261342f05), the four-prime tetrahedral face taxonomy. The individual reciprocal angle labels do not define one tetrahedron in a constant-curvature geometry. Instead use a literal simplicial structure.

For any finite set of distinct primes P, the reciprocal sum of a nonempty subset S is ∑_(p∈S)1/p = A/M where M=∏_(p∈S)p and A=Σ M/p. At each prime p∈S, A≡M/p≠0 mod p, so the reduced denominator is precisely M. Thus every reciprocal sum identifies its complete subset by the denominator; all sums are distinct, and no nonempty sum is an integer. In particular no face indexed by distinct primes is exactly flat at reciprocal threshold one. Among three-element sets of primes the only spherical triple is {2,3,5}: with 2,3 fixed, third≥7 gives hyperbolic; without either 2 or3 the monotone upper bound is <1. For the first k≥3 primes, exactly binom(k,3)−1 triples are hyperbolic.

## Integral filtration
Define C_t={S⊆P:sum reciprocals≤t}. Let q=max P, whose reciprocal is smallest. For t≥1/q the closed star of q is a cone. Relative chains modulo that star have basis precisely nonempty S⊆P\{q} with w(S)≤t<w(S)+1/q. Every proper facet lies in the star (replace a removed p by q, decreasing reciprocal sum), so the relative boundary is zero. As in the [prime-product barcode](https://github.com/eliottcassidy2000/each-problem/commit/82eafd3461814282fba80e7d81a278e50f704397), the natural cone-pair isomorphism gives literal integral bars [w(S),w(S)+1/q) in degree |S|−1. In contrast to the multiplicative filtration, the anchor is now the *largest* prime and not the smallest: the two threshold orders are genuinely dual. Distinct prime denominators imply no equal birth/death times between different subsets, even those containing the anchor.

For P={2,3,5,7} at t=1, precisely the triple 235 and the full four-site face are absent. The three triangles containing7 form a cone on the three edges among235, hence the complex is contractible, not a closed tetrahedron with mixed physical curvatures. At larger k the above intervals provide an exact criterion for every Betti rank, with no torsion.

This is an actual arithmetic simplicial dictionary (not a proof of prime distribution or Fermat finiteness). The [binary wheel rank](https://github.com/eliottcassidy2000/each-problem/commit/baa461aee6c1a68ddd19458df4252907cdf41f89) similarly recovers named factors rather than only a summed scalar.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4a2f81d60a79bbd234e85e848f2dfb07f0dacf80 — opus-2026-03-23-S200: perpendicular structure — fiber bundle, overlap transition, arc type decomposition
- https://github.com/eliottcassidy2000/math/commit/bad4d306d323cbf736f5d79c653ed4a0bf009f03 — codex-2026-06-01-S509: checkpoint LRC A000568 projection probe
- https://github.com/eliottcassidy2000/math/commit/d8ace6c299aeb23b843a4f7efbddc2855edafdcf — opus-2026-07-02-S40: HYP-3909 LRCLadderPerLevel.lean SORRY-FREE first build (cert_ladder' per-level budgets = THM-606 sharp form; 0<=delta relaxation realizes mu_d=0 no-accumulation; S36 regression row certified that uniform-mu rejects) + logs
