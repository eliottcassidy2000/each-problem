# S131 transfer 331: all 512 marked square-sum seam bounds, with connectivity

Source [S131 seam theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session131_reflection_numeration_moonshine_20261031/square_sum/PROOFS.md). It supplies cycle floors and necessary marked endpoint flow equations. The following computes the exact endpoint-dependent optimum in the *residue-only relaxation*, which is an unconditional lower bound on actual square-sum Hamilton paths.

On residue labels 0,…,7 retain the four odd-root channels A={0,1}, B={2,7}, C={3,6}, D={4,5}. Denote channel by B(r) and opposite residue by o(r)=1−r mod8. Even-root joins are exactly allowed by residue when r+s=0 or4 mod8. On a Hamilton path cut the t even-root seams: the t+1 odd-root runs appear in a **linear order**. Each run has first/last residues p,q in the same channel. If p,q have opposite parity, it contributes zero to the channel's odd-minus-even label count. Otherwise it contributes +1 for odd endpoints or −1 for even endpoints. This holds even for an isolated vertex. Every channel is visited because N≥8. The required total imbalance vector δ depends only on N mod8.

**Exact finite recurrence.** For each start residue r, keep states (e,M,d), where e is current residue, M the visited channel bitmask, d the four accumulated imbalances. At t=0 seed two runs (r,r),(r,o(r)); then extend one seam followed by one run:
```
for p in [(-e)%8,(4-e)%8]:
    for q in [p,o(p)]:
        new_e=q
        new_mask=M | (1<<B(p))
        new_d=d + (0 if p!=q else (-1)**(p+1))*unit(B(p))
```
Merge identical states at each length. The first t at which (s,15,δ(N mod8)) is reached is the relaxed minimum for original marked residues r,s. The recurrence enumerates every possible run sequence by induction; merging states loses no future compatibility. Each true Hamilton path yields such a state. Conversely for N≥96, take any shortest successful sequence (at most 12 runs below), and initially realize each run by either one vertex (same residues) or two (opposite residues). Each residue then needs at most 12 distinct vertices, present in [1,N]. Reserve the prescribed distinct original endpoints, which lie in different runs because all channels occur. The remaining total counts in each channel differ by zero, by the imbalance condition, so all remaining labels can be inserted in opposite-residue pairs into one run in that channel while preserving both terminal residues. If a singleton run is enlarged, reserve its prescribed original endpoint if any, and choose the opposite terminal label of the same residue as necessary. The graph where edges are defined only by the allowed residue sums contains every constructed edge; hence the minimum is attained there. Actual square sums require additional physical constraints.

## Full result

The following five symmetric integer matrices have row and column labels 0,…,7. N mod8 selects matrix 0,1,2,3,4,3,2,1. The maximum relaxed minimum is 11. For 68 out of 512 ordered (N mod8,r,s) cases, the connected order constraint increases the endpoint-flow-only minimum by exactly four; for the remaining 444 it agrees. The comparison included all k_i≥1, channel endpoint nonnegativity after opening the original endpoints, and k_i≥2 if both endpoints belong to that channel. Example: N≡3 or5 mod8, endpoints residues1,4, scalar flow says 3 but every connected sequence needs 7 seams. N≡4 with both endpoints residue0 or both6 needs11 rather than7. These are exact obstructions for all N≥8, even when an indicated pair of actual labels does not exist at very small N.

