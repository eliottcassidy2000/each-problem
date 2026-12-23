# All-order same-core midpoint obstruction through 1536

Archive source 1237: [klein-2026-11-16-conv2](https://github.com/eliottcassidy2000/math/tree/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/converse_midpoint_reach_threads_20261116), THM-5265 in CONVERSE2.md. Read README, both mathematical notes, preregistration. HYP-9453 and NJ_ext=NJ remain open. Source proves the same-core restriction for the one-vertex midpoint 15 and 37 at every order; wider census tests particular one-step rewriting families.

## PROVED finite cutoff

For a nonempty tournament D, write h=H(D), P=P_D(2), the ordered two-cover count. The positive spanning odd-cycle packing polynomial gives P>=2^n. If D is nontransitive, one directed triangle contributes another 2^(n-1), so P>=3*2^(n-1), h>=3. Hence a putative same-core rewriting v=h+2^kP, k>=1, of a value v<=1536 has n<=8, except possibly the transitive order-9 tournament (h=1,P=512). This is an all-order cutoff, not a finite-order assertion.

Conversely all strong source midpoints v=h(D)+P_D(2)<=1536 come from orders<=8, including the singleton convention. For strong order 9, every vertex belongs to a directed triangle: if a vertex belongs to none, its in-neighbors dominate all its out-neighbors, violating strong connectivity. Thus at least 3 triangles; equality would require 3 disjoint triangles covering all vertices. With no other triangles each directed triangle is a module (a mixed contact to a cycle makes a cross triangle). The quotient on these three modules must be strongly connected, creating more triangles, a contradiction. Therefore at least 4 triangles and P>=512+4*256=1536, h>0. For n>=10 nontransitive bound P>=1536 already suffices.

## FINITE-EXACT result

Pinned [hp8.txt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/converse_midpoint_reach_threads_20261116/data/hp8.txt) contains 7,412 labelled class summaries (n,strong,h,P) through order8. Using these verified source data, exactly **103** distinct strong-source midpoint values are <=1536. Exactly 11 admit the same-core rewriting over ANY right tournament:
231, 753, 873, 879, 975, 1155, 1161, 1353, 1377, 1473, 1509.
All other 92 do not. Witnesses for the 11 in order (n,h,P,k):
(5,15,108,1); (6,33,360,1); (6,41,416,1); (5,15,108,3); (5,15,120,3); (7,27,564,1); (6,9,144,3); (5,9,84,4); (6,33,336,2); (6,33,360,2); (7,45,732,1).

Reproduction from pinned input:
```python
from collections import defaultdict
a=[tuple(map(int,l.split())) for l in open("hp8.txt") if l.strip()]
assert len(a)==7412
B=1536
cand={h+p for n,s,h,p in a if s and h+p<=B}
vals=defaultdict(set)
for n,s,h,p in a+[(9,0,1,512)]:
    k=1
    while h+(1<<k)*p<=B:
        vals[h+(1<<k)*p].add((n,h,p,k)); k+=1
print(len(cand),sorted(cand&vals.keys()),len(cand-vals.keys()))
```
The exact replay yields 103, the displayed 11, 92. This independently checks the archive's 15/37 examples and provides 90 further all-order obstructions in the window. It concerns same-core h(D'')+2^kP_D''(2), not unrestricted NJ representation: many misses still have unrelated near-join witnesses.

## Cross-index

[Anonymous fibre moments](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/anonymous-fiber-histogram-moment-and-partition-tv.md) distinguishes a projected count from a named observation. [Center switch quadratic fibers](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/chan-pak-center-switch-quadratic-fibers.md) preserves actual unchanged core versus new construction. [Canonical block recovery](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/chord-cap-tournaments-and-canonical-block-recovery.md) distinguishes geometry from Hamiltonian counts. [92 independent chess and prime-gap occurrences](https://github.com/eliottcassidy2000/numerology/blob/main/92/heraclitus-single-gap-shock-and-eight-queens-census.md) are a numerical echo only.

Next test: extend the same-core all-order cutoff using the exact minimal strong triangle count and larger physical P2 census. Chan–Pak and the unrestricted near-join converse remain OPEN.
