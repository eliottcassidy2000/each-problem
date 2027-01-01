# Sharp prime-phase channel ranges and the exact marked occupancy register

Source [HYP-2662](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2662-lrc14-far-delta-galois-phase.md) and [actual phase scout](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/lrc14_far_delta_galois_phase_codex_s38.py), codex S38. The intra-quadratic residual now has an explicit best possible primitive oscillation and an equivalent physical marked-mass formula. No uniform LRC sector cap is asserted.

For odd prime p, let G(y) be the periodic primitive of 1_[0,1/p)(y)-1/p, normalized by G(0)=0. For s!=0 mod p define

    A(y) = sum_(s!=0) G(y-s/p)/(p-1),
    Q(y) = sum_(s!=0) chi(s)G(y-s/p)/(p-1),
    R_s(y) = G(y-s/p)-A(y)-chi(s)Q(y),

where chi is the Legendre character. The whole channel bank is continuous piecewise linear with vertices j/p. Write osc(f)=max f-min f.

**Theorem.**
    osc(G)=(p-1)/p^2,
    osc(A)=1/p^2,
    osc(Q)=(max S_j-min S_j)/(p(p-1)),
    osc(R_s)=(p-3)/(p(p-1)),

where S_j=sum_(i=0)^(j-1) chi(i), j=0..p. The quantities are exact, not independent upper bounds. At p=7 these are 6/49, 1/49, 1/21, 2/21 respectively. The residual disappears only at p=3; for p>=5 its pointwise oscillation remains on the raw 1/p scale.

## Proof

At a point in the j-th sector (j/p,(j+1)/p), G(y-s/p)'=1_{j=s}-1/p. Hence

    A' = 1_{j!=0}/(p-1)-1/p,
    Q' = chi(j)/(p-1),
    R_s' = 1_{j=s} - (1_{j!=0}+chi(s)chi(j))/(p-1).

The first oscillation follows from G's triangular graph. The trace derivative is -1/p on sector0 and +1/[p(p-1)] elsewhere, giving 1/p^2. Integrating the quadratic derivative between consecutive vertices gives exactly the partial sums. The residual derivative is positive only in its own marked sector s, with value (p-3)/(p-1); in each other same-quadratic-class sector it is -2/(p-1); elsewhere zero. Thus the full rise within the single width-1/p positive sector equals its entire oscillation, proving the last expression. Sharp values occur at physical sector vertices.

## Marked physical mass identity

For any union of disjoint named one-missed-sector intervals I_i=(a_i,b_i), each labelled s_i!=0, let P be their total mass. At integer far speed w, let D be the mass where {wt} lies in the particular missed sector s_i, C the mass where it lies in ANY sector of the same quadratic class as s_i, and Z the mass where it lies in sector0. These are literal named joint occupancy masses (0<=D<=C<=P-Z). For the four endpoint sums divided by w, integration of the same derivatives gives exactly

    Delta_raw = D-P/p,
    Delta_trace = (P-Z)/(p-1)-P/p,
    Delta_quad = [2C-P+Z]/(p-1),
    Delta_residual = D-2C/(p-1).

The residual is therefore the disparity between the individually missed sector and the average of its own quadratic class. No aggregate QR/NQR mass determines it. In particular, for each interval of length l,

    -min(2l/(p-1), osc(R)/w)
        <= Delta_residual(interval)
        <= min((p-3)l/(p-1), osc(R)/w).

Summation gives a sharp primitive-range/physical-length hybrid. At p=7 the negative residual is always <=P/3 in magnitude; the positive one-sided derivative bound is 2P/3. So this alone cannot establish the desired positive P/3 packet bound in HYP-2664. The missing premise is control of D relative to C jointly with the plateau. This is independent of how many disconnected endpoints the original sector packet has.

## Integer replay

At y=j/p the values p^2 G(y-s/p) equal p-r when r=(j-s) mod p is nonzero, otherwise zero. Work in units 1/[p^2(p-1)] to verify the ranges. Independent exact replay on odd primes through 127 checked 1,688 marked residual ranges, and 1,000 random physical intervals with integer far speed and prime 3..31 checked the exact four-channel occupancy identity using literal sector ticks.

```python
from math import isqrt
def prime(p): return p>=2 and all(p%d for d in range(2,isqrt(p)+1))
def span(v): return max(v)-min(v)
checks=0
for p in range(3,128,2):
    if not prime(p): continue
    QR={j*j%p for j in range(1,p)}
    def chi(j): return 0 if j==0 else (1 if j in QR else -1)
    A=[]; Q=[]; R=[[] for _ in range(p)]
    for j in range(p):
        v=[0 if (j-s)%p==0 else p-(j-s)%p for s in range(p)]
        a=sum(v[1:]); q=sum(chi(s)*v[s] for s in range(p))
        A.append(a); Q.append(q)
        for s in range(1,p): R[s].append((p-1)*v[s]-a-chi(s)*q)
    S=[0]
    for j in range(p): S.append(S[-1]+chi(j))
    assert span(A)==p-1 and span(Q)==p*span(S)
    for s in range(1,p):
        assert span(R[s])==p*(p-3)
        checks+=1
assert checks==1688

seed=973
def rand(N):
    global seed
    seed=(1664525*seed+1013904223)%2**32
    return seed*N//2**32
for p in [3,5,7,11,13,17,19,23,29,31]:
    QR={j*j%p for j in range(1,p)}
    def chi(j): return 0 if j==0 else (1 if j in QR else -1)
    for _ in range(100):
        L=p*(1+rand(17)); w=1+rand(25); a=rand(L); b=a+1+rand(L-a); s=1+rand(p-1)
        values=[0]*4
        for x,sgn in [(a,-1),(b,1)]:
            def G(j):
                z=(w*x-j*(L//p))%L
                return (p-1)*z if p*z<=L else L-z
            u=G(s)*(p-1); v=sum(G(j) for j in range(1,p))
            q=sum(chi(s)*chi(j)*G(j) for j in range(1,p))
            for i,z in enumerate([u,v,q,u-v-q]): values[i]+=sgn*z
        # Each tick has width 1/(L*w); sector boundaries align exactly.
        T=(b-a)*w; Z=C=D=0
        for j in range(a*w,b*w):
            u=(j%L)*p//L
            Z+=u==0; C+=u!=0 and chi(u)==chi(s); D+=u==s
        assert values==[p*(p-1)*D-(p-1)*T,T-p*Z,p*(2*C-T+Z),p*(p-1)*D-2*p*C]
```

This sharpens the archived finite QR/NQR decomposition into an all-prime primitive statement. The complete occupancy register is another example of a marked phase read: much like the [joint two-comb receiver](https://github.com/eliottcassidy2000/each-problem/commit/30678056dc4193690fc67874cf9fbe56ad4c8d39), the exact endpoint functional can be evaluated after retaining the physical class and its internal label, rather than pretending the class-average controls every member. No unrestricted LRC conclusion.
