# Transfer 1033 — sharp first failure of independence-polynomial reconstruction of the odd-cycle conflict graph

Source: [KPS S19h](https://github.com/eliottcassidy2000/math/commit/c80da56a61adf08a354e361b5f87daef89559c62), asks whether equality of full literal OCF implies isomorphism of the conflict graphs. The answer is no at sharp order seven, even on strong tournaments.

Use the literal conflict graph Omega(T) whose vertices are distinct directed simple odd cycles, counted up to cyclic rotation (different directed cycles on one support remain different vertices), adjacent when their supports intersect. Its independence polynomial is weighted packing by cycle count.

## Sharp lower order
For n<=5 no two odd cycles can be disjoint, so Omega is a complete graph and P=1+A z determines its order A. At n=6 a disjoint pair can only consist of two triangles with complementary supports. A triangle support carries at most one directed triangle. Therefore in the complement of Omega every vertex has degree at most one, i.e. it is a matching plus isolated vertices. The polynomial P=1+A z+B z² determines the number of complement vertices A and edges B, so determines Omega up to isomorphism. This is an all-board proof through six, including disconnected tournaments.

## Strong seven-site witnesses
Lexicographic unordered-pair mask convention: bit1 means forward i→j for i<j. Take masks 1497169 and 565651. Equivalently outneighbor masks respectively
[34,4,89,83,35,78,19] and [38,24,34,21,69,26,47].
Both are strong, checked by forward and reverse reachability from vertex zero.
Both have A=38 odd directed cycles and B=8 disjoint pairs. Three disjoint cycles cannot fit at order seven, so both have full polynomial P=1+38z+8z². Independent Hamilton-path subset DP produces H=109 in both, as does P(2).
But their complement conflict-degree histograms are:
- first: 30 zeros, eight degree-two vertices;
- second: 28 zeros, four degree-one and six degree-two vertices.
Thus the graphs are not isomorphic. Their actual cycle-length histograms (c3,c5,c7) are (10,18,10) and (11,19,8), another lost mark. The first difference is therefore not even beyond the entire polynomial: equal all fugacity evaluations hide a different named conflict object.

Exact replay:
```python
from itertools import combinations
from collections import Counter
for out,want in [([34,4,89,83,35,78,19],{0:30,2:8}),([38,24,34,21,69,26,47],{0:28,1:4,2:6})]:
    n=7; cycles=[]
    def visit(r,u,U,l):
        if l>=3 and l%2 and (out[u]>>r)&1:cycles.append(U)
        for v in range(r+1,n):
            if not (U>>v)&1 and (out[u]>>v)&1:visit(r,v,U|1<<v,l+1)
    for r in range(n):visit(r,r,1<<r,1)
    deg=[0]*len(cycles)
    for i,j in combinations(range(len(cycles)),2):
        if not cycles[i]&cycles[j]:deg[i]+=1;deg[j]+=1
    assert len(cycles)==38 and sum(deg)==16 and Counter(deg)==want
    dp=[[0]*n for _ in range(1<<n)]
    for i in range(n):dp[1<<i][i]=1
    for U in range(1,1<<n):
        for u in range(n):
            for v in range(n):
                if dp[U][u] and not (U>>v)&1 and (out[u]>>v)&1:dp[U|1<<v][v]+=dp[U][u]
    assert sum(dp[-1])==109
```
Adjoining singleton SCCs preserves both conflict graphs, so distinct equal-polynomial graphs exist at every n>=7 (strongness only asserted at the witnessed order). This answers the exact conflict-graph reconstruction conjecture, not the Hamilton count spectrum conjecture or the empirical "dimension" comparisons. Correlation of evaluations is a linear statistical criterion, not injectivity; zero Pearson correlation is not independence.

Three archive lenses:
- https://github.com/eliottcassidy2000/math/commit/f04c992ef8fac99c48706fd4b7c5c2ae3a6e2541 — kind-pasteur-2026-03-14-S104: session close — 1/3 theorem proved at n=3,4, level-2 formula derived
- https://github.com/eliottcassidy2000/math/commit/d3bd7f7496a5d3392aa85676efea3d27f2771f6e — oracle-2026-05-09-S2: pair automaton F/C states, Fibonacci matrix squared, self-similar Zeckendorf
- https://github.com/eliottcassidy2000/math/commit/59170d06a1dab63fcb0f8d024ca4b520f6956f4b — opus-2026-03-14-S78: session close — complementary sieve, 13 hypotheses, 5 scripts
- The [literal profile audit](https://github.com/eliottcassidy2000/each-problem/commit/a8ca519d6102db4ca5830565316830c31fdb805f) is a different direction of information loss. Here even the entire packing polynomial itself does not determine conflict-graph degree statistics.
