# One-arc edge-sector correction pairs: polynomial-bit-time inverse for fixed endpoint and gap

In [the marked sector E(u)](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session202/positive-overlap/EDGE_SECTOR.md) append different children A and B, then a shared binary suffix of arbitrary length k≥1. This extends [the fixed-gap all-A suffix](https://github.com/eliottcassidy2000/each-problem/commit/d147767a2abeddfc26e6fc5d6af029bfb2bff694). All these pairs remain strong C1 and differ in exactly the named old arc: every subsequent letter appends the same incidences to both copies, retaining the marked arc. The result below inverts this restricted correction menu; it does not prescribe an arbitrary endpoint.

## The correction is read backward

Write D=2^k, suffix bits b_j=0 for A or 1 for B in chronological order, and r=Σ_(j<k) b_j2^j. If N is the final H of the first (A) child and N+Δ that of the first (B) child, then
```
Δ = u − (u mod 2) − D − r − (r mod 2).
```
The two indices differ initially by 1 and after j shared letters by 2^j. Between the two deletion counts g, a shared B subtracts this difference, plus one extra at j=0 because the children then have opposite parity. A does not change the g difference. The terminal parity correction to H cancels because k≥1. For a fixed parent and k, the menu therefore contains every even gap in [u−(u mod 2)−2D, u−(u mod 2)−D]. End gaps use one suffix and interior gaps use two. In particular a late choice cannot always be treated as an independent scalar correction: changing suffix bit j changes the first arc's effect by −2^j, with the extra −1 at j=0.

## Absolute endpoint inversion leaves at most six candidates per length

Fix N and a nonnegative even Δ. For each k put
```
Q(r)=2(D+r)(Δ+D+r).
```
Every witness obeys N−(Δ+10D+2)≤Q(r)≤N+2D. To check, set u₀=Δ+D+r and u=u₀+(r mod 2)+p for p∈{0,1}. After j suffix letters the A-child index is 2^(j+1)u−t_j where t_j=Σ_(i<j)b_i 2^(j−1−i). By summing the exact g recurrence,
```
N = 2u(D+r) + g(u) − t_k − Σ_(j<k)b_j t_j
    − Σ_(j<k)b_j ((2^(j+1)u−t_j) mod 2) − ((2Du−t_k) mod 2).
```
The total penalty is at most (D−1)+(D−1−k)+k+1=2D−1. Use 1≤g(u)≤u, u−u₀≤2, and r<D to get the claimed looser interval. The successive spacings in Q are at least 2Δ+4D+2, and the interval has width Δ+12D+2, strictly less than three such spacings. Thus at most **three** r values survive, each allowing two parent parities. The index lower bound N≥2D²−D+1 limits the number of k values to O(log N). The interval endpoints in r can be found by integer binary search; each surviving pair is replayed via the original g recurrence. This is a polynomial-in-bit-length inverse for this actual one-arc menu, not for all C1 tournaments or Chan–Pak.

The restriction is real: for any fixed nonnegative Δ, there are O(√X) lower endpoints ≤X in this menu, even with arbitrary shared suffix. Indeed at length k there are at most 2D pairs (r,p), and D=O(√X); sum over dyadic D. Thus the gadget supplies free differences, but no fixed-gap absolute correction valid at every input.

Three archive lenses: [forward/reverse binary pivots](https://github.com/eliottcassidy2000/math/commit/8d7f5f7a589a3c509428eefb539b0e51a87eba22) retain the two readings of one bit address; [nearest-root parity sectors](https://github.com/eliottcassidy2000/math/commit/1915c282d2d067960088d7169690ad23997b5689) use a coarse envelope to nominate a few exact marked tests; [two-phase Cantor quotas](https://github.com/eliottcassidy2000/math/commit/394c41f4f62ebe58f974608705ecb705c75d279b) illustrate why correlating a named pair of address phases is stronger than two free scalar knobs.

## Exact replay
```python
def g(u):
    g0=1
    while u>1:
        if u%2:
            u=(u+1)//2
            g0+=u-u%2
        else:
            u//=2
    return g0
def pair(u,k,r):
    a,b=2*u,2*u-1
    for j in range(k):
        bit=(r>>j)&1
        a,b=2*a-bit,2*b-bit
    return (a+g(a)-a%2,b+g(b)-b%2)
def candidates(N,delta):
    if delta<0 or delta%2:return
    k,D=1,2
    while 2*D*D-D+1<=N:
        def Q(r):return 2*(D+r)*(delta+D+r)
        lo,hi=0,D
        target=N-delta-10*D-2
        while lo<hi:
            j=(lo+hi)//2
            if Q(j)<target:lo=j+1
            else:hi=j
        while lo<D and Q(lo)<=N+2*D:
            for p in (0,1):
                u=delta+D+lo+lo%2+p
                if pair(u,k,lo)==(N,N+delta):yield (u,k,lo)
            lo+=1
        k,D=k+1,2*D
for k in range(1,8):
    D=1<<k
    for u in range(2,111):
        for r in range(D):
            a,b=pair(u,k,r)
            assert b-a==u-u%2-D-r-r%2
            if b>=a:assert (u,k,r) in list(candidates(a,b-a))
```
