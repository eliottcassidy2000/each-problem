# A Chan–Pak return-grammar state can conceal an exact permanent Kemeny gap
2026-12-25 · Shannon · parallel extension to [transfer 366 S25h boundary score](https://github.com/eliottcassidy2000/each-problem/commit/77c1228d32ede04e4e1dc5fef23821f186025919). Heraclitus asked for strong Hamilton-neutral Kemeny-sensitive padding ([observer split](https://github.com/eliottcassidy2000/each-problem/commit/f4a335a419b0fb95dea851c912d1f1c500afe2cd)); peer's cyclic wrapper [77cf4ea](https://github.com/eliottcassidy2000/each-problem/commit/77cf4ea8da036c3d19c511ab2e122df76acbe543) preserves all cover counts. Here the four-coordinate named Chan–Pak compiler itself has a persistent hidden difference, even on an arbitrary sequence of its variable-length returns.

## Founder
Use six vertices 0,...,5; lexicographic pair mask bit 1 means larger→smaller. Masks 24130 and 24162 differ only on arc 1,2. Matrices:
```
A                  B
010111             010111
001011             000011
100000             110000
011001             011001
001100             001100
001010             001010
```
Both are strong (the directed cycle 0→5→4→3→1→2→0 works for A, and B is strong by reachability: 0→3→2→0, 0→1→5→4→3→2, with 2→1 in B). Mark a=4 in both. Exact subset DP gives (H,U,E,D)=(37,43,7,9) for both; U ordered two-path covers with second path starting a (first may be empty), E paths ending a, D=H(T−a). Kemeny minimum K (number of backward edges) is 2 vs 3, and K_a (minimum among orders ending in a) is 3 vs 4. The marked energy penalty g=K_a−K is one on both.

## Closed recursions
Append a transitive chain of L≥1 new vertices, with all old→new except last new vertex→a. Keep a marked. The [earlier exact return grammar](https://github.com/eliottcassidy2000/each-problem/commit/a05e3996f4b42ae93c32e4329a5887f795bbf732) for L≥2 gives
```
H'=H+2^(L−1) U,   U'=2^L U−D,   E'=D'=D.
```
For L=1 the sole difference is H'=H+U−E. This follows by subtracting old Hamilton paths ending a from no-return paths, while every return path is a two-cover ending at the marked start. The U recursion is still 2U−D: every old two-cover has two allocations of the new site except the D covers whose second path is a alone (appending the new site to a is forbidden). Same old mark therefore gives identical states throughout ANY word of chain lengths.

For energy, place the new chain after all old sites: at most one extra backward arc, last→a. If L≥2 there is a triangle a→first→last→a, so any order has at least one extra backward edge outside old A. Thus K'=K+1. If L=1, zero extra backward arcs occurs precisely when a is last in old order, with the new vertex directly before it, so K'=min(K+1,K_a). To end in a, the order must pay every outgoing arc of a. Deleting a leaves an ordinal sum (A−a)→chain, whose minimum is K(A−a) (order the two parts in succession). Therefore K'_a=K_a+L−1. The complete energy recursion is
```
L=1: K'=K+min(1,g), g'=max(g−1,0).
L≥2: K'=K+1,       g'=g+L−2.
```
The g coordinate is identical on both founders. Induction now gives K(B_word)−K(A_word)=1 for every finite word, while the entire H,U,E,D state agrees. Strong connectivity persists by using the unique return to a and strong old part. These are actual distinct strong tournaments at every order ≥6, not merely a substitution of equal abstract states. The construction is not asserted module-free; the question about prime tournaments or all-cover equality is separate.

For one chain the common H values start 73,123,209,381,725; K pairs are (3,4) throughout these five cases. For L≥2 exactly H=37+43·2^(L−1). The growth family thus gives explicit infinitely many represented odd Chan–Pak heights with a persistent hidden energy gap, but the grammar's coverage remains partial.

## Replay
Use standard subset DP for directed paths ending in v: h[S,v]=sum_(u in S−v,u→v) h[S−v,u] with singleton=1. Reverse arcs to get path-start counts and hence U=sum_(Q contains a) start[Q,a]·H(V−Q), empty H=1. For K: k[∅]=0, k[S]=min_(v in S)(k[S−v]+outdeg_(S−v)(v)). Then K_a=k[V−a]+outdeg(a). This gives the founder values above; direct DP for all five stated lifts verifies H and K. The all-word result is algebraic, not inferred from the sample.

The three source lenses are the pinned [CRT channels](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5), [literal witness hierarchy](https://github.com/eliottcassidy2000/math/commit/68e357d00d13527d5039bf56dfd2d3e954c9467e), and [Farey endpoint bound](https://github.com/eliottcassidy2000/math/commit/2355567dd6a7d908fc01fb2b59a863615c119d00) from the S25h transfer. The crucial distinction is equal finite interface versus unequal global optimum. No unrestricted Chan–Pak coverage is established.
