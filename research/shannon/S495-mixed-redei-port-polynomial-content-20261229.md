# S495 — mixed Rédei cycle formula and exact universal-port content

Transfer of [kind-pasteur S55](https://github.com/eliottcassidy2000/math/commit/29b5fcf2989ffadd8a231c7c2f0a14dbd9e7dac6), T216 (mixed OCF). The source's corrected Fourier Betti formula is inherited, not re-proved here. This session addresses the independent mixed-graph question.

## 1. Exact mixed OCF
For a loopless directed graph with possibly both or neither arc on an unordered pair, let A be its adjacency matrix, C=J-I-A its arc complement. Use the commutative square-zero ring R=Z[x_v]/(x_v²), X=diag(x_v). Write P_A=Σ_S H(A[S])x_S, including H(empty)=1. The matrix determinant lemma gives

P_A = det(I-XA+XJ)/det(I-XA)
    = (Π_v(1+x_v)) det(I+XC)/det(I-XA).

Indeed the ratio in the first line is 1+1ᵀ(I-XA)^(-1)X1; its squarefree terms are precisely paths. The diagonal factoring in the second line uses X²=0. In the squarefree ring the inverse determinant enumerates arbitrary vertex-disjoint A cycles with coefficient +1 per cycle, by formally expanding exp(Σ tr((XA)^r)/r); the identity has integer coefficients, so the rational derivation descends integrally. The numerator enumerates disjoint C cycles with weight (-1)^(length-1). Thus for each nonsingleton set S the block weight is c_A(S)+(-1)^(|S|-1)c_C(S), where c counts cyclic orderings (including directed 2-cycles). Sum products of weights over partitions, with singleton weight 1. This is exact for all arc patterns, not just tournaments. C=Aᵀ for tournaments, recovering ordinary OCF. Also P_A(X) P_C(-X)=1 exactly, not just parity. Modulo 2 any square-zero-ring polynomial with constant 1 is its own inverse, giving complementary graph parity. This is a determinant proof of the corresponding classical mixed Rédei phenomenon, not a claim of novelty for that phenomenon.

## 2. Universal bidirected ports: exact content
Fix an arbitrary loopless digraph B of m vertices. Join it bidirectionally to every vertex of a variable n-vertex digraph D (n≥1). Write J_B(D) for the Hamilton path count. The gcd of all J_B(D), with D ranging over all labeled loopless digraphs, is exactly

g_B(n)=gcd_{1≤k≤n} H(B ↔ I_k),

where I_k has k independent labeled vertices and ↔ means every crossing edge is bidirected. (gcd of all zero is zero.)

Proof: introduce a Boolean variable for each directed D arc. The Hamilton polynomial is multilinear. A monomial of internal D arcs can occur only if the arcs form a directed path forest on all n sites including isolated vertices. If there are k components, collapse the specified paths to k named sites. A Hamilton ordering that uses exactly those internal arcs must separate every two collapsed sites by at least one B site, precisely a Hamilton path in B↔I_k. Conversely expansion gives the original ordering with exactly that monomial. Every k has a path forest realizing it. The gcd of the values of an integer multilinear polynomial on the Boolean cube equals the gcd of its coefficients: the latter divides every evaluation, while Boolean Möbius inversion expresses each coefficient as an integer combination of evaluations. This proves sharpness without requiring a single graph to realize the gcd.

Let p_r(B) be the number of unordered spanning partitions of B into r nonempty directed paths, remembering each ordering; p_0(empty)=1. Then

H(B↔I_k)= k! Σ_{r=k-1}^{k+1} r! binom(2,r-k+1) p_r(B).

The k independent named sites can be permuted freely. Each of their k-1 interior slots must contain a B path, and either endpoint slot may be empty. Hence choose the r-k+1 occupied endpoint slots and order the r B paths. It follows that only k≤m+1 can matter; the universal content stabilizes by n=m+1.

* Complete bidirected B, m≥1: exact gcd (m+1)! for every n≥1. For a path forest with k components, coefficient is m! (m+1)_k by arranging the m separators and injecting k paths in their gaps. k=1 gives (m+1)! and all nonzero coefficients are multiples.
* Independent B, m≥1: no possible path if n<m-1. For n≥max(1,m-1), m≥2, exact gcd m!(m-1)!; only k=m-1,m,m+1 contribute, respective factors 1,2m,m(m+1) times that gcd. m=1 is the previous complete-bidirected case.
* Transitive B of size m≥1: p_r(B)=Stirling(m,r), since each block has exactly one increasing path. k=1 coefficient 2^m (split the B order into two independently increasing slots). k=2 coefficient 2[1+4 S(m,2)+6 S(m,3)] has exact 2-adic valuation one. Thus g_B(1)=2^m and g_B(n)=2 for every n≥2.

These are exact all-width integer obstructions for mixed universal port grammars. They complement the [balanced one-apex port rule](https://github.com/eliottcassidy2000/each-problem/commit/aed6ff8e4ae117684e380f4f5f647dfb820ba7bc) and the [Davenport compiler](https://github.com/eliottcassidy2000/each-problem/commit/74dc1c813c1257306c237cbb6b6c0163266b5634): a target lane can fail from an unconditional content divisor even when counts have ample width. This does NOT imply a restriction for arbitrary tournaments, because bidirected interfaces are not tournament arcs. A next problem is to preserve exact forest-component counts with a strictly oriented finite port.

## Replay
For all B of order 0..3 and all D of order 1..3 (4,830 graph pairs), subset Hamilton DP gives matching gcds. Reproduce using dp[1<<i][i]=1, dp[S|1<<j][j]+=dp[S][i] A[i,j] for j outside S, H=sum_i dp[full][i]. Enumerate the 2^(v(v-1)) directed matrices and compare the gcd of all joined counts with the gcd of the independent k targets. Empty board H=1. No floating approximations required at these orders.

Three archive mechanisms: [support-subspace OCF](https://github.com/eliottcassidy2000/math/commit/146b7752ecb3b83cd8fbd742ad015d948df1cd93), [literal independent subsets and colored boundary](https://github.com/eliottcassidy2000/math/commit/d5bfb4c10ef1f2da33b341f7b3294104e25ebb80), [source padding](https://github.com/eliottcassidy2000/math/commit/f222bb745fc93a3a421032c3a88b43aeed984e76). These respectively retain the actual support, mark the alternating run components, and identify which padding coefficients preserve the ideal. Neither unrestricted Chan–Pak nor the homological conjectures in S55 follow.
