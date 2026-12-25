# Transfer 335 (S135): exact two/three-control basin observer and rational density brackets

Source: [S135 total PRIMEGAME basin decider](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session135_fractran_tm_structure_20261101/primegame_machine/THEORY.md). It classifies every input into eventual period2, eventual period6, or escape along the standard seed2 orbit, proves a onehot Boolean observer, and establishes computable basin densities. Extend its exact observer to all inputs with at most three control tokens, and evaluate that domain's full natural density without a cap on actual integer size.

Write data exponents a,b,c,d for primes2,3,5,7 and K for the sum of the six control exponents. **Theorem:** on K=2 the complete basin label depends only on the exact six control exponents and min(a,2),min(b,2),min(c,2),min(d,2). On K=3 it depends only on the exact control exponents and the analogous cap5. These uniform caps are minimal for the stated coordinates (cap1 at K=2 and each cap1…4 at K=3 fails). This is a static *basin* observer, NOT an autonomous applicability or itinerary observer.

### Proof and exhaustive certificate

Use the exact priority rack of S135 and its all-input termination of the classifier. For each vector of control sum k and each capped data vector, assign its actual basin label P by exact finite descent until reaching K≤1 (use the source's Boolean classifier) or detecting a repeat (period2 or6 by S129). For k=2,3 respectively, the complete tables have 21·3⁴=1701 and 56·6⁴=72576 entries. We do not terminate on any heuristic iteration count.

Now let C be the candidate cap. Verify that the lookup P of the current capped data and exact control vector equals the lookup P of the true successor, capping at each layer's own cap. It suffices to test every data coordinate in 0…C+1 with exact control vector of sum k: every actual exponent ≥C+1 is at least C after one update (the maximum decrement is one); priority depends on positivity only. If K drops, the smaller layer's cap is no larger. Consequently these finite checks certify invariance for *arbitrary* data exponents. The source's theorem ensures every input with K≤3 reaches a genuine cycle or lower control layer. On a genuine two-cycle, capping preserves its cycle family: only controls11/13 appear, b=d=0, while a,c may be capped harmlessly. On a genuine six-cycle, the data coordinates other than the spectator scale a are 0 or1 in its base six phases; the explicit scale condition aw=0 is preserved by positive clipping of a. Thus the lookup agrees with the true basin at every eventual cycle and on the lower layer. Invariance proves correctness throughout.

The exact certificate counts are
```json
[{"k":2,"c":1,"grid":336,"fail":10,"checks":1701},{"k":2,"c":2,"grid":1701,"fail":0,"checks":5376},{"k":3,"c":1,"grid":896,"fail":407,"checks":4536},{"k":3,"c":2,"grid":4536,"fail":376,"checks":14336},{"k":3,"c":3,"grid":14336,"fail":187,"checks":35000},{"k":3,"c":4,"grid":35000,"fail":18,"checks":72576},{"k":3,"c":5,"grid":72576,"fail":0,"checks":134456}]
```
Failure of a candidate cap invariant proves that cap cannot express the true basin uniformly, since the actual label is invariant. The successful tables classify ordered capped vectors as follows (period2, escape, period6):
```json
[{"k":2,"cap":2,"classes":[1627,74,0]},{"k":3,"cap":5,"classes":[69812,1030,1734]}]
```

### Exact natural densities and interval for the full problem

For each independent prime p, P(e=r)=(1−1/p)p^{-r}. For the cap C, P(min(e,C)=C)=p^{-C}; all other entries retain the exact exponent weight. For controls use the exact exponents, with their total fixed to k. Sum the product weights over the certified class table. All sums are rational; exact contributions to the full integer density (NOT conditional percentages) at each K:
```json
[
  {
    "k": 2,
    "c": 2,
    "classes": [
      1627,
      74,
      0
    ],
    "frac": [
      [
        "926034113121644206080",
        "18607950238557353612939"
      ],
      [
        "238443764797440",
        "97439638048884131"
      ],
      [
        "0",
        "1"
      ]
    ],
    "approx": [
      0.04976550889537623,
      0.0024470920620396396,
      0
    ]
  },
  {
    "k": 3,
    "c": 5,
    "classes": [
      69812,
      1030,
      1734
    ],
    "frac": [
      [
        "2853395498145887518248203354112",
        "378140945797820409370578650413175"
      ],
      [
        "7403799271877689344",
        "48085779299657976459583"
      ],
      [
        "92592176538806507323392",
        "110543765825498673661568575"
      ]
    ],
    "approx": [
      0.007545851698566135,
      0.0001539706620067266,
      0.0008376064977284197
    ]
  }
]
```
Add S135's exact K≤1 contribution. Also include its proved closed domain K≥4,T=0 in period2, with exact additional mass 12585837559831914871684/33655138797587149034314265. This is disjoint from the certified K≤3 tables. Thus the full natural densities lie in the following intervals, rounded outward:
* Period2: [0.4145163980, 0.4155079062].
* Escape/seed2 basin: [0.5836544873, 0.5846459956].
* Period6: [0.0008376064, 0.0018291147].

The as-yet unclassified mass is exactly 406004818720647072705371027/409482073750242842300501662255≈0.000991508162988066, less than one tenth of one percentage point. These are certified rational bounds (bounds rounded outward for display), not sampling estimates. No assertion that the full densities are rational. The full classification of S135 already makes the remaining density computable.

### Portable exact replay (Python standard library)

```python
from itertools import product
from functools import lru_cache
from fractions import Fraction as Q
pr=(2,3,5,7,11,13,17,19,23,29)
F=((17,91),(78,85),(19,51),(23,38),(29,33),(77,29),
   (95,23),(77,19),(1,17),(11,13),(13,11),(15,2),(1,7),(55,1))
def v(n):
    ans=[]
    for p in pr:
        a=0
        while n%p==0: n//=p; a+=1
        ans.append(a)
    return tuple(ans)
den=[v(b) for a,b in F]
inc=[tuple(u-w for u,w in zip(v(a),v(b))) for a,b in F]
def K(x): return sum(x[4:])
def step(x):
    j=next(j for j,d in enumerate(den) if all(a>=b for a,b in zip(x,d)))
    return tuple(a+b for a,b in zip(x,inc[j]))
def one(x):
    a,b,c,d=x[:4]
    if K(x)==0: return int(a+b>0)
    q=next(i for i in range(4,10) if x[i])
    return int((a+c>0 and b+d>0) if q in (4,5) else True if q==8 else a+c>0)
def comp(k,n):
    if n==1: yield (k,); return
    for j in range(k+1):
        for w in comp(k-j,n-1): yield (j,)+w
memo={}
def label(x):
    seen={}; trace=[]; z=x
    while K(z)>1 and z not in seen and z not in memo:
        seen[z]=len(trace); trace.append(z); z=step(z)
    if K(z)<=1: ans=one(z)
    elif z in memo: ans=memo[z]
    else:
        period=len(trace)-seen[z]
        if period not in (2,6): raise ValueError(period)
        ans=2 if period==6 else 0
    for x in trace: memo[x]=ans
    return ans
tables={}; caps={2:2,3:5}
def lookup(x):
    k=K(x)
    if k<=1: return one(x)
    c=caps[k]
    return tables[k][tuple(min(t,c) for t in x[:4])+x[4:]]
for k,c in caps.items():
    tables[k]={d+u:label(d+u) for u in comp(k,6)
               for d in product(range(c+1),repeat=4)}
    checks=0
    for u in comp(k,6):
        for d in product(range(c+2),repeat=4):
            x=d+u
            if lookup(x)!=lookup(step(x)): raise ValueError(x)
            checks+=1
    mass=[Q(0),Q(0),Q(0)]
    for x,a in tables[k].items():
        w=Q(1)
        for i,(p,t) in enumerate(zip(pr,x)):
            w*=Q(1,p**c) if i<4 and t==c else Q(p-1,p**(t+1))
        mass[a]+=w
    print(k,c,checks,mass)
```

The finite invariance verification, not an extrapolation from randomly sampled orbits, supplies the unbounded-coordinate proof. Connections: [peer's static applicability threshold chain budget](https://github.com/eliottcassidy2000/each-problem/commit/b04b508f93cfb96f9ac3bc030a9232d332d2e84e) loses future transitions; the basin label here is an explicitly preserved coarse observer. [Count-sliced reserve](https://github.com/eliottcassidy2000/each-problem/commit/3e2ecb29e64cdd1dea9ebe7a06f04bd3e428da46), [finite value gaps](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151), and [two-scale tripartite recovery](https://github.com/eliottcassidy2000/math/commit/34e8fb7c33fcc0403456a30ab82efd756626f0a1) remind us to keep layer sizes and the exact omitted mass. No ordinary Collatz counterexample, universal-computation claim, or general FRACTRAN halting result.
