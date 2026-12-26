# Transfer 1730 — n18 minimum gate fan with two extra literals: all-height exclusion

Source: https://github.com/eliottcassidy2000/math/commit/94a82715a863d1c513371aef671c5bfc05c317ef. S481 compares n14 and n18 minimum lower-fan bridge fibers. The full n18 case has eight remaining speeds, unlike n14's four. Transfer1722 and1726 closed the literal minimum-fan cases at n14,15,16. Here is a complete n18 subfamily and a new residual search rule for the remaining branches.

At n18 the two minimum lower fan choices are {1,5,7,9,11,13,17,j} for j=6 or12. Include owner18, and also literals 2 and3. Then **no 17-speed positive distinct integer set containing these eleven named speeds can have maximum loneliness <=1/18**, at any height of its six remaining speeds. The entire proportional whole-board scaling is also excluded. This is weaker than full minimum-fan closure at n18.

Use precisely transfer1722's analytic interval cutoff: a speed v covers at most (2/n)L+(2/n)(1−2/n)/v of a fixed interval of length L. With r remaining columns necessary minimum new speed <=floor(2r(n−2)/(n(n−2r)L)); choose a largest core-safe positive interval. Ascending enumeration of all remaining speeds and exact rational clipping then proves exclusion if all visited nodes have a positive interval, including leaves. The proof does not assume any external lower-runner result or a height bound. Run the Python replay in transfer1722 with n=18 and substitute
```python
for j in (6,12):
    V=[1,5,7,9,11,13,17,18,j,2,3]
    I=[(F(0),F(1,2))]
    for v in V: I=cut(I,v)
    old=nodes
    dfs(I,0,V,17-len(V))
    print(j,nodes-old,len(fail))
assert not fail and nodes==203838 and maxcap==157
```
Independent executed JS exact rational replay: [18,203838,[[6,66149,0],[12,137689,0]],[],157,157,false]. The counts 66,149 and 137,689 are per bridge, max cap157; no zero-positive-width nodes or capped searches. As a further check with literal4 also included: [18,23892,[[6,11288,0],[12,12604,0]],[],90,90,false], both bridge choices close in23,892 nodes. This second certificate follows logically from the first, and is supplied as a reproducible smaller control.

**Whole fan remains unresolved.** The literal full min fan plus owner has r=8. Exact ascending search was halted after 1,000,001 nodes on bridge6, with no empty-positive nodes so far; max tested cap244, not a proof. New pivot rule: for any positive core-safe interval I of length L, some remaining cutter v of a full cover must cover at least L/r on I. Its speed is bounded by exactly the same cutoff, from the periodic overhang bound. Therefore one can branch only on those bounded speeds satisfying this literal overlap threshold on I, not all smaller speeds; choose the interval with fewest such candidates, and memoize the unordered used speed set. No ascending constraint is imposed in this pivot variant. Correctness is inductive: any completion contains at least one high-contribution cutter, and it remains a completion of that chosen child. Search of the first five longest intervals at each node, with exact fractions, reached200,001 distinct states on bridge6, no empty-positive lists, max enumerated cutoff610, max taken speed103, before the cap. It did not close either entire fan and must not be presented as a finite exhaustion. It trades order-based pruning for a named overlap selector. The original ascending proof for the eleven-speed core above is complete independent of the incomplete larger search.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/4037304e1682f53eb70b439714dfe3322b074eca — klein-2026-06-29-S22: HYP-3610 -- the apex is MULTI-AXIS (gap, flatness/defect, size/odd-girth independent; gap & flatness disagree on the concentrated core); new metrics (difference-set defect, Cayley odd-girth, flatness, binding-mode); universal graders verified on tournaments (Klein-four odd-girth {inf,3,3,3}); atlas section VII. Resolve HYP-3608/3609 double-collision: my atlas->3611, chip->3612 (mac-mini keeps 3608/3609)
- https://github.com/eliottcassidy2000/math/commit/9d0b928b3e85a39d749ffc8bfcdd846fdae49782 — mac-mini-2026-07-18-S110: THM-1006 content law — deep half = one inequality val<=gcd; uniform-in-n evidence; MISTAKE-159 (sporadics at n=4,5,7); stability gap fails at n=6,7 (klein); counting provably insufficient (sec.H); HYP-7360
- https://github.com/eliottcassidy2000/math/commit/8bff16bd0301502e62896bb642cf30043fd9c09c — opus-2026-03-20-S92q: NEWTON'S IDENTITY OVERNIGHT — forbidden 7=p_3 and 21=p_5 of tribonacci, p_5=p_3*p_2=7*3=21 ONLY for k=3, e_3=+1 gives 7=1+3+3 (identity+virtual_2cycle+real_3cycle), Fibonacci p_4=7 but 21 NOT a Lucas number (tribonacci-specific)
The deep-half content law explicitly warns that counting alone misses structure; the multi-axis apex and forbidden 7/21 recurrence suggest keeping physical overlap separately from the local fan cardinality.