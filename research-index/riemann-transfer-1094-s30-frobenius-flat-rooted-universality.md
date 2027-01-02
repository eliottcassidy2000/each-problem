# Transfer 1094 — S30: Frobenius-flat rooted universality

## Scope and source
Read the pinned [S30 synthesis](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session30_nonregular_loops_20261022/SYNTHESIS.md), README, decorated-engine README, flat-universality theorem and audit, centering/completion, isospectral metagraph obstruction and random controls. The coefficient 65/8 is inherited for the finite second-order predictor, NOT the actual Hamilton count. Here its sufficient hypothesis is strictly weakened from bounded entries to quadratic mean. The five and 26 audited core tensors are reused, not independently rebuilt.

## 1. Exact all-root energy transport
Let U be the skew sign matrix of a regular tournament of order q=n+1. Set D=U²+qI−J. Then D is symmetric with diagonal zero and D1=0. Delete root r, obtaining S and d=S1. The regular completion in the source is U=[S,-d;dᵀ,0] after putting r last. Direct multiplication yields
 Sd=−1−D_{−r,r},
 B:=S²+(n−1)I=D_{−r,−r}+J+ddᵀ−2I.
In particular
 ||Sd||²=n+Σ_{i≠r}D_ir²,
 Σ_r ||S_r d_r||²=qn+||D||_F²,
 tr U⁴=q²(q−1)+||D||_F².
The last equality follows from U²=J−qI+D and orthogonality to D (tr D=0,D1=0). Thus the parent fourth trace is exactly the total rooted energy excess, not an estimate. If ||D||_F²≤Cq² then for any L>0 at most Cq²/(Ln) roots have ||Sd||²>(1+L)n. For all other roots B has Frobenius norm O(n). This is a global-to-local Markov tariff, not a pointwise promise at every root.

## 2. Stronger formal theorem
For almost-regular S (d_i=±1), replace the original hypotheses by
 ||B||_F²=O(n²), ||Sd||²=O(n).
Then the same formal second-order coefficient holds:
 κ₂/e=1−5/(2n)+65/(8n²)+O(n^(−5/2)).
The original entrywise bounded B condition implies the new one; the converse fails in the construction below.

Proof. Write K=S², t=z/n, Q=tS. On every fixed compact complex disk, ||K||op=O(n), ||Q||op=O(n^−1/2), ||Q||F=O(1). Reuse G=−Q²(I+Q²)^−1, H=Q²(I−Q²)^−1, O=Q(I−Q²)^−1, D0=diag(H−G) (distinct from parent D). The norm bounds in the centering source give uniform O(1/n) entries for all kernels (also on compact disks for sufficiently large n), using Cauchy–Schwarz on rows of Q. Their leading diagonal expansions in the source have individual errors O(n^−2) relative to ±z²/n and, after including the specified n^−2 coefficient, total absolute diagonal error O(n^−2): indeed (K²)_ii=(n−1)²+(B²)_ii and Σ_i(B²)_ii=O(n²); the Neumann remainder is O_op(n^−3). Thus the figure-eight sum through n^−2 is unchanged with O(n^−3) error. H/G offdiagonal Frobenius norms are O(n^−1), since the first offdiagonal term is t²B and the rest has Frobenius norm O(n^−3/2). Their cubic offdiagonal sums are consequently O(n^−3). Also ||O−tS||F=O(n^−1). Replacing O² entrywise in the offdiagonal term −Σ G_ij O_ij² by t² costs O(n^−3), by Cauchy–Schwarz on Goff and O−tS and the O(1/n) entry bound of O+tS. The remaining sum of Goff is −t² Σ B_ij+O(n^−1): indeed Σ_{i≠j}(K²)_ij=||Sd||²−tr K²=O(n³), while the Neumann remainder contributes at most n times its operator norm to 1ᵀR1 and at most n times its operator norm to its trace. Hence the offdiagonal theta term remains z⁴/n²+O(n^−3), using Σ B_ij=n(n−2). Its diagonal part has unchanged z⁶/(3n²) leading term.

