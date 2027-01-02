# Transfer 1095 — S31: exact fourth blue forest coefficient, both parities

## Source and scope
Read actual [S31 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session31_mirror_mrb_20261022/SYNTHESIS.md), README, HAMILTONIAN_FOREST_SIZE_BIAS.md and its audit, blue-forests/BLUE_FOREST_CONSTRAINTS.md, blue-audit/AUDIT.md, NEXT_PROOF_TARGETS.md. The first listed open target is coefficientwise positivity of Q_n−P_n, blue versus all fixed-path presentation means. We prove it through degree five, including the first even-order mismatch, by an exact graph on antipodal pairs. This does not establish all coefficients or exact Hamiltonian realization.

## Statement
Fix path 1→2→...→n. Let P_n and Q_n be the means of F_T(t)=det(I+tL_out) respectively over independent free arc signs and over reflection-paired free arc signs (the source's blue cube). Put a=1+nt/2, x=t/(2a). For n≥5,
  (Q_n−P_n)/a^(n−1) = A_n x² + B_n x⁴ + O(x⁶),
where for n=2m, A_n=0, B_n=(m−2)(2m²−6m+5); for n=2m+1, A_n=m−1, B_n=(m−1)(4m²−11m+10)/2.
Thus the degree-four coefficient at even n≥6 is B_n/16>0, and degree five is its multiple n(n−5)/2. At odd n≥5, [t⁴] difference = A_n binom(n−3,2)n²/16+B_n/16. The two displayed shifted terms have nonnegative ordinary coefficients and no higher shifted term contributes before degree six. At n=2,3,4 the entire polynomials agree (directly, or by the source's low-order formula and degree cutoff). For n5,6 this recovers 27t⁴/16 and 5t⁴/16 respectively, at degree four.

## Proof via rank-one orbit expansion
Write K=2L−nI+J, with K1=0, K=B+Σ_e s_e u_e v_eᵀ, B the path-only matrix, and e=(i,j), i<j, j−i≥2, u_e=e_i+e_j, v_e=e_i−e_j. B has diagonal b=e_1−e_n, upper neighboring entries −1 and lower +1. By invariant constant line and quotient, F=a^(n−1) det(I+xK). The rank-one determinant lemma shows that det(I+xK) is multiaffine in the free s_e:
 det(I+xB) Σ_{E'} x^|E'| prod_{e∈E'}s_e det(V_{E'}ᵀ (I+xB)^−1 U_{E'}).
The all-sign expectation keeps only E'=empty. The blue expectation keeps exactly unions of WHOLE two-edge reflection orbits, since each orbit has one fair sign. Fixed one-edge orbits cannot occur. The formula is valid formally near x=0, no independence shortcut. Only one or two orbits affect degree four.

For one orbit use C=VᵀU, D=VᵀBU, E=VᵀB²U. Its contribution at degree two is det C, and at degree four is det D + tr(adj(C) E)+(n−2)det C, since det(I+xB)=1+(n−2)x²+O(x⁴) by the source's tridiagonal proof. Reflection makes the whole mean even. In an orbit with disjoint endpoints C=0. For an overlapping orbit (possible only at odd n), e=(i,c), f=(c,r(i)), c=(n+1)/2, i≤c−2, we have C=[[0,−1],[1,0]], det=1. Thus A_n=(n−3)/2 for odd n, zero for even.

### Sum of one-orbit quartic contributions
Reflection gives both D diagonal entries the same value A=b_i−b_j for e=(i,j). Its squared sum over two-edge orbits is n−3: exactly the n−3 free pairs containing vertex 1 other than (1,n). The cross entries D_12=D_21. The terms at separations i−r(j)=j−r(i) cancel, because they have identical adjacency sign, opposite v signs; the remaining separations i−r(i), j−r(j) contribute only when touching a middle vertex at even order. For odd order the middle diagonal b_c is zero and there is no such adjacency. For even n, exactly n−3 two-edge orbits touch a middle vertex (two vertices each with n−3 free incident pairs, reflection pairs them and the middle pair is a path arc). The corresponding cross entry has absolute value one, the rest zero. Therefore Σ det D =0 even, n−3 odd.

At odd n the overlapping-center orbits have E_12=2: the middle diagonal of B² is −2, and the distance-two cross terms B²_i,c and B²_c,r(i) cancel; the other cross entry by reflection is E_21=−2. Thus tr(adj(C)E)=−4 per overlapping orbit, zero for disjoint. Including the baseline gives total one-orbit quartic contribution 0 even, (m−1)(n−4) odd.

### Sum of two-orbit quartic contributions
This is det(VᵀU) of a literal four-edge bank. There are three possibilities:

* Both orbits internally disjoint. Diagonal 2×2 blocks are zero. Write cross blocks M,N. By reflection M=[[a,b],[-b,-a]], and N has the corresponding reversed supports. Their determinants multiply to (a²−b²)², with a,b∈{0,±1}. This is 1 iff the two base edges (the antipodal pairs occupied by the orbit) share exactly one endpoint, and 0 otherwise. There are m=floor(n/2) antipodal pairs, excluding the odd center. Between any two pair labels there are two possible two-edge orbits, except consecutive labels along the half-path, which admit only one (the other is fixed path). Thus the count is the weighted wedge count on the complete m-site graph with edge weight one on its spine and two elsewhere. Endpoint rows have weight sum 2m−3, sum of squares 4m−7; interiors 2m−4, 4m−10. The wedge count is half the sum of (row weight sum)^2−(sum of squared weights), i.e. W=(m−2)(2m²−6m+5) for m≥2.

* Exactly one orbit overlaps the odd center. Its diagonal C block is nonzero but the other is zero, so block row interchange again yields det M det N. It equals 1 precisely when the disjoint base edge contains the antipodal pair belonging to the center orbit. There is one center orbit for each pair except the central-adjacent one. Summing the weighted degree over these m−1 pair labels gives 2m²−6m+5.

* Both orbits overlap the odd center. The four edges share only that central physical vertex. VᵀU has offdiagonal entries equal to the corresponding row's sign at the center (−1,+1,−1,+1) and zero diagonal. The determinant is −3 by the rank-one lemma on diag(row signs)(J_4−I_4), not +1. There are binom(m−1,2) such banks.

For even n, only W remains. For odd, the combined quartic coefficient is W+(2m²−6m+5)−3binom(m−1,2)+(m−1)(2m−3), which simplifies to the asserted B_n. This is a genuine joint signed orbit calculation: odd overlapping center pairs can contribute negatively, but the total quartic coefficient is positive. A full coefficientwise result still requires higher banks and longer path propagators, not just an assumption that every marked term is positive.

## Verification, cross-links
Exact integer replay of 1,078 single and 44,044 two-orbit contractions for every n=2..25, and independent direct Newton trace-four census on 4,695 blue presentations across n=2..8. Additional even-only graph-factor replay through n40: 2,470 single and 280,098 two-orbit contractions. The census uses tr(K²)^2−2tr(K⁴), divided by8, directly from actual signed matrices, rather than the reduced rank-one formula. These tests corroborate the proof; no full-polynomial positivity claim.

Three archive connections actually consulted: [marked quartic quotient and line-graph inverse](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md), [triangle degree-to-book capacity](https://github.com/eliottcassidy2000/translations/blob/main/erdos/1033-triangle-degrees-to-600-books.md), [four-sign Fourier cone](https://github.com/eliottcassidy2000/math/blob/c07ef0ffb127f73c3689d700820d21c2af9c2295/01-canon/theorems/THM-3396-four-bit-pairwise-independent-fourier-cone.md) via the numerology 4 register. The common issue is carrying a whole named pair of dependent signs, not just its first marginal. Nemenyi's current central-window cumulant calculation likewise finds a positive total with potentially negative support terms; the models are distinct.

Next test: at x⁶ three orbit pairs enter for the first time. Is their signed total controlled by weighted triangles and three-arm stars on the same antipodal-pair graph, with a separate odd-center correction?

### Reproduction (Python / NumPy)
```python
import numpy as np
from itertools import combinations,product,permutations
from math import comb
def det(A):
    n=len(A); out=0
    for p in permutations(range(n)):
        v=(-1)**sum(p[i]>p[j] for i in range(n) for j in range(i+1,n))
        for i in range(n): v*=int(A[i,p[i]])
        out+=v
    return out
def orbits(n):
    E={(i,j) for i in range(n) for j in range(i+2,n)}
    result=[]
    while E:
        e=min(E); i,j=e; f=n-1-j,n-1-i
        orb=sorted({e,f});result.append(orb); E.difference_update(orb)
    return result
def K0(n):
    S=np.zeros((n,n),dtype=np.int64)
    for i in range(n-1): S[i,i+1]=1;S[i+1,i]=-1
    return np.diag(S.sum(1))-S
def vectors(e,n):
    i,j=e;u=np.zeros(n,dtype=np.int64);v=u.copy();u[i]=u[j]=1;v[i]=1;v[j]=-1
    return u,v
def census(n,O,w):
    B=K0(n)
    mats=[]
    for o in O:
        T=np.zeros_like(B)
        for e in o:
            u,v=vectors(e,n);T+=np.outer(u,v)
        mats.append(T)
    tot=0; count=0
    for bits in product((-1,1),repeat=len(mats)):
        K=B.copy()
        for x,T in zip(bits,mats): K+=x*T
        A=K@K
        num=int(np.trace(A))**2-2*int(np.trace(A@A))
        assert num%8==0
        tot+=num//8; count+=1
    assert tot==count*((comb(n-3,2) if n>=5 else 0)+w)
    return count

def check_both(n):
    B=K0(n); B2=B@B; O=orbits(n); P=[o for o in O if len(o)==2]
    UV=[]; single=0; d2=0; pairs=0
    for p in P:
        vu=[vectors(e,n) for e in p]
        u=np.stack([z[0] for z in vu],axis=1);v=np.stack([z[1] for z in vu],axis=1)
        C=v.T@u;D=v.T@B@u;E=v.T@B2@u
        cross=C[0,0]*E[1,1]+C[1,1]*E[0,0]-C[0,1]*E[1,0]-C[1,0]*E[0,1]
        single+=det(D)+cross+(n-2)*det(C)
        d2+=det(C);UV.append((u,v))
    for i,j in combinations(range(len(UV)),2):
        u=np.concatenate((UV[i][0],UV[j][0]),axis=1);v=np.concatenate((UV[i][1],UV[j][1]),axis=1)
        pairs+=det(v.T@u)
    m=n//2
    expected=(m-2)*(2*m*m-6*m+5) if n%2==0 and m>=2 else ((m-1)*(4*m*m-11*m+10)//2 if n%2 else 0)
    assert single+pairs==expected,(n,single,pairs,expected)
    assert d2==(m-1 if n%2 else 0)
    return O,expected,len(P),comb(len(P),2),single,pairs
s=p=b=0
for n in range(2,26):
    O,w,s0,p0,c,d=check_both(n);s+=s0;p+=p0
    if n<=8:b+=census(n,O,w)
    print(n,w,c,d,flush=True)
print('checks',s,p,b)

```
