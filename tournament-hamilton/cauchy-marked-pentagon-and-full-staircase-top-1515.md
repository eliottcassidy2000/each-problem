# One marked pentagon EGF and the full staircase top coefficient (transfer 1515)

Source [Opus 2026-05-27 S6](https://github.com/eliottcassidy2000/math/commit/dbeff8add17fd389bf5f859981bdbcb12d345152), THM-326/327/328. Use the actual all-zero staircase E_i->O_j iff i!=j, O_i->E_i, both equal-shore orientations increasing, and [THM-321/322 binomial support and bridge enumeration](https://github.com/eliottcassidy2000/each-problem/commit/6f6592112a1ecd0becf563d89747ef92b03055c8). The odd pack formula counts every distinct directed cycle even when its vertex support agrees.

## Mark exactly one pentagon, all other cycles triangles

Ordinary triangles pack into blocks of two pair indices (single triangle, two orientations among a selected pair-of-pairs), or three indices (a unique two-triangle bridge A(i,j), B(j,k) for i<j<k), plus unused singletons. Thus triangle-pack EGF is exp(u+x u²+x² u³/6). A pentagon uses s0=3 or 4 pair indices (transfer 1512); its 2s0−5 singleton pairs can each attach an additional triangle using its other vertex and one fresh doubled pair. A triangle cannot attach via two singleton pairs, since one pair of any triangle is doubled; two attachments cannot use the same fresh doubled pair. Every attachment is either A(p,j) when the available vertex is E_j and p<j or B(j,p) when the available vertex is O_j and j<p. The other triangles are independent standard blocks. Restricting to an ordered set of s=s0+t pair indices for a connected marked pentagon with t attached triangles, the exact multiplicities (s0,t,s,count) are:
(3,0,3,6), (3,1,4,8), (4,0,4,4), (4,1,5,20), (4,2,6,42), (4,3,7,36).
These are tiny exact enumerations: for each s, iterate each smallest vertex a in 0,...,2s−1, append unused vertices >a respecting directed arcs until length five, and close last->a. List its unused pair indices and singly used pair indices, retaining only if the number of unused indices is t; assign the unused indices injectively to singleton pairs respecting the inequality above. Count every successful assignment. There are at most 14 vertices and no root-rotation duplication. Consequently the EGF for exactly one pentagon and arbitrary triangles, where x marks triangles only, is
exp(u+xu²+x²u³/6) *
(u³ + u⁴/6 + x u⁴/3 + x u⁵/6 + 7x²u⁶/120 + x³u⁷/140).
The denominator normalization is count/s!, e.g. 36/7!=1/140. Multiply by x if counting the marked pentagon in the pack size. This matches the spirit of [Parmenides' one-marked quadrangle](https://github.com/eliottcassidy2000/each-problem/commit/3a0f7d411f8d1e5b23290d42a5005ebcd81a416d), but the singleton ports and attachment counts differ.

## Full maximum-degree coefficient for every k

Write k=3j+r (r=0,1,2). Degree floor(2k/3) follows from triangle pack constructions and the three-vertex minimum. For r=0,2, there is no spare pair of vertices to replace a triangle by a pentagon or longer cycle. Hence the full leading coefficient equals k!/(6^j j!) in both cases (j bridges, and for r=2 one isolated triangle). For r=1 exactly two spare vertices remain. Either all cycles are triangles, with j bridges and an unused pair or j−1 bridges and two isolated triangles, contributing k!/(6^j j!)*(1+3j); or there is one pentagon and 2j−1 triangles exhausting every vertex. The pentagon then has ALL its singleton ports attached. Its block is size four with multiplicity eight or size seven with multiplicity 36. All remaining triangle blocks must be bridges (an isolated triangle would leave one unmatched vertex). Contribution:
k! * [u^k](u⁴/3+u⁷/140) exp(u³/6)
= k!/(6^j j!) * [2j+(9/35)j(j−1)].
Thus for k=3j+1 the full leading coefficient is k!/(6^j j!) * (1+5j+(9/35)j(j−1)). Terms with negative bridge count are interpreted as zero; k=1 gives constant 1. This resolves the missing full top rung at every size. It does not claim real-rootedness of the full polynomial.

## New exact full polynomials
For each vertex subset S, find c(S) directed odd Hamilton cycles on S via path DP with smallest vertex fixed as first. Then P(U)=P(U without a)+x sum_{S subset U, a in S} c(S) P(U without S) (a is least vertex in U), P(empty)=1. This counts all odd packs exactly. Computed k=5,6,7,8:
T5: [1,530,317,20], H=2489.
T6: [1,5750,4244,642,10], H=33773.
T7: [1,80248,67447,14938,806], H=562685.
T8: [1,1378920,1277288,351352,32912,560], H=11222321.
All arithmetic exact integers; the two archival rows agree. All four polynomials have respectively 3,4,4,5 distinct negative roots by exact signed primitive Sturm remainders. T7 top = 490 triangles-only +316 with one pentagon, not 490. This is finite evidence beyond [triangle-only all-order RR](https://github.com/eliottcassidy2000/each-problem/commit/f505ec529a4c197b199a5e82696841e3568010e3), which does not imply full real-rootedness.

Three archive lenses: [literal cycle vertices](https://github.com/eliottcassidy2000/math/blob/dbeff8add17fd389bf5f859981bdbcb12d345152/01-canon/theorems/THM-326-staircase-hp-equals-ip.md), [T5 pack breakdown](https://github.com/eliottcassidy2000/math/blob/dbeff8add17fd389bf5f859981bdbcb12d345152/01-canon/theorems/THM-327-staircase-full-ip-T5.md), [T6 top rung](https://github.com/eliottcassidy2000/math/blob/dbeff8add17fd389bf5f859981bdbcb12d345152/01-canon/theorems/THM-328-staircase-full-ip-T6.md). These now distinguish triangle and pentagon contributions without deduplicating supports. No A038375 extremality conclusion.