The source audit's energy proof for terminal/path/lollipop/dumbbell uses only ||Sd||²=O(n), diagonal error O(n^−2), and operator resolvent control, all present here. In particular ||G1||₂=O(n^−3/2), 1ᵀG1=z²/n+O(n^−3), and D0=−2z²1/n+r, ||r||₂=O(n^−3/2). Thus A₁=−(z²+7z⁴/2)/n+(12z⁴−8z⁶/3)/n²+O(n^−3), as in the source.

For A₂, the four rational propagators have the same leading matrices R_±=(±zS−z²I)/n, Q_++=z²I/n, Q_+−=−z²I/n. Each error has Frobenius norm O(n^−1) (t²B, diagonal scalar adjustment, and higher terms with ||Q||op²||Q||F); each full and leading entry is O(n^−1). Terminal sums, performed first, have the same leading signed d/n and errors O(n^−3/2) entrywise by the audit's energy argument. For a weight-two core with v internal free indices and E=v+2 factors after summing leaves, inserting a terminal error costs O(n^−5/2). Inserting a nonloop error costs O(n^−3), since its entry absolute sum ≤n||error||F=O(1), with n^(v−2) unconstrained indices and E−1 other factors O(n^−1). A loop error costs O(n^−5/2) using diagonal absolute sum ≤√n||error||F=O(n^−1/2). This telescoping estimate applies to all 26 finite cores, regardless of repeated parallel edges. Once leading matrices are inserted, collision removal and the residual signed-edge contraction are exactly those in the archive audit: ||S||op=O(√n) gives n^−1/2 gain for an unpaired edge, and odd d parity cancels by Σd_i=0 for the remaining empty graph. Thus A₂=(7z⁴+26z⁶)/n²+O(n^−5/2).

Finally tr S⁶=−n(n−1)³−3(n−1)tr B²+tr B³=−n⁴+O(n³), since ||B||op≤||B||F=O(n) and tr B²=O(n²). The determinant vacuum is unchanged through n^−2, higher traces O(n^−4). All estimates are uniform on slightly enlarged disks, allowing Cauchy estimates for the finitely many Euler derivatives. The same audited inverse-factorial algebra gives the asserted coefficient. This says nothing about the omitted infinite core tail at z=1.

## 3. A strict physical extension, not merely a norm relaxation
Start with a doubly regular U of order q≡3 mod4 (e.g. infinitely many Paley primes). Choose two sites v,w. Their common out and in neighborhoods A,B have size (q−3)/4. Greedily pair a∈A,b∈B with a→b; at termination the unmatched sets of equal size l have every cross arc reversed. Since ||U||op=√q, l²≤√q l, so l≤√q. Reverse the directed triangles (v,a,b) along a maximal matching. This preserves regularity. The sparse perturbation E has O(q) nonzero entries, hence ||E||F=O(√q). Therefore ||(U+E)²+qI−J||F≤2||U||op||E||F+||E||F²=O(q). But the (v,w) entry of this defect equals 4r, where r is the matching size, since each of the 2r endpoints had matching signs at v,w and the v sign flips while the w sign is unchanged. Thus 4r≥q−3−4√q. For at least half of all roots the rooted energy condition follows by the bound in §1 with L sufficiently large independent of q. Excluding v,w still leaves linearly many roots. Each resulting almost-regular board retains the diverging offdiagonal B_vw (the adjustment J+ddᵀ is bounded), so the old entrywise-flat hypothesis fails but the new theorem applies.

## 4. Exact checks and connections
Integer matrix replay: all 26 labeled regular tournaments of q=3,5 (126 total rooted cards), and base/perturbed Paley q=7,11,19,23,31,43,47,59,67,71,79,103,127,131,163,199. For each root checked the entire completion defect identity, exact score energy and summed fourth-trace identity. At q=199 the matching has 49 pairs, defect entry 196, squared Frobenius norm 314560. This is only a finite test of the algebra/physical family, not a full predictor replay. Constructive proof above is independent of these checks.

