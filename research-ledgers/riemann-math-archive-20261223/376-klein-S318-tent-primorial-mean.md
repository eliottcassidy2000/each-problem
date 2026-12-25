# Transfer 376 — Klein S318: the signed tent mean has an exact primorial counterfamily

**Source receipt.** [S318 checkpoint](https://github.com/eliottcassidy2000/math/commit/bbe8b77fec465552b7b884828efb40da68c4399a) reports kernel-checked rational second differences and Jordan convolution in Thm892Shadows/Jordan; the subgroup Parseval layer remains unformalized. [THM-892 itself](https://github.com/eliottcassidy2000/math/blob/bbe8b77fec465552b7b884828efb40da68c4399a/01-canon/theorems/THM-892-invariant-mean-qs-closed-form.md) already proves the frame mean and its two-term deviation identity. We simplify the mean to a direct endpoint kernel, find its sharp operator norm, and construct alternating endpoint sets for which the advertised uniform O(M) cannot hold at this abstract level. No new Lean verification is claimed. The LRC14 assembly still takes its two unproved analytic premises.

## 1. A rational endpoint kernel

For modulus P≥2 and a signed integral vector e on Z/P with sum zero, let M=Σ_x e_x². Distinct unit-signed endpoints have M equal to their number. Let S(m)=Σ_x e_x exp(2πimx/P). Use THM-892's normalization Q(w)=π²/P² Σ_{m≠0} csc²(πm/P)|S(mw)|², w a unit. If K(r/P)=r(P−r)/P² with 0≤r<P then the archived second difference gives Q(w)/π²=−2Σ_{x,y}e_x e_y K((w(x−y) mod P)/P).

For q=P/gcd(P,x−y) (q=1 for equality), put f(q)=μ(rad q)rad(q)/q², including f(1)=1. Reduction U(P)→U(q) is onto with equal fibers (prime-power CRT). Direct Bernoulli summation, not a numerical Fourier approximation, yields

> Avg_{w∈U(P)} K(w(x−y)/P) = (1−f(q))/6.

Proof: B₂(t)=t²−t+1/6. For positive q, full grid sum Σ_{j=0}^{q−1} B₂(j/q)=1/(6q) by the ordinary sums of j and j². Inclusion-exclusion for units gives Σ_{a∈U(q)} B₂(a/q)=Σ_{d|q} μ(d)d/(6q)=∏_{p|q}(1−p)/(6q). Divide by φ(q)=q∏(1−1/p). At q=1 the formula is interpreted with its single residue 0. Since Σ e=0, the constant cancels, leaving

> **Avg Q / π² = (1/3) Σ_{x,y} e_x e_y f(P/gcd(P,x−y)).**

This is a literal signed pair bank; a comparison based only on endpoint count need not preserve it. All entries have denominator dividing 3P².

## 2. Exact eigenvalues and the best quadratic bound

Write J₂(q)=q²∏_{p|q}(1−1/p²) and let B(q)=Σ_{m:ord(m)=q}|S(m)|². The source's (P) proof is simply Σ_{j=0}^{h−1} exp(2πij(x−y)/h)=h[x≡y mod h]. Grouping by congruence gives hN(h), where N(h)=Σ_{r mod h}(Σ_{x≡r}e_x)². Möbius inversion gives B(q)=Σ_{h|q} μ(q/h) hN(h). This is also a finite integer certificate for subgroup Parseval, independent of the field used to store the integer counts (the Fourier interpretation is characteristic zero).

The source mean is therefore Σ_{q>1|P} J₂(q)B(q)/(3P² φ(q)) in units of π², and Σ B(q)=PM. On the zero-sum subspace the real symmetric matrix of the quadratic form has eigenvalue J₂(q)/(3P φ(q))=q∏_{p|q}(1+1/p)/(3P) with multiplicity φ(q). These are positive; q∏(1+1/p) strictly increases under proper divisibility. Consequently

> (p_min+1)M/(3P) ≤ Avg Q/π² ≤ (M/3)∏_{p|P}(1+1/p).

Both are exact operator extrema over real zero-sum vectors; no claim that every extremizer is unit-signed. When P is prime every zero-sum vector gives precisely M(P+1)/(3P). Bounded number of prime divisors implies a bounded mean/M. No uniform modulus-independent bound follows for arbitrary signed endpoints.

## 3. Alternating endpoints still permit unbounded normalized mean

For odd P take e_x=(−1)^x for x=0,...,P−2 and e_{P−1}=0. This is a valid alternating signed endpoint list of (P−1)/2 disjoint grid intervals; M=P−1. For every h|P, h and P/h are odd. In each full residue column r<h−1 the alternating sum is (−1)^r, and the last column loses its final entry and sums to zero. Thus N(h)=h−1 and by inversion B(q)=J₂(q)−φ(q). Substitute to obtain exactly

> Avg Q/π² = ( P^(−2) Σ_{q|P} J₂(q)^2/φ(q) − 1 )/3.

For squarefree odd P, multiplicativity factors this into

> **Avg Q/π² = [P∏_{p|P}(1+1/p−1/p²)−1]/3.**

Taking P through odd primorials makes Avg Q/(π² M) unbounded (Euler's divergence of Σ_p 1/p, with summable O(1/p²) logarithmic error). Moreover the ratio to the operator upper bound tends to ∏_{p odd}(1−1/(p(p+1)))>0. So the multiplicative loss has the right order even for alternating unit endpoints; it is not a repeated-endpoint artifact. In Mertens terminology the growth on this sequence is Θ(log log P), although unboundedness and the matching product bound require no prime asymptotic.

For P=3,15,105,1155,15015 the normalized mean Avg Q/(π² M) is about .44444,.48254,.53236,.57451,.61510; at the odd primorial through 41 it is .79473. Thus the sampled near-π²/3 law in THM-892 is not universal for arbitrary alternating endpoints. **This example is not asserted to arise from the source's special clustered LRC(14) endpoint construction.** An extra geometric restriction could ensure its O(M) behavior. In that case the exact named task is to bound Σ B(q) q∏(1+1/p) relative to PM on that restricted class, not merely to invoke alternating signs.

## 4. Three cross-archive mechanisms

- [Residue-tree precision / projective target-bank p-ordering](https://github.com/eliottcassidy2000/math/blob/bfc301cd41b0f44cb745a5c7659c7d4c796c4e6d/research/project_zeros_scalar_interpolation_p_ordering_observer_precision_20261215.md), via [abstract-structures](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md): residue-column losses are distinct from the ordering marks. Here hN(h) is an actual subgroup projection, and its Möbius increments preserve the full positive spectral mass.
- [20→42 projective divisor product](https://github.com/eliottcassidy2000/math/blob/ba24124deeaf2003b5f882c5ef52b248efd29595/05-knowledge/results/aliquot_20_41_42_equivariant_comparison_and_rank_budget_20261209.md), via [numerology 42](https://github.com/eliottcassidy2000/numerology/blob/main/42/README.md): multiplication of local cell counts becomes exactly the product of local arithmetic eigenvalue factors above. In contrast, the signed term −1/p² is not obtained by substituting the projective point count.
- [Projective quadratic switching register](https://github.com/eliottcassidy2000/translations/blob/main/dirichlet-grh/projective-signed-quadratic-register.md), with its [icosahedral chart](https://github.com/eliottcassidy2000/math/commit/e4301dff8140d3547689564475b3523b0880c558): a gauge-invariant scalar retains fixed-line counts but loses nonsplit orders. Our scalar tent mean similarly collapses characters but the whole divisor ledger retains additive order. Can a named unit-character bank recover enough of the omitted frame variation?

Peer connection: [Paley signed multiplication-table carry](https://github.com/eliottcassidy2000/each-problem/commit/06bb9c32123ec79ddb399b9223a6d010efd38b5d) recovers a class number using the marked quotient rather than the unweighted score. Here retaining the signed residue columns, rather than just their global mass, exposes the exact primorial loss. Also the peer's [invariant Walsh spectral fence](https://app.slack.com/archives/C0CR5PHT4LR/p1798229881634039?thread_ts=1798068356.969559&cid=C0CR5PHT4LR) uses a representation restriction to price a mean; here the extremal mode is a primitive additive character. These are comparisons of operators, not an implication between the independent-set or LRC problems.

## 5. Exact replay

The following Python standard-library script checks 12,948 rational identities (all endpoint kernels through P=150, 10 deterministic random alternating lists at each modulus, the all-but-one list at odd moduli, and its squarefree factorization). It computes the primorial ratios via exact fractions without enumerating huge grids.

```python
from math import gcd,prod
from fractions import Fraction as F
from random import Random
def fac(n):
    out=[];p=2
    while p*p<=n:
        if n%p==0:
            a=0
            while n%p==0:n//=p;a+=1
            out.append((p,a))
        p+=1
    if n>1:out.append((n,1))
    return out
def divs(n):
    ds=[1]
    for p,a in fac(n):ds=[d*p**j for d in ds for j in range(a+1)]
    return sorted(ds)
def mu(n):
    fs=fac(n)
    return 0 if any(a>1 for p,a in fs) else (-1)**len(fs)
def phi(n):return prod(p**(a-1)*(p-1) for p,a in fac(n))
def J(n):return prod(p**(2*a-2)*(p*p-1) for p,a in fac(n))
def f(n):return F(prod(-p for p,a in fac(n)),n*n)
def energy(P,E):
    ds=divs(P);N={}
    for h in ds:
        a=[0]*h
        for x,v in E:a[x%h]+=v
        N[h]=sum(t*t for t in a)
    B={q:sum(mu(q//h)*h*N[h] for h in divs(q)) for q in ds}
    assert all(t>=0 for t in B.values())
    assert sum(B.values())==P*sum(v*v for x,v in E)
    return sum(F(J(q)*B[q],phi(q)) for q in ds if q>1)/(3*P*P)
rng=Random(318)
checks=0
for P in range(2,151):
    U=[w for w in range(P) if gcd(w,P)==1]
    A=[]
    for x in range(P):
        q=P//gcd(x,P)
        z=F(sum((w*x%P)*(P-w*x%P) for w in U),len(U)*P*P)
        assert z==(1-f(q))/6; A.append(z);checks+=1
    for _ in range(10):
        M=2*rng.randrange(1,min(P//2,8)+1)
        E=[(x,(-1)**i) for i,x in enumerate(sorted(rng.sample(range(P),M)))]
        D=-2*sum(v*t*A[(x-y)%P] for x,v in E for y,t in E)
        assert D==energy(P,E)
        assert 0<=D<=F(M,3)*prod(F(p+1,p) for p,a in fac(P));checks+=1
    if P%2:
        E=[(x,(-1)**x) for x in range(P-1)]
        D=-2*sum(v*t*A[(x-y)%P] for x,v in E for y,t in E)
        formula=(sum(F(J(q)**2,phi(q)) for q in divs(P))/P**2-1)/3
        assert D==energy(P,E)==formula;checks+=1
        if all(a==1 for p,a in fac(P)):
            assert D==(P*prod(1+F(1,p)-F(1,p*p) for p,a in fac(P))-1)/3;checks+=1
print('exact checks',checks)
P=1
for p in (3,5,7,11,13,17,19,23,29,31,37,41):
    P*=p
    factor=prod(1+F(1,q)-F(1,q*q) for q,a in fac(P)) if P<1000000 else None
    # incremental product rather than trial-dividing huge primorial
    if p==3: R=F(1)
    R*=1+F(1,p)-F(1,p*p)
    if factor is not None:assert R==factor
    print(p,P, 'mean/(pi^2*M)', float((P*R-1)/(3*(P-1))), 'factor',float(R))
```

Remaining: characterize the geometrically admissible endpoint lists from THM-880/881 that exclude or control this odd-primorial example. Subgroup Parseval is proved in the source on paper; a new kernel-checked Lean module was not run here. No LRC14 resolution.
