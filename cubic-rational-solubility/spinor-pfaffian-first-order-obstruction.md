# Direct obstruction to extending the spinor Pfaffian by the missing coordinate

This addresses the final question in [the Lagrangian spinor carrier](https://github.com/eliottcassidy2000/each-problem/commit/432a055b8c92c89f01eddfaf030939a8780cfe52). The projected cubic is a Pfaffian on the tangent quadric. A tempting construction is to add x0 times a constant skew 6x6 matrix N, whose rank two would suppress the unwanted quadratic and cubic x0 terms. **Lagrangianity alone does not even imply the first derivative equation is solvable.**

Work over Q, with B dimension 4 and standard symplectic split B=Q^2+Q^2, K=Q^3, T=I. Write W=B tensor K=Q^6+Q^6. For any symmetric 6x6 R, its graph L is Lagrangian and the quotient map is phi=(-R | I). Let
```
A(x) = [[0,a,b,c],[-a,0,d,-b],[-b,-d,0,e],[-c,b,-e,0]]
q(x) = a*e + b*b + c*d
M(x) = phi (A(x) tensor I3) phi^t.
```
Here A is the primitive five-coordinate skew pencil and q its Pfaffian. Define the linear map B_R from skew 6x6 matrices N to five-variable quadratic forms by B_R(N)=[s]Pf(M(x)+sN). Its matrix has 15 columns indexed by pairs i<j: the column is (-1)^(i+j+1) times the four-row Pfaffian of M deleting i,j (zero-based labels). Evaluate quadratics at the 15 test vectors e_i+e_j, i<=j, including 2e_i. This is an invertible change of coordinates on quadratic forms in characteristic zero. Hence a necessary first-order condition for a full extension is that q lies in im B_R. If it does, rank(N)<=2 is a sufficient additional condition, because every term with two N factors vanishes in exterior algebra; if rank is larger, checking the degree-two and degree-three s coefficients is necessary.

For the literal symmetric graph
```
R = [[2,0,5,-2,-3,2],
     [0,-2,2,4,-5,-1],
     [5,2,-2,-1,1,1],
     [-2,4,-1,-4,-3,-4],
     [-3,-5,1,-3,0,-5],
     [2,-1,1,-4,-5,1]]
```
the exact rational ranks of B_R and [B_R|q] are **10 and 11**, respectively. Thus no N of any rank works, even over the algebraic closure. Adding a linear multiple of q to the projected Pfaffian only shifts x0 by a linear form and does not change the necessary derivative equation. A nonzero scalar on q has no effect on membership in the image.

Here is a compact integer replay using fraction-free primitive-row elimination.
```python
from itertools import combinations,combinations_with_replacement
from math import gcd
from functools import reduce
R=[[2,0,5,-2,-3,2],[0,-2,2,4,-5,-1],[5,2,-2,-1,1,1],[-2,4,-1,-4,-3,-4],[-3,-5,1,-3,0,-5],[2,-1,1,-4,-5,1]]
phi=[[-v for v in row]+[int(i==j) for j in range(6)] for i,row in enumerate(R)]
def pf(A,L):
    if not L:return 1
    return sum((-1)**(j+1)*A[L[0]][L[j]]*pf(A,[L[k] for k in range(1,len(L)) if k!=j]) for j in range(1,len(L)))
def mat(x):
    a,b,c,d,e=x
    A=[[0,a,b,c],[-a,0,d,-b],[-b,-d,0,e],[-c,b,-e,0]]
    return [[sum(phi[i][u]*A[u//3][v//3]*phi[j][v] for u in range(12) for v in range(12) if u%3==v%3) for j in range(6)] for i in range(6)]
T=[]
for i,j in combinations_with_replacement(range(5),2):
    x=[int(k==i)+int(k==j) for k in range(5)]
    M=mat(x)
    T.append([(-1)**(u+v+1)*pf(M,[k for k in range(6) if k not in [u,v]]) for u,v in combinations(range(6),2)]+[x[0]*x[4]+x[1]**2+x[2]*x[3]])
def rank(A):
    A=[r[:] for r in A]; r=0; piv=[]
    for k in range(len(A[0])):
        j=next((j for j in range(r,len(A)) if A[j][k]),None)
        if j is None:continue
        A[r],A[j]=A[j],A[r]
        for i in range(r+1,len(A)):
            if A[i][k]:
                a,b=A[r][k],A[i][k]
                row=[a*x-b*y for x,y in zip(A[i],A[r])]
                g=reduce(gcd,row,0)
                A[i]=[x//g for x in row] if g else row
        piv.append(k);r+=1
    return r,piv
assert rank([r[:-1] for r in T])==(10,list(range(10)))
assert rank(T)==(11,list(range(10))+[15])
```
The rank-10 and inconsistent first-order pattern also occurred on twenty deterministic symmetric integer graphs modulo 1009, but the theorem claimed here rests only on the rational example. It is **not** yet a counterexample inside the exact twelve-node locus: the displayed graph has not been checked for the specific required eleven projected nodes or strict-zero half-sheaf data; those extra constraints might force first-order compatibility. It excludes inferring compatibility purely from the Lagrangian spinor chart. The next concrete test is to compute the two exact ranks on an independently certified twelve-node carrier, or prove the stronger generic rank bound for this graph chart. A different Pfaffian representation of the parent is not ruled out.