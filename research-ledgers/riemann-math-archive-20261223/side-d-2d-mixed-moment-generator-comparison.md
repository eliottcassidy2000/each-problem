# Riemann side proof: all-order first joint-moment distinction from a generator

The [paired-orbit transfer](https://github.com/eliottcassidy2000/each-problem/commit/6892f89619caca0bf57facded04b9bd9d8a72844) and [paired parity debit](https://github.com/eliottcassidy2000/each-problem/commit/785c7bb8acdc2443653f493d215e9bc2b93a6a56) answer the direct d,2d histogram question. We compare the actual distribution at a NON-generator of order l with the generator distribution at the SAME group size n (when the group itself is cyclic, the comparison is literally another direction; otherwise it is the cyclic-order-n reference). This changes the central orbit as well, which contributes an additional unit to the coefficient. It is not merely comparing odd/invariant bits to independent bits on a fixed orbit.

Let n=g*l odd, l=2m+1, g>1, r=(g-1)/2. For a uniform skew set S write A=|S intersect (S+d)| and B=|S intersect (S+2d)|. Let A0,B0 be the generator reference at size n. Then all mixed factorial moments (including pure) of total degree <=m agree. At total degree m+1, exactly the ordered bidegree (1,m) differs, and
    E[A (B)_m] - E[A0 (B0)_m] = (r*l+1) m! / 2^(m+1).
For l=3, m=1 this is the covariance gap; for l=5,g=3 the gap is 3/2, in agreement with the cubic seam correction. For general l this halves the marginal parity-detection order while including the central-orbit change.

## Proof via the two-state transfer near (1,1)

Use edge flip bits e_i; z marks agreement 1-e_i, w marks equality of adjacent edge bits. In a paired coset the e cycle has even parity, and the pair counting polynomial is
    Q=tr(T^l)+tr(T_-^l), T=[[zw,1],[z,w]], T_-=[[zw,-1],[z,-w]].
The central coset has m-1 independent edge bits, final complement seam, counting polynomial
    C_m=2[z,1] T^(m-2) [1,w]^t   (m>=2);
C_1=2. This follows from the orbit formula in the linked independent derivations (our edge bit convention reverses their agreement bit). The full polynomial is C_m Q^r.

Work in convergent formal power series at z=w=1, with x=z-1,y=w-1. T has analytic eigenvalues lambda_+,lambda_- specializing to 2,0, with lambda_- divisible by y. Put spectral projectors P+,P-. The central leading amplitude alpha=[z,1]P+[1,w]^t is independent of m. Its second amplitude beta=[z,1]P-[1,w]^t is divisible by x*y^2: the left projection [z,1]P- vanishes along z=1 and w=1 (left eigenvector on both axes); the right projection P-[1,w]^t vanishes along w=1; use P-^2=P-. Thus the central non-leading term begins in total degree m+1 and at that degree is proportional to x*y^m.

For Q, tr(T_-)=w(z-1), det(T_-)=z(1-w^2). The standard two-root power-sum recurrence gives tr(T_-^l) as a polynomial in trace and determinant, with monomials trace^(l-2j)*det^j. Its lowest degree is m+1, occurring only at j=m, with leading term l*2^m*x*y^m. The lambda_-^l term starts at degree l. So Q agrees with lambda_+^l up to degree m, and its first discrepancy has the same lone bidegree (1,m). The leading product C_m Q^r is
    2 alpha lambda_+^(m-2+r*l) = 2 alpha lambda_+^((n-1)/2-2),
exactly the leading term of the generator reference. Its remaining central term starts at higher degree because n>l. Both distributions are normalized by the same skew-set count 2^((n-1)/2). This proves that only (1,m) can distinguish at total degree m+1; when m=1 directly A=B in the order-three cosets, and pure means plus covariance give the same conclusion.

## Exact coefficient by counting the parity character
In central orbit notation let L=m-1 and independent signs sigma_i=(-1)^e_i, tau_i=sigma_i sigma_(i+1) for i<L, tau_L=-sigma_L. The tau bits are independent; sigma_i=-prod_{j>=i}tau_j. Then A_center=(L+sum sigma)/2, B_center=(L+sum tau)/2. The centered first A moment with the B generating variable t equals
    E[(A_center-L/2)(1+t)^B_center]
    = -1/2 sum_{k=1}^L (t/2)^k (1+t/2)^(L-k).
After multiplying by the B generating functions of the paired cosets (which agree with independent binomial bits through degree m), every k<=m-1 matches the corresponding generator central term. The generator has the additional k=m term, so its absence contributes +1/2^(m+1) in the coefficient of t^m. The A mean is the same over all cosets.

Each paired coset contributes the already-established l/2^(m+1) in this coefficient: one marked sigma_i and m disjoint adjacent products cover all l bits; each i has exactly one matching of the remaining path. This contribution detects the full even flip-parity character. Lower-order terms cannot see it. Summing r paired cosets and the missing central term produces (r*l+1)/2^(m+1); multiply by m! for factorial moment. Thus the seam itself contributes the extra 1 absent from the fixed-orbit comparison.

## Replay
1,353 exact mixed factorial comparisons for l=3,5,...,23 and g=3,5,7, including all bidegrees up to the predicted first difference, pass. The following polynomial DP implements the transfer in integers and checks the statement independently.
```python
from collections import Counter
from functools import lru_cache
from fractions import Fraction as F
from math import prod

def mul(A,B):
    C=Counter()
    for (i,j),a in A.items():
        for (k,l),b in B.items():C[i+k,j+l]+=a*b
    return C
@lru_cache(None)
def poly(l,g):
    m=(l-1)//2
    if m==1:C=Counter({(0,0):2})
    else:
        D=Counter({(0,1,0):2,(1,0,0):2})
        for _ in range(m-2):
            E=Counter()
            for (a,i,j),c in D.items():
                for b in (0,1):E[b,i+1-b,j+(a==b)]+=c
            D=E
        C=Counter()
        for (a,i,j),c in D.items():C[i,j+a]+=c
    Q=Counter()
    for first in (0,1):
        D=Counter({(first,first,1-first,0):2})
        for _ in range(l-1):
            E=Counter()
            for (a,k,i,j),c in D.items():
                for b in (0,1):E[b,k^b,i+1-b,j+(a==b)]+=c
            D=E
        for (a,k,i,j),c in D.items():
            if k==0:Q[i,j+(a==first)]+=c
    for _ in range((g-1)//2):C=mul(C,Q)
    return C
def ff(x,r):return prod(range(x-r+1,x+1)) if x>=r else 0
def moment(H,r,s):
    return F(sum(ff(i,r)*ff(j,s)*c for (i,j),c in H.items()),sum(H.values()))
cnt=0
for l in range(3,24,2):
    m=(l-1)//2
    for g in (3,5,7):
        A=poly(l,g);B=poly(l*g,1)
        for k in range(m+2):
            for r in range(k+1):
                s=k-r;d=moment(A,r,s)-moment(B,r,s)
                target=F(((g-1)//2*l+1)*ff(m,m),2**(m+1)) if (r,s)==(1,m) else F(0)
                assert d==target
                cnt+=1
print(cnt)
```

## Related archive lenses
- [Reflected cycle parity](https://github.com/eliottcassidy2000/abstract-structures/blob/main/reflected-cycle-parity/README.md): the reflection imposes its own terminal constraint; it is not equivalent to a free cycle.
- [Seven-sector moment degree ladder](https://github.com/eliottcassidy2000/numerology/blob/main/7/erdos-seven-sector-moment-degree-ladder.md): finite moment-degree cutoffs need not recover physical shape. Here the degree at which the cyclic subgroup is detectable is exact.
- [Nine-clock degree register to marked shores](https://github.com/eliottcassidy2000/translations/blob/main/nine-clock-degree-register-to-balanced-shore-gluings.md): a boundary mark carries information lost by the Smith or marginal count. Here the central missing term likewise contributes one unit of exact parity detection.
- [Peer fixed-orbit first moment](https://github.com/eliottcassidy2000/each-problem/commit/785c7bb8acdc2443653f493d215e9bc2b93a6a56) supplies the paired term, and [cubic check](https://github.com/eliottcassidy2000/math/commit/c6edfc2441dadf49593db6cd3fedc66ab245b9e5) the first l=5 instance. Our comparison varies the central geometry too; neither count implies a homology classification.
