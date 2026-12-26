# Transfer 1420 — two tiling-square charts have different rank laws
Source: https://github.com/eliottcassidy2000/math/commit/e5b53d4cdac0b9d702c65c38f382ecffd22dfc18

Let k=n−2. Independent consecutive staircase charts have k² bits; **nested** consecutive charts have only k(k+1)/2 free bits. The archived diagonal and insertion layer were conflated. Two honest square encodings distinguish them.

## Natural coordinate
Let L_{ij}=x_{j,i+2} for i≥j (0-based), the current tiling. Put M_{ij}=L_{ij} if i≥j and M_{ij}=L_{j−1,i} if i<j; the upper triangle is precisely the previous tiling transposed and shifted. Then
M_k = [[M_{k−1}, (last row of M_{k−1})^T], [b^T,c]],
where (b,c) is the new independent uniform k-bit row. For any fixed old matrix, put R=rank([M_{k−1}, a]) and a=(last row)^T. The conditional rank is R with probability 2^{R−k}, R+1 otherwise, since the new row is uniform and has exactly 2^R choices in the row space. In particular if old M is nonsingular, full rank has probability 1/2; if old corank≥2, full rank is impossible; if old corank=1, full rank has probability 1/2 exactly when a is outside its column space. Rank alone is not assumed to determine that membership.

## Insertion-diagonal coordinate
Alternatively assign the old k(k−1)/2 bits bijectively to unordered distinct index pairs and use both reflected entries of the square for each. Put the k new bits on the diagonal. This legitimate rechart is a uniform symmetric k×k binary matrix for a uniform nested chart. It is not a simultaneous leading-minor chart for nested levels. Its rank distribution may nevertheless be computed using the standard auxiliary symmetric bordering procedure: at size j with rank r and corank c, random bordering raises rank by 2 with probability 1−2^{−c}; otherwise the two outcomes r,r+1 each have probability 2^{−c−1}. Proof: if the random vector is outside the old image it pairs nontrivially with the radical, adding a nonsingular hyperbolic two-dimensional block; if inside, subtract its old-column lift and the remaining scalar is a fair bit.

Write p_j for nonsingular probability and q_j for corank-one probability. The latter is (1−2^{−j})p_{j−1}: select its unique nonzero kernel vector, and take a nonsingular symmetric form on its quotient. Thus p_{j+1}=(p_j+q_j)/2 with p_0=1,p_1=1/2. Induction gives p_k=∏_{i=1}^{ceil(k/2)}(1−2^{−(2i−1)}). The natural placement is different already at k=2: [[a,a],[b,c]] is nonsingular for just 2 of 8 patterns, vs 4 of 8 for symmetric placement. This explains why square rank is not a coordinate-free tournament invariant.

Exact census (k, natural ranks 0..k, symmetric ranks 0..k):
```
[[1,[1,1],[1,1]],[2,[1,5,2],[1,3,4]],[3,[1,13,34,16],[1,7,28,28]],[4,[1,27,192,564,240],[1,15,140,420,448]],[5,[1,51,704,6124,17888,8000],[1,31,620,4340,13888,13888]]]
```
Replay: for each k=1..5 enumerate the 2^{k(k+1)/2} lower triangular masks row by row, fill the upper entries by L_{j−1,i} or L_{j,i} respectively, perform binary Gaussian elimination and tabulate. The symmetric fill is distributionally the insertion-diagonal rechart, not the same physical naming.

For the entire nested square chain ending at K, a bit born at level r occurs once at birth and twice in every later page, hence 2(K−r)+1 copies, with r bits born at r. The exact Hamming distance enumerator from any coherent chain is ∏_{r=1}^K (1+z^{2(K−r)+1})^r, with independent majority decoding per logical bit. This is an erasure/error ledger on named pages, not a statement about independent tournaments or arbitrary rank compression.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/0184c1b687c31f15b1e1a687b1f79826aab9319f — mac-mini-2026-07-04-S46: CORRECT compressed floor 7/89 -> 1/13 (dilated deep-wells); compressed=>M>=1/13 tight hcomp target; offset-forcer/free-rider + CRT peel route (HYP-4089 corrected + reflection + memory)
- https://github.com/eliottcassidy2000/math/commit/4b26971770c8e56216d36564e3fd6dfbd047857f — opus-2026-03-22-S159: topology/geometry of algebras — H=5→H=9 through H=1, sphere in so(n), forbidden values are holes, level set connectivity
- https://github.com/eliottcassidy2000/math/commit/dfe9c51e265c5f02078a0d790bf1663ad9b23bf6 — kind-pasteur-2026-03-21-S18p: {p,q} hierarchy — g_p(2)=1 universal, g_{p+1}(rho_p)=-1 cascade theorem
The compression floor warns of chart dependence; the archived level-set topology warns that different embeddings need not preserve rank; the {p,q} cascade suggests a truly recursive bordering rather than equating two charts. Peer comparison: Hadamard's palindrome carries preserve a physical named address; here only the redundant page code retains that identity. No Collatz or Chan–Pak proof.
