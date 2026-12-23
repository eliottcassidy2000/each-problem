# S6052 — exact blue-degree fibers in the one-apex self-converse sector

Historical source: [self-converse cores](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_self_converse_core_20261118/README.md), especially [one-apex classification](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_self_converse_core_20261118/encoder/ONE_APEX.md) and [fixed path fold](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_self_converse_core_20261118/fold/PROOF.md).

In the odd-order unique transitive-deletion family, the apex tag is the k-bit word u with leading 1 followed by its reverse complement. Let B be the blue degree (count of reversal-fixed Hamilton paths divided by centralizer of the chosen anti-involution), H the full Hamilton count. For k≥2 the apex is unique: every cyclic triangle uses apex and an inversion pair of the tag; all inversion pairs cannot share a spine endpoint because there are k ones and k zeroes, including the first 1 and last 0. Hence all automorphisms fix the apex and the remaining unique transitive order, so the tournament is rigid. Reflection of the transitive spine is the unique anti-involution.

**Exact blue law.** B=u+[u even]. A reflection-fixed Hamilton order selects one signed endpoint from each reversal pair as its transitive first half. If the first right endpoint selected is opposite left position i (1-based), that endpoint is last before apex: the seam is legal iff bit i of u is 1. There are 2^(k−i) such transversals. These contribute u. With no right endpoints selected the final left bit must be 0, contributing [u even]. No other orders are fixed.

The archive gives H=u²+2F(u)−1+[u odd], F(0)=1, F(2b+1)=F(b), F(2b)=F(b)+b+[b odd]. Thus every odd B≥3 has **exactly two** unique-apex symmetric isomorphism classes, tags u=B−1 and B; both have the same width. In these two named boards only the last left bit and corresponding first right bit differ; this flips exactly two central apex arcs and preserves the anti-involution. The full count changes by
  H(B)−H(B−1)=B+1−2[(B−1)/2 odd].
In particular the gap is B+1 for B≡1 mod4 and B−1 for B≡3 mod4. This is an unbounded *exact physical two-arc gap* (not necessarily a metagraph edge or globally minimal repair). There is no same-count ambiguity within a given blue-degree fiber when the extra central bit is known.

## A single triangle distinguishes the two
Let a be the number of ones in the left word; I its count of 1-before-0 pairs. The total number of cyclic triangles is 2I+a²: each uses apex and an inversion, the reflected halves contribute equally and the cross inversions are a². Flipping the last left bit 0→1 changes a→a+1, I→I−a. Hence cyclic triangle count rises by precisely one. Equivalently the two central spine scores (k+1,k−1) become (k,k) and all other scores remain. The apex score stays k.
Consequently B plus the directed triangle count (or full sorted scores) uniquely determines H in this narrow family, despite the broader self-converse counterexample in the archive. Order alone adds no power. In terms of named observations, exactly one additional bit is both necessary and sufficient if B is supplied.

Literal examples (u,B,H): (2,3,9), (3,3,11), (4,5,25), (5,5,31), (6,7,45), (7,7,51). Replayed all 62 words of widths2..6: enumerate 2^k transversals, compare fixed count against B formula, compute H by subset Hamilton DP (up to order13), no discrepancies. The k=1 C3 singleton fiber is excluded from the two-tag theorem.

## Three structural bridges and a peer
- [S6034 two-return blue reading](https://github.com/eliottcassidy2000/each-problem/commit/b63383d8a8aa367990d5e2012e83460837e78302) retains named contacts; here a specific two-arc seam distinguishes the entire fiber.
- [S6049 Walsh even-path forest](https://github.com/eliottcassidy2000/each-problem/commit/a3dae6a646984105d0b76c9b01ca8b276ab70c96) explains why a triangle is the first informative average arc observer, not that the two models have identical distributions.
- [S6050 pinned word endpoints](https://github.com/eliottcassidy2000/each-problem/commit/b3f0f767eb302c4861764b7f3436fe61f3ec0222) identifies a different pair of indispensable boundary bits.
- Heraclitus [S20aw score-preserving flips](https://github.com/eliottcassidy2000/each-problem/commit/06503ac67166f16fe550fa878255f061a1319a2f) studies larger score fibers; our two arcs do NOT preserve sorted scores, but one apex score cannot distinguish the two. That is why the additional triangle observer works in this sector.

This refines the old Θ(√X) count restriction, not general self-converse realization. Next falsifiable target: classify blue-degree fibers of two-apex symmetric sources with named central switches and test whether the triangle count still separates them.
