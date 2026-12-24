# Uniform rotation-norm 3-cycle on anti-aligned cyclic shores

Status: integral cycle formula for every odd shore size m≥5; primitive generator at m=5, and exact mod-2 nonboundary checks at m=5,7,9,11,13. No all-order nonvanishing or deletion assertion.

The [root-split question](https://github.com/eliottcassidy2000/each-problem/commit/0994a7e2139587e28e7ca69fb02c6e2ab324a6bb) asks whether one can compress first-face transport without losing H₃. Rather than duplicate the general group-ring matrix, we identify a concrete norm cycle which is primitive at the first rung despite the orbit order 5.

Use A_i,B_i indexed mod m, A advancing 1,...,(m−1)/2, B advancing the negative steps, cross arcs A_i→B_j for i≠j and B_i→A_i. Let [word] be an allowed regular path, and N=Σ_{k mod m}rotation^k the *integral* orbit sum, not the divided average. Then

    P = [A0 A1 A2 B0] − [A0 A1 A2 B1]
        + [A0 A2 B1 B0]
        + Σ_{j=2}^{m−1} [A0 A1 Bj B(j−1)]
    Z_m = N P.

Every displayed path is allowed, and the m(m+1) terms in Z_m are distinct with coefficient ±1. The norm-cycle has only m+1 orbit columns, and its signed boundary is zero **integrally**. The proof does not require averaging or character diagonalization.

## Telescoping proof

Use alternating face signs. The two terms with three A symbols leave

    [A1 A2 B0]−[A1 A2 B1]
    −[A0 A2 B0]+[A0 A2 B1]
    +[A0 A1 B0]−[A0 A1 B1].

The third term leaves
    [A2 B1 B0]−[A0 B1 B0]+[A0 A2 B0]−[A0 A2 B1].

The last two terms cancel the corresponding middle terms above. The sum over j has two kinds of faces. Its AAB part telescopes to [A0 A1 B1]−[A0 A1 B(m−1)]. The surviving AAB chain is now
    [A1 A2 B0]−[A1 A2 B1]+[A0 A1 B0]−[A0 A1 B(m−1)].
Applying N kills it by shifting the first pair back one. The ABB part, after shifting the A1-root words back one inside N, telescopes to [A0 B1 B0]−[A0 B(m−1) B(m−2)], cancelling the remaining third-term faces (shift A2 back two). This includes forbidden rows, not just allowed ones, so Z_m belongs to Ω₃ and is a genuine 3-cycle.

## Primitive at five; bad-prime lesson

The prior [integral cochain W](https://github.com/eliottcassidy2000/each-problem/commit/e4a693e58107c1c29eb54009dca404dbbd6bf513) annihilates every raw allowed 4-path boundary and evaluates to +1 on Z_5. In labels A_i=i,B_i=i+5, the six orbit columns are +0125,−0126,+0176,+0187,+0198,+0265. On the entire orbit expansion, W reads 1 on the rotation by +1 of 0125 (1236) and 0 everywhere else. Thus Z_5 is primitive; since the previously established H₃ is ℤ, it generates. In particular the invariant chain complex maps *surjectively* onto this H₃. It is not necessary to divide any orbit sum by five. Conversely an invariant integral cochain evaluates to a multiple of five on every invariant chain, so no invariant integral cochain can detect +1 on Z_5. The two sides of the dual pairing are asymmetric.

The raw signed orbit boundary matrix at m=5 in degree 3 has 126 rows and 144 columns, rank 103; append the orbit-summed W and rank becomes 104. Unit-pivot elimination gives exactly the six orbit columns above. This is the group-ring specialists' root-transport principle in a concrete minimal read, not a claim that all H₃ can be read using one Fourier coefficient at every m.

## Mod-2 larger shore check

For m=5,7,9,11,13 the orbit-projected raw allowed 4-boundary bank over F₂ has respectively 576,2142,5632,12150,23040 columns and ranks 512,1677,3912,7565,12984. In every case the projection of P increases rank by one. Since m is odd, the orbit projection of Z_m is P modulo 2. Thus Z_m is not a boundary even in the larger raw allowed 4-boundary span, and survives in H₃ over F₂. This gives no integral primitivity beyond five without an additional saturated detector.

Exact replay (Python integer XOR):

```python
for m in (5,7,9,11,13):
    n=2*m; h=(m-1)//2
    def E(i,j):
        if i==j: return False
        if i<m and j<m: return (j-i)%m<=h
        if i>=m and j>=m: return (i-j)%m<=h
        return j-m!=i if i<m else i-m==j
    def key(q): return tuple((x//m)*m+(x-q[0])%m for x in q)
    ind={}; basis={}
    def bit(q):
        k=key(q)
        if k not in ind: ind[k]=len(ind)
        return 1<<ind[k]
    def red(x):
        while x and x.bit_length()-1 in basis:
            x^=basis[x.bit_length()-1]
        return x
    Q=[(0,),(m,)]
    for _ in range(4):
        Q=[q+(j,) for q in Q for j in range(n) if E(q[-1],j)]
    for q in Q:
        x=0
        for i in range(5):
            f=q[:i]+q[i+1:]
            if all(a!=b for a,b in zip(f,f[1:])): x^=bit(f)
        x=red(x)
        if x: basis[x.bit_length()-1]=x
    terms=[(0,1,2,m),(0,1,2,m+1),(0,2,m+1,m)]
    terms += [(0,1,m+j,m+j-1) for j in range(2,m)]
    z=0
    for q in terms: z^=bit(q)
    if not red(z): raise ValueError(m)
    print(m,len(Q),len(basis))
```

## Cross-links

- [S51c flip cocycle](https://github.com/eliottcassidy2000/math/commit/721afae065fe3d5331f817db68c3c2571632a0e3): a named functional can detect an otherwise invisible primitive direction.
- [Signed 23/89 clock blocks](https://github.com/eliottcassidy2000/math/blob/e4f525b06f56a2c90d7f681918ace1e81e349663/05-knowledge/results/hardy_signed_100_frobenius_clocks_all_23_89_digits_20261212.md): the integral orbit sum is not the same as a divided average at clock primes.
- [Hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05): projective information can retain cycles while losing integral pairing, here made explicit by m dividing every invariant dual read.
- [Hadamard's reciprocity bank](https://github.com/eliottcassidy2000/each-problem/commit/849073f2a5a1717e220e2ba207226e44f65fdfa3): the bad-prime digit is genuinely visible only on a lattice-sensitive comparison. Here an invariant primal generator requires a noninvariant dual integral read at 5.

Next: find an explicit general m dual (or determine its saturation index) and repair Z_m around deletion holes. The norm cycle uses all vertices; it alone is not a deletion law.
