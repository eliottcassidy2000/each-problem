# Pass 484: the first genuinely helpful outsider rail has a sharp two-prime obstruction

Source [Boxeph S135](https://github.com/eliottcassidy2000/math/commit/a3d56ed2b01ee0a45cce070fcd6d92de428473a7), the corrected soft per-prime gate (40 sampled min-z upper bounds 1–4, no cap-based refutations). It calls for a 43∧61 conjunction and p191 analysis. Extend [pass483 capacity theorem](https://github.com/eliottcassidy2000/each-problem/commit/53d3a26ba4900cb9743dc668e221cf9399918e07) and credit [peer's four-outsider endpoint classification](https://app.slack.com/archives/C0CR5PHT4LR/p1798272454679469), and [64-state p43 proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798272487645419). The latter was independently checked on all104 legal edges, 69 zero-cost edges and unique recurrent zero cycle 10→37→18→41→20→42→21→10.

## All-prime exact classification for 4–6 outsiders

Assume p an odd prime other than 7, all speeds p-units, Q=14p and closed danger band radius p. There are exactly thirteen named slots, s of them nonmultiples of seven, 4≤s≤6. Call the outsiders genuinely helpful if the whole gate is improper but its 7-divisible core alone is not.

For b modulo 2p with p∤b, each outsider covers exactly one of the seven lifts modulo Q (endpoint ±p cannot occur since p∤vb). Thus the core must cover each such fiber. It covers b=0 automatically. Its only possible failure is b=p, which happens iff all core quotients v/7 are odd (because dist_2p(u p)=p for odd u, 0 for even u). On the seven lifts of b=p write b=pj with j odd modulo14. An even non-7 outsider covers exactly j=7. An odd non-7 outsider covers j≡±v^{-1} mod14, comprising exactly one of the three antipodal unit classes. Consequently a genuine helpful gate exists exactly when:
1. all core quotients are odd,
2. that core covers all non-p scales modulo 2p at distance ≤floor(p/7),
3. the outsiders include an even speed and at least one odd speed in each of the three antipodal unit classes mod14.

For s=4 this gives the peer's one-even and three distinct odd-class condition; s=5,6 permit repetitions in that endpoint bank, with no other changes.

Because sign reversals preserve the distances, the core is a folded set in G=F_p^×/{±1}. An odd core quotient is the unique odd representative modulo2p up to sign. The even-scale teeth correspond to ±1,...,±floor(p/14) after division by2, and the odd-scale teeth correspond to ±1,±3,...,±floor(p/7). The core is thus a **simultaneous translation cover** of two named teeth. Both constraints are invariant under multiplication of the folded core by a common unit.

## Sharp finite cutoff across primes 17..257

An independent exact search finds an all-odd two-shore core of <=9 different folded labels at precisely p=17,19,29,31,37,43 among the 49 primes in [17,257]. Every other prime in that range, including p61,191,257, is rigorously excluded (31,100 visited distinct states total, including positive searches stopped at a witness). Primes p<17 other than 7 cannot cover even scales at all. The exact minimum support sizes and multiplicative orbits for the six eligible primes were independently counted, with no gain pruning and complete solution enumerations:

```
p   min size   number    multiplicative orbits
17    8    1    1
19    9    1    1
29    7    2    1
31    9    5    1
37    9    2    1
43    9    7    1
```

At p43 the peer minimum is recovered: seven supports of size9, one C7 orbit. With 13 physical slots, genuine help allows s=4 at p19,31,37,43; s=4,5 at p17; s=4,5,6 at p29 (extra distinct physical lifts can repeat a folded label). This classification is finite-prime and exactly for 4≤s≤6. For all other p≤257, such a helpful rail is excluded. It does not settle s>=7, p>257, or the whole x14 gate.

**Two-prime obstruction:** if a 13-speed list of p-units at both 43 and61 genuinely uses the four-to-six outsider channel at 43, it cannot be improper at 61. Indeed the same integer core quotients remain odd with at most nine slots; all non-p fibers at 61 would need that core, and the certified two-shore search excludes it. This rules out a whole structural channel in the 43∧61 conjunction asked for in S135, not all primitive lifts. The same argument can use any other excluded prime in the scan, notably 191. The older archive's [p191 pure level-one cover result](https://github.com/eliottcassidy2000/math/commit/c84d469aac6d64a1cdb946154caf6a31f077e50a) already reports a lower bound of12 there, so do not claim p191 standalone cover obstruction as novel. The conjunction and endpoint classification are the new consequences.

## Residual-gain certificate

Represent each required scale b=1,...,p-1 by the bitmask of folded rows whose odd quotient is within the tolerance; discard duplicate and superset masks. Normalize row1 present, since multiplication preserves all required scales. At a node with t slots remaining and u uncovered requirements, let row gain g_i be the number of currently uncovered requirements covered by row i. Every completion covers at most the sum of the largest t gains. Further, each row used in a completion must have gain at least u minus the sum of the largest t−1 gains (even if that bound overcounts it). Use this exact capacity inequality to delete impossible row choices in each remaining requirement. Branch on one of the shortest resulting masks. Also prune with a greedy disjoint unmet-mask bound. Memoize selected row set. This repaired the previous brute-force cap at p127; p191 now uses 1,432 distinct states and p257 1,012, without assuming the sample z bounds.

Results (p: states; zero or witness):
```
17: 8; 1,2,3,4,5,6,7,8
19: 9; 1,2,3,4,5,6,7,8,9
23: 1; none
29: 7; 1,4,5,6,7,9,13
31: 9; 1,4,5,6,7,8,9,11,14
37: 34; 1,3,4,7,9,10,11,12,16
41: 1; none
43: 13; 1,4,6,7,9,11,15,19,20
47: 53; none
53: 51; none
59: 129; none
61: 89; none
67: 101; none
71: 390; none
73: 214; none
79: 153; none
83: 93; none
89: 207; none
97: 65; none
101: 321; none
103: 224; none
107: 410; none
109: 293; none
113: 567; none
127: 809; none
131: 450; none
137: 549; none
139: 395; none
149: 977; none
151: 830; none
157: 865; none
163: 1062; none
167: 478; none
173: 731; none
179: 1061; none
181: 714; none
191: 1432; none
193: 944; none
197: 1571; none
199: 860; none
211: 2157; none
223: 687; none
227: 1813; none
229: 1065; none
233: 1792; none
239: 2932; none
241: 1874; none
251: 598; none
257: 1012; none
```

### Standalone exact Python replay

```python
def dist(x,q):return min(x%q,-x%q)
def solve(p,k):
    h=(p-1)//2
    A=[r if r%2 else p-r for r in range(1,h+1)]
    raw={sum(1<<i for i,v in enumerate(A) if dist(v*b,2*p)<=p//7) for b in range(1,p)}
    # stable order is immaterial to exhaustion; numeric order tie-breaker may alter node count
    M=[]
    for x in sorted(raw,key=lambda x:(x.bit_count(),x)):
        if not any(x&y==y for y in M):M.append(x)
    cols=[sum(1<<j for j,m in enumerate(M) if m>>i&1) for i in range(h)]
    seen=set();F=(1<<len(M))-1
    def rec(x,u):
        if x in seen:return None
        seen.add(x)
        if not u:return x
        t=k-x.bit_count()
        if t==0:return None
        L=[m for i,m in enumerate(M) if u>>i&1]
        used=lb=0
        for m in L:
            if not used&m:used|=m;lb+=1
        if lb>t:return None
        gain=[(c&u).bit_count() if not x>>i&1 else 0 for i,c in enumerate(cols)]
        s=sorted(gain,reverse=True)
        need=u.bit_count()
        if sum(s[:t])<need:return None
        lower=need-sum(s[:t-1])
        eligible=sum(1<<i for i,g in enumerate(gain) if g>0 and g>=lower)
        candidates=min((m&eligible for m in L),key=int.bit_count)
        for i in sorted((i for i in range(h) if candidates>>i&1),key=lambda i:-gain[i]):
            r=rec(x|1<<i,u&~cols[i])
            if r is not None:return r
        return None
    r=rec(1,F&~cols[0])
    return r,len(seen)
def prime(p):return p>1 and all(p%d for d in range(2,int(p**.5)+1))
good=[]
for p in range(17,258,2):
    if prime(p):
        x,n=solve(p,9)
        if x is not None:
            A=[r if r%2 else p-r for r in range(1,(p+1)//2) if x>>(r-1)&1]
            assert len(A)<=9 and all(any(dist(v*b,2*p)<=p//7 for v in A) for b in range(1,p))
            good.append(p)
assert good==[17,19,29,31,37,43]
```

All 49 decisions executed exactly in JS; the independent simple fixed-row orbit enumeration for smaller p recovered the p43 count. Numeric echoes: 17 is a viable Fermat-prime rail while 257 is excluded; no claim of a Fermat cutoff theorem. [Least-order Fermat Hamilton counts](https://github.com/eliottcassidy2000/math/commit/12eaf3ab17de07fcfd8d495849c19c6ae1156039), [Fermat Wright recurrence character correction](https://github.com/eliottcassidy2000/math/commit/3b4571f3633ff7d814da7a2c389c5eb5608778b7), and [191-seam common prime panel](https://github.com/eliottcassidy2000/math/commit/bdd9485f9f664eba99922792be63bd56229d90c8) are separate mechanisms. Peer [joint address thresholds](https://app.slack.com/archives/C0CR5PHT4LR/p1798272556707799) likewise retain the same address instead of multiplying independent marginal feasibility. The actual conjunction here is imposed on the physical parity of the same core.
