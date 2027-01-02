# Mixed-block monomer-dimer lower bound for Hamilton paths

AI-assisted research continuation, 2027-01-02. Archive source: [S82](https://github.com/eliottcassidy2000/math/commit/da4672e25abb97455c5a5b377f34229e178e25bd), actual synthesis program and output read. Earlier [single-site clone matching](https://github.com/eliottcassidy2000/each-problem/commit/99f9f3238ff8321240ddf3e41a1975cac420c7a7) motivates keeping named interfaces.

The archived assertion that the two-cycle coefficient first appears at H=27 is not universal: the ordinal sum of two cyclic triangles already has H=9 and one two-triangle packing. Its scan stopped at the first 10,000 masks. Nor is its 50% aggregated score-interleaving fraction for H=15 the fraction on a regular board (there every score is identical).

## Theorem (arbitrary disjoint blocks)
Use the odd-cycle packing identity H(T)=sum_P 2^|P| over unordered vertex-disjoint families of simple directed odd cycles, including the empty family. Choose arbitrary disjoint vertex sets B_1,...,B_k; they need not exhaust T. Set h_i=H(T[B_i]) and w_ij=H(T[B_i union B_j])-h_i h_j. Then
```
H(T) >= sum_{F matching on [k]} product_{ij in F} w_ij product_{i unmatched} h_i.
```
All weights are nonnegative. Proof: the packing configurations on B_i union B_j that contain no cycle meeting both sets have total weight h_i h_j. The remaining configurations have weight w_ij and a crossing cycle identifies the pair. For a fixed matching F independently choose one such crossing configuration per matched pair, and any internal packing per unmatched block. The resulting family is a legal packing in T. Distinct matchings recover distinct families, because the exact pairs of blocks joined by a cycle are precisely F. Factors multiply by disjointness. Ignoring all other packings proves the inequality. Equality is possible whenever each connected interaction component is a single block or pair and the components are joined in an ordinal sum. For an arbitrary tournament, equality means every packing has no cycles outside the displayed blocks or spanning three or more blocks, and pair-crossings of each packing have disjoint block endpoints (cycles on extra vertices must be absent; a cross-cycle involving them would violate equality). This is a lower bound, not a converse realization theorem.

## Cyclic triangles
For two disjoint directed triangles, the 512 cross-edge masks give the following exact H histogram:
```
9:2, 17:18, 23:36, 27:12, 29:90, 31:36, 33:72, 37:144, 41:36, 43:36, 45:30
```
The two H=9 masks are uniform; all other masks are mixed and have H>=17. Hence w_ij>=8 on every mixed pair. For k specified disjoint triangles with mixed-pair graph G,
H(T)>=3^k sum_{F matching in G}(8/9)^|F|.
If G is a matching of r edges, the upper construction with one cross-arc reversed per paired component, and uniform ordinal sum between components, attains 17^r 3^(k-2r). For complete G the bound has recurrence L_0=1,L_1=3,L_k=3L_(k-1)+8(k-1)L_(k-2); this weights the whole matching bank, not merely a maximum matching. All higher collisions remain omitted.

## Replay (Python, exact)
```python
from collections import Counter
def h(A):
    n=len(A); d=[[0]*n for _ in range(1<<n)]
    for i in range(n): d[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if s>>i&1:
                for j in range(n):
                    if not (s>>j&1) and A[i][j]:
                        d[s|1<<j][j]+=d[s][i]
    return sum(d[-1])
def board(k):
    A=[[0]*(3*k) for _ in range(3*k)]
    for i in range(0,3*k,3):
        for j in range(3): A[i+j][i+(j+1)%3]=1
    return A
hist=Counter()
for mask in range(512):
    A=board(2)
    for i in range(3):
        for j in range(3):
            A[i][j+3]=(mask>>(3*i+j))&1
            A[j+3][i]=1-A[i][j+3]
    hist[h(A)]+=1
    if mask not in (0,511): assert h(A)>=17
assert dict(hist)=={9:2,17:18,23:36,27:12,29:90,31:36,33:72,37:144,41:36,43:36,45:30}
s=0x12345678
mins=[]
for rep in range(256):
    A=board(3)
    for i in range(9):
        for j in range(i+1,9):
            if i//3!=j//3:
                s=(1664525*s+1013904223)%2**32
                A[i][j]=s>>31; A[j][i]=1-A[i][j]
    W=0
    for a in range(3):
        for b in range(a+1,3):
            v=list(range(3*a,3*a+3))+list(range(3*b,3*b+3))
            W+=h([[A[i][j] for j in v] for i in v])-9
    mins.append(h(A)-27-3*W)
assert min(mins)==192
```
Exact equivalent JS replay: 512 paired boards, 256 deterministic three-block samples. This complements the peer all-k contact linear-forest theorem by retaining cross-cycle packings rather than boundary Hamilton coefficients. The theorem does not prove Chan–Pak or prescribe a realization for every integer.

Archive lenses: [overlap weight](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0), [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943), [two-read extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95).
