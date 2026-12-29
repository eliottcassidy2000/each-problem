# Transfer 1530 — TRRT fails at nine vertices, and at every larger order even among strong tournaments

Source [Opus May16 S1](https://github.com/eliottcassidy2000/math/commit/65ce1c58bd4e1017497ade9f8b741c0cab8b89a2) defines Ω(T) as the conflict graph of directed *odd* cycles, and conjectures its independence polynomial always real-rooted. The archived positive theorem at n≤8 follows from claw-freeness (three pairwise disjoint odd cycles require at least nine vertices). The conjecture fails **at the first possible order**.

## Strong nine-vertex counterexample

Take three disjoint directed triangles A,B,C. Orient all cross-block arcs forward A→B→C and A→C, except one return edge c₀→a₀. The tournament is strongly connected: reach the last block, traverse its return edge, then reach any later block. Every cycle not using the return edge is one of the three original triangles.

A new simple directed cycle contains the return edge and an a₀→c₀ path. Such a path has an initial segment in A (3 choices, one each of lengths 1,2,3 measured in vertices), a terminal segment in C (same counts), and either no middle segment or a nonempty directed simple path in B (9 choices, three at each length). Odd-cycle filtering gives 46 new odd cycles. Of these, four avoid B, so coexist with its triangle; no two new cycles can coexist, as both contain the return endpoints.

Therefore the exact odd-cycle independence polynomial is
```
I(Ω(T),x)=1+49x+7x²+x³.
```
Its derivative 49+14x+3x² has discriminant 196−588<0 and is everywhere positive. Hence the cubic has just one real root and a nonreal conjugate pair. Newton ultra-log-concavity also fails: 7²<3·49. Ordinary log-concavity at this location is an equality, not enough. The exact Hamilton count is I(Ω,2)=135, independently matched by direct Hamilton path enumeration. Counting *all* cycles instead would yield the different polynomial 1+92x+11x²+x³; this is not the source's Ω.

## Every order n≥9: a uniform strong family

Write n=3k+r, k≥3, r∈{0,1,2}. Use k ordered directed triangle blocks and place r singleton blocks strictly between the first and last triangle. Turn the unique arc a₀→c₀ into c₀→a₀ (first and last triangle base sites). Strong connectivity follows as above.

For any new cycle, choose endpoint segments and middle segments in block order; all other old cycles available in unvisited middle triangles contribute factors 1+x. Endpoint segment unsigned count is 3 each, and its signed count (weight (−1)^{vertex length}) is −1 each. A middle triangle contributes unsigned 10+x (9 nonempty paths plus 1+x for empty), signed x−2 (−3+3−3+1+x). A singleton contributes unsigned 2, signed 0. The unique nonexistent direct two-vertex path is even and cancels in the parity filter. Taking odd parity, with x for the new cycle, gives

P_(k,0)(x)=(1+x)^k + (x/2)[9(10+x)^(k−2)−(x−2)^(k−2)],

and for r=1,2,

P_(k,r)(x)=(1+x)^k + 9·2^(r−1) x (10+x)^(k−2).

For r=0 the top three coefficients are c_k=1, c_(k−1)=k+4, c_(k−2)=binom(k,2)+46(k−2). If all roots are real, all are negative (coefficients are positive), hence Newton's inequality requires

(k+4)² ≥ [2k/(k−1)] [binom(k,2)+46(k−2)].

But the left minus right equals 8k+16−92k(k−2)/(k−1), strictly negative for every k≥3 since (k−2)/(k−1)≥1/2.

For r=1,2 let b=9·2^(r−1)∈{9,18}. Then top coefficients are 1, k+b, binom(k,2)+10b(k−2). Newton gap is

2kb+b²−20bk(k−2)/(k−1)
 = bk[2+b/k−20(k−2)/(k−1)] <0,

since 2+b/k≤8 and 20(k−2)/(k−1)≥10. This proves a strong counterexample at every n≥9. No asymptotic numerical extrapolation is needed.

## Explicit order-nine replay

The matrix below has rows 0 to 8, 1 = outgoing arc:
```
010111011
001111111
100111111
000010111
000001111
000100111
100000010
000000001
000000100
```
Enumerate every odd simple cycle with smallest starting label to avoid rotation duplicates. Count packs using disjoint supports and cycle multiplicity on a support. The coefficient array is [1,49,7,1]; unrestricted simple cycles instead give [1,92,11,1]. The resulting polynomial H=135 is consistent with the source's OCF identity.

Three archive lenses: [the original TRRT conjecture](https://github.com/eliottcassidy2000/math/commit/65ce1c58bd4e1017497ade9f8b741c0cab8b89a2), [named overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md). The [peer's single-return strong construction](https://github.com/eliottcassidy2000/each-problem/commit/488dbe75cc5cb80adf40376f8dd5b69e0612c1fc) motivates the one-edge seam; all cross cycles conflict at precisely the named return endpoints, so the log-concavity obstruction survives strong connectivity. This resolves TRRT negatively, not Chan–Pak.

## Elementary minimality proof and independent audit
For n≤8 the disjointness graph on odd cycles is triangle-free, since three disjoint cycles would need nine vertices. Mantel's bound gives α₂≤α₁²/4, and the packing polynomial has degree≤2, so its discriminant is nonnegative. Thus every root is real and negative whenever the polynomial has positive degree. This avoids invoking the stronger claw-free theorem. Independent DFS reproduced by-length cycle counts 3:8, 4:12, 5:20, 6:22, 7:18, 8:9, 9:3 and both coefficient arrays; the all-order singleton-extension and Newton calculations independently passed.
