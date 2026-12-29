# Transfer 1502 — HYP-1712 valuation conjecture fails at order 40

Source [Opus S24c, 2026-04-05](https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650). The archive conjectures v₂(A000568(n))=n/2+v₂(φ(n)/2) for even n≥4. This is false: at n=40 the right side is 23 and the exact valuation is 26. The lowest two-part valuation still has the arithmetic property proposed in S24c; it is the additional four-part contributions which cancel this leading aggregate.

## Finite proof

Use the odd-partition Burnside formula A_n= Σ 2^o/z_λ over partitions λ of n into odd parts, with o=(n−k)/2+Σ_{i<j}gcd(a_i,a_j), z_λ=(∏a_i)(∏m_t!), k=#parts. For n even and k≥6, relative valuation after dividing by 2^(n/2) is at least −k/2+binom(k,2)−(k−1)≥7. Therefore modulo 128 only k=2,4 are needed. An earlier [three-bit proof](https://github.com/eliottcassidy2000/proven-conjectures/commit/953eaa3e64a16ca80192fa5e666fca30b3fcfeee) is consistent; it cannot determine the fourth bit.

At n=40 the two-part sector gives 8 mod128; four-part sector gives 56 mod128, so A_40/2^20 ≡64 mod128. This proves v₂(A_40)=26. In particular it disproves HYP-1712 regardless of whether the separate reciprocal-sum valuation identity is true for every even n.

Full exact integer verification, all 1,113 odd partitions at n=40:

```python
from math import gcd, factorial
def partitions(n, lo=1):
    if n == 0:
        yield ()
    else:
        for a in range(lo, n+1, 2):
            for tail in partitions(n-a, a):
                yield (a,)+tail
def a000568(n):
    numerator=0
    count=0
    for P in partitions(n):
        count += 1
        k=len(P)
        o=(n-k)//2+sum(gcd(a,b) for j,b in enumerate(P) for a in P[:j])
        z=1
        for a in P:
            z*=a
        for a in set(P):
            z*=factorial(P.count(a))
        assert factorial(n)%z==0
        numerator += (factorial(n)//z)*2**o
    assert numerator%factorial(n)==0
    return numerator//factorial(n), count
A,count=a000568(40)
assert count==1113 and len(str(A))==187
assert (A//2**20)%128==64 and A%2**26==0
assert A%2**27!=0
```

Exact modular scan n=4..160 (even n, omitting the single n where target valuation ≥7 after normalization, if any) identifies the following failures: n=40,48,64,80,96,120,128,136,144,160. Here is the modular evidence tuple (n, φ(n)/2, expected relative v₂, actual relative v₂, normalized mod128, residue k2, residue k4):
- 40, 8, 3, 6, 64, 8, 56
- 48, 8, 3, 6, 64, 40, 24
- 64, 16, 4, 3, 72, 48, 24
- 80, 16, 4, 5, 32, 16, 16
- 96, 16, 4, 3, 104, 80, 24
- 120, 16, 4, 3, 120, 112, 8
- 128, 32, 5, 6, 64, 96, 96
- 136, 32, 5, 3, 56, 32, 24
- 144, 24, 3, 6, 64, 72, 120
- 160, 32, 5, 3, 72, 32, 40

The relative valuations are exact because every listed residue is nonzero mod128. For the independent reciprocal-sum subproblem, an exact modular inverse replay through even n≤2000 found no failure of v₂(Σ_{1≤a<n/2, gcd(a,n)=1}1/[a(n−a)])=v₂(φ(n)/2). This finite evidence concerns the two-part primitive sector alone and does not prove that identity. The modular replay tested mod2^22, inverses by bit lifting.

Three archive lenses: [S24c partial valuation proof](https://github.com/eliottcassidy2000/math/commit/338209ea9668528c115abe532347271cdb8a4650), [fractional bit emergence](https://github.com/eliottcassidy2000/math/commit/4eca8a21d5c5881fee9ef5c428402015c6101504), [finite invariant incomparability](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2694-from-kind-pasteur-2026-07-21-kind-pasteur-s128c142-thm-196.md).
Peer comparison [finite-precision odd Burnside core](https://github.com/eliottcassidy2000/each-problem/commit/d3d7bb2176dcb3585482bcb2ea9d89522da17622): keeping the named cycle-count sectors exposes cancellation invisible to minimum term valuations.

No general even valuation formula, or claim about the unresolved Chan–Pak conjecture, follows.