Cross-links: [signed local Gram](https://github.com/eliottcassidy2000/abstract-structures/blob/main/tracks/ramanujan-local-gram.md) distinguishes entrywise and genuine quadratic reads; [marked operator-norm translation](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/regular-unweighted-tournament-operator-norm.md) retains a chosen compression, not just spectrum; [root/converse Burnside sizing](https://github.com/eliottcassidy2000/math/blob/d10cf4dd6a0311427b4c003cb04651655e4ebc95/research/first-42-tournament-sizing-root-converse-burnside.md), consulted through the first-42 atlas, distinguishes marked roots from unrooted class counts. Ramanujan's recent named aggregate-writhe quadratic obstruction likewise distinguishes score energy from arbitrary scalar read. No GRH, Chan–Pak or uniform exact-H theorem follows.

Next: can the aggregate fourth trace provide more than Markov localization by bounding the number of bad rooted energy defects, or meaningfully constrain the actual high-degree forest tail?

### Reproduction (Python/NumPy)
```python
import numpy as np
from itertools import combinations
from math import isqrt

def verify(U):
    q=len(U); n=q-1
    assert np.all(U+U.T==0) and np.all(U.sum(axis=1)==0)
    D=U@U+q*np.eye(q,dtype=np.int64)-np.ones((q,q),dtype=np.int64)
    assert np.all(D.sum(axis=1)==0)
    energy=int(np.sum(D*D))
    assert int(np.trace((U@U)@(U@U)))==q*q*n+energy
    acc=0
    for r in range(q):
        S=np.delete(np.delete(U,r,axis=0),r,axis=1); d=S.sum(axis=1)
        assert np.all(np.abs(d)==1)
        w=S@d; dr=np.delete(D[:,r],r)
        assert np.all(w==-1-dr)
        acc+=int(w@w)
        assert int(w@w)==n+int(dr@dr)
        B=S@S+(n-1)*np.eye(n,dtype=np.int64)
        target=np.delete(np.delete(D,r,axis=0),r,axis=1)+np.ones((n,n),dtype=np.int64)+np.outer(d,d)-2*np.eye(n,dtype=np.int64)
        assert np.array_equal(B,target)
    assert acc==q*n+energy
    return energy

count=0
for q in (3,5,7):
    for m in range(1<<(q*(q-1)//2)):
        U=np.zeros((q,q),dtype=np.int64)
        for j,(a,b) in enumerate(combinations(range(q),2)):
            U[a,b]=1 if m>>j&1 else -1; U[b,a]=-U[a,b]
        if not np.all(U.sum(axis=1)==0): continue
        verify(U); count+=1
    print('census q',q,'cumulative regular',count,flush=True)
    if q==5: break
for q in (7,11,19,23,31,43,47,59,67,71,79,103,127,131,163,199):
    qr={j*j%q for j in range(1,q)}
    U=np.array([[0 if i==j else 1 if (j-i)%q in qr else -1 for j in range(q)] for i in range(q)],dtype=np.int64)
    assert verify(U)==0
    A=[x for x in range(2,q) if U[0,x]==U[1,x]==1]
    B=[x for x in range(2,q) if U[0,x]==U[1,x]==-1]
    assert len(A)==len(B)==(q-3)//4
    V=U.copy(); matched=0
    for a in A:
        b=next((b for b in B if U[a,b]==1),None)
        if b is None: continue
        B.remove(b); matched+=1
        for i,j in ((0,a),(a,b),(b,0)):
            V[i,j]*=-1; V[j,i]*=-1
    D=V@V+q*np.eye(q,dtype=np.int64)-np.ones((q,q),dtype=np.int64)
    assert D[0,1]==4*matched
    assert len(B)**2<=q
    e=verify(V)
    print(q,matched,int(D[0,1]),e,flush=True)

```
