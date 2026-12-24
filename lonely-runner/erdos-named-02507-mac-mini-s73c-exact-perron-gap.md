# S73c: exact spectral maximum, not exact Perron alignment

Source [S73c](https://github.com/eliottcassidy2000/math/commit/afc1307355a61da57b0a10981ae4051435190174) proposed an all-ones Perron eigenvector for the AP covariance matrix and a second odd Worpitzky/Hermite-Biehler port. The previous [S71](https://github.com/eliottcassidy2000/each-problem/commit/7439bfb71b8a2cae02afb4fc8e33b69e1cb33d56) identifies exact Newton parity cancellation, and [S73](https://github.com/eliottcassidy2000/each-problem/commit/9221961118e48c5cc0e66a856b76a80d76eda05b) excludes the conjectured real Joukowski images on the finite bank. Here we close a rigorous *spectral* extremality question on the full k=8 span-14 bank.

## Exact separation: largest covariance eigenvalue

For E={0} union A, A a seven-element subset of {1,...,14}, let X_i indicate sector i is empty (i=1,...,6), and C=Cov(X). On the common denominator D=2522520, C=M/D², where M_ij=D times joint-empty integer mass minus product of marginal integer masses. For every one of 3430 non-AP/dilation boards,
```
lambda_max(C) < 435/1000.
```
The two remaining rows are E=0..7 and 2*(0..7), whose laws agree by Haar dilation. Their eigenvalues satisfy
 lambda_max >= 2778000655003722720/6354618765461366400 > 435/1000
by the integer vector (398,393,415,422,460,352). This proves exact uniqueness up to dilation for the top eigenvalue within the complete finite bank, with an explicit positive separation >.00216. Further threshold tests show exactly one additional row fails strict lambda_max<434/1000, namely {0,1,2,4,7,8,9,14}; it is the unique spectral runner-up, and its top eigenvalue is in [434/1000,435/1000). The remaining 3429 non-AP rows are strictly below 433/1000. All thresholds tested by fraction-free leading principal minors, no numerical eigensolver in the proof. This is distinct from maximizing covariance off-diagonal sum or coverage.

For AP the six row sums of M are
```
2716957530144, 2706436274256, 2802655853712, 2834131281696, 3019962632544, 2540013151104
```
so the all-ones vector is **not** an eigenvector. Near alignment is insufficient to identify the Rayleigh objective with the top eigenvalue. Also every covariance matrix is positive semidefinite: a negative off-diagonal sum is not negative spectrum. Exact census finds 3412 of 3432 boards have some negative off-diagonal covariance, so Perron positivity is not universal on the physical bank. In the independent base-seven family of [S73b](https://github.com/eliottcassidy2000/each-problem/commit/37ff7c5e9bbbdbf91216f17b5e754ff1fb0b5c6d), put p=(6/7)^d, q=(5/7)^d. Diagonal is p-p², off-diagonal q-p²<0 for d>0. Eigenvalue along 1 is p+5q-6p²>=0; on 1-perp the eigenvalue is p-q, multiplicity five. The top eigenspace is precisely 1-perp, not a negative-eigenvalue mode. This is an actual arithmetic anti-alignment family.

## Integer replay

```python
from itertools import combinations
from math import lcm
D=lcm(*(7*i for i in range(1,15)))
def cov(E):
    B=sorted({0,D}|{j*D//(7*e) for e in E if e for j in range(1,7*e)})
    p=[0]*6; J=[[0]*6 for _ in range(6)]
    for L,U in zip(B,B[1:]):
        hit={7*e*(L+U)//(2*D)%7 for e in E}
        empty=[i for i in range(6) if i+1 not in hit]
        for i in empty:
            p[i]+=U-L
            for j in empty:J[i][j]+=U-L
    return [[D*J[i][j]-p[i]*p[j] for j in range(6)] for i in range(6)]
def pd(A,a,b):
    M=[[(a*D*D if i==j else 0)-b*A[i][j] for j in range(6)] for i in range(6)]
    prev=1
    for k in range(6):
        piv=M[k][k]
        if piv<=0:return False
        for i in range(k+1,6):
            for j in range(k+1,6):
                z=M[i][j]*piv-M[i][k]*M[k][j]
                assert z%prev==0
                M[i][j]=z//prev
        prev=piv
    return True
fails={a:[] for a in (433,434,435)}; nneg=0
for S in combinations(range(1,15),7):
    E=(0,)+S; M=cov(E)
    nneg+=any(M[i][j]<0 for i in range(6) for j in range(i+1,6))
    for a in fails:
        if not pd(M,a,1000):fails[a].append(E)
print(fails,nneg)
ap=cov(tuple(range(8))); v=(398,393,415,422,460,352)
num=sum(v[i]*ap[i][j]*v[j] for i in range(6) for j in range(6))
den=D*D*sum(x*x for x in v)
assert num*1000>435*den
```
Bareiss positive pivots are leading principal minors; Sylvester's criterion makes positive definiteness equivalent to lambda_max(C)<a/b. The non-PD cases give weak lower bounds; AP independently has strict Rayleigh lower bound. Dilation is exact since multiplying phase by two preserves Haar measure.

The spectral statistic is robust in this bounded bank, but its extremality does not transfer to all heights, to covariance-sum extremality by alignment, or to the LRC cap. 
