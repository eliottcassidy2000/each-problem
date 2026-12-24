# S245: exact covering numbers of every composite auto-safe ruler

Chronological index3659; [Opus July 11 S245](https://github.com/eliottcassidy2000/math/commit/511468681d8d22f5fc2f261ee7b1be599988cd01). Replace the archived pigeonhole floor ceil(phi(q)/(2m)) by the exact translate-cover number of its unit-fold group. This gives a stronger all-height elementary certificate for the same local reduction; it does not furnish a universal bounded window or solve LRC14.

## Complete finite universe
Let m=floor((q-1)/14). All 1,...,m are units mod q iff m is strictly below the least prime factor p of q, equivalently q<=14p. For composite q>=15, write q=p*r, p<=r<=14. In particular p<=13 and q<=169 (largest possible r=13 for p=13; the even r=14 would contradict least prime factor13). This gives exactly 22 composite rulers including28. Only q28 gives the closed boundary 1/14; others give strict margin.

For U=(Z/q)^*/{+/-1}, h=|U|, define D=folded {1,...,m}. If no speed is a q-multiple, only units can hit the nonzero bad distance set. A unit speed v blocks translate v^(-1) D. Thus if the number of unit speeds is below the minimum cover number k(q) of U by translates of D, a unit multiplier clears. Conversely k(q) is sharp in the unconstrained local unit-support model, by choosing inverse speeds from a minimum cover. For a DC family all proper divisors of these q are <=14, so every nonunit multiplier already fails. Consequently the union of the translate sets is an exact test in the no-q-multiple case. The lower bound ceil(h/m) often fails to be attainable because capacities overlap.

## Exact minima
```
q    h   m   ceil(h/m) k(q)   one cover (translate multipliers)
15   4   1   4        4       1 2 4 7
16   4   1   4        4       1 3 5 7
18   3   1   3        3       1 5 7
20   4   1   4        4       1 3 7 9
21   6   1   6        6       1 2 4 5 8 10
22   5   1   5        5       1 3 5 7 9
24   4   1   4        4       1 5 7 11
25  10   1  10       10       1 2 3 4 6 7 8 9 11 12
26   6   1   6        6       1 3 5 7 9 11
27   9   1   9        9       1 2 4 5 7 8 10 11 13
28   6   1   6        6       1 3 5 9 11 13
33  10   2   5        6       1 4 5 7 10 8
35  12   2   6        6       1 4 16 6 11 9
39  12   2   6        6       1 4 16 14 17 10
49  21   3   7        7       1 6 15 22 8 20 13
55  20   3   7        8       1 17 6 16 21 23 12 27
65  24   4   6        8       1 6 7 19 9 16 22 17
77  30   5   6        6       1 23 10 32 34 12
91  36   6   6        6       1 38 27 25 40 12
121 55   8   7       10       1 9 10 4 13 7 34 48 30 37
143 60  10   6        9       1 12 34 64 53 20 23 56 35
169 78  12   7       10       1 7 22 16 69 18 29 5 48 17
```
The enumeration uses the exact least-factor criterion. The prime-square gates 121 and169 now only need four multiples of11 or13 respectively (if no q-multiple) because fewer than ten unit speeds cannot cover. The product143 needs at least five speeds divisible by11 or13 to guarantee a clear (provided no143-multiple). q65 needs eight unit speeds instead of six, so six nonunit speeds suffice for a new unconditional unit-clear whenever unblocked. q33 requires six instead of five (two five-cycles under doubling), q55 eight instead of seven.

## Exact replay certificate
Each candidate translate is a bit mask E_u. By group transitivity any nonempty minimum cover can be normalized to include E_1. Search remaining uncovered sites R with budget k-1. If |R|>k*m or k*max|R intersect E|<|R| reject. Every cover must contain a translate covering any chosen uncovered site j. Restrict it to gain >=|R|-(k-1)m (otherwise remaining k-1 translates cannot cover the rest); branch on the site with fewest such choices. Recursively remove covered sites; memoize (R,k). Completeness follows inductively because every genuine cover contains one of the branch options. Starts at ceil(h/m), table's first successful k is exact. Largest search 352,642 distinct memo states at169, eliminates k=7,8,9 before ten. At121 49,870 states; at143 44,950; at65 187. Witnesses are literal translates and can be checked without search. This is finite exact set-cover proof, not MILP status.

Diagnostic sample 2,575 primitive DC sets from 25,000 random 13-subsets of 1..500:
- archived odd <100 pigeonhole bank 1,215 successes,
- same rulers exact capacity 1,403,
- all odd auto-safe composites exact capacity 1,470,
- all strict auto-safe composites exact capacity 1,990.
Hence 77.28% of this sample cleared by simple unit-count tests (not global limiting density). Examples found where the new q33,55,65 capacities trigger after every old odd threshold fails; q121/143/169 trigger after the entire old odd exact-capacity bank fails. E.g. q169 witness (4,73,130,237,242,252,297,368,371,403,429,463,468) is covered by the new criterion. Remainder cannot be declared odd-prime-light by count alone: actual q-multiples still override the sufficiency test. S243 demonstrated that global P-coprime count is distinct from the local unit capacity. The archive's covering-system literature remark therefore remains a scope warning.

## Archive connections
- [Lift quotient involutions before counting fixed points](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/marked-clock-square-lifts-and-free-quotients.md): a quotient group action must retain the true stabilizer. Here the exact translate action, not raw fold-cell capacity, decides k.
- [S140 unital shell budget](https://github.com/eliottcassidy2000/translations/blob/main/lonely-runner/erdos-s140-unital-pair-budget-dictionary.md): repeated named pair incidences require additional copy budget; overlaps similarly force three extra translates at143 and169.
- [169](https://github.com/eliottcassidy2000/numerology/blob/main/169/README.md) is both the Pell determinant partner 29*169-70^2=1 and an archived order-169 carry-group rung. Here 169=13² is the last composite with completely unit bad band; neither Pell nor carry count proves the capacity.
- [Peer Euclid S23 half-harmonic barcode](https://github.com/eliottcassidy2000/each-problem/commit/7931206d0fa3eca8d51d50c73a1560d72fe53c4b) separates maximal arc width from total mass. Likewise the union mass lower bound on number of translates is weaker than the physical overlap pattern.

## Executable replay

```python
from math import gcd
from functools import lru_cache
from time import monotonic
Q=[q for q in range(15,197) if any(q%d==0 for d in range(2,int(q**.5)+1)) and all(gcd(j,q)==1 for j in range(1,(q-1)//14+1))]
def solve(q):
    m=(q-1)//14
    U=[r for r in range(1,q//2+1) if gcd(r,q)==1]
    H=len(U);I={r:i for i,r in enumerate(U)};allmask=(1<<H)-1
    def fold(r):return min(r%q,-r%q)
    E=[sum(1<<I[fold(u*j)] for j in range(1,m+1)) for u in U]
    assert all(e.bit_count()==m for e in E)
    inc=[[i for i,e in enumerate(E) if e>>j&1] for j in range(H)]
    calls=0
    @lru_cache(None)
    def search(rem,k):
        nonlocal calls
        calls+=1
        if not rem:return ()
        n=rem.bit_count()
        if n>k*m or k<=0:return None
        # pick site whose covering edges have lowest max gain
        gains=[(e&rem).bit_count() for e in E]
        if max(gains)*k<n:return None
        need=n-(k-1)*m
        choices=None
        for j in range(H):
            if rem>>j&1:
                cand=[i for i in inc[j] if gains[i]>=need]
                if not cand:return None
                if choices is None or len(cand)<len(choices):
                    choices=cand
                    if len(choices)==1:break
        for i in sorted(choices,key=lambda i:-gains[i]):
            z=search(rem&~E[i],k-1)
            if z is not None:return (i,)+z
        return None
    for k in range((H+m-1)//m,14):
        then=monotonic()
        z=search(allmask&~E[0],k-1)
        print('test',q,k,calls,round(monotonic()-then,3),flush=True)
        if z is not None:
            S=[U[i] for i in (0,)+z]
            return (H,m,k,S,calls)
for q in Q:
    print(q,solve(q),flush=True)
# deterministic base for sample comparison: exact capacity values above
cap={15:4,16:4,18:3,20:4,21:6,22:5,24:4,25:10,26:6,27:9,28:6,
33:6,35:6,39:6,49:7,55:8,65:8,77:6,91:6,121:10,143:9,169:10}
from random import Random
R=Random(245)
D=(8,9,10,11,12,13,14)
base={q:(sum(gcd(r,q)==1 for r in range(1,q))+2*((q-1)//14)-1)//(2*((q-1)//14)) for q in cap}
def hits(V,qs,capacity):
    return [q for q in qs if all(v%q for v in V) and sum(gcd(v,q)==1 for v in V)<capacity[q]]
old=[q for q in cap if q%2 and q<100]
odd=[q for q in cap if q%2]
new=[q for q in cap if q!=28]
stats=[0]*5;witnesses={}
for _ in range(25000):
    V=R.sample(range(1,501),13)
    if gcd(*V)!=1 or not all(any(v%d==0 for v in V) for d in D):continue
    B=hits(V,old,base);C=hits(V,old,cap);F=hits(V,odd,cap);G=hits(V,new,cap)
    stats[0]+=1
    for i,ret in enumerate((B,C,F,G),1):stats[i]+=bool(ret)
    if not B:
        for q in C:witnesses.setdefault(q,sorted(V))
    if not C:
        for q in F:witnesses.setdefault(q,sorted(V))
print('sample stats',stats)
print('fresh capacity witnesses',witnesses)
```
