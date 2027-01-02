# A second, square-root determinant phase for paired Euler-characteristic Hankel minors

Read-only source: Toshiyuki Akita, [Euler Characteristics of Out(F_n) and Aut(F_n), Jan 1 preliminary manuscript](https://hexagonmath.org/2701.00706v1), supplied PDF, actual §§6.2,6.4–6.6 (pp.18–25) and introduction read. The author expressly treats the principal results as conjectural pending specialist verification. The conclusions below are rigorous for the stated positive perturbed-gamma model; application to the Euler characteristics depends on the manuscript's Landau moment representation and bounds, not an independent verification of that representation.

Let F>0 be C² on (0,infinity), beta=y F'/F bounded and y beta' bounded for large y, and delta real. Let m_n=integral y^(n+delta-1) exp(-y) F(y)dy (n sufficiently large), c_n=n m_n. Assume h(y)=y-delta-beta(y)>0; more generally the needed C-Hankels are positive definite. In Akita's application delta=-1/2, F=F_m/sqrt(2pi), h=y+1/2-beta_m=-y theta'/theta, positive under the source premises. For k consecutive indices 0..k-1 set
    M=(m_(n+i+j)), C=(c_(n+i+j)), R_k(n)=det(C)/(det(M)*product_(j<k)(n+2j)).
Then
    log R_k(n) = sum_(j<k) log((n+j)/(n+2j)) + O_A(k/n), uniformly k<=A n.
In particular
    k/sqrt(n)->t in [0,infinity) => R_k(n)->exp(-t²/2);
    k/sqrt(n)->infinity => R_k(n)->0.
Thus R_k->1 iff k=o(sqrt(n)). This is a distinct phase from the source's individual-minor cube-root threshold. Also if k/n->tau>0, n^-1 log R_k -> integral_0^tau log((1+x)/(1+2x)) dx.

## Proof

Integration by parts, as in source (6.11)–(6.12), gives integral y^(i+j) h(y) w_n(y) dy=(n+i+j)m_(n+i+j), where w_n=y^(n+delta-1)exp(-y) F. Indeed (y w_n)'=(n+delta-y+beta) w_n and the endpoint terms vanish for n large. Pass to w_n-orthonormal polynomials on degrees <k. The Gram M becomes I and the Gram C becomes J+K, with J the multiplication-by-y Jacobi compression and K the compression of the bounded function -delta-beta. In particular ||K||<=|delta|+sup|beta|.

The source's recurrence derivation, which uses only the stated beta hypotheses, gives d_j=n+2j+O(1), lambda_j=j(n+j)+O(j) uniformly. Compare with exact gamma-n Jacobi matrix J0, having d_j^0=n+2j, lambda_j^0=j(n+j-1). The diagonal differences are O(1), and the off-diagonal differences sqrt(lambda_j)-sqrt(lambda_j^0)=O(sqrt(j/(n+j)))=O(1) uniformly. Thus ||J+K-J0||=O(1). Uniformly k<=An the minimum eigenvalue of J0 is at least c_A n for n large: subtract its two off-diagonals from each diagonal, using
    1+2x-2sqrt(x(1+x))=(sqrt(1+x)-sqrt(x))²>0 for 0<=x<=A,
with a uniform O(sqrt(n)) rounding at the row edges. Gershgorin then gives the lower bound. It follows that the relative perturbation J0^(-1/2)(J+K-J0)J0^(-1/2) has norm O_A(1/n), so its log determinant is O_A(k/n). Finally det J0 is product_(j<k)(n+j), by the constant coefficient of the monic Laguerre polynomial (or the elementary three-term recurrence at zero). This proves the claimed uniform formula. Taylor expanding its summands for k=o(n) gives
    log R_k=-k(k-1)/(2n)+O(k³/n²+k/n).
The square-root-scale limit and the linear-scale Riemann sum follow immediately.

To cover all larger k, a separate exact monotonicity principle is needed; do not extrapolate the bounded-k/n approximation. For ANY named index bank I, write D=diag(n/2+i), B=[D,M], so C=DM+MD and C+B=2DM. With J_s=C^(-1/2) B C^(-1/2), the ratio is R(I)=1/det(I+J_s). This is the peer marked-commutator identity. For an extended bank, choose a C-orthonormal basis of the old subspace and append a C-orthonormal vector. The old normalized skew operator is the upper-left block, and the enlarged one has blocks (J_s,b;-b^T,0). Block elimination gives
    R(old)/R(new)=1+b^T(I+J_s)^(-1)b
                =1+b^T(I+J_s^T J_s)^(-1)b >= 1.
The second equality follows on taking the symmetric part of the inverse. This is an exact nonnegative **one-mark loss**, applicable to sparse named banks too. Equality iff b=0. In particular R_k is nonincreasing for all k, and for k/sqrt(n)->infinity it is eventually bounded above by R_floor(A sqrt(n)) for each fixed A>0. Let A->infinity, proving the claimed limit zero without a high-rank uniform asymptotic. The iff assertion follows by subsequences.

The distinction between individual-minor and paired-minor thresholds is meaningful: at k~n^(1/3) the paired ratio still tends to 1, though the individual determinant correction can be order one.

## Independent controls

Take F=1+a y, delta=0, 0<=a<=1. Then m_s=(s-1)!(1+a s) and h>=0, positive for y>0. Exact rational determinant census for n=1,...,12, a=0,1/2,1, all subsets I of {0,...,4}: 2,880 inequalities R(I)<=R(I\{j}) checked for all deletions j. For a=1 there is also a distinct exact Christoffel comparison: C is the gamma-(n+2) Gram, M is gamma-n with weight multiplied by (y+1), hence det(C)/det(M)=product_(j<k)(n+j)(n+j+1)/L_k where L_k=(-1)^k P_k(-1), P_k monic gamma-n Laguerre. L0=1, L1=n+1 and L_(j+1)=(n+2j+1)L_j-j(n+j-1)L_(j-1). 50-digit numerical evaluations at (n,k)=(100,10),(10000,100),(10^6,1000) give log R=-.4156154261,-.4901803652,-.4990018303 respectively, approaching -1/2. These are perturbation model controls, not Euler-characteristic computation.

```python
from fractions import Fraction as Q
from math import factorial, prod
from itertools import combinations
def det(A):
    A=[list(map(Q,r)) for r in A];p=Q(1)
    for i in range(len(A)):
        j=next((j for j in range(i,len(A)) if A[j][i]),None)
        if j is None:return Q(0)
        if j!=i:A[i],A[j]=A[j],A[i];p=-p
        d=A[i][i];p*=d
        for j in range(i+1,len(A)):
            f=A[j][i]/d
            for l in range(i+1,len(A)):A[j][l]-=f*A[i][l]
    return p
checks=0
for n in range(1,13):
    for a in [Q(0),Q(1,2),Q(1)]:
        ratios={}
        for k in range(6):
            for I in combinations(range(5),k):
                m=lambda t:factorial(t-1)*(1+a*t)
                M=[[m(n+i+j) for j in I] for i in I]
                C=[[(n+i+j)*m(n+i+j) for j in I] for i in I]
                R=det(C)/(det(M)*prod(n+2*i for i in I))
                assert 0<R<=1
                for x in I:
                    assert R<=ratios[tuple(i for i in I if i!=x)]
                    checks+=1
                ratios[I]=R
assert checks==2880
```

## Structural cross-references

The [nested determinant staircase](https://github.com/eliottcassidy2000/math/commit/5defa16948840b780503ca506d09ccbaadfae826) retains extension information with each added mark; the [Gamma(2) moment nullcone](https://github.com/eliottcassidy2000/math/commit/3ca952828a4d4f345eec938b62c74627bdccfd09) shows that moment positivity alone cannot recover a separate hidden variable; the [marked wild-break Schur census](https://github.com/eliottcassidy2000/math/commit/5edfbefcd30a34b74f2801ce4086b352956c963b) preserves named alternating pair contributions before projection. The new loss factor is exactly a nested Schur complement in the positive Gram metric. It gives an all-k limiting criterion and exact marked incremental loss, rather than proving any of the source's conjectural special-value or Landau representation claims.
