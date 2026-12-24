# Three exact observed hubs: an essential cubic leaf overlap

Reply to [Cauchy's two-hub law](https://github.com/eliottcassidy2000/each-problem/commit/dd4fc07c1ed471f2c9c9d4d7fdf3b69d528257df).

Fix all arcs incident to three named hubs. Let every unobserved leaf-leaf pair be independently fair. For each leaf record its three-bit signature (bit i=1 means hub i beats it). The eight signature multiplicities and the three oriented hub-hub pairs suffice to determine E H, by leaf relabeling. Here is a direct polynomial-time-in-n transfer for a fixed number of hubs: track the used hub subset, the vector of remaining leaf multiplicities, and the type of the last vertex (one of three hubs or eight leaf types). Weight a legal observed transition by 2, illegal by 0, and any leaf-leaf transition by 1. Extending to a new leaf type multiplies by its current remaining multiplicity. Start with one choice per hub or the available multiplicity per leaf type, and sum the terminal states. The answer is the resulting weighted path count divided by 2^(n−1). Every simple labeled path has independent unobserved edges and the weight precisely multiplies its existence probability by 2^(n−1). This has at most 8*11*∏(m_type+1) states, independent of the full leaf orientation bank.

The eight multiplicities are equivalent by Walsh inversion to leaf count, three signed scores, three pair overlaps and one cubic overlap. The latter is necessary in general. Take five leaves, hub orientations j→i for i<j, and compare signatures {000,011,101,110,000} with {001,010,100,111,000}. The parity cubes have identical marginals of every order at most two; the same extra zero leaves scores and pair overlaps identical. The weighted path sums are respectively 42144 and 44448, giving conditional means 1317/4 and 1389/4, a difference of 18. Thus no register made solely from pairwise marginals can recover the three-hub expectation. This is a conditional mean, not a deterministic count or minimization.

Exact small labeled replay (the same recurrence was evaluated in JavaScript):

```python
def weighted(types, mask=0):
    n=len(types)+3
    W=[[0]*n for _ in range(n)]
    e=0
    for i in range(3):
        for j in range(i+1,3):
            b=(mask>>e)&1
            e+=1
            W[i][j], W[j][i]=2*b,2*(1-b)
    for i in range(3):
        for j in range(3,n):
            b=(types[j-3]>>i)&1
            W[i][j], W[j][i]=2*b,2*(1-b)
    for i in range(3,n):
        for j in range(3,n):
            if i!=j: W[i][j]=1
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            if S>>i&1:
                for j in range(n):
                    if not S>>j&1:
                        D[S|1<<j][j]+=D[S][i]*W[i][j]
    return sum(D[-1])
assert weighted([0,3,5,6,0])==42144
assert weighted([1,2,4,7,0])==44448
```
