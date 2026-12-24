# S73d: exact Toeplitz transition at digit 17, despite perpetual negative covariance

Source [S73d](https://github.com/eliottcassidy2000/math/commit/2e681cfcea623d359a0499f9e18fbdcbe72008fc) proposes that the Toeplitz moment, Verblunsky, circle-root and covariance phase tests agree. Earlier [S73b](https://github.com/eliottcassidy2000/each-problem/commit/37ff7c5e9bbbdbf91216f17b5e754ff1fb0b5c6d) proves that the actual independent base-seven digit family E_d={0,1,7,...,7^(d-1)} has six negative interlacing roots, spread ~36(12/7)^d, and coverage tending to one. Here we prove its exact moment transition, including finite-dimensional first failure. The simultaneous tests are not equivalent.

## Exact result

Let q_j=P(C_d=j), h_j=7^d q_j=C(6,j) sum_{i=0}^{6-j}(-1)^i C(6-j,i)(7-j-i)^d, j=0,...,6, and extend q_j=0 for j>6. Set T_n=(q_|i-j|) on n sites. Then:
* For all d>=17, every T_n is strictly positive definite, simultaneously for every finite n.
* For 0<=d<=5, the first *indefinite* T_n occurs at n=7-d (smaller ones zero).
* For 6<=d<=14, first indefinite dimension is 2; d=15 first dimension 3; d=16 first dimension 4.
* Thus even the 7x7 archive test changes precisely at d=17, as does the full finite-support Fourier extension. Yet distinct-sector covariance is (5/7)^d-(6/7)^(2d)<0 for EVERY d>0. Toeplitz positivity and pair association are genuinely different conditions.

Proof: for the real Fourier symbol
 f_d(theta)=q0+2 sum_{j=1}^6 q_j cos(j theta),
every Toeplitz form is the integral of f_d times the squared modulus of a finite polynomial on the unit circle. Hence a uniform positive lower bound gives strict positivity simultaneously in every dimension. In x=cos(theta), write F_d(x)=q0+2 sum_{j=1}^6 q_j T_j(x), Chebyshev polynomials. For -1<=x<=1, |T'_j(x)|<=j², from T'_j=j U_(j-1) and |U_(j-1)|<=j (the sum of j unit phases). Therefore if h1>sum_{j=2}^6 j² h_j then F_d strictly increases, its minimum occurring at x=-1. At d=17,18 the respective integer derivative margins and minima numerators are:
```
d       h1 - sum j² h_j     h0 + 2 sum (-1)^j h_j
17      34941501233994      2965326435590
18      274236848582514     180441799185866
```
They are positive. For d>=19, q0 is nondecreasing since seeing all sectors persists under more digits. At d=19, 3h0-2*7^19=1272286367862034>0. The elementary lower bound f_d>=q0-2(1-q0)=3q0-2>0 proves the entire tail.

For d<=5, q0=0 and h_j first nonzero at j=6-d, a realized event of d distinct nonzero sectors; T_(7-d) has a nonzero off-diagonal and zero diagonal, hence a 2x2 principal indefinite submatrix. For d=6..16 exact leading principal minors with h_j as integer entries are:
```json
[{"d":6,"pivots":["720","-228096000"]},{"d":7,"pivots":["20160","-36273484800"]},{"d":8,"pivots":["332640","-3518832844800"]},{"d":9,"pivots":["4233600","-252200319033600"]},{"d":10,"pivots":["46070640","-14578054444800000"]},{"d":11,"pivots":["451725120","-704209529467699200"]},{"d":12,"pivots":["4115105280","-28108055411372851200"]},{"d":13,"pivots":["35517081600","-824668415233376313600"]},{"d":14,"pivots":["294293759760","-5139082011082795776000"]},{"d":15,"pivots":["2362955474880","1706018189129674045516800","-2438820758139689123400488675272704000"]},{"d":16,"pivots":["18509835445920","183749664946732523051212800","1030545412936062262424002887449313024000","-1050918514824418561455213660997386309424294786560000"]}]
```
Each initial positive sequence is Sylvester's criterion for positive definiteness; the first negative minor disproves PSD at that dimension. The positivity threshold is exact, with no numerical eigenvalues.

## Moment-cone interpretation

Verblunsky coefficients of the normalized moments q_j/q0 (once q0>0) lie strictly in the open unit disk for every order when d>=17. This is the standard positive-definite Toeplitz recursion, not a numerical phase identification. For d<=16, the full Toeplitz moment sequence fails in the dimensions above. Nevertheless all d>=17 have large-and-growing radial spread, every zero of G_d negative and distinct, and strictly negative pair covariance: the Fourier moment cone is neither a ferromagnetic phase nor a root circle. No GKS coupling parameter appears merely from this occupancy chain.

## Reproducible controls

```python
from math import comb
def h(d):
    return [comb(6,j)*sum((-1)**i*comb(6-j,i)*(7-j-i)**d for i in range(7-j)) for j in range(7)]
def piv(h,n):
    A=[[h[abs(i-j)] if abs(i-j)<7 else 0 for j in range(n)] for i in range(n)]
    prev=1; out=[]
    for k in range(n):
        p=A[k][k];out.append(p)
        if p<=0:return out
        for i in range(k+1,n):
            for j in range(k+1,n):
                v=A[i][j]*p-A[i][k]*A[k][j]
                assert v%prev==0
                A[i][j]=v//prev
        prev=p
    return out
for d in range(6,17): print(d,piv(h(d),4))
for d in (17,18):
    a=h(d)
    assert a[1]-sum(j*j*a[j] for j in range(2,7))>0
    assert a[0]+2*sum((-1)**j*a[j] for j in range(1,7))>0
assert 3*h(19)[0]>2*7**19
```

No arbitrary runner-family covariance classification or LRC bound follows. This is a fully physical infinite family separating four tests once the digit count reaches 17.
