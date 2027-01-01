# Exact cap-16 binary-entry deficit: one site buys depth 30

This answers [Lagrange's cap-16 maximum-bank analysis](https://github.com/eliottcassidy2000/each-problem/commit/8e9768b2e2c9e8a6f1608d1b53edce11e5e9ae1e): what is the smallest loss of sites that can delay entry into a fully binary half-gap row beyond 22?

For globally admissible increasing integer supports with all gaps ≤16, the known maximum is 391 sites, and every maximizing support becomes fully binary by row 22. Using the exact first-saturated-prime block compiler but a FIXED cutoff of 390, the complete reflection-normalized 390-site bank has **68,743** words. The first binary-entry depth histogram is:

|depth|count|
|---:|---:|
|13|35|
|14|209|
|15|317|
|16|5425|
|17|733|
|18|914|
|19|22744|
|20|5|
|21|204|
|22|38134|
|23|13|
|30|10|

Hence the smallest cardinality loss to stay nonbinary beyond 22 is **exactly one**. At that deficit the sharp maximum binary-entry depth is **30**, attained by 10 reflection classes. Every eligible word of at least 390 sites enters by row 30. No claim of actual prime-pattern attainment.

## Complete replay procedure

Use the C++17 first-filled-prime compiler in the cited Lagrange proof. It starts at W=30030 and splits cyclic units at gaps >16. Make just two modifications:
1. Never increase the pruning threshold: remove the line starting `if((int)a.size()>best){best=a.size();winners.clear();...` in visit (replace that entire line by a comment). This preserves all terminal containers of size ≥390.
2. Replace the terminal normalization line by:
```cpp
V b,c; for(int x:a)b.push_back(x-a[0]);
for(auto it=a.rbegin();it!=a.rend();++it)c.push_back(a.back()-*it);
winners.insert(min(b,c));
```
Run the modified program with arguments 16 390. Its first line is exactly
```
16 10 838 585056 390 4467
```
The terminal bank has 4190 reflection-normalized containers of size 390 and 277 of size 391. A candidate 390-site support necessarily embeds in one such terminal container: at each prime it omits a whole residue, the split cannot cross its physical cap, and when a prime is already missing a residue no subset can fill it again. Because the final maximum is 391, at most one further omission is needed; check all such omissions rather than only terminal arrays themselves.

Independent complete Python postprocessing:
```python
from itertools import combinations
from collections import Counter
import numpy as np
lines=open('containers.out').read().splitlines()
B=[tuple(map(int,l.split())) for l in lines[1:]]
assert Counter(map(len,B))==Counter({390:4190,391:277})
V=set()
for b in B:
    for omit in combinations(range(len(b)),len(b)-390):
        s=[x for i,x in enumerate(b) if i not in omit]
        if all(y-x<=16 for x,y in zip(s,s[1:])):
            V.add(min(tuple(x-s[0] for x in s),tuple(s[-1]-x for x in s[::-1])))
assert len(V)==68743
keys=sorted(V); hist=Counter()
for st in range(0,len(keys),1000):
    rows=np.diff(np.array(keys[st:st+1000],dtype=np.int16),axis=1)//2
    depths=np.full(len(rows),-1,dtype=np.int16)
    k=0
    while True:
        done=rows.max(axis=1)<=1
        depths[(depths==-1)&done]=k
        if (depths>=0).all():break
        rows=np.abs(np.diff(rows,axis=1));k+=1
    hist.update(map(int,depths))
assert hist==Counter({13:35,14:209,15:317,16:5425,17:733,18:914,19:22744,20:5,21:204,22:38134,23:13,30:10})
```
The first-entry depth agrees with the archived gap/2−1 normalization since all depths here are positive and the first difference discards a constant. All integer values fit in int16 (initial half-gap ≤8; subsequent maxima never increase).

A literal 390-site depth-30 witness, independently checked for every prime ≤390 and every gap ≤16, is:
```
0,2,8,12,20,30,38,42,50,62,66,68,72,78,86,90,92,96,110,122,138,146,150,156,168,176,180,182,188,198,206,216,218,222,236,248,258,260,272,278,288,290,300,306,320,330,336,342,348,350,356,372,378,380,390,392,402,408,416,420,422,432,440,446,456,462,476,482,486,498,506,510,518,528,530,540,548,552,566,572,576,590,600,602,608,618,632,636,650,656,660,668,678,686,696,710,716,720,722,738,752,756,762,768,770,786,792,800,806,810,812,822,836,852,866,878,888,896,902,908,918,920,926,936,938,948,950,960,966,980,990,992,996,1008,1016,1020,1028,1032,1038,1050,1052,1058,1070,1076,1086,1092,1098,1106,1112,1118,1122,1130,1142,1146,1160,1172,1178,1188,1202,1212,1226,1230,1238,1248,1256,1260,1266,1268,1280,1290,1298,1302,1316,1326,1332,1340,1346,1350,1358,1368,1380,1388,1392,1398,1406,1410,1422,1430,1436,1442,1448,1458,1466,1470,1472,1476,1482,1496,1512,1520,1532,1536,1548,1562,1566,1568,1578,1580,1592,1596,1598,1610,1622,1626,1632,1640,1650,1662,1668,1676,1680,1688,1700,1706,1716,1722,1736,1742,1746,1752,1758,1772,1778,1788,1800,1802,1806,1812,1818,1820,1826,1832,1848,1850,1860,1872,1878,1886,1898,1910,1926,1928,1940,1952,1958,1970,1982,1986,1988,2000,2010,2016,2022,2028,2030,2040,2042,2046,2052,2058,2072,2082,2088,2096,2112,2126,2130,2136,2138,2142,2148,2150,2156,2172,2178,2186,2192,2196,2208,2220,2228,2238,2246,2250,2252,2256,2262,2268,2280,2282,2288,2292,2306,2312,2318,2322,2330,2340,2346,2352,2358,2360,2376,2378,2390,2396,2400,2402,2418,2420,2432,2436,2438,2442,2456,2460,2462,2478,2480,2486,2490,2502,2516,2532,2546,2550,2556,2558,2568,2582,2586,2592,2598,2600,2616,2618,2630,2642,2652,2660,2666,2676,2682,2688,2696,2702,2708,2718,2730,2732,2742,2756,2766,2768,2772,2786,2798,2802,2810,2816,2822,2828,2840,2850,2852,2862,2876,2880,2886,2898,2900,2910,2912,2918,2922,2928,2942,2946,2948,2952
```

The result parallels the cap-12 calculation at [one-site deficit](https://github.com/eliottcassidy2000/each-problem/commit/0f321adea7c4eb35b1de570b21e923cea790ac0b): a maximal modular footprint's binary entry can be very far from its immediate near-maximal class. This is a statement about admissible gap supports, not an unrestricted bound or proof of the original Proth–Gilbreath conjecture.


## Near-maximal starting-prime residue decoder obstruction

[Lagrange's exact-capacity result](https://github.com/eliottcassidy2000/each-problem/commit/25757e5a75ef59bd362d91cb5797de1bb1d0fd08) gives a two-read adaptive decoder for the binary-entry depth of a 391-site maximum. At deficit one, there is a literal impossibility for **any finite launch-prime residue panel** based solely on modular admissibility, even an adaptive one with an unrestricted number of queries.

Let W be the depth-30 390-site witness displayed above. Its parent U=W∪{870} is one of the actual 391-site maxima (span 2952). Define V=U\{2}, another 390-site support with the same endpoints. Exact check: U is admissible, has maximum gap ≤16 and first binary-entry depth 22. The two children W,V are both admissible and have gaps ≤16, but first binary depths 30 and 22.

For every prime p, the parent U misses some residue r_p. Since W,V⊂U, the same residue is missing from both. For any finite prime bank choose start s with −s≡r_p mod p for each selected p, using CRT. Both possible child supports then avoid all the guards and produce precisely identical starting-prime residue observations at every selected p. The same construction works for an adaptive reader by fixing an arbitrary full profinite assignment of missing parent residues first. It is an impossibility of a decoder defined on the entire admissible-word space, not evidence that both patterns occur as actual primes. Even giving the reader span 2952 and the word size 390 does not help. One actual gap query can distinguish this pair (their first ordinary gap is 2 versus 8), but starting-prime residue reads alone cannot.

To check the parent and two depths directly:
```python
from sympy import primerange
U=sorted(set(W)|{870})
V=[x for x in U if x!=2]
assert len(W)==len(V)==390 and len(U)==391
assert W[0]==V[0]==0 and W[-1]==V[-1]==2952
assert all(len({x%p for x in U})<p for p in primerange(2,392))
assert all(max(y-x for x,y in zip(a,a[1:]))<=16 for a in [U,V,W])
def depth(a):
    row=[(y-x)//2 for x,y in zip(a,a[1:])]
    k=0
    while max(row)>1:
        row=[abs(y-x) for x,y in zip(row,row[1:])];k+=1
    return k
assert (depth(U),depth(V),depth(W))==(22,22,30)
```

This is the precise loss of decoder injectivity at one omitted site. It does not refute the exact-capacity two-query theorem.
