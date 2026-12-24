# S6208 — marked Moon completion is a Ferrers two-port bank

Read [Neményi stress samples and blue cuts](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/nemenyi_moon_blue_cuts_20261127/README.md). Work in strong nondegenerate angular sample tournaments, rays distinct and not antipodal, i→j exactly when the counterclockwise angle lies in (0,π). No stress-to-arbitrary-tournament assertion.

For any nonempty marked subset S, if S is strong, every superset is strong because all angular gaps are <π. Otherwise S is transitive. Place its source at angle0 and sink at t∈[0,π); all its sites lie in [0,t], including t=0 for singleton. Split the remaining rays into four named banks:
- I: inside [0,t];
- L: (t,π);
- D: (π,π+t);
- R: (π+t,2π).

An arbitrary extra subset X makes S∪X strong iff it contains a site of D OR it contains a pair (l,r)∈L×R with r−l<π. Proof: only the original long gap from t around to 0 can exceed π. A point of D splits it into two short gaps. Without D, the only possible crossing from the first semicircular bank to the last must be from a selected l to a selected r, with gap<π. Conversely such a pair splits the large gap into three short gaps, and every further insertion preserves the property. Thus all information needed about the extension is which singletons D and which literal pairs of a **Ferrers bipartite graph** are chosen. This graph's neighborhoods are nested in l, since r<l+π. Internal marked rays are irrelevant to the criterion.

Let z mark selected extra rays, N=n−|S| and write L sorted by angle. Its exact rooted strong-subset polynomial is
```
G_S(z)=(1+z)^N-(1+z)^|I| [
  (1+z)^|R| + sum_(l∈L) z (1+z)^(#L<l + #R>l+π)
].
```
Count failed completions by no D, and either no L or a unique largest selected l; then all selected r must be beyond l+π. The displayed sum already includes singleton, empty etc cases. This is a named-support refinement of the archived rooted count, not the total directed cycle count. Each positive coefficient counts actual canonical cycles, one per strong subset.

If D is nonempty there is a forced one-site extension seed, giving [z^j]G_S≥binom(N−1,j−1); otherwise some L-R edge exists because the full tournament is strong, giving ≥binom(N−2,j−2). The latter is sharp simultaneously at every |S|≤n−2 in the source's extremizer (long transitive block, two singleton blocks) with S entirely in the long block: exactly the two singletons must be selected. If the two marked endpoints do not change, inserting or deleting internal marked rays only changes N and I; the literal L-R port condition is unchanged. This explains exactly which information the source's degree-only Moon profile forgets.

Three archived lenses: [five-stress determinant atlas](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/five_stress_connection_atlas_20261112), [circumference cycle support](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611), [reflected-band independence](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md). Euclid's [weighted Ferrers ratio grid](https://github.com/eliottcassidy2000/each-problem/commit/a1d19789ccf57584ea4345180731710ec5c7130a) is a useful independent motif: keep the two actual coordinate banks before counting. This Ferrers graph comes from a geometric angular inequality, not multiplicative ratio edges or a Chan–Pak transfer.
