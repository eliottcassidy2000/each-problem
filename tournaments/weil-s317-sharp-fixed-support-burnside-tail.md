# Sharp fixed-support Burnside truncation error and optimal interval precision (S277 transfer 687)

Source [S277](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session277_absolute_recovery_20261112/SYNTHESIS.md) supplies exact interval + dyadic reconstruction and inherited finite-support tail envelope from S271. The table's bound is deliberately conservative. Here compute the exact leading omitted sector for EVERY fixed support cutoff, including cutoffs falling between multiples of three, and the asymptotically optimal interval-width bit saving.

Let B_n=2^binom(n,2)/n!, a_n=A000568(n), L_{n,s} the positive Burnside sum restricted to permutations moving at most s vertices. Fix nonnegative integer s; put k=floor(s/3)+1. Then as n→infinity,

    (a_n−L_{n,s})/B_n
      = (1+O_s(1/n)) (n)_(3k)/(3^k k!) 2^(−2kn+3k²+k).

In particular at cutoffs 3k−3,3k−2,3k−1 the same leading omitted type dominates. The cutoff's intuitive granularity is not every support size, but triple blocks. This extends the known single-three-cycle asymptotic for s=0 and the S271 two-three-cycle vs five-cycle comparison.

Proof. For a type on m moved vertices with c odd cycles of length>=3, the loss on pairs between moved and fixed vertices is (m−c)(n−m). The remaining loss depends only on the type, not n. Thus with fixed m that relative sector has scale Theta_type(n^m 2^(-(m−c)n)), by counting permutations of the given type. Define d=m−c=sum_i(l_i−1), a positive even integer. Since each length >=3, c<=d/2 and m<=3d/2. For m>s, d>=2k; equality can include some smaller supports but m<=3k, and equality m=3k occurs uniquely for k disjoint 3-cycles. Exactly (n)_(3k)/(3^k k!) permutations have that type. Its loss is 2k(n−3k)+2k+6 binom(k,2)=2kn−3k²−k: two internal bits per 3-cycle, six between each unordered pair of them. Hence term shown. Every other type with m up to 3k+2 has either d>=2k+2 (exponentially smaller), or d=2k and m<3k (at least one polynomial power smaller). Only finitely many such fixed types occur.

For remaining supports M=3k+3 through n use S271's elementary uniform pair loss >=m(2n−m−1)/3 and at most n^m permutations of support m. Convexity of m ln n−m(2n−m−1)ln2/3 bounds the sum by

    (n−M+1) max{n^M 2^(−M(2n−M−1)/3), n^n 2^(−n(n−1)/3)}.

The fixed left endpoint decays as n^(M+1)2^(−2(k+1)n+O_s(1)); right endpoint is still smaller eventually. Both are o(n^(3k−1)2^(−2kn)). This proves the asymptotic and supplies a computable positive upper bound if fractional loss exponent is replaced by its floor. All summands positive, so no cancellation assumption.

**Interval precision.** Write T=a_n−L_{n,s}; the above T tends to infinity in absolute terms, because B_n is quadratic exponential. Suppose exact completion uses an interval starting at L_{n,s} (rounded inward or outward by a bounded amount), with a certified upper endpoint at least a_n. Any such interval must have width at least T−O(1). Accordingly the vanilla guarantee that the modulus exceeds all potentially admissible integer differences in that interval needs at least log2(T)+O(1) bits in the worst residue-independent case. Conversely an explicit upper width is B_n times the exact finite omitted-type sum for s<m<M, plus the rounded-exponent bound for m>=M. It is (1+O_s(1/n))T and gives interval-width precision 

    b = log2 B_n −2kn+3k²+k +3k log2 n −log2(3^k k!)+O_s(1).

Relative to the full output length ceil(log2(a_n+1)), the best possible number of saved bits under this interval-width guarantee is therefore

    2kn−3k log2 n−3k²−k+log2(3^k k!)+O_s(1).

For example s=3,4,5, k=2: 4n−6log2 n−14+log2(18)+O(1). This clarifies the linear-bit savings beside a quadratic-bit output. The tailored bound requires finitely many known small omitted-type contributions; if they are actually retained in the interval's lower endpoint instead, the problem has changed to a larger effective cutoff. The bound does not claim a minimal number of residues for other completion schemes, particular favorable residue values, signed cancellation, or arbitrary oracle models. 

**Checks.** For n=12..50, s=0..10, 429 controls: construct literal odd cycle-type all-three support, compute pair orbit count by sum (length−1)/2 within permutation cycles plus sum gcd over distinct cycles; verify exact displayed loss. Enumerate all partitions into odd parts>=3 for s<m<=3k+2 and verify d>=2k with equality m<=3k. All controls agree. Proof is uniform n for each fixed s, not uniform in growing s. No exact new a_n census or Chan–Pak result.
