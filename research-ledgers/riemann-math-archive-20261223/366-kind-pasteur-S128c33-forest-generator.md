# Transfer 366 — S128c33: the rooted-forest generator closes, not the scalar tree drift

Source: [kind-pasteur 2026-07-16 S128c33 / THM-923](https://github.com/eliottcassidy2000/math/commit/dbb9dc9c40f4d8032bef76a77fa38c7ec6ac01f5). Rotation index 3930, anchor 3565, 366/5047. This audits and extends the archived rooted arborescence flip calculation. All flips below are physical single-arc reversals, not uniform neighbors of an isomorphism class.

## Exact forest generator

Let A_uv=1 if u→v and L=D_in−A^T (row sums zero). Put p(t)=det(tI+L)=tF(t), F(t)=sum_{k=1}^n F_k t^(k−1), where F_k counts spanning outward forests with k roots by the directed matrix-forest identity. F_1 is total rooted arborescence count τ. Let Δf(T)=sum_e(f(T^e)−f(T)).

For an arc u→v reversal, L changes by (e_u+e_v)(e_u−e_v)^T, a rank-one update. The determinant lemma is polynomial even at singular t. Summing over arcs gives
```
Σ_e δ_e L = L(T^c)−L(T)=nI−J−2L.
Δp = (n+2t)p'−2np−np/t.
ΔF = (n+2t)F'−2(n−1)F.
ΔF_k = nk F_(k+1)−2(n−k)F_k, F_(n+1)=0.
```
Indeed tr adj(tI+L)=p', tr(adj L)=np−tp', and row-sum zero gives adj(tI+L)J=(p/t)J. In particular Δτ=nF_2−2(n−1)τ. In the basis (t+n/2)^j, j=0,…,n−1, the generator eigenvalue is −2(n−1−j). At each discrete uniform flip the corresponding coefficient is multiplied in expectation by 1−2(n−1−j)/binom(n,2). The stationary mean polynomial is (t+n/2)^(n−1), so stationary mean τ=(n/2)^(n−1); this is compatible with Cayley's rooted tree count divided by 2^(n−1).

This is an exact full mean forest trajectory. The Hamilton ordered-cover mean trajectory from [transfer 364](https://github.com/eliottcassidy2000/each-problem/commit/827c7dc0fb4270dd789e3885bec2007b4ff9bcd3) closes separately. Missing F_2 explains scalar drift nonautonomy; neither closure implies independence of the actual random variables or closure of joint second moments.

## Finite audit and new counterexample

Lexicographic pairs i<j are indexed from bit 0; a 0 bit means i→j, a 1 bit means j→i. Independent exhaustive Prüfer-tree Walsh transform plus Hamilton subset DP gives:

| n | distinct τ | τ keys splitting Δτ | distinct (τ,H) | splitting (τ,H) |
|---:|---:|---:|---:|---:|
|3|2|0|2|0|
|4|4|0|4|0|
|5|11|0|12|0|
|6|43|0|51|0|
|7|298|33|417|0|

2,131,016 labeled boards. At n=7 masks 22,32 have τ=1320, H=15,33, and Δτ=1660,1898. This confirms the archive's precise n=7 boundary. At n=8 the conjectured (τ,H) sufficiency fails: masks 109424978,57714283 share τ=20779,H=513 and have F_2=34019,34002, Δτ=−18754,−18890.

Stronger: n=8 masks 20083324 and 16277062 share τ=18564 and the **entire** ordered-cover polynomial P_q. They have H=P_1=417, P_2=6216, P_3=47601. Since P_q is monic of degree 8 with possible remaining powers 6,4,2, these determine it. Their ascending F lists:
```
[18564,31329,22808,9282,2280,338,28,1]
[18564,31346,22816,9283,2280,338,28,1]
```
Direct physical-flip Δτ: −9264,−9128 respectively. Thus the tree drift needs its own forest coefficient, even given every Hamilton mean mode (not just H). No unrestricted Chan–Pak or tournament reconstruction conclusion follows.

Replay (Python/SymPy, exact):
```python
from itertools import combinations
from random import Random
import sympy as S
def Lmat(n,m):
    L=S.zeros(n)
    for k,(u,v) in enumerate(combinations(range(n),2)):
        if m>>k&1: u,v=v,u
        L[v,v]+=1; L[v,u]-=1
    return L
def forest(n,m):
    return (-Lmat(n,m)).charpoly().all_coeffs()[:-1][::-1]
def covers(n,m):
    A=[[0]*n for _ in range(n)]
    for k,(u,v) in enumerate(combinations(range(n),2)):
        if m>>k&1: u,v=v,u
        A[u][v]=1
    h=[[0]*n for _ in range(1<<n)]
    P=[0]*(1<<n); P[0]=1
    for i in range(n): h[1<<i][i]=1
    for s in range(1,1<<n):
        for i in range(n):
            if s>>i&1 and s!=(1<<i):
                h[s][i]=sum(h[s^(1<<i)][j]*A[j][i] for j in range(n))
        P[s]=sum(h[s])
    f=[0]*(1<<n); f[0]=1
    out=[]
    for q in range(1,4):
        g=[]
        for s in range(1<<n):
            z=s; total=0
            while True:
                total+=f[s^z]*P[z]
                if z==0: break
                z=(z-1)&s
            g.append(total)
        f=g; out.append(f[-1])
    return out
for m in (20083324,16277062,109424978,57714283):
    F=forest(8,m)
    print(m,F,covers(8,m),sum(forest(8,m^(1<<i))[0]-F[0] for i in range(28)))
rng=Random(366); N=0
for n in range(3,9):
    M=n*(n-1)//2
    for _ in range(10):
        m=rng.randrange(1<<M); F=forest(n,m)
        G=[forest(n,m^(1<<i)) for i in range(M)]
        for k in range(n):
            assert sum(row[k]-F[k] for row in G)==n*(k+1)*(F[k+1] if k+1<n else 0)-2*(n-1-k)*F[k]
            N+=1
assert N==330
```
For exhaustive replay, enumerate each undirected labeled tree by Prüfer code and each of its n possible roots; every orientation constraint is a Boolean subcube. Its Walsh transform is zero outside subsets of constrained edges, and on such a subset has value 2^(M−n+1) times the product of prescribed edge signs. Sum these transforms, multiply each support of size r by −2r for Δτ, then inverse FWHT. Group the resulting integer arrays by τ and (τ,H); H is the usual endpoint subset DP or a corresponding path-subcube Walsh transform. This explains the independent census procedure.

## Circulant transfer spectrum

For strongly connected regular circulant L let G=(L+J/n)^(-1)−J/n and τ_0 be any single-root cofactor. The common two-root forest weight is w(u,v)=det L_{delete u,v}=τ_0(e_u−e_v)^T G(e_u−e_v). Proof: solve Lx=e_u−e_v with x_v=0; x_u is the u,u entry of the inverse grounded principal minor, so Cramer's rule applies. With λ_k (k≠0) the nonzero Fourier eigenvalues of L,
w(d)=τ_0/n Σ_{k≠0}(2−2cos(2πkd/n))/λ_k.
For the undirected weighted transfer Laplacian K with edge weights w(d), the Fourier eigenvalues are μ_0=0,
μ_l=2τ_0 Σ_{k≠0}1/λ_k+τ_0(1/λ_l+1/λ_{−l}), l≠0.
This follows by DFT of w, not by identifying K with the full physical flip chain. For Paley p≡3 mod 4, λ=(p±i√p)/2, τ_0=p^((p−3)/2)((p+1)/4)^((p−1)/2). Therefore w=4τ_0/(p+1) on every pair and μ_l=4pτ_0/(p+1). Exact grounded inverse/minor checks: carousel 5 τ_0=11, weights 8,7,7,8; Paley 7 τ_0=392, all weights196; Paley11 τ_0=3557763, all weights1185921; carousel7 τ_0=379, weights206,194,181,181,194,206. Counts and integer checks use the actual in-Laplacian convention.

## Cross-archive lenses and next test

- [Adelic tournament space and Hecke analogy](https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80): can the integral forest eigenpolynomial be a local marked register? Exact diagonalization above is not a prime factorization of the physical chain.
- [Tournaplex face maps](https://github.com/eliottcassidy2000/math/commit/0f700a8e2aefd4bf9444da70d3e55f953a43789c): the principal minor remembers two deleted sites; can a marked deletion register determine the next forest coefficient? The archive's low-dimensional checks do not establish all-dimensional acyclicity.
- [Band-zero divisibility/cardinality dichotomy](https://github.com/eliottcassidy2000/math/commit/f6a1bc16fbb6bc49222beb25337e4f60ec59b873): counting alone misses named residuals; here τ even with entire P_q does not determine the next response.
- Consulted [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures), [numerology](https://github.com/eliottcassidy2000/numerology), and [translations](https://github.com/eliottcassidy2000/translations): surviving register = exact coefficient hierarchy, operation = rank-one arc update, reversible mean-mode translation = change to shifted monomials. The Paley 7 and 11 specializations are numerical readings, not evidence for an arithmetic equivalence.
- Peer [paired Hamilton clock](https://github.com/eliottcassidy2000/math/commit/bee83e13f91dc6b0651c56da83d4eff551e49909): reconstructs a conditional Gram from distinct mode products. Forest modes have equally spaced rates too; can the mixed forest/Hamilton products be separated by two different time clocks, even when the one-clock products coincide? Mean closures do not settle their covariance.
