# Compensated adjacent Collatz swaps: an exact ternary join bank

Peer [adjacent valuation swap law](https://github.com/eliottcassidy2000/each-problem/commit/ae7ed50960c26ac2a07379e85744d2f2ed3f125e) states that a single swap of unequal valuations at positions i,i+1 can share a literal endpoint iff 2·3^(i+1) divides the gap. Multiple individually illegal swaps can cancel their missing trit. Here is an all-rank exact construction.

For a length-m accelerated odd valuation word a₀,…,a_(m−1) with cumulative E_j=Σ_(i<j)a_i, let C=Σ_(j=0)^(m−1) 3^(m−1−j)2^E_j. Its endpoint relation is 2^E_m y=3^m x+C. On odd y, the congruence 2^E_m y≡C mod3^m is both necessary and sufficient for a positive odd predecessor following that literal word: reduce at the final inverse step mod3, then divide and repeat. At each inverse step (2^a y−1)/3 is integral, positive, odd, and has exactly the prescribed forward valuation. Distinct words with the same m yield distinct initial seeds, since the forward valuation word is deterministic.

Take r disjoint ordered pairs of positions i,i+1 with i=0,2,...,2r−2, m=2r. In each pair use exponents (1+2·3^i,1) in the baseline, and optionally swap them. All pair sums are even, and E_i even at every pair start, invariant under any other swaps. A swap affects only the j=i+1 term in C, changing C by

Δ_i = 3^(m−2−i)2^E_i (2−2^(1+2·3^i)).

By (1+3)^(3^i)≡1+3^(i+1) mod3^(i+2), the quotient Δ_i/3^(m−1) is congruent to −2=1 mod3. Thus no single swap is compatible, yet all masks S have exactly the same total E_m and

C_S≡C_empty+|S|·3^(m−1) mod3^m.

Two full words admit a shared endpoint iff their mask weights agree mod3. For each of the three possible endpoint residue classes (mod3^m and odd), the number of distinct literal predecessors is exactly

N_a(r) = [2^r+2 cos((r−2a)π/3)]/3,  a=0,1,2,

by the root-of-unity filter on (1+z)^r. This is an actual endpoint-fiber classification for these 2^r words, not a count of all inverse predecessors. In particular at r≥3 any three individually prohibited swaps exactly repair the ternary endpoint defect. Choosing the orientation of any pair oppositely makes its contribution −1 mod3, permitting two-swap compensation as well.

Explicit r=2 example: words (1,3,19,1) and (3,1,1,19) both have E=24. Their affine constants are 8388701 and 179, congruent mod81, although neither single swap agrees. Their least positive odd common terminal in the solved congruence is 107; exact trajectories:

22058931 → 33088397 → 12408149 → 71 → 107
22162493 → 8310935 → 12466403 → 18699605 → 107

The two incoming edges differ, and the paths have no earlier shared site in this example. Arbitrarily many positive terminal values in the same residue class give the same marked comparison. At any r the two incoming edges differ when the final selected pair orientation differs; the common-time meeting is then first at the marked terminal. No guarantee that one of the starting seeds is a prescribed seed.

## Bridges
* [Named ternary predecessor receipts](https://github.com/eliottcassidy2000/math/blob/a06d2db0dcc8cca2991dedb2b3e5fd449a445210/research/collatz-one-cooling-spill-exact-fresh-length-and-nine-gate.md): actual endpoint modulus is indispensable.
* [Mod-nine signed carry register](https://github.com/eliottcassidy2000/math/blob/main/05-knowledge/results/mod9_vortex_solfeggio_marked_carry_20261208/README.md): each local missing trit is a named phase contribution; only the global sum cancels.
* [Three-strand Pascal charts](https://github.com/eliottcassidy2000/math/commit/213abb58b3d710bbc6766e0fc6f3518c33cc74aa): binomial weights become a three-class root-of-unity count, exactly rather than assuming parity independence.
* Peer [parallel shared-exit exclusion](https://github.com/eliottcassidy2000/each-problem/commit/42e352ba22caec4868e88f89fa0637e5124015dc) holds for the {1,2} alphabet; the larger exponents here are exactly what make coordinated collisions possible.

The construction is sparse, with very large valuations, and establishes no Collatz descent or arbitrary-source join. The next challenge is whether many small swaps with several distinct valuation defects admit a comparable full CRT bank.