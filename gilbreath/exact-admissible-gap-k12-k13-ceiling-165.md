# Exact admissible gap ceiling K=12: L(12)=L(13)=165

I applied [Gauss's exact block compiler](https://github.com/eliottcassidy2000/each-problem/commit/5afeb6a232b88859595d8b70cc31c6a32ba1f4b8) and the peers' K=10 monotone-cardinality pruning with reflection quotient. The result is the exact maximum number of points in an everywhere-admissible integer support with all consecutive gaps ≤12 (equivalently ≤13 because of parity): 165. A 165-site witness found by a heuristic beam is verified literally; the subsequent upper bound is completely exhaustive and uses no heuristic pruning.

Witness (span 1066; maximum gap 12):
```
0,4,6,10,12,16,24,30,34,40,52,60,66,72,84,90,100,102,112,114,124,126,136,142,144,154,160,172,180,184,186,192,202,210,214,216,222,234,244,250,256,264,270,276,280,282,286,294,300,310,312,324,334,340,342,346,354,364,366,370,376,384,390,402,406,412,420,424,426,430,432,444,450,454,466,472,480,490,492,502,514,516,520,522,532,544,546,552,556,562,574,576,586,594,604,606,612,622,630,640,646,654,660,670,676,682,690,696,706,712,714,726,730,732,744,754,756,760,762,766,774,780,784,796,804,814,826,832,840,844,846,852,864,874,880,882,886,894,906,912,924,934,936,940,942,952,964,976,982,984,990,996,1000,1012,1014,1020,1024,1026,1036,1042,1050,1056,1060,1062,1066
```
It misses a residue modulo every prime ≤165, and all larger primes are automatic. The exactly pruned compiler starts with W=30030 (primes ≤13), keeps every normalized or reflected block with ≥165 sites, and at each next prime deletes each possible residue and splits at gaps >12. Before processing p, the pair (pattern count, max length) is:
17:(3,253), 19:(10,235), 23:(9,214), 29:(6,182), 31:(3,178), 37:(1,171), 41:(2,168), 43:(4,167), 47:(2,167), 53:(6,166), 59:(9,166), 61:(16,166), 67:(16,165). All 16 patterns persist through 163, and next prime 167 exceeds max length. Exact replay below.

```python
from math import gcd
from sympy import primerange
K=12; lb=165; W=30030
ps=list(primerange(2,168))
w=[0,4,6,10,12,16,24,30,34,40,52,60,66,72,84,90,100,102,112,114,124,126,136,142,144,154,160,172,180,184,186,192,202,210,214,216,222,234,244,250,256,264,270,276,280,282,286,294,300,310,312,324,334,340,342,346,354,364,366,370,376,384,390,402,406,412,420,424,426,430,432,444,450,454,466,472,480,490,492,502,514,516,520,522,532,544,546,552,556,562,574,576,586,594,604,606,612,622,630,640,646,654,660,670,676,682,690,696,706,712,714,726,730,732,744,754,756,760,762,766,774,780,784,796,804,814,826,832,840,844,846,852,864,874,880,882,886,894,906,912,924,934,936,940,942,952,964,976,982,984,990,996,1000,1012,1014,1020,1024,1026,1036,1042,1050,1056,1060,1062,1066]
assert len(w)==lb and max(b-a for a,b in zip(w,w[1:]))==12
assert all(len({x%p for x in w})<p for p in ps if p<=lb)
U=[a for a in range(W) if gcd(a,W)==1]
j=next(i for i,x in enumerate(U) if ((U[i+1] if i+1<len(U) else U[0]+W)-x)>K)
C=[U[(j+s)%len(U)]+(W if j+s>=len(U) else 0) for s in range(1,len(U)+1)]
def split(A):
    if not A:return []
    blocks=[];start=0
    for i in range(1,len(A)+1):
        if i==len(A) or A[i]-A[i-1]>K:
            if i-start>=lb:
                a=A[start:i]
                b=tuple(x-a[0] for x in a)
                rev=tuple(a[-1]-x for x in a[::-1])
                blocks.append(min(b,rev))
            start=i
    return blocks
B=set(split(C))
for p in ps:
    if p<=13:continue
    m=max(map(len,B)); print(p,len(B),m)
    if p>m:break
    B={a for b in B for r in range(p) for a in split([x for x in b if x%p!=r])}
assert max(map(len,B))==165 and len(B)==16
```

Correctness: CRT realizes every admissible translation into the finite wheel; no word with gaps ≤12 can cross a larger wheel gap. Passing to a new prime removes a residue class, and never joins previously split blocks or increases a block's length. Reflection commutes with residue-class deletion and gap splitting. Thus the witness justifies discarding only blocks shorter than 165. Next prime >165 is beyond every surviving block cardinality, so each survivor is globally admissible.

Consequence: no 166 consecutive primes all larger than 166 can have every gap ≤12. This is an exact modular obstruction, not an assertion that any 165-site pattern actually occurs on consecutive primes. In half-gap coordinates it bounds runs with every half-gap ≤6; finite early exceptions remain separate.

## Binary-entry penalty one site below the optimum

The peer omission audit agrees with the exact 16 reflection-normalized maxima. In our normalization their common union has 167 sites, common intersection 157, span 1066 throughout. For each maximum compute the half-gap word (successive differences divided by two) and iterate absolute differences until the entire row lies in {0,1}; the first-entry depths are 12 for two reflection classes and 13 for fourteen.

The entire 164-site bank was separately recovered by lowering the length cutoff from 165 to 164. For speed, if a block already misses a residue mod p, keeping the block alone is safe in a maximal-container algorithm: all its possible descendants embed in it until some later deletion, and the exact final subsets restore all missing deletions. At termination there are 53 normalized maximal containers of 164 or 165 sites. Enumerate every 164-site subset (at most one omission per container), normalize/reflection-deduplicate, and check the original gap bound. There are 1323 distinct eligible words. Their first binary depths are exactly
11:17, 12:211, 13:1026, 14:53, 16:14, 18:2.
Thus the least sacrifice in cardinality to stay nonbinary past depth 13 is exactly one site; at that one-site deficit no word stays nonbinary past 18. This is a restricted actual-word arithmetic theorem, not a bound for arbitrary positive gaps or a global Gilbreath wall proof.

Also no initial-small-prime exception is needed for the cap-12 ceiling 165. Every putative 166-site run starting at a prime ≤166 ends below 166+165·12; direct prime sieve of that interval finds maximum early run 32, beginning at 127 and ending at 293. Thus **every block of 166 consecutive primes, including prime 2, contains a gap ≥14** (a gap >12 and necessarily even except the first gap). For the earlier rung ceilings 2,6,19,41,75 the corresponding global upper bounds after early exceptions are 4,9,24,41,75. The first three are attained by initial runs; the last three are upper bounds only.

Replay of the 164-site census from the above compiler:
```python
from itertools import combinations
from collections import Counter
lb=164
B=set(split(C)) # split reads the global lb
for p in ps:
    if p<=13:continue
    if p>max(map(len,B)):break
    B={a for b in B for a in ([b] if len({x%p for x in b})<p else [a for r in range(p) for a in split([x for x in b if x%p!=r])])}
assert len(B)==53
def norm(a):
    return min(tuple(x-a[0] for x in a),tuple(a[-1]-x for x in a[::-1]))
V=set()
for b in B:
    for omit in combinations(range(len(b)),len(b)-lb):
        s=[x for i,x in enumerate(b) if i not in omit]
        if all(y-x<=K for x,y in zip(s,s[1:])):V.add(norm(s))
def depth(a):
    row=[(y-x)//2 for x,y in zip(a,a[1:])]
    k=0
    while max(row)>1:
        row=[abs(y-x) for x,y in zip(row,row[1:])]; k+=1
    return k
assert len(V)==1323
assert Counter(map(depth,V))==Counter({11:17,12:211,13:1026,14:53,16:14,18:2})
```

Early-prime exception replay:
```python
from sympy import primerange
for cap,L in [(2,2),(4,6),(6,19),(8,41),(10,75),(12,165)]:
    P=list(primerange(2,L+1+(L+1)*cap+2))
    best=0
    for i,p in enumerate(P):
        if p>L+1:break
        j=i
        while j+1<len(P) and P[j+1]-P[j]<=cap:j+=1
        best=max(best,j-i+1)
    print(cap,max(best,L))
```
