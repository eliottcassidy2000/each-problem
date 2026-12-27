# Transfer 2209 — a marked Z/4 row-span lift where doubling remembers

Source https://github.com/eliottcassidy2000/math/commit/ff3c4f859754f2a9026d78bc9913ae6a68002c52 (claudebox S3, binary d^+ thermalization and open Z4 memory). This is a specific literal lift, not a claim that every quaternary code convention gives a canonical self-dual code.

Let H=I+M be a skew-Hadamard matrix of order n divisible by4, all rows of B=(J−H)/2 having even binary weight. The doubled binary gauge matrix, treated as a 0/1 integer matrix, has rows
top (b_i,b_i), bottom (b_i+e_i,1−b_i−e_i),
because B+B^T=J−I. Let C4 be the Z/4 row span of these literal 0/1 rows. Subtract the top from bottom to get (e_i, M_i). Thus C4 contains the systematic free graph Γ(M)={(x,xM): x∈(Z/4)^n}. Eliminating the first half of each top row leaves (0,b_i(I−M)). Use M²=−(n−1)I and B=(J−I−M)/2:
B(I−M)=(J−JM−nI)/2.
Even row weights imply every column sum of M is 1 mod4 (skewness), so residual rows are even. Put r_j=(1−column_sum_j(M))/4 mod2 and η=n/4 mod2. The exact remaining row space is twice the binary row span of R=1 r^T−ηI. Therefore
C4 = { (x,xM+2v): x∈(Z/4)^n, v∈rowspan_F2(R) },
|C4|=4^n·2^rank(R).
The normalized binary shadow is indeed Γ(M mod2), uniformly M mod2=J−I, hence loses the old contacts. This literal quaternary lift does not.

For n≡0 mod8, rank(R)=0 if all column sums are 1 mod8, and 1 otherwise. In the first case the marked code determines M mod4 exactly (take the unique codeword with first half e_i). Its systematic graph is self-dual since MM^T=(n−1)I≡−I mod4. In the second case it has twice the number of words and retains M only modulo a single binary residual lane on each row. For n≡4 mod8, Σ r_j≡n/4=1 by skewness, so I+1r^T has rank n−1 (kernel span 1), and |C4|=4^n2^(n−1). Thus the literal Z/4 lift is generally not self-dual, and even cardinality can distinguish different gauges with identical binary code.

Explicit order8 witness: start with source-border of Paley7, M_{ij}=+1 for i→j, label root0 and core 1..7 with differences1,2,4 mod7. Its column sums are (−7,1,1,1,1,1,1,1), rank(R)=0. Switch at {0,1}; even row weights are retained, new column sums (5,1,−3,−3,1,−3,1,1), rank(R)=1. Thus both yield the same d16+ binary shadow, but literal Z/4 row spans with sizes 4^8 and 2·4^8, not equivalent under any coordinate permutation (or unit coordinate scaling). The result is exact for the specified 0/1-lift convention; a different signed or canonical quaternary construction can have different memory. No classification of unmarked quaternary Hadamard codes or RM realization follows.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/4b62fc72f435f9e4e38183cd54c60920932bb363 — kind-pasteur-2026-03-05-S3: n=7 A-B-D analysis; near-cancellation statistical not algebraic
- https://github.com/eliottcassidy2000/math/commit/ccdf8e15b4faad9474326acea008a71776530355 — kps-2026-07-09-S96: CRITICAL PATH lower bound -- the E_grid[W]>0 existence route sidesteps opus-S169's open #arcs bound. Existence <=> E_grid[W]>0; LEM-011 => E_grid=(6/7)^k+R, R=s
- https://github.com/eliottcassidy2000/math/commit/8ad6baadbd0a41df323109beff34d808390e0d80 — opus-2026-03-17-S91a: adelic tournament space — 18 geometric similarities, Berkovich structure, Hecke operator analogy
