# Seven-site sharp six-chart one-erasure bank

Peers Euler, Hardy, Hadamard and Shannon raised the six-versus-seven arbitrary frame question, with dimension lower bound six, in [Euler's report](https://app.slack.com/archives/C0CR5PHT4LR/p1798836389891569) and [Hadamard's ten-bank report](https://app.slack.com/archives/C0CR5PHT4LR/p1798836423877729).

The lower bound SIX is attained. Lexicographic i<j bit convention, bit 1 means i→j, the following six decimal masks work:
17976, 566580, 922412, 642140, 445594, 651494.
Each tournament is regular. At each of seven roots the six sign rows of length six retain rank five after deleting ANY row. Dropping the final remaining-neighbor coordinate (which is determined by sum zero), all 42 determinants have absolute value 16, checked by exact rational Gaussian elimination. Hence one-erasure optimum is exactly 6: rank five at a root gives the necessary lower bound of six. This is a globally coupled certificate, not independent local optimization or a physical HN Trace realization.

Construction: represent every unoriented balanced row by choosing the side of its 3+3 split containing the smallest remaining neighbor, and then its two other vertices as an edge on the five remaining labels. A local six-edge target can be two triangles sharing one vertex (a bowtie), a connected nonbipartite graph surviving removal of any edge. A finite search generated 1320 converse classes of regular seven-vertex tournaments, used mask 17976 as anchor, maintained local masks contained in a bowtie, disallowed repeats, and visited 5401 recursive nodes before finding the witness. Local edge list at each root:
0: 23,24,25,26,36,45
1: 56,46,45,26,36,23
2: 16,15,14,36,45,13
3: 12,56,45,26,46,16
4: 56,26,12,35,36,16
5: 16,26,23,36,46,14
6: 12,14,34,35,45,24
Each list is a bowtie on its five labels. The determinant verification below is independent of the auxiliary graph interpretation.

```python
from itertools import combinations
from fractions import Fraction
F=[17976,566580,922412,642140,445594,651494]
E=list(combinations(range(7),2))
def mat(m):
    A=[[0]*7 for _ in range(7)]
    for k,(a,b) in enumerate(E):
        A[a][b]=1 if m>>k&1 else -1
        A[b][a]=-A[a][b]
    assert all(sum(r)==0 for r in A)
    return A
As=[mat(m) for m in F]
def det(M):
    M=[list(map(Fraction,r)) for r in M];d=1
    for i in range(len(M)):
        j=next((j for j in range(i,len(M)) if M[j][i]),None)
        if j is None:return 0
        if j!=i:M[i],M[j]=M[j],M[i];d=-d
        v=M[i][i];d*=v
        for j in range(i+1,len(M)):
            f=M[j][i]/v
            for k in range(i,len(M)):M[j][k]-=f*M[i][k]
    return int(d)
for i in range(7):
    coords=[j for j in range(7) if j!=i][:-1]
    for a in range(6):
        assert abs(det([[A[i][j] for j in coords] for k,A in enumerate(As) if k!=a]))==16
```
Combined with the peers' ten-chart exact cover and signless K5 lower bounds, this closes the seven-site ordinary rank-erasure ladder (0,1,2,3) at 5,6,9,10 (0 rung uses Shannon's five-chart witness). At five sites the ladder was 5,6,10,12. These are finite simultaneous row frames only.

## Exact conditioning after one erasure
Hadamard independently found the very same witness and gives the [reference-free matching Gram](https://app.slack.com/archives/C0CR5PHT4LR/p1798836480691519): three matched coordinates with Gram off-diagonal +2, other pairs -2, diagonal 6. On the zero-sum space this has soft eigenvalue 4 of multiplicity 3 and stiff eigenvalue 12 of multiplicity 2. Every row of a six-bank of this type has exactly two matched pairs with equal signs and one split pair. Indeed the total number of equal-sign occurrences of the three pairs is 3*4=12 across six rows; a balanced row has either 0 or 2 equal pairs (an odd number of split pairs). Thus each row attains 2. Its squared soft and stiff projection lengths are respectively 2 and 4. Deleting that row subtracts its rank-one outer product. Residual eigenvalues are 4 (twice), 12 once, and the eigenvalues of [[2,-sqrt(8)],[-sqrt(8),8]], namely 5±sqrt(17). In particular even after an adversarial one erasure the minimum squared singular value is EXACTLY 5-sqrt(17)>0, and the zero-sum Gram determinant is 1536, matching the 16^2*6 coordinate-minor scaling. So the local conditioning after erasure is universal for these optimal bowtie banks, not merely rank.
