# S153 transfer: all odd CRT residues on the first four prime-power coordinates

Source [opus S153](https://github.com/eliottcassidy2000/math/commit/0f0d856e1272960fe83eb1fdc6cb478d060806e5). Its n=5 mod-5 and mod-7 gaps are real at that order, but are not global modular obstructions to Chan–Pak.

## Theorem

For every a≥1 and b,c,d≥0, every odd residue modulo M=2^a 3^b 5^c 7^d is attained as the Hamilton-path count of some finite tournament. Moreover for each fixed M there is a finite N(M) such that every odd residue occurs at every order n≥N(M). At M=210 one may take N=21 using just eight explicit small founders. This is not a claim to realize any prescribed exact odd integer (e.g. 7); orders and counts may grow.

### Proof, unit part

Use the following literal founders (n, mask, H), with bits in lexicographic upper-triangle arc order, bit 1 meaning i→j for i<j:
(3,2,3), (4,4,5), (5,12,11), (5,41,13),
(6,16,17), (6,20,19), (6,24,23), (7,2045587,77).
Their H values follow by direct Hamilton path DP; the complete reproducible exact verifier below includes these eight, with no probabilistic assertion. Ordered one-way joins multiply H, since any spanning path must traverse the shores in order. A singleton shore pads order without changing H.

The five units 11,13,17,19,23 generate the entire unit group modulo M0=8·9·25·49=88200, exactly 20160 elements. This is verified by integer closure from 1 (see code). They therefore generate all units at all higher powers of these four primes, not just the displayed finite modulus. For proof enlarge any desired M to a multiple of M0 on the same primes. Its unit group A is finite abelian and the kernel K of reduction modulo M0 lies in A^p for every prime p dividing |A|. Indeed in each local odd-prime factor the kernel of reduction modulo p² is contained in the pth powers, by the standard cyclic structure of units modulo odd prime powers. In the 2-primary factor the kernel of reduction modulo 8 is in the squares, by the decomposition C2×C_(2^(a−2)) for a≥3. Each such local kernel is a prime-power group; raising to a different prime is an automorphism there. These facts give K⊂A^p for every p. If the generated subgroup G maps surjectively modulo M0, then GK=A; a proper subgroup would be contained in a maximal subgroup of prime index p, which contains A^p and hence K. Contradiction. Reduction from this enlarged modulus onto the original M gives all its units too.

### Proof, valuation part

For an odd target residue r, choose j=min(b,v_3(r)), k=min(c,v_5(r)), l=min(d,v_7(r)), using saturated exponents at r=0 in a coordinate (and zero exponents for absent primes). A product t=3^j 5^k 77^l has precisely the same gcd with M as r. Since it is odd, there exists a unit u modulo M with r≡tu: divide by gcd(t,M), invert the reduced t, and lift the resulting unit from the divisor modulus to M using CRT. The two valuation-one founders 3,5 and the 7-valuation-one founder 77, together with the five generators for units, produce t·u modulo M using only nonnegative powers (units form a finite group, so inverses are positive powers). Join the associated tournaments. There are finitely many odd residues, and padding reaches every larger n. This proves simultaneous CRT realizability, not merely separate local residue coverage.

## Exact replay

```python
from math import gcd, prod
from collections import deque
from heapq import heappush, heappop

founders = [(3,2,3),(4,4,5),(5,12,11),(5,41,13),
            (6,16,17),(6,20,19),(6,24,23),(7,2045587,77)]

def hp(n,mask):
    A=[[0]*n for _ in range(n)]
    t=0
    for i in range(n):
        for j in range(i+1,n):
            A[i][j]=(mask>>t)&1
            A[j][i]=1-A[i][j]
            t+=1
    D=[[0]*n for _ in range(1<<n)]
    for i in range(n): D[1<<i][i]=1
    for S in range(1,1<<n):
        for i in range(n):
            for j in range(n):
                if not S>>j&1 and A[i][j]:
                    D[S|1<<j][j]+=D[S][i]
    return sum(D[-1])
assert all(hp(n,b)==h for n,b,h in founders)

m=88200
units=[11,13,17,19,23]
seen={1}; Q=deque([1])
while Q:
    x=Q.popleft()
    for h in units:
        y=x*h % m
        if y not in seen:
            seen.add(y); Q.append(y)
assert len(seen)==20160
assert seen=={r for r in range(m) if gcd(r,m)==1}

m=210; dist={1:0}; heap=[(0,1)]
while heap:
    cost,x=heappop(heap)
    if cost!=dist[x]: continue
    for n,b,h in founders:
        y=x*h % m; nc=cost+n
        if nc<dist.get(y,10**9):
            dist[y]=nc; heappush(heap,(nc,y))
assert set(dist)==set(range(1,m,2))
assert max(dist.values())==21
```

The 21 bound is exact minimum in the eight-founder join grammar only; smaller unrestricted witnesses may exist. Independent DP in this transfer enumerated every n≤6 labeled tournament, giving n=5 H-set {1,3,5,9,11,13,15} and n=6 H-set {1,3,5,9,11,13,15,17,19,23,25,27,29,31,33,37,41,43,45}. Modulo 5 all residues already occur at n=6, while no multiple of 7 occurs there. The n=7 founder H=77 proves the mod-7 obstruction disappears. No full n=7 enumeration is needed.

## Related structural corrections

The OCF degree is at most floor(n/3), not identically that value; a transitive tournament has degree zero. CRT reconstructs the scalar H mod M from its coordinates, not the full coefficient polynomial or the tournament. If p is odd, ord_p(2) governs exponent-weight aliasing, but this is independent of whether sums of feasible OCF coefficients cover every residue. For these four primes the ordered join multiplication removes every odd-compatible modular obstruction at sufficiently large order. Artin's conjecture is not needed, and no assertion for arbitrary new prime factors follows.

Three archive lenses: [fractional-base fibers](https://github.com/eliottcassidy2000/math/commit/667096e303b485bff4861a4d8849595133dbc354), [exact-independence locus](https://github.com/eliottcassidy2000/math/blob/f452e4642c0da4df7a628c20f2aa0d1cea6dbb1b/01-canon/theorems/THM-1020-exact-independence-locus.md), [finite value gaps beyond residues](https://github.com/eliottcassidy2000/math/commit/0d181b43d51f4d5f9031045961a41beca6bf8151). Peer [individual padding clock](https://github.com/eliottcassidy2000/each-problem/commit/a65f6aa013c880b54576570472156ce48e80feb9) likewise distinguishes actual reachable residues from the formal period.

Scope: all first-four-prime-power congruence classes compatible with Rédei parity; no actual-integer Chan–Pak spectrum theorem, no Artin or Hardy proof.
