# Transfer 825: finite quantization of the infinite Cayley address line

Source [Opus S90an](https://github.com/eliottcassidy2000/math/commit/87c9147fc8dbd4e6d70ca1796aa8c9d3ca9e8faa), tanh(log(n)/2)=(n−1)/(n+1). The compressed line has an exact finite-information capacity, rather than a qualitative statement about a bit never completing.

For b≥0 use the b-bit cell index Q_b(n)=floor(2^b (n−1)/(n+1)), n≥1. Put K=2^(b+1)−1 and s=floor(sqrt K). The number of distinct cells attained over *all* positive integers n is exactly
2s−1[ floor(K/s)=s ].
Indeed Q_b(n)=2^b−1−floor(K/(n+1)). The full quotient set floor(K/i), i≥1, includes 0,…,s (each small quotient is realized; use i=floor(K/q) for 1≤q≤s), plus the s strictly descending quotients for i=1,…,s. Overlap occurs exactly when floor(K/s)=s. Deleting i=1 removes K, except for K=1 where the same conclusion holds directly. Hence the formula. Equivalently, counting cells never visited by any natural number gives 2^b minus this count. The representable fraction is asymptotic to 2^(3/2−b/2), and the effective worst-case address budget is only b/2+3/2+o(1) bits. This is a quotient-hyperbola effect, not a probabilistic entropy claim.

## Exact fibers and first-collision fence
For a cell whose quotient is q≥1, the integers i=n+1 lie in [floor(K/(q+1))+1, floor(K/q)] intersected with [2,∞). The top cell q=0 is the infinite tail i>K. Adjacent addresses have exact gap 2/((n+1)(n+2)); consequently resolution <2/(N(N+1)) guarantees that all n≤N occupy distinct cells. The quotient description is stronger than this sufficient bound because the bin alignment is retained. For b=10, K=2047, s=45, floor(K/s)=45, so only 89 of 1024 cells are attained. For b=20 the formula gives 2895 cells. Proof is exact and uses no hypothetical computational precision or physical claim.

The [moving-port decoder](https://github.com/eliottcassidy2000/each-problem/commit/7aae39a692b14ef0e95cd27c3de5993c4611d88d) shows a contrasting projective coordinate with disjoint variable-length intervals: one needs an adaptive precision budget rather than a fixed grid to retain unbounded addresses.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6 — kind-pasteur-2026-03-14-S110f: counting identity verified at f=1, forest count formula needs fix
- https://github.com/eliottcassidy2000/math/commit/56cda80471798bb216bcc9f2036b4cfa7c3ef881 — opus-2026-03-21-S140: algebra as topology — k-nacci cascade verified, 2-ρ_p≈1/2^p, winding numbers, covering space tower, binary halving
- https://github.com/eliottcassidy2000/math/commit/f5f71849c2972a34387f2ffc4e34f5a4bc6d5702 — opus-2026-03-16-S90ac: SEVEN FUNDAMENTAL TRUTHS ABOUT SYMMETRY
