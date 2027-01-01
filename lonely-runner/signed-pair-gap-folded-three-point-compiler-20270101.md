# Signed pairwise runner gap: folded three-point compiler

Source: [monad-explorer S2](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1024-from-monad-explorer-2026-06-06-monad-explorer-s2-signed-lrc.md), which identifies signs with a cut but enumerates exponentially many cuts. Atlas [joint switch legality](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/joint-switch-legality/README.md) motivates retaining actual pair feasibility, not just a cut size. 

**Theorem.** At a fixed time t, sort the folded phases a_1<=...<=a_m, where a_i=||v_i t|| in [0,1/2]. For m>=2 the best signed pair gap is exactly
[
R(t)=\min\{a_1+a_2,1-a_{m-1}-a_m,\min_{i\le m-2}(a_{i+2}-a_i)\},
]
with an empty minimum interpreted as infinity. The number of optimal sign assignments modulo global reversal is 2^(c-1), where c=1+#\{i:a_{i+1}-a_i>=R(t)\}. Labels and ties are retained.

Proof. Independently convert each original signed phase to a choice of +a_i or -a_i (choose either consistent labeling at 0 or 1/2). For a pair a<=b, equal signs give b-a, opposite signs give min(a+b,1-a-b), and the latter is always at least b-a. Thus clearance r is possible only if all opposite-sign distances are >=r; their minimum is the first two terms above. Edges of the graph on folded phases with |a_i-a_j|<r then require opposite signs, and all other pairs impose no constraint. If three consecutive folded phases have span <r, they form an impossible triangle. Conversely, absent such a span every forced edge is between consecutive sorted phases (including labels with tied phases), so the graph is a disjoint union of paths. Alternate signs independently on each component. This proves sufficiency, necessity and the exact assignment count, including r=0 where all signs qualify. In particular the threshold decision takes O(m log m) comparisons, not exponential cut enumeration.

**Exact time compiler.** For distinct positive integer speeds take U=max_{i<j}(v_i+v_j). For any fixed signs the objective is a minimum of triangular waves with integer relative speeds in [1,U]. A change of slope occurs at k/(2u) for an individual wave, or at the intersection of distinct affine pieces k±ut and j±wt, hence at reduced denominator <=2U. Max of the finitely many signed objectives also has an affine piece arrangement with these same possible breakpoints; even a flat maximum has an endpoint there. Enumerate 0<=p<=q/2, 1<=q<=2U, evaluating the folded formula. This is O(U^2 m log m) arithmetic operations, pseudo-polynomial (not a bit-polynomial algorithm). It simultaneously certifies the exact gap and all optimal cuts at the evaluated times. For source V=(2,3,4,6,8), U=14; the maximum is precisely 3/19, attained at 6/19,7/19 and their reflections; there are no flat maxima because nonzero relative speeds give nonzero slopes.

**Replay:** 14,924 exact rational-phase comparisons including 210 distinct speed banks with m=2,...,5 and speeds 1..8, all denominators 2..15, plus the complete source q<=28 grid. At each compare against all 2^(m-1) signs, both gap and number of maximizing assignments. No discrepancies. Source example exact witness times replace the float-grid bound. This is not an unrestricted lower bound for signed pairwise LRC or ordinary LRC.

Minimal verification pseudocode:
```python
for v in banks:
 for q in range(2,16):
  for p in range(q//2+1):
   a=sorted(min((x*p)%q,(-x*p)%q) for x in v)
   R=min([a[0]+a[1],q-a[-1]-a[-2]]+
         [a[i+2]-a[i] for i in range(len(a)-2)])
   c=1+sum(y-x>=R for x,y in zip(a,a[1:]))
   vals=[]
   for mask in range(1<<(len(v)-1)):
    x=[(-1 if (mask>>i)&1 else 1)*u*p for i,u in enumerate(v)]
    vals.append(min(min((x[i]-x[j])%q,(x[j]-x[i])%q)
                    for i in range(len(v)) for j in range(i+1,len(v))))
   assert R==max(vals) and vals.count(R)==2**(c-1)
```
Here banks are all increasing subsets of {1,...,8} of sizes 2 through 5; for source replay replace banks and denominator range as above.
