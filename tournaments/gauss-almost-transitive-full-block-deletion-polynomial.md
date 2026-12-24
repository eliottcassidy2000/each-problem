# Every block-deletion set in the almost-transitive one-arc join
Transfer kind-pasteur S10. Source [THM-4874, section (5)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/01-canon/theorems/THM-4874-uniquely-hamiltonian-deletion-law-the-core-block-decides-hc-of-every-vertex-deletion-three-two-and-two-or-three-deletions.md). The source proves exactly three single-vertex deletions to one Hamilton cycle in every one-arc join with block (AT_m,{m-1,m}), m>=4, and a rooted prefix of starting-path count 1. We take its one-arc construction, and extend the result to **every simultaneous deletion set inside the block** without any census.

Use W={1,...,m}, all arcs increasing except m→1, A={m-1,m}. Preserve the entire prefix, tail u, and chain. Remove a subset X⊂W, keeping B=W-X nonempty. Let K={1,m-1,m}. Then the new Hamilton-cycle count is
```
0                    if B intersect A is empty;
1                    if B intersect A is nonempty and K is not a subset of B;
1+2^(|B|-3)          if K is a subset of B.
```
Thus the three special vertices are a genuine jointly marked Boolean core, not only the three isolated good vertices of the source.

**Proof.** Precisely one arc u→l exits the surviving core, and it still has at least two vertices (u and a surviving block vertex). The prefix is unchanged and has exactly one path from l; every surviving block Hamilton path ending in A∩B closes with the fixed prefix and chain, and every Hamilton cycle arises uniquely this way. The count is therefore the sum of end-path counts on the remaining induced block at its permitted ends (the full source proof of the one-arc product law applies unchanged).

If B∩A is empty, the count is zero. If either 1 or m is absent the remaining tournament is transitive, and its unique path ends at max B; this is in A whenever B∩A is nonempty. If both 1 and m survive but m-1 does not, A∩B={m}, and no path using the reversed edge m→1 can end at m. Hence the only permitted path is increasing. Finally if K⊆B the increasing path ends at m. Every other permitted path uses m→1, and can be expressed uniquely as
```
(increasing subset of B-{1,m}) , m, 1, (increasing complementary subset).
```
The second subset must contain m-1 to end there, and the remaining |B|-3 intermediate vertices each choose their side freely. There are precisely 2^(|B|-3) such paths.

**Complete deletion budget polynomials.** The generating polynomial for deletion masks yielding exactly one cycle, with x marking the number removed from the block, is
```
(3x+2x²)(1+x)^(m-3).
```
Three singleton choices from K create a unique cycle, and of the three double deletions from K exactly two leave a permitted end. A deletion of all three kills it. The number at size r is 3 binom(m-3,r-1)+2 binom(m-3,r-2); out-of-range binomials are zero. The zero-cycle polynomial for nonempty B is x²(1+x)^(m-2)-x^m; remove both A, with arbitrary other deletions, except the full block. The surviving multiple-cycle masks have polynomial (1+x)^(m-3), with exactly binom(m-3,r) masks giving 1+2^(m-r-3) at deletion size r. The three polynomials sum to (1+x)^m-x^m. At r=1 the first coefficient is exactly 3, recovering the archived law. At r=2 the unique-cycle count is 3m-7, zero-cycle count 1, and residual multiple-cycle count binom(m-3,2).

The same theorem works with any further deletions confined to the chain and any surviving prefix with known positive starting-path count s_l; if u,l remain, the count is multiplied by that prefix factor. Entire block deletion is excluded because the remaining chain's allowed endpoint requires additional data. Prefix endpoint deletion and absent prefix are separate boundary cases, as in the source.

Archive lenses: [few-cycle block deletion audit](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/experiments/uh_deletion_law_20261104_audit_S10/AUDIT.md), [two-branch rearming sweep](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/two_branch_rearming_sigma_sweep_20261104), [Fermat self-duality cycle coincidences](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/fermat_self_duality_fewcycle_coincidences_20261104.md). The [anti-aligned H3 deletion bank](https://github.com/eliottcassidy2000/each-problem/commit/6645e2191f2681c6efaa206e2fc41d292e332892) similarly has named forbidden deletion masks, but here the exact quantity is a Hamilton-cycle count, not homology or an inclusion map. This does not classify all higher-cycle terminal cores or prove a Fermat-prime cutoff.

A next target is extending the full subset deletion polynomials to every one of the eight low-cycle core types and identifying collisions after ordinary (unmarked) card aggregation.
