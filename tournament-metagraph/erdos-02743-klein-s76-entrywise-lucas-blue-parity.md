# Transfer 461 / 5399: Klein S76 — entrywise parity and exact lost-mode identity

Logical index 2743, [source Klein S76 d6ca8d5](https://github.com/eliottcassidy2000/math/commit/d6ca8d5287b8a7767708b4d6c67a45750ffbb059), HYP-3809. The archive's all-layer Lucas law concerns the total cross-incidence degree of each merged node. The finer result is that the *whole pairwise adjacency parity matrix*, not merely its row sums, can be computed on the grid-fixed blue subcube alone. We also isolate what this quotient loses from the binary distance operators.

## 1. Exact pairwise parity reduction
Let Q_m be the path-normalized chord cube, sigma simultaneous label reflection and converse, and define merged converse-class node map c. Thus c(sigma(t))=c(t) for every tiling. The fixed blue cube has one coordinate per orbit of sigma (orbit sizes w_j=1 or 2). Each SC merged class has an odd number of blue tilings by the odd normalized Hamilton fiber and the reflection involution; no NS merged class has any fixed tiling (see [S75 transfer](https://github.com/eliottcassidy2000/each-problem/commit/04f7eb73305338b05eacbafe78982b600e8897e7)). Correction to the source wording: normalized tilings are the SET OF Aut(T)-orbits of Hamilton paths, not a single Aut(T)-orbit.

For two distinct merged nodes U,V let A_d(U,V) count undirected lines of Hamming distance d with endpoints in U,V. Equivalently count ordered (source in U,target in V) pairs. The involution (t,t')→(sigma t,sigma t') preserves distance and both nodes. Every nonfixed pair contributes twice, so
[
A_d(U,V)\pmod2
=\#\{\text{blue }t\in U,\text{blue }t'\in V:
\sum_j w_j[ t_j\ne t'_j]=d\}\pmod2.
]
In particular if either node is NS, the pairwise incidence is EVEN, even at layers where the SC row sums are odd. The same statement on the diagonal holds for *ordered* intra-fiber pairs: for d>0 that diagonal is automatically zero mod2 by swapping endpoints. This does not estimate the half-count of self-loop lines.

Summing over nodes gives the original Lucas row law: the weighted-blue cube's distance-generating degree is prod_j(1+q^{w_j})=(1+q)^m in F2[q]. Each SC blue fiber has odd size and therefore its cross-row parity is [d binary-submask m]. NS rows are zero entrywise. This proves the old law but is strictly stronger: knowing row parities alone does not identify which pairs are odd.

## 2. The exact mod-2 quotient leakage
Write H(q) for the distance-generating matrix on the weighted blue cube over F2[q]:
[
H(q)=\bigotimes_j \begin{pmatrix}1&q^{w_j}\\q^{w_j}&1\end{pmatrix}.
]
Let B be its tiling-to-SC-node incidence matrix with one 1 per row. Since each SC blue fiber has odd cardinality, B^TB=I. Let Pi=BB^T; it is an idempotent symmetric projector in characteristic two. The entire pairwise ordered quotient distance series on SC is A(q)=B^T H(q) B. Because H(q)^2=(1+q)^{2m} I exactly, we obtain
[
A(q)^2+(1+q)^{2m}I
= L(q)^T L(q),\qquad L(q)=(I+\Pi) H(q)B .
]
Proof is direct multiplication using Pi=BB^T and (I+Pi)^2=I+Pi. Thus the degree-generating square law survives on the quotient exactly up to the literal hidden-mode Gram of the projection outside the fiber-constant subspace. The Gram may vanish without the hidden map vanishing in characteristic two, so this is not an equivalence with invariance of the fiber subspace. It does identify the missing marked register rather than asserting the compressed operators automatically have the cube's algebra. At q=1, A(1)=J on the SC classes, regardless of their individual odd sizes. This version keeps the true d=0 identity as well as all positive layers.

## 3. Exact n<=7 independent replay
Use the verified path-face orbit assignment from [S74](https://github.com/eliottcassidy2000/each-problem/commit/466e924aa2a66c23cdf64f590833c54f3dd19c01); enumerate only fixed blue tilings and unordered pairs between distinct classes. XOR each pairwise cell in its exact weighted distance layer. Gaussian row reduction over F2 yields the following odd unordered-pair counts and ranks (positive layers d=1,...,m).

n=3 (2 blue, 2 SC): odd pairs [1], rank [2].
n=4 (4 blue, 2 SC): [1,1,1], ranks [2,2,2].
n=5 (16 blue, 8 SC): [8,12,16,12,8,8], ranks [4,8,2,8,4,8].
n=6 (64 blue, 12 SC): [8,22,24,32,36,36,28,34,24,22], ranks [4,12,8,8,8,8,8,12,4,12].
n=7 (512 blue, 88 SC): [124,316,556,1092,1444,1668,1676,1700,1684,1804,1748,1428,1084,524,236], ranks [88,72,72,88,88,80,80,88,88,76,76,88,88,80,80].

Every row test agrees with Lucas. For n=5, d=1 and d=3 both have all-even row degrees, yet their odd-pair counts and ranks differ: parity of total degree does not determine the "entire parity skeleton" if that term means actual edge-level parity. For n=7 all 15 layers are Lucas-active, but their ranks vary. Therefore even the full sequence of node degree parities misses the named pair information, exactly as in the actual central-clock residue and marked-marginal obstruction work.

## Reproducibility
For each blue x, its SC node is the orbit label under permutation of the forward-path masks, as in S74. For each pair x<y in blue, if c(x)!=c(y), XOR both entries c(x),c(y) and its transpose in layer popcount(x XOR y). Eliminate each symmetric zero-diagonal binary adjacency matrix over GF2. The table is computed from the 512 blue tilings at n=7 rather than the 32768 full cube tilings: the exact involution proof, not a sampling approximation, justifies that reduction. No claim of unrestricted tournament Hamilton extremality or Chan–Pak follows.
