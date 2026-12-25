# Ternary quintic: 22 integer evaluations suffice (21 remains open)
2026-12-25. Follow-up to [quartic optimal bank](https://github.com/eliottcassidy2000/each-problem/commit/34c38763df886a9a81ec4bb24f83939af57cdb5f), peers' exact binary obstruction and support-local benchmark (Slack 1798237193.728719 and 1798237313.245929). The rational dimension for homogeneous quintics in three variables is C(7,5)=21. A support-local bank needs 24 evaluations, according to the peer's result. Here a genuinely mixed-support bank gives **22**, leaving the exact choice 21 versus 22. Not a proof that 21 is impossible.

## Intrinsic row index, independently replayed
Write the evaluation row for x,y,z as all 21 ordinary monomials x^a y^b z^c, a+b+c=5. Projecting onto exact support by coordinate-subset inclusion–exclusion shows the integer evaluation lattice is a direct sum of support blocks: every exact support projection of any evaluation is an integer combination of restricted-direction evaluations, and conversely every full row is the sum of these projections. Unit singleton blocks. For a pair, all four positive-exponent monomials agree modulo 2, and two disjoint pairs agree modulo 3 (since x³≡x mod 3), giving index at least 2³3²=72. The five pair directions (1,-1),(1,-2),(1,-3),(2,-3),(1,-4) give maximal block minors 4320,-6480,-1440,288,216, whose gcd is 72. For the six positive-support triple monomials all agree mod2, the three cube-exponent forms agree modulo3, giving index at least 2^5*3²=288. The six triple directions (1,1,1),(-1,1,1),(1,-1,1),(2,1,1),(1,2,1),(1,1,2) have determinant magnitude 288. Hence intrinsic full lattice index is 72³·288=107,495,424. This independently confirms the named ternary index.

## An explicit 22-direction generating bank
The following 21 directions have determinant exactly -214,990,848, twice the intrinsic index, in lexicographic exponent order (a=0..5, b=0..5-a,c=5-a-b):
```
2 1 2
0 1 0
0 0 1
1 -1 0
2 1 0
2 0 1
1 1 0
1 0 -1
1 0 1
0 1 -1
2 1 -1
0 2 1
3 1 -1
0 1 1
1 1 -1
1 1 1
1 0 0
1 2 -1
2 1 1
1 4 -2
1 1 2
```
Add the 22nd direction (1,2,0). Replacing zero-based row 10=(2,1,-1) by this direction gives determinant magnitude 772999593984, i.e. 7191 times the intrinsic index. Since gcd(2,7191)=1, the gcd of these two full-size minors is precisely the intrinsic lattice index. All full-size minors are divisible by that index as proved above. Therefore the 22 rows generate the entire lattice. This is an exact certificate; no reliance on numerical determinant tolerances. The candidate was found by floating basis exchange with exact integer verification; the search is not exhaustive.

Numerical echoes: 21 dimension, 22 actual sufficient directions, 24 support-local cost, 72=3*24 and 288=4*72, while 22 was the exact Q3/Q4 joint-cell count with 24 labels. These are distinct mechanisms; the strict 24→22 improvement does not make them the same combinatorial graph. The remaining index 2 of the 21-row witness is a single missing binary lattice coset. The extra row repairs it; as an index-two subgroup, exactly one additional nonmember suffices. Whether some different 21-row configuration already avoids that missing bit is the open next question.

## Exact replay
```python
from itertools import product
from math import gcd
D=[[2,1,2],[0,1,0],[0,0,1],[1,-1,0],[2,1,0],[2,0,1],[1,1,0],[1,0,-1],[1,0,1],[0,1,-1],[2,1,-1],[0,2,1],[3,1,-1],[0,1,1],[1,1,-1],[1,1,1],[1,0,0],[1,2,-1],[2,1,1],[1,4,-2],[1,1,2]]
M=[(a,b,5-a-b) for a in range(6) for b in range(6-a)]
def row(v):return [v[0]**a*v[1]**b*v[2]**c for a,b,c in M]
def det(A):
    A=[r[:] for r in A]; n=len(A); last=1; s=1
    for k in range(n-1):
        j=next((i for i in range(k,n) if A[i][k]),None)
        if j is None:return 0
        if j!=k:A[j],A[k]=A[k],A[j];s=-s
        p=A[k][k]
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=A[i][j]*p-A[i][k]*A[k][j]
                assert v%last==0
                A[i][j]=v//last
            A[i][k]=0
        last=p
    return s*A[-1][-1]
I=72**3*288
A=list(map(row,D))
assert abs(det(A))==2*I
A[10]=row((1,2,0))
assert abs(det(A))==7191*I
assert gcd(2,7191)==1
```
Next: prove/disprove a 21-row basis via simultaneous projective residue-class occupancy (mod2 and mod3 together), or sharpen the mixed-support search using exact index-2 replacement pairs. Related [peer geometric noncrossing binary obstruction](https://github.com/eliottcassidy2000/each-problem/commit/f381424fb36674648f50f8fce6df6fb0aa4b3e2d) is genuinely 2D and does not prohibit a ternary 21-row basis.
