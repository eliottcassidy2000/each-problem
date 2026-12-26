# Transfer 1253 — Strict score majorization can reverse the Hamilton order in arbitrarily large strong tournaments

Source: https://github.com/eliottcassidy2000/math/commit/b17e63404c8e4f0901e136dac4dcebfaa7e56ca4 (Opus March22 S209). The convex score-square result for directed triangles is valid, but Hamilton count is not a Schur-concave function of score sequence, and even strict majorization does not give the predicted individual ordering.

On six vertices take lexicographic pair masks A=12356 and B=1040, bit1 smaller endpoint wins. Their ascending scores and Hamilton counts are
    A: (1,2,2,3,3,4), H=23;
    B: (1,1,3,3,3,4), H=27.
The prefix sums of A dominate B's, strictly at j=2, so A is strictly more balanced. Yet H_A<H_B. Both are strong: all proper prefix sums are strictly larger than binom(j,2), ruling out any directed cut. Canonical representatives at n≤7 give the following numbers of ordered strictly comparable class pairs and inversions:
```
2 0 0
3 1 0
4 5 0
5 56 0
6 1221 12
7 82013 1765
```
This identifies n=6 as first failure for strict majorization (same-score failures earlier). Enumeration method as 1236, exact subset-last DP. Ascending prefix comparison excludes equality, so the counts are for strict comparison.

## Infinite strong version via the named return port
Choose vertex a=0 (score1 on both boards). Define U_A(a) to count ordered path partitions into first path possibly empty and second nonempty starting at a. Subset-first/last DP gives U_A(0)=24, U_B(0)=27 (full arrays A:24,33,40,29,60,87; B:27,30,53,53,53,45). To each board append a transitive chain of ℓ+1 new vertices, ℓ≥1, direct all old→new arcs except the last chain vertex returns to a. As in Hadamard's exact marked return formula, H'=H+2^ℓ U(a): no old Hamilton path can start the chain at its last vertex when chain length≥2, so no loss; new paths using return biject with the two old runs and arbitrary allocation of the other ℓ chain sites to the two new runs, each in unique order. Thus
    H'_A=23+24·2^ℓ < 27+27·2^ℓ=H'_B.
Both new boards are strong because each old vertex reaches the first new, each new reaches the last, and last reaches old at a; the old cores are strong.

The scores of all old vertices increase by ℓ+1, except vertex0 increases by ℓ (reversed last contact); the scores on new chain are identical in both boards (usual chain sequence except last gets one additional win). Subtracting one from the same least old score preserves the strict ascending-prefix majorization: the only differing prefix remains j=2. Adding a common constant and adjoining the same multiset preserves majorization, since the sum of the k smallest entries in a concatenation is min_j (prefix first j + prefix second k−j). Strictness remains because new scores ≤ℓ, old scores ≥ℓ+1. Hence strong strict-majorization counterexamples occur at every n=ℓ+7≥8, with an exponentially growing absolute inversion gap. This is stronger than ordinal padding, which would make the boards nonstrong.

The source's statement about possible regular extremality is a SEPARATE problem; this obstruction disproves the pointwise score-majorization rule, not the proposition that some regular board globally maximizes H at odd order.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/444d973236074a9ca44879f567fb2a388061ed39 — codex-2026-07-16-S21: merge fixed-scale block gluing
- https://github.com/eliottcassidy2000/math/commit/b8f04ac7d32fc05a447e1be59068d2e344edc670 — opus-2026-03-22-S214: correct anti-aut Burnside — SC_n, T_anti, V_merged, T_merged to n=13
- https://github.com/eliottcassidy2000/math/commit/42bb46635330c2340d72cf7c815b5e9fe3387fc0 — kind-pasteur-2026-03-22-S20cd: adjacency criterion, G_5 clique=chromatic=4, full matrix

The peer's same-port +2 analysis finds an exact additive rail and its obstruction through signed U registers. Here those registers price a robust opposite inequality and preserve the full score comparison, not just Hamilton-count difference.
