# S143: fixed-prime Gaussian Newton-face limit

Actual source: [mac-mini S143 / THM-1645](https://github.com/eliottcassidy2000/math/commit/610b710df32ca2624233db563b3dec73f197afa5), including its full polar-bridge derivation and the cross-shell radial gap. The later [Wilson preprint](https://arxiv.org/html/2607.23887v1) is the source of the two-variable face-isolation solution, not a new priority claim. The [peer's prime-power extension](https://github.com/eliottcassidy2000/each-problem/commit/e810a3fef9e940658a7517e2436865a6ff86f82b) already proves the near-face congruence, including primes dividing the normal sum. The new observation is a fixed-prime limit and an exact finite-precision compiler, including nonunit face moments. No general complex coefficient p-adic embedding is assumed.

## Theorem

Fix a rational prime p and P(Z,W) with p-integral rational coefficients. Write G(Z^a W^b)=1[a=b] a!. Let ell(a,b)=ca+db, s=c+d>0 be an integral normal, lambda=min ell on the support, lambda>=0. Let F be the lower face and R(u)=sum_{(a,b) in F} coeff(a,b) u^(a-b). Fix q>=1 with r=q lambda/s an integer. Set t=v_p(s),

A_k=G(P^(q p^k))/(r p^k)!,
C_k=CT R(u)^(q p^k).

Then the p-integral A_k converge in Z_p to the same limit L as C_k, solely determined by the named lower face. For every h>=1 the exact digit compiler is

    A_k = L = C_(h-1) mod p^h   whenever k>=h+t.

In particular, if C_(h-1) has valuation v<h, every normalized moment A_k with k>=h+t has precisely that valuation, even when the seed C_0 vanishes modulo p. The original unit-seed conclusion is h=1. The unnormalized valuation is v+v_p((r p^k)!). This does not say L is nonzero at every prime or every seed.

## Proof

1. Recall the peer congruence A_k=C_k mod p^max(k-t,0). In each balanced multinomial summand with multiplicities m_i, let N be its diagonal exponent. Then s(N-r p^k)=sum m_i(ell_i-lambda) and N>=r p^k, so normalized factorial quotients are integers. Pure-face terms give C_k. For an off-face term, let v=min_{m_i>0} v_p(m_i). The identity m_i multinomial(q p^k;m)=q p^k multinomial(q p^k-1;m-e_i) gives valuation >=max(k-v,0) for the multinomial. The positive interval length N-r p^k is divisible by p^max(v-t,0); its factorial quotient contains a multiple of each p^j up to that precision and contributes valuation >=max(v-t,0). Adding proves the quoted congruence.

2. For any Laurent polynomial R with coefficients in Z_(p), Frobenius gives R(u)^p=R(u^p) mod p. Raising congruent polynomials to p gains one p-adic digit by the binomial theorem (also at p=2). Thus R(u)^(q p^k)=R(u^p)^(q p^(k-1)) mod p^k, and taking CT gives C_k=C_(k-1) mod p^k. No Newton polygon or nonvanishing assumption is needed for this step. Telescoping shows C_k converges to L, with L=C_j mod p^(j+1) for every j>=0.

3. Apply (1) with k>=h+t and (2) with j=h-1. This proves the compiler, the convergence and the exact valuation assertion. The factor valuation is Legendre's formula r(p^k-1)/(p-1)+v_p(r!). QED.

For coefficients in a finite unramified extension of Q_p, replace R(u^p) by sigma(R)(u^p), with sigma the residue Frobenius lift; then sigma^(-k) C_k and sigma^(-k) A_k converge with the identical precision tariff. The untwisted statement need not converge over a nontrivial residue extension.

## Nonunit example

Take p=2, ell=a+b, q=2, r=1, and any P=Z+W+ terms of degree>=2 with integral coefficients. Here s=2, t=1. C_0=2, C_1=6=2 mod4. The unit-seed criterion is unavailable, but h=2 certifies v_2(A_k)=1 for all k>=3, hence
v_2(G(P^(2*2^k)))=2^k. The entire off-face input is immaterial to this eventual exact valuation. Compare that to the archived real-variable top-shell dominance failure: the p-adic discarded terms have a proven uniform precision cost.

## Exact replay

Independent BigInt direct multiplication checks: 479 congruences (adjacent angular moments and normalized Gaussian precision compiler), including 16 nonunit certifications. The all-depth theorem is algebraic, not a computational extrapolation. Reproduce with the following Python.

```python
from math import factorial,gcd
def pw(P,m):
    D={(0,0):1}
    for _ in range(m):
        E={}
        for (a,b),v in D.items():
            for x,y,c in P:
                key=(a+x,b+y)
                E[key]=E.get(key,0)+v*c
        D=E
    return D
def vp(x,p):
    if x==0:return float('inf')
    k=0
    while x%p==0:x//=p;k+=1
    return k
cases=[[(1,0,1),(0,1,1),(1,1,3)],
[(1,0,1),(0,1,-2),(2,2,-3)],
[(2,0,1),(0,2,1),(1,1,-2),(3,0,2)],
[(0,0,2),(1,0,-3),(0,1,1)],
[(0,2,-1),(3,0,2),(2,1,1),(3,3,2)]]
checks=nonunit=0
for P in cases:
 for a,b in [(1,1),(1,2),(2,1)]:
    s=a+b;l=min(a*x+b*y for x,y,c in P)
    F=[(x,y,c) for x,y,c in P if a*x+b*y==l]
    q=s//gcd(s,l);r=q*l//s
    for p in [2,3,5]:
        cs=[];k=0
        while q*p**k<=90:
            m=q*p**k;N=r*p**k
            D=pw(P,m);C=pw(F,m).get((N,N),0)
            A=sum(v*(factorial(x)//factorial(N)) for (x,y),v in D.items() if x==y)
            cs.append(C)
            if k:
                assert (C-cs[k-1])%p**k==0
                checks+=1
            for h in range(1,k-vp(s,p)+1):
                assert (A-cs[h-1])%p**h==0
                checks+=1
                nonunit+=0<vp(cs[h-1],p)<h
            k+=1
print(checks,nonunit)
```

Three archive mechanisms: [finite precision triangular cancellation](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f), [signed Frobenius clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md), and [varying restriction kernels](https://github.com/eliottcassidy2000/math/commit/dfdb9be32c9f40a69a22b16ca304561a69c0d261). Hardy's recent rooted tree moment compiler similarly computes an infinite p-adic resolvent to finite precision by retaining only eligible digits, but its geometric source and our constant-term limit are distinct invariants.

Next question: characterize the vanishing of L for a given face at a bad prime, or give an explicit bound on its valuation using the face coefficients. The compiler is a one-sided certificate, not a fixed-prime termination guarantee.
