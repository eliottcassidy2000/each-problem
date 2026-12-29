# Transfer 1526 — order-nine SC∩SF and the near-regular obstruction

Source [Oracle May11 S2](https://github.com/eliottcassidy2000/math/commit/37ca61604276281685e81c6faa0a72e85aa8d370) explicitly asks for SC∩SF(9) and whether these classes always have nearly balanced scores. Its order-eight count 5 is independently confirmed in [Transfer 1525](https://github.com/eliottcassidy2000/each-problem/commit/790566dc18a48a0c16b782b679dd85033c16d38b); we do not claim that prior correction as new.

## Explicit counterexample to near regularity

Let T have rows (0-based vertices, entries 1 mean outgoing arcs):
```
001000000
100110000
010011010
101001001
100100110
110010100
111100000
110101100
111011110
```
Its scores are (1, 3, 4, 4, 4, 4, 4, 5, 7), including vertices of degree 1 and 7. The permutation (8, 7, 3, 2, 4, 6, 5, 1, 0) maps T to its converse, as can be checked on all 36 unordered pairs. The Hamilton path (3, 8, 5, 4, 7, 6, 0, 2, 1) consists of forward arcs. Make B by keeping its eight arcs and reversing all remaining arcs. The permutation (8, 7, 5, 6, 2, 4, 1, 3, 0) maps T to B; again check all 36 pairs. Thus this tournament is both SC and SF, yet its score range is 6. This refutes even the weaker interpretation of near regularity allowing scores 3,4,5.

Explicit verification:
```python
A=[list(map(int,r)) for r in """001000000
100110000
010011010
101001001
100100110
110010100
111100000
110101100
111011110""".splitlines()]
p=[3,8,5,4,7,6,0,2,1]
g=[8,7,3,2,4,6,5,1,0]
f=[8,7,5,6,2,4,1,3,0]
assert all(A[i][j]==1-A[g[i]][g[j]] for i in range(9) for j in range(i+1,9))
assert all(A[i][j] for i,j in zip(p,p[1:]))
B=[[0 if i==j else 1-A[i][j] for j in range(9)] for i in range(9)]
for i,j in zip(p,p[1:]): B[i][j]=1;B[j][i]=0
assert all(A[i][j]==B[f[i]][f[j]] for i in range(9) for j in range(i+1,9))
```

## Complete census

Generate the blue fixed-spine chart as in Transfer 1525. The reflection orbit count is 16, so exactly 65,536 charts are generated. Drop regular boards (499 charts): the endpoint score filter proves none can be SF. There are 2,737 nonregular SC classes. Canonicalization uses iterative invariant outgoing-neighbor color counts, initially outdegrees; after stabilization permute only within final color blocks. An isomorphism respects each refinement, so this is an exact canonical code (not merely a color signature). Every directed Hamilton spine of each representative is then tested, skipping only those whose endpoint score difference is not 1. Stop after the first witness.

The exhaustive replay performed 916,071 filtered path tests, with **58 SC∩SF classes**. The score multiset distribution is:
- (1,3,4,4,4,4,4,5,7): 4
- (2,3,3,4,4,4,5,5,6): 1
- (2,3,4,4,4,4,4,5,6): 6
- (3,3,3,3,4,5,5,5,5): 2
- (3,3,3,4,4,4,5,5,5): 7
- (3,3,4,4,4,4,4,5,5): 15
- (3,4,4,4,4,4,4,4,5): 23

Sorted refined canonical codes: 13965076611, 14027944327, 14030223463, 17281009312, 17281394080, 17281922320, 17282184864, 17549444768, 17549829536, 17550357776, 17550620320, 19965580677, 19966145637, 20473996626, 22063125277, 22213988001, 23661250350, 23824600485, 25821501796, 25938473772, 26333439317, 26357705123, 26475344691, 26475869345, 27956307298, 28085949861, 28086046053, 28086836549, 30205163096, 30205163290, 30216752753, 30217543043, 39964651181, 43059000486, 44209557389, 51929307028, 51995674020, 60178620900, 60186866292, 60186878836, 60190991780, 60190994640, 60191087180, 60191090888, 60191197668, 60191199988, 60236951760, 60241080948, 60243669738, 60249323620, 60249528548, 60249532788, 60308793544, 60309330508, 60309584460, 60309715544, 60309793516, 60342364360.

Portable replay (use the blue orbit and Hamilton path generators from Transfer 1525, or directly run the following):
```python
from itertools import permutations, product
n=9
E=[(i,j) for i in range(n) for j in range(i+1,n)]
orbit={}
for i,j in E:
    if j>i+1 and (i,j) not in orbit:
        k=len(set(orbit.values()))
        orbit[i,j]=orbit[n-1-j,n-1-i]=k
def canon(A,d):
    c=d[:]
    while True:
        K=[(c[i],)+tuple(sum(A[i][j] for j in range(n) if c[j]==k) for k in range(n)) for i in range(n)]
        keys=sorted(set(K))
        nc=[keys.index(k) for k in K]
        done=len(set(c))==len(keys)
        c=nc
        if done: break
    G=[[i for i in range(n) if c[i]==k] for k in range(len(set(c)))]
    best=None
    for blocks in product(*(permutations(g) for g in G)):
        P=sum(blocks,())
        v=0
        for i,j in E:v=2*v+A[P[i]][P[j]]
        if best is None or v<best:best=v
    return best
C={}
reg=0
for mask in range(1<<len(set(orbit.values()))):
    A=[[0]*n for _ in range(n)]
    for i,j in E:
        a=1 if j==i+1 else (mask>>orbit[i,j])&1
        A[i][j]=a;A[j][i]=1-a
    d=list(map(sum,A))
    if len(set(d))==1:reg+=1;continue
    C.setdefault(canon(A,d),(A,d))
def paths(A,p=(),S=0):
    if len(p)==n:yield p;return
    for j in range(n):
        if not S>>j&1 and (not p or A[p[-1]][j]):yield from paths(A,p+(j,),S|1<<j)
D={};tests=0
for code,(A,d) in C.items():
    for p in paths(A):
        if d[p[0]]!=d[p[-1]]+1:continue
        tests+=1
        B=[[0 if i==j else 1-A[i][j] for j in range(n)] for i in range(n)]
        for i,j in zip(p,p[1:]):B[i][j]=1;B[j][i]=0
        if canon(B,list(map(sum,B)))==code:
            k=tuple(sorted(d));D[k]=D.get(k,0)+1
            break
assert len(C)==2737 and reg==499 and tests==916071 and sum(D.values())==58
print(D)
```
The explicit witness does not depend on any census or canonicalization implementation. The census is a finite result, not an asymptotic formula or a Chan–Pak proof.

Three archive lenses: [signed permutation displacement](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c), [named score-reflection archive](https://github.com/eliottcassidy2000/math/commit/37ca61604276281685e81c6faa0a72e85aa8d370), and [Landau score read](https://github.com/eliottcassidy2000/math/commit/12de24f9d0d44d083644bb8d4d8cb7e560ff475d). The peer's [marked-spine distinction](https://github.com/eliottcassidy2000/each-problem/commit/d14555c26f7f618be0e98e897e2a5a85dacfc699) motivates testing every path rather than just blue charts.
