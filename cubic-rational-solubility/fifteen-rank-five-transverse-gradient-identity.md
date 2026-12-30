# Exact transverse-gradient cancellation on the balanced rank-five nine-cross-node chart

This proves the identity suggested by the 8 finite-field matrices and 32 root choices, complementing the [Cayley discriminant](https://github.com/eliottcassidy2000/each-problem/commit/f71202fee1b99bf6fc279c0e889ab53b727b579a). **In the rank-five internal-frame chart with off-X center, the two transverse parent derivatives at each fourth-node lift vanish identically modulo its own row/column Cayley quadratic.** Consequently the six restricted-node equations alone already impose the full parent gradients on these lifts. They do not force the physical cross half-hyperplane incidences, which are a distinct test (the unequal-root choices can fail those).

Use quotient coordinates z=(x1,x2,x3,y1,y2), y3=−Σx−y1−y2, plus vertical t. The cross-node z_ij=e_i−f_j with f3=0 in these coordinates. Let the balanced height matrix be
```
T=[[m+a,m+b,m-a-b],
   [m+c,m+d,m-c-d],
   [m-a-c,m-b-d,m+a+b+c+d]]
```
and normalize F=t³+tQ(z)+C(z). The quadratic Q is uniquely recovered by its 15 values on the six-label difference directions: Q(z_ij)=−3t_ij² and within-shore difference values are minus one half the sum of the three squared height differences, an integer polynomial since the differences sum to zero. These 15 quadratic evaluation coefficients have rank 15. The cubic C is recovered by the 45 equations ∂_s C(z_ij)=−t_ij∂_s Q(z_ij), plus the two evaluations at the sums of row 1's nodes and the NEGATIVES of column 1's nodes. These fix F at those sums to κ and ρ, respectively. The combined coefficient matrix has rank 35; both systems are consistent for all five parameters and κ,ρ, and their solved coefficients are integer polynomials (no parameter denominators). The two freedoms are −y1*y2*y3 and −x1*x2*x3, so ρ can be set zero for the row-1 transverse gradient: the latter freedom and every first derivative thereof vanish on that row chart (only x1 may be nonzero).

For row 1, put B_jk=−(d_l−d_1)(d_n−d_1) where d_r=t_rj−t_rk and {l,n}={2,3}. L_i=B_jk−9t_1j t_1k, C0=−3Σ_i B_jk t_1i+54Π_i t_1i. The fourth-node discriminant is Δ=(κ+C0)^2+4L1L2L3. Its rational coordinates, when the torus guards hold, are homogeneous:
```
D_j=κ+C0+6 L_j t_1j
U=ΠD_j, A_j=−2L_j Π_{k≠j}D_k
z=(ΣA,0,0,−A1,−A2), t=U+Σ t_1j A_j.
```
This is the reciprocal node formula with no division. Substitute these five z's and t into ∂F/∂x2 and ∂F/∂x3. They are integer polynomials in a,b,c,d,m,κ with respectively 14306 and 14334 nonzero monomials. Ordinary monic polynomial division by Δ in κ gives **zero remainder for BOTH**. This holds over characteristic zero (the replay used full exact integer coefficients, not modular sampling). Permuting rows and exchanging shores, with cross-node negation on the latter and t_ij -> -t_ji, proves the other five row/column cases. The row restricted derivatives already vanish, so all six derivatives do. The excluded torus or center-on-X cases are not covered.

Here is an independent reproducible symbolic recipe; all linear solve matrices are constant integer matrices. A sparse-polynomial replay of exactly these instructions gave rank15, rank35, integer denominators1, and the two zero remainders above.
```python
import sympy as S
from itertools import combinations, combinations_with_replacement
a,b,c,d,m,k=S.symbols("a b c d m k")
z=S.symbols("x1 x2 x3 y1 y2")
H=[[m+a,m+b,m-a-b],[m+c,m+d,m-c-d],
   [m-a-c,m-b-d,m+a+b+c+d]]
E=[S.eye(5)[:,i] for i in range(5)]
f=[E[3],E[4],S.zeros(5,1)]
X=[[E[i]-f[j] for j in range(3)] for i in range(3)]
def ev(P,x):
    return P.subs(dict(zip(z,x)),simultaneous=True)
def basis(n):
    return [S.prod(z[j] for j in v)
            for v in combinations_with_replacement(range(5),n)]
def solve(M,R):
    M=S.Matrix(M);R=S.Matrix(R)
    ids=list(M.T.rref()[1])
    assert len(ids)==M.cols
    out=M[ids,:].inv()*R[ids,:]
    out=out.applyfunc(S.expand)
    assert all(S.expand(v)==0 for v in M*out-R)
    return list(out)
p=basis(2); M=[]; R=[]
def qeq(x,y):
    M.append([ev(q,x) for q in p]);R.append(y)
for i in range(3):
    for j in range(3): qeq(X[i][j],-3*H[i][j]**2)
for i,j in combinations(range(3),2):
    u,v=H[i][0]-H[j][0],H[i][1]-H[j][1]
    qeq(E[i]-E[j],-u*u-v*v-u*v)
for i,j in combinations(range(3),2):
    u,v=H[0][i]-H[0][j],H[1][i]-H[1][j]
    qeq(f[i]-f[j],-u*u-v*v-u*v)
Q=S.expand(sum(c*q for q,c in zip(p,solve(M,R))))
p=basis(3); M=[];R=[]
for i in range(3):
    for j in range(3):
        x=X[i][j]
        for s in z:
            M.append([ev(q.diff(s),x) for q in p])
            R.append(-H[i][j]*ev(Q.diff(s),x))
rowsum=sum(X[0],S.zeros(5,1)); rt=sum(H[0])
colsum=-sum([X[i][0] for i in range(3)],S.zeros(5,1))
ct=-sum(H[i][0] for i in range(3))
for x,tv,kappa in [(rowsum,rt,k),(colsum,ct,0)]:
    M.append([ev(q,x) for q in p])
    R.append(kappa-tv**3-tv*ev(Q,x))
C=S.expand(sum(c*q for q,c in zip(p,solve(M,R))))
B={}
for j,l in combinations(range(3),2):
    diff=[H[r][j]-H[r][l] for r in range(3)]
    B[j,l]=S.expand(-(diff[1]-diff[0])*(diff[2]-diff[0]))
L=[]
for i in range(3):
    j,l=[r for r in range(3) if r!=i]
    L.append(S.expand(B[j,l]-9*H[0][j]*H[0][l]))
C0=S.expand(-3*(B[0,1]*H[0][2]+B[0,2]*H[0][1]+B[1,2]*H[0][0])
              +54*S.prod(H[0]))
Delta=S.expand((k+C0)**2+4*S.prod(L))
D=[k+C0+6*L[i]*H[0][i] for i in range(3)]
U=S.prod(D); A=[-2*L[i]*S.prod(D[j] for j in range(3) if j!=i)
                 for i in range(3)]
Z=[sum(A),0,0,-A[0],-A[1]]
tt=U+sum(A[i]*H[0][i] for i in range(3))
for s in (z[1],z[2]):
    g=S.Poly(S.expand(tt*ev(Q.diff(s),Z)+ev(C.diff(s),Z)),a,b,c,d,m,k)
    assert S.rem(g.as_expr(),Delta,k).expand()==0
```
This note closes an algebraic identity inside the corrected internal chart. It does not force actual polarity, existence of this chart for every smooth-contact fourfold, synchronization of half-hyperplanes, or a rational point.