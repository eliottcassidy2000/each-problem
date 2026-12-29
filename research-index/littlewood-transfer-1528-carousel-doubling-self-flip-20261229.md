# Transfer 1528 — every odd carousel doubled by K2 lies in SC∩SF

The [Oracle May15 S1 session](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61643-L61654) asks whether the odd regular maximizer's K2 blowup is the even SC∩SF maximizer. We prove the membership part uniformly for the odd carousel, without an extremal H claim.

Let q=2m+1, m≥1. The carousel C_q has i→j iff j−i mod q belongs to {1,...,m}. In T=C_q[K2] write each pair H_i→L_i; all interpair arcs follow C_q.

## Full cyclic re-pairing identity

The sequence H_i→L_i→H_{i+m} gives a directed Hamilton cycle because gcd(m,q)=1. Reverse all its arcs, obtaining R. Then R again equals C_q[K2], on the new ordered pairs

W_i=(H_{i−1},L_i), i modulo q,

with the first vertex pointing to the second.

Indeed H–H and L–L arcs are unchanged, and shifting all H labels by one preserves same-shore differences. For H_i versus L_j put r=j−i mod q. Originally H_i→L_j iff r∈{0,...,m}; under the W chart this holds iff r∈{1,...,m+1}. At r=1 they are the two vertices in one W pair. The only changed contacts are r=0 (the original internal pair) and r=m+1 (the original cycle contact L_j→H_i since i−j=m). These are exactly the full-cycle reversals.

## Open the cycle at one twin pair

Swap the physical labels H_0 and L_0 in R. They were twins outside their mutual edge in T. In R the only outside vertices that distinguish them are H_m and L_{m+1}: the reversed cycle contains L_0→H_m and L_{m+1}→H_0. Therefore swapping their labels restores the mutual arc, cancels those two old cross reversals, and creates instead the reversals of H_0→H_m and L_{m+1}→L_0. All other contact flips are unchanged. The new board is exactly T with the directed Hamilton path

H_0, H_m,L_m, H_{2m},L_{2m}, ..., H_{(q−1)m},L_{(q−1)m}, L_0

reversed (all base indices modulo q). It is isomorphic to R and hence T.

T is self-converse by i↦−i combined with swapping H and L within every pair. Taking full converse after this path reversal keeps exactly the Hamilton spine and reverses every nonspine arc. Thus T is self-flipping in the archive's marked-spine sense as well. **C_{2m+1}[K2]∈SC∩SF for every m≥1.**

The phenomenon is not just a formula for one small tiling: the two perfect twin matchings differ by a cyclic shift, exposed by a single cut at a pair. The resulting path is a certificate.

## Exact replay
```python
for m in range(1,101):
    q=2*m+1;n=2*q
    T=[[int(i!=j and ((i//2==j//2 and i<j) or (i//2!=j//2 and 1<=(j//2-i//2)%q<=m))) for j in range(n)] for i in range(n)]
    P=[0]
    for k in range(1,q):
        v=k*m%q;P.extend((2*v,2*v+1))
    P.append(1)
    R=[r[:] for r in T]
    for a,b in zip(P,P[1:]):
        assert T[a][b]
        R[a][b]=0;R[b][a]=1
    W=[]
    for i in range(q):
        a=2*((i-1)%q);b=2*i+1
        W.extend((1 if a==0 else a,0 if b==1 else b))
    assert len(set(W))==n
    assert all(R[W[i]][W[j]]==T[i][j] for i in range(n) for j in range(n))
```
Exact checks at m=1,...,12 also explicitly recovered all re-paired twins; the proof is all-order. For q=5 the Hamilton count is 15,565 by subset DP, and the carousel of order 11 with one vertex removed has 14,937; this compares two candidates only, and is not a global maximum or Chan–Pak claim.

Three archive bridges: [2-adic row-step source](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L61643-L61654), [path-reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203), and [normalized cocycle of a flipped board](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3). The [peer's two-port reset](https://github.com/eliottcassidy2000/each-problem/commit/4ce38bf50e6c63959f9ba3d32d64ff145e90ed87) is a useful analogy: preserve an entire cyclic register, and make only the named seam noncyclic.

Independent algebra audit PASS. An exact JS replay verified all 5,494,800 ordered entries at m=1,...,100 against the explicit twin-shift permutation.
