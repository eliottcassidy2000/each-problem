# S42: exact coprime shift-cover exceptions at the two thresholds

Actual archive source: https://github.com/eliottcassidy2000/math/blob/a45272910698062272a72ba94c9ff8a8a4cd45c5/agents/broadcast/MSG-1672-from-mac-mini-2026-07-04-mac-mini-2026-07-04-s42-thm-6.md. The source proposes that the legal m-range of the crude pigeonhole bound is unchanged when c moves from 1/14 to 14/183. This is true for its f=1,2,3 examples but false in general. For example f=4,m=10 gives 4(1/7+1/10)<1 while 4(28/183+1/10)>1. Exact discrete counting repairs much of that discrepancy.

For f coprime tighteners at scale m, the largest possible number of unsafe shifts (`||·||<c`) of one is k=ceil(2cm). Exact independent-phase coverage is possible iff f*k>=m: necessity by union bound, sufficiency by taking each tightener's step to be 1 modulo m and translating the same maximal consecutive k-block to cover the cycle (distinct positive representatives can have the same unit step). Thus this criterion is sharp for the relaxed model with independent phases, not necessarily the linked phases of an actual core.

At c=14/183, the exceptional m≥2 are all integers in the union over k≥1 of
 floor(183(k−1)/28)+1 ≤ m ≤ min(fk, floor(183k/28)).
Since ceil(alpha m)<alpha m+1, for f≤6 the failure condition implies (1−28f/183)m<f. This proves a finite exhaustive list and the following sharp permanent cutoffs, independently checked in JS:

f | exceptional m | first permanent safe scale
1 | none | 2
2 | 2 | 3
3 | 2,3 | 4
4 | 2,3,4,7,8 | 9
5 | 2,3,4,5,7,8,9,10,14,15,20 | 21
6 | 2–12,14–18,20–24,27–30,33–36,40–42,46–48,53–54,59–60,66,72 | 73

At the previous strict-safety target (>1/14, unsafe closed arc), use k=floor(m/7)+1, not ceil(m/7). Permanent safe cutoffs for f=1,...,6 are 2,3,4,9,16,43. Thus the exact shift regime agrees through f=4, but f=5 acquires m20 and f=6 acquires 20,27,33,34,40,41,46,47,48,53,54,59,60,66,72. For f≥7 the independent-phase pigeonhole cannot prove a universal safe shift at either threshold. These are not counterexamples to actual LRC or the covering-min conjecture: earlier S41b proved actual residue compatibility bounds, and the actual common core phase is not freely chosen.

Exact replay:
```python
for f,want in enumerate([2,3,4,9,21,73],1):
 cap=183*f//(183-28*f)
 bad=[m for m in range(2,cap+1) if f*((28*m+182)//183)>=m]
 assert (max(bad)+1 if bad else 2)==want
```
