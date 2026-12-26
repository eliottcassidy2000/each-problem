# Transfer 1182 — Dyadic-lag Gray orbit noise law

Source https://github.com/eliottcassidy2000/math/commit/fff54300820cabc790265bf4cdfa12ee598471d4 (KPS S20l). The archive measured a fixed standard Gray traversal. Its delta histogram is not automatically the uniform edge histogram. The following is an exact randomized-traversal result.

Let m≥2, N=2^m, g(t)=t xor (t>>1) with t in Z/N. Choose a uniform bit translation U and an independent uniform permutation of the m coordinates P. For any real cube observable f, set X_t=f(U xor P g(t)), and sample t uniformly on the cyclic traversal. Write W_j=Σ_{|S|=j} hat f(S)^2 for its fair-cube Walsh energy. Then for lag 1,
Cov(X_t,X_{t+1})=Σ_{j≥1}W_j(1−2j/m).
For **every** dyadic lag 2^k with 1≤k<m,
Cov(X_t,X_{t+2^k})=Σ_{j≥1}W_j[1−4j(m−j)/(m(m−1))].
In fact the entire two-time joint law is that of a uniform cube point and its neighbor at Hamming distance 1, respectively 2; all the dyadic lags ≥2 have the same expected delta distribution. This is not a mixing claim for a deterministic traversal.

Proof: adding 2^k with carry (including wrap) changes a contiguous run of binary digits k,...,r, where Pr(r=j)=2^{−(j−k+1)} for k≤j<m−1 and Pr(r=m−1)=2^{−(m−1−k)}. Gray differencing cancels the interior; the only changed Gray coordinates are r and, for k>0, k−1. Thus permutation makes the changed set a uniform singleton or unordered pair, and translation makes X_t uniform independent of it. A Walsh character is multiplied by −1 exactly if the changed set intersects its support oddly. For a pair that probability is 2j(m−j)/(m(m−1)). Orthogonality gives the formulas. No independence of neighboring traversal increments is asserted.

For tournament H, odd-degree Walsh energies vanish by converse. In the large-n score-square-dominated regime of https://github.com/eliottcassidy2000/each-problem/commit/9f0a68ce37f30c084df1978ad75c44dbb35dec38 the fixed-degree leading contribution is the wedge shell. Compare Lagrange's weighted class-walk cutoff: a Gray clock is emphatically not that Markov clock. A lag as large as half the complete Gray traversal still moves exactly two bits rather than mixing.

Exact replay (90,112 cyclic pairs):
```python
checks=0
for m in range(2,13):
    N=2**m
    for k in range(m):
        h=[0]*m
        for t in range(N):
            u=(t+2**k)%N
            d=(t^(t>>1))^(u^(u>>1))
            r=d.bit_length()-1
            assert d==(1<<r)^(1<<(k-1) if k else 0)
            h[r]+=1; checks+=1
        assert all(h[r]==N//2**(r-k+(r<m-1)) for r in range(k,m))
assert checks==90112
```

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/ec22f2c30bef2f4733957226953e60af3669a2f6 — kind-pasteur-2026-03-20-S4: Perspective-Class investigation — P(n)=T(n+1) coincidence
- https://github.com/eliottcassidy2000/math/commit/48a3a5862647936ef6f17392fafbace08c365f79 — mac-mini-2026-07-13-S86: session log -- THM-729 bound can't be built on meas(G' cap middle) (multi-linear/Gowers verified); density/covering asymmetry concrete for the near-AP residue
- https://github.com/eliottcassidy2000/math/commit/931d1054c88992579ac0c0449bb903c4e1275d7b — kind-pasteur-2026-07-01-S13: buckets and pairs -- #SC EVEN proved (settles open); reconstruction rigid ONLY at n<=4 (owner's 'metagraph=constraint' true n<=4 false n>=5, 92 swaps at n=5); blue subgraph IS the half-tiling (THM-549/550); 18-conjecture multitude + which-tilings-share-node = Ham-path Aut-orbits
The rooted perspective count motivates a marked coordinate; the Gowers counterexample warns that a one-dimensional trace cannot recover arbitrary joint laws; converse buckets motivate the sign-invariant observable.