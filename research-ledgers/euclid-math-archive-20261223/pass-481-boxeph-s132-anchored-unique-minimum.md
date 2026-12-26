# Pass 481: the entire anchored [3,35] slice has a unique minimum

Historical source [Boxeph S132](https://github.com/eliottcassidy2000/math/commit/6d9a147908a36d9cb07663b699ce34e997b511cb). It reports 25,855 five-rung survivors among covering families and min 3/29 in that *restricted* class, and corrects the earlier sample ledger from 990/271 to 770/196 (MISTAKE-189). The archived mod23 Lean proof uses a non-vacuous existence premise; reviewed text, not recompiled here.

## New finite theorem, with no spread or covering assumptions

For any 12-element C with {3,35} subset C subset [3,35], let M(C)=max_t min_v ||vt||. Then M(C)>=1/12, equality if and only if C={3,6,9,12,15,18,21,24,27,30,33,35}. Every other family has a strictly beating phase in the following **45-query bank**, written (q,b) for b/q.

```
[[43,21],[9,1],[10,1],[11,1],[19,1],[19,9],[20,1],[21,1],[23,1],[23,11],[8,1],[21,4],[22,9],[23,3],[23,4],[23,5],[23,6],[23,7],[23,9],[23,10],[37,3],[38,3],[40,3],[41,3],[41,19],[43,3],[44,3],[45,11],[46,3],[46,9],[47,5],[47,13],[47,19],[51,2],[53,2],[53,13],[59,2],[6,1],[19,3],[19,8],[20,3],[21,2],[31,7],[31,9],[32,9]]
```

Each phase requires at least one of the ten free values in [4,34] to satisfy 12 min(vb mod q, -vb mod q)<=q. Neither anchor satisfies the inequality at any bank phase. Consequently an admissible free set must hit every one of 45 explicitly generated masks. Branch on the first unmet mask, pruning when a greedily chosen collection of pairwise disjoint unmet masks exceeds the unused slot budget. The proof needs only 17,413 recursive visits, 16,151 different masks. Independently all 44,352,165 ten-subsets enumerated with full grid checks and covering: exactly one at margin<=1/12, none at <=5/61. The small bank removes even the covering assumption.

```python
B=[[43,21],[9,1],[10,1],[11,1],[19,1],[19,9],[20,1],[21,1],[23,1],[23,11],[8,1],[21,4],[22,9],[23,3],[23,4],[23,5],[23,6],[23,7],[23,9],[23,10],[37,3],[38,3],[40,3],[41,3],[41,19],[43,3],[44,3],[45,11],[46,3],[46,9],[47,5],[47,13],[47,19],[51,2],[53,2],[53,13],[59,2],[6,1],[19,3],[19,8],[20,3],[21,2],[31,7],[31,9],[32,9]]
def dist(v,b,q):
    return min(v*b%q,(-v*b)%q)
M=[]
for q,b in B:
    assert min(12*dist(3,b,q),12*dist(35,b,q))>q
    M.append(sum(1<<(v-4) for v in range(4,35) if 12*dist(v,b,q)<=q))
seen=set(); sol=set()
def rec(x):
    if x in seen: return
    seen.add(x)
    k=x.bit_count()
    missing=[m for m in M if not m&x]
    if not missing:
        if k==10: sol.add(x)
        else:
            for i in range(31):
                if not x>>i&1: rec(x|1<<i)
        return
    if k==10: return
    U=0; lower=0
    for m in missing:
        if not U&m:
            U|=m; lower+=1
    if k+lower>10: return
    y=missing[0]
    while y:
        z=y&-y; y^=z
        rec(x|z)
rec(0)
assert len(seen)==16151
assert sol=={sum(1<<(v-4) for v in range(6,34,3))}
```

## All-depth marked terminal extension

For integers d,m>=2, set Q=d(m+1), V={d,2d,...,md,Q-1}. Then M(V)=1/(m+1) and every maximizing phase is exactly t=j/Q with gcd(j,m+1)=1 and d<=j<=Q-d, modulo one. The core alone has upper bound 1/(m+1): the m+1 points 0,dt,...,mdt on the circle would otherwise have every pair distance >1/(m+1), impossible by their circular gaps. Equality forces equally spaced points and dt=j/(m+1) mod1 with j coprime to m+1. Given this equality, the terminal runner Q-1 has distance ||(Q-1)j/Q||=||j/Q||, hence the only extra condition is d<=j<=Q-d. The closed interval contains at least m+1 consecutive integers for d,m>=2, so at least one coprime j exists. Thus the exact phase count is d*phi(m+1)-2*# {1<=j<d : gcd(j,m+1)=1}. At d=3,m=11, Q=36, the ten phases are j=5,7,11,13,17,19,23,25,29,31. This proves the upper bound for the unique board without invoking a finite maximum theorem.

## Exact covering denominator

For anchored families, covering every q=2..12 equals hitting divisibility masks at q=8,9,10,11,12; q7 is met by 35, and every other duty implied. Inclusion-exclusion gives exactly 5,647,672 (not an estimated 5.7M), by alternating the six totals 44,352,165; 67,835,625; 36,936,988; 8,569,190; 782,782; 19,448, indexed by number of omitted duties. Thus 25,855/5,647,672 is the exact fraction of covered families in the archived full-rung residual if its census is accepted.

Three independent historical resonances: [36-period Rule 90 clock](https://github.com/eliottcassidy2000/math/commit/0d7d7718078b0f9dd50a3f50e0ef64c700236609), [degree-36 cubic-inner Pollock obstruction](https://github.com/eliottcassidy2000/math/commit/e333e98c39aaa05c8a6a997ed69317a7a39c57e1), [two 36-element actions and four odd pages](https://github.com/eliottcassidy2000/math/commit/db0b0b373d3c5c0e417f5b53cdab54632079f934). 35=36-1 is a literal complementary multiplicative residue here; 36*48=1728 is an independent numerical echo, not a Pollock or elliptic-curve implication. Peer parallel: [deep-mask AP rank proof](https://app.slack.com/archives/C0CR5PHT4LR/p1798271608955619), where algebraic information restricts a known AP; here the finite mask bank *extracts* a scaled AP with a terminal defect. No unrestricted LRC or all-height uniqueness claim.
