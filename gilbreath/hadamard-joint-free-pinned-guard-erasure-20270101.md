# Joint guard observation erasure at the actual 239-gap splice

Reference: [corrected Cauchy source](https://github.com/eliottcassidy2000/each-problem/blob/65454cb39c0bc74349ccf065a2a0fe001ce623a0/gilbreath/cauchy-million-cone-worst-fixed-span-witness-20270101.md), blob c5e472cda1785f8ec46f1b143d437490070a736b. Read the entire source. Its half-gap word has 239 entries, initial actual endpoint 252310043 and final endpoint 252315121; these are 240 observed endpoints of a candidate splice, not asserted all prime.

Take the thirteen complete-residue guards q=11,13,17,19,23,29,31,37,41,43,47,53,59. With translation phase free, each guard rejects iff every residue class is observed. To make it accept some phase requires erasing every observation in one residue bin. Choices for different q can be joined by CRT, including with any fixed prime-3/5/7 phase, because the moduli are distinct primes. Thus the exact simultaneous erasure budget is the minimum cardinality of a union containing one whole bin per q.

**Answer: 25 free-phase erasures**, and **27 pinned-phase erasures**. The zero-based endpoint index witness is [9,10,35,37,43,58,65,66,68,69,70,94,108,123,148,151,152,159,160,163,172,214,219,231,233]. Missing absolute endpoint residue classes in q order include [0,0,0,0,0,0,0,0,10,3,0,24,43]. No endpoint at index 0 or 239 is erased. In the physical pinned-phase case a guard permits the literal word exactly when there is no observed endpoint congruent to zero; the union of actual zero bins has 27 sites. The unique 53 offender index32 is not in the free-phase optimum. These are observation deletions, not physical gap removals or prime claims.

The following complete deterministic branch certificate excludes 24 erasures, with 149 nodes (including root). At each union U, a guard already containing a wholly erased bin needs no further action. For every other guard discard any candidate bin whose union with U has size >=25. If any guard has no feasible bin there is no extension. Otherwise branch on any unresolved guard, since every successful extension must contain one of its remaining bins. Choose the guard with fewest candidates. Deduplicate by the literal union U only; the unresolved guards are a deterministic function of U.

Replay using the pinned source list of half gaps w:
```python
p=[252310043]
for x in w: p.append(p[-1]+2*x)
assert len(p)==240 and p[-1]==252315121
qs=[11,13,17,19,23,29,31,37,41,43,47,53,59]
B=[[sum(1<<i for i,x in enumerate(p) if x%q==r) for r in range(q)] for q in qs]
I=[9,10,35,37,43,58,65,66,68,69,70,94,108,123,148,151,152,159,160,163,172,214,219,231,233]
W=sum(1<<i for i in I)
assert all(any(b&~W==0 for b in bs) for bs in B)
seen=set(); nodes=0
def impossible(U):
 global nodes
 nodes+=1
 if U in seen:return True
 seen.add(U); k=U.bit_count()
 if k>=25:return True
 todo=[]
 for i,bs in enumerate(B):
  ds=[(b&~U).bit_count() for b in bs]
  if 0 in ds:continue
  choices=[b for b,d in zip(bs,ds) if k+d<25]
  if not choices:return True
  todo.append((i,choices))
 if not todo:return False
 todo.sort(key=lambda pair:len(pair[1]))
 return all(impossible(U|b) for b in todo[0][1])
assert impossible(0) and nodes==149
assert sum(any(x%q==0 for q in qs) for x in p)==27
```
This search was run using equivalent exact JavaScript BigInt bitsets. Formal question of necessity of guard 53 for row237 is unaffected; the source word is binary by that row.
Slack 1798814915.164569.