```text
N mod8=0, δ=0,0,0,0
7 4 5 6 3 4 5 6
4 5 6 3 4 5 6 3
5 6 7 4 5 6 3 4
6 3 4 5 6 3 4 5
3 4 5 6 7 4 5 6
4 5 6 3 4 5 6 3
5 6 3 4 5 6 7 4
6 3 4 5 6 3 4 5

N mod8=1, δ=1,0,0,0
10 7 8 9 6 7 8 9
7 4 5 6 3 4 5 6
8 5 6 7 4 5 6 7
9 6 7 8 5 6 7 8
6 3 4 5 6 7 4 5
7 4 5 6 7 8 5 6
8 5 6 7 4 5 6 7
9 6 7 8 5 6 7 8

N mod8=2, δ=1,-1,0,0
11 8 9 10 7 8 9 10
8 5 6 7 4 5 6 7
9 6 7 8 5 6 7 8
10 7 8 9 6 7 8 9
7 4 5 6 7 8 5 6
8 5 6 7 8 9 6 7
9 6 7 8 5 6 7 8
10 7 8 9 6 7 8 9

N mod8=3, δ=1,-1,1,0
10 7 8 9 6 7 8 9
7 8 5 6 7 8 9 6
8 5 6 7 4 5 6 7
9 6 7 8 5 6 7 8
6 7 4 5 6 7 8 5
7 8 5 6 7 8 9 6
8 9 6 7 8 9 10 7
9 6 7 8 5 6 7 8

N mod8=4, δ=1,-1,1,-1
11 8 9 10 7 8 9 10
8 9 6 7 8 9 10 7
9 6 7 8 5 6 7 8
10 7 8 9 6 7 8 9
7 8 5 6 7 8 9 6
8 9 6 7 8 9 10 7
9 10 7 8 9 10 11 8
10 7 8 9 6 7 8 9
```

The recurrence was run independently for all eight start residues through first completion of every target; 127712 merged states visited, 512 minima, 68 additional four-seam penalties. An exhaustive scalar search over k_i=1,…,12 computes the comparison: the range is sufficient because the connected minimum already provides a solution with at most 12 paths. All reverse-endpoint entries agreed. The complete improving list (N mod8,r,s,flow,connected) is
```json
[[1,5,5,4,8],[2,5,5,5,9],[3,1,1,4,8],[3,1,4,3,7],[3,1,5,4,8],[3,1,6,5,9],[3,4,1,3,7],[3,4,6,4,8],[3,5,1,4,8],[3,5,5,4,8],[3,5,6,5,9],[3,6,1,5,9],[3,6,4,4,8],[3,6,5,5,9],[3,6,6,6,10],[4,0,0,7,11],[4,0,1,4,8],[4,0,2,5,9],[4,0,3,6,10],[4,0,6,5,9],[4,0,7,6,10],[4,1,0,4,8],[4,1,1,5,9],[4,1,3,3,7],[4,1,4,4,8],[4,1,5,5,9],[4,1,6,6,10],[4,2,0,5,9],[4,2,3,4,8],[4,2,7,4,8],[4,3,0,6,10],[4,3,1,3,7],[4,3,2,4,8],[4,3,3,5,9],[4,3,6,4,8],[4,3,7,5,9],[4,4,1,4,8],[4,4,5,4,8],[4,4,6,5,9],[4,5,1,5,9],[4,5,4,4,8],[4,5,5,5,9],[4,5,6,6,10],[4,6,0,5,9],[4,6,1,6,10],[4,6,3,4,8],[4,6,4,5,9],[4,6,5,6,10],[4,6,6,7,11],[4,7,0,6,10],[4,7,2,4,8],[4,7,3,5,9],[4,7,7,5,9],[5,1,1,4,8],[5,1,4,3,7],[5,1,5,4,8],[5,1,6,5,9],[5,4,1,3,7],[5,4,6,4,8],[5,5,1,4,8],[5,5,5,4,8],[5,5,6,5,9],[5,6,1,5,9],[5,6,4,4,8],[5,6,5,5,9],[5,6,6,6,10],[6,5,5,5,9],[7,5,5,4,8]]
```

The source's modulo16 Hamilton reflection law in S131 also supplies an antecedent for Transfer330; that transfer's named alignment simplification and 85/77 witness refine the inherited congruence, not claim priority for the original mod16 law.

## Distinct archive connections

[Parallel-chord corner counts](https://github.com/eliottcassidy2000/math/blob/93ac09c6fbe3404611a5a513334b0a1507a72840/01-canon/theorems/THM-906-cBk-corner-form-parallel-chord-counts.md) keep actual endpoints, [square-root/product stairs](https://github.com/eliottcassidy2000/math/commit/63f7b9f03cc32885d49cfff0aed862e87d9ce611) distinguish local distances from a global path, [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain assembly order. The peer's [connected rectangular matrix enumeration](https://github.com/eliottcassidy2000/each-problem/commit/cee88fff2566ba43a5b8d07a7ae2b4471f7861f2) is an analogous example of not taking the diagonal/count before the connected decomposition. Full actual-square path existence or attaining these relaxed floors in the actual graph remains open.
