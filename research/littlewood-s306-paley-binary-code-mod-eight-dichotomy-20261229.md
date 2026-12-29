# S306: Paley binary adjacency has a precise mod-eight code dichotomy

Source: [March 24 S306](https://github.com/eliottcassidy2000/math/commit/0b5692a0f412a4f75e2951e6a131c4a757be5ff2). It associates Paley7 and Paley23 with dual Hamming and Golay codes. These are binary adjacency parity-check codes, not the nonlinear Hamilton chart fibers studied in [S305](https://github.com/eliottcassidy2000/each-problem/commit/1d5c59f0ea9581210b8300e601f0157f7c416e28). The following all-prime dichotomy fixes the distinction and identifies when the parity check is trivial.

Let p≡3 mod4 be an odd prime, A the zero-diagonal adjacency matrix of the Paley tournament indexed by Z/p, and work over F₂. With J all ones,

AAᵀ = ((p+1)/4 mod2) I + ((p−3)/4 mod2) J,  A+Aᵀ=I+J,  AJ=JA=J.

The first identity uses the Paley doubly regular common-outneighbor count (p−3)/4 and outdegree (p−1)/2; the latter two follow from tournament orientation and the odd degree. For completeness, the common-neighbor count follows from the standard quadratic-character expansion: for distinct a,b the sum Σ_x χ(x−a)χ(x−b)=−1 (substitute t=(x−a)/(x−b) for x≠b, mapping onto F_p\{1}); exclude x=a,b in the expansion of the two residue indicators, noting χ(−1)=−1. Thus their mixed single χ contributions cancel and the count is (p−3)/4.

## The dichotomy

If p≡3 mod8, AAᵀ=I, so A is invertible and ker A={0}. There is no nontrivial parity-check code in this case.

If p≡7 mod8, AAᵀ=J. Multiplying A+Aᵀ=I+J by A gives A²+J=A+J, so A²=A. Let W be the even-weight subspace of F₂^p. Since p is odd, the ambient space splits as W ⊕ <1>, W is nondegenerate under the dot product, and A,Aᵀ both fix 1 and preserve W. On W, Aᵀ=I+A. They are complementary projections, with equal rank as adjoints on W. Hence rank(A|_W)=rank(Aᵀ|_W)=(p−1)/2 and rank A=(p+1)/2.

Let R be the row code of A. Every row has odd weight and the dot product of any two rows is 1, including the same row. Consequently each even row combination is orthogonal to R. Conversely the even subcode R₀ has dimension dim R−1=(p−1)/2; it is contained in R^⊥ and their dimensions agree. Therefore **R₀=R^⊥=ker A**, dimension (p−1)/2. This is the exact dual-code relation for all p≡7 mod8.

Extend R by one parity coordinate. The extended code has length p+1 and dimension (p+1)/2, and is self-orthogonal (each extended pair of generator rows has dot product 1+1=0) and hence self-dual. Each extended generator row has weight (p+1)/2 divisible by four; since any two generated codewords have even overlap, sums preserve weight divisible by four. Thus the extension is a doubly-even self-dual binary code. This does not identify a nonlinear chart fiber with a linear QR code.

## Exact finite spectra

Gaussian elimination on the row differences r_i+r_0 supplies a basis for R₀ when p≡7 mod8. Exhaustively enumerate all basis combinations.

| p | rank A | dim ker A | nonzero kernel weight distribution |
|---:|---:|---:|---|
|7|4|3|w=4:7|
|11|11|0|none|
|19|19|0|none|
|23|12|11|w=8:506; w=12:1288; w=16:253|
|31|16|15|w=8:465; w=12:8680; w=16:18259; w=20:5208; w=24:155|

The zero word adds one in each case. Thus the binary Paley7 parity-check kernel has parameters [7,3,4], the Paley23 kernel [23,11,8], and Paley31 kernel [31,15,8]. For p=23 the extended row code is [24,12,8] (the all-ones vector belongs to the row code by odd column sums, so the additional coset consists of complements of the even kernel words; adding the parity coordinate matches weights), consistent with the Golay parameters. We do not need an external code-uniqueness theorem for these finite results.

Exact replay (integer bitsets):

```python
for p in (7,11,19,23,31):
    Q={i*i%p for i in range(1,p)}
    rows=[sum(1<<j for j in range(p) if (j-i)%p in Q) for i in range(p)]
    def basis(vs):
        b=[]
        for x in vs:
            for y in b: x=min(x,x^y)
            if x: b.append(x); b.sort(reverse=True)
        return b
    B=basis(rows)
    if p%8==3:
        assert len(B)==p
        continue
    D=basis([r^rows[0] for r in rows]); assert len(D)==(p-1)//2
    words=[0]
    for v in D: words += [x^v for x in words]
    from collections import Counter
    print(p,len(B),sorted(Counter(x.bit_count() for x in words).items()))
```

This clean mod-eight split connects the Paley7 nonlinear chart-code obstruction and the archive's linear-code observation without conflating them. The separate S306 claim that diameter equals maximal feedback-arc number at every order remains unproved; the [S304 concentration result](https://github.com/eliottcassidy2000/each-problem/commit/3e38273016676d7c500bb5bc3513de3f7948c88f) gives its quadratic-order asymptotic, not the exact equality.

Independent proof review confirmed the entire mod-eight dichotomy, dual-code identity and extension.