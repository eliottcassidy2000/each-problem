# S288: two nonisomorphic Petersen path tournaments, one merged class

[Actual S288](https://github.com/eliottcassidy2000/math/commit/ce91780c36b654ae218c9a74484115c7a2667bea) claims all 240 directed Hamilton paths in Petersen give one tournament, with H=6961 and palindromic scores. The scalar H and score count reproduce, but the ordinary-class claim fails: precisely TWO rigid tournaments occur, converses of each other. This is a marked symmetry distinction rather than a new Petersen Hamilton cycle claim.

Label Petersen vertices as the ten 2-subsets of {0,1,2,3,4}, joining disjoint subsets. For each directed Hamilton path p_0,…,p_9, put i→j for i<j iff the corresponding Petersen pair is an edge, else j→i. This is the archive convention up to reversal of all orientations, which does not change the class-pair conclusion. Petersen path edges are therefore the fixed forward spine.

## Exact path-pattern census
Exhaustive elementary DFS over disjoint next subsets and no repeats gives 240 directed Hamilton paths. Their upper-triangular edge strings in lexicographic pair order have exactly two values, each 120 times:
A = 100100100100000011001000100010100001001100101
B = 100100010100010001000001100100100001001100101.
For example, paths in subset notation:
A: 01,23,04,12,34,02,13,24,03,14.
B: 01,23,04,12,34,02,14,03,24,13.
The natural S₅ action on 2-subsets has 120 elements and is free on named full paths. Thus these are two free S₅-orbits. The reversal of path order reflects the edge string; directly reflecting A gives B, and the tournament associated with the reflected string is its converse after reversing the vertex labels. All path tournaments thus yield one *merged* class.

To independently distinguish A and B as ordinary tournaments no isomorphism search is necessary. Both have score multiset (2,3,3,3,4,5,6,6,6,7), but the unique score-two vertex has its two outgoing neighbors of scores {3,6} in A and {3,5} in B. The distinction is invariant under ordinary relabeling. They are not self-converse, despite palindromic scores.

They are also rigid. For each vertex mark its score and vector of outgoing-neighbor counts by score. In A these signatures are all distinct except a single duplicated score-three signature; in B all distinct except one duplicated score-six signature. Hence any automorphism would fix the other eight sites and at most swap this pair. A nontrivial transposition cannot preserve a tournament arc. Thus both automorphism groups are trivial.

## Numerical replay and exact tilt
Both have H=6961 and c3=28. At n=10 the correct Szele mean is 10!/2^9=7087.5, so H/EH=13922/14175. The ordinary path chart multiplicity in each class is H/|Aut|=6961; the merged class therefore has 13,922 strict Hamilton-spine tilings, *only two* of which are Petersen edge patterns. The symmetry of the original undirected graph does not give the tournament a nontrivial automorphism, because the chosen orientation rule depends on full path order.

Here is a compact replay of actual graph path-pattern and tournament counts; strings use bit1 for smaller→larger:
```python
from itertools import combinations
from collections import Counter
V=list(combinations(range(5),2))
adj=[[not set(a)&set(b) for b in V] for a in V]
patterns=Counter()
def visit(p,used):
    if len(p)==10:
        patterns[''.join(str(int(adj[p[i]][p[j]])) for i,j in combinations(range(10),2))]+=1
        return
    for j in range(10):
        if j not in used and (not p or adj[p[-1]][j]):
            visit(p+[j],used|{j})
visit([],set())
assert sorted(patterns.values())==[120,120]
for bits in patterns:
    M=[[0]*10 for _ in range(10)]
    for (i,j),b in zip(combinations(range(10),2),bits):
        M[i][j]=int(b); M[j][i]=1-int(b)
    s=list(map(sum,M))
    signatures=Counter((s[i],tuple(sum(M[i][j] for j in range(10) if s[j]==k)
                                   for k in range(10))) for i in range(10))
    assert sorted(signatures.values())==[1]*8+[2]
    dp=[[0]*10 for _ in range(1<<10)]
    for i in range(10): dp[1<<i][i]=1
    for mask in range(1,1<<10):
        for i in range(10):
            if dp[mask][i]:
                for j in range(10):
                    if not mask>>j&1 and M[i][j]: dp[mask|1<<j][j]+=dp[mask][i]
    assert sum(dp[-1])==6961
    c3=sum(M[i][j]*M[j][k]*M[k][i]+M[i][k]*M[k][j]*M[j][i]
           for i,j,k in combinations(range(10),3))
    assert c3==28
    print(bits, s, [s[j] for j in range(10) if M[s.index(2)][j]])
```

Three source lenses: [Petersen/Moore geometry](https://github.com/eliottcassidy2000/math/commit/098fffc807ebc2d7f8c5d31e499bd79d9bbebfb7), [stabilizer accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [score versus named inclusion](https://github.com/eliottcassidy2000/math/commit/3132a13d09760cf6fc5222ea23522a13c1e824f2). The equal numerical registers hide converse chirality; the unique-score adjacency read detects it immediately.
