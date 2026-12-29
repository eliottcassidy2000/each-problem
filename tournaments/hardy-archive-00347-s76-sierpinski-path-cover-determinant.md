# S76: exact Hamilton path-cover recursion and the Sierpinski limit

Source [S76](https://github.com/eliottcassidy2000/math/commit/4becf74b96ee944bc443456df7da13775be8937f) asks for the level-three Hamilton count and growth of the Sierpinski tournament. Write T_0=singleton and T_(d+1)=C3[T_d,T_d,T_d], the literal cyclic lexicographic product. All T_d are regular of order 3^d.

## Exact full path-cover compiler
Let a_k(T) count ordered tuples of k nonempty directed paths partitioning all vertices (each path retains its direction and order), a_0(T)=0 for nonempty T. In T'=C3[T,T,T], every path has a unique maximal-run decomposition into its three shore colors. The run colors follow 0→1→2→0 (start anywhere), but different output paths may restart arbitrarily. Write variables x,y,z for run counts. The generating series for a single nonempty run word is
G=(x+y+z+xy+yz+zx+3xyz)/(1−xyz).
Indeed every three additional steps repeat each color once, and the length-one, two and three prefixes contribute exactly the numerator. For k output paths, the generating series is G^k. Consequently
a_k(T') = sum_{i,j,l=1..|T|} [x^i y^j z^l] G^k · a_i(T)a_j(T)a_l(T).
Proof: the ordered run paths within each color form exactly one of the ordered covers of that shore, and assignment to run slots in output order is unique. Conversely these choices concatenate to literal paths, since every cross-shore adjacency between successive colors is present. No factor of k! is missing: covers are ordered.

At k=1, write a_(m+1)=0 for m=|T|. This reduces to
H(T')=3 sum_{r=1}^m [a_r³+a_r² a_(r+1)+a_r a_(r+1)²].
A full cover-spectrum update takes O(m^4) arithmetic operations and O(m³) working memory: maintain coefficients of G^k truncated at separate degree m, multiply by its seven-term numerator then divide by 1−xyz with a diagonal prefix sum. The single Hamilton read costs only O(m).

Exact values:
d=1,n=3: H=3;
d=2,n=9: H=3159, complete a=(3159,42606,253206,874800,1934280,2812320,2630880,1451520,362880);
d=3,n=27: H=417382500592116023859;
d=4,n=81: H=13012108616881519383753309779003356224178920390892300114281566860926762310521473603393055140231223.
The algorithm also gives n=243 (404 digits). The ratios H/(n!/2^(n−1)) at n=3,9,27,81,243 are 2, 2.228571428571, 2.572357543247, 2.713529776354, 2.764891125401. All calculations are integer-arithmetic, apart from displaying these ratios. The complete order-nine cover vector was independently replayed by ordinary Hamilton paths on all subsets followed by ordered-cover subset convolution.

## Spectral tower and exact factorial growth
Use the regular Walsh determinant consequence [previous Hardy proof](https://github.com/eliottcassidy2000/each-problem/commit/094cece203a187d1ccad7b2fc812f0a80e62a8e6) of Divoux–Wang [Proposition 5.1](https://arxiv.org/html/2610.23755v1#S5.Prop1). For regular n-site tournaments, their uniform determinant asymptotic gives
H/(n!/2^(n−1))=(1+o(1)) product_j (1+sigma_j²)/(1−sigma_j²),
where ±i sigma_j are normalized skew adjacency eigenpairs. This is a deduction from that cited theorem; not a new independent proof of their general asymptotic.

For the cyclic lex tower the sign matrix satisfies S_(3m)=S_3⊗J_m+I_3⊗S_m. On block constants its two nontrivial eigenvalues are ±i sqrt(3)m, and on each block's sum-zero subspace the eigenvalues of S_m recur. After dividing by n=3m, the exact squared normalized pair spectrum at depth d is
sigma²=3^(−2j−1) with multiplicity 3^j, j=0,...,d−1.
Thus the growth constant is the convergent product
C = product_{j>=0} [(1+3^(−2j−1))/(1−3^(−2j−1))]^(3^j)
  = exp(2 sum_{r>=1, r odd} 3^(−r)/(r(1−3^(1−2r))))
  = 2.7915098881983478... .
In particular H(T_d)~C (3^d)!/2^(3^d−1). The series expansion follows by absolute convergence. The first r=1 term of log C is exactly 1; the strict positive higher terms make C>e. Truncating the determinant product after d levels leaves log-tail 3^(−d)+O(3^(−5d)). This does NOT establish that same rate for the original Hamilton count, because the cited determinant approximation supplies an o(1), not its first finite-order correction. The tower constant is below the known extremal carousel constant cosh(1)/cos(1).

Three archive lenses: [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac); [shared-endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943); [finite Fredholm logarithms](https://github.com/eliottcassidy2000/math/commit/58ef3967b451589ea4ab9e1d5140b5dbc6099114). Lagrange's strong odd-packing counterfamily and Ramanujan's order-ten onset show why SCC and literal path runs must stay separate from an unmarked fractal count. The complete path-cover transfer gives actual tournament heights, not a proof of Chan–Pak or a universal Euler inequality.
