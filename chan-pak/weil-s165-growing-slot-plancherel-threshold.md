# S165: growing-slot Plancherel threshold at n^(2/3)

Transfer 536/5415, index 5182, source frozen at 7aa86d85a019c1b5744e217af7c38e608234b470.
[Source S165](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/slot_representation/UNIFORM_PLANCHEREL.md).

**Theorem (worst case, unrestricted tournament).** Let T have n vertices, r slots. The dimension-weighted distribution on irreducibles of S_r of its path-cover slot permutation representation approaches Plancherel uniformly in T whenever r=o(n^(2/3)). Conversely, along any sequence r>=c n^(2/3) for fixed c>0 there are tournaments whose distribution stays bounded away from Plancherel. This is an exact threshold for uniform convergence, not a statement about all individual tournaments. The action permutes slots, not vertices. No Chan–Pak spectrum conclusion follows.

## Upper bound
Write F(s)=sum_k p_k (s)_k for unordered k-path-cover counts p_k. A permutation with j moved slots has character F(r-j). For n>0 F(0)=0. The archived cut-and-join inequality gives
F(s)/F(r) <= binom(n+s-1,s-1)/binom(n+r-1,r-1) for 1<=s<=r.
Set q=r/(n+r-1). Thus F(r-j)/F(r)<=q^j, also when j=r.

If P(lambda)=d_lambda m_lambda/F(r), Q(lambda)=d_lambda^2/r!, character orthogonality gives the exact chi-square divergence
sum_lambda (P-Q)^2/Q = sum_(g!=1) [F(fix(g))/F(r)]^2.
Indeed sum_lambda m_lambda² = (1/r!) sum_g chi(g)^2, and sum P=sum Q=1. There are at most r^j permutations moving exactly j points, and no permutation moves exactly one. With L=r q², whenever L<1,
chi² <= L²/(1-L),
TV <= L/(2 sqrt(1-L)).
Consequently the uniform TV error is O(r³/n²) in the subcritical regime. This replaces the crude factorial-size sum of individual character errors. The expected count of empty slots alone instead yields the smaller scale sqrt(n); slot representation need not read every empty slot.

## Lower bound
For a uniformly random labeled tournament, E F(s)=E H * G_n(s), where
G_n(s)=sum_{k=1}^{min(n,s)} binom(n-1,k-1) binom(s,k) 2^(k-1)
by counting permutations with cuts into unordered paths. For r>=8,
G_n(r) <= (8+64 n²/r²) G_n(r-2).
Proof: for k<r/2, compare with the same k term at r-2; the binomial ratio r(r-1)/((r-k)(r-k-1)) is <=8. For k>=r/2, compare with k-2 (which is at least 2 and at most n,r-2). The binomial slot factors have ratio r(r-1)/(k(k-1)), at most 8; more exactly the total term ratio is
4 * r(r-1)/[k(k-1)] * (n-k+2)(n-k+1)/[(k-1)(k-2)].
The preceding estimate must therefore be adjusted to 512 n²/r² with these simple bounds (r>=8, k>=4, k-2>=r/4, k-1>=r/4). We use the safe bound
G_n(r) <= (8+512 n²/r²) G_n(r-2).
Here the two groups each inject into terms of G_n(r-2), so the sum is valid even when the images overlap. (The sharper numerical coefficient 64 was tested, not proved, and is not required.)
Weighted averaging with weights F_T(r)>0 gives at least one actual T such that
F_T(r-2)/F_T(r) >= 1/(8+512 n²/r²) >= q²/520,
since n+r-1>=max(n,r) and (8+512 n²/r²) r²/(n+r-1)²<=520.

Let C=binom(r,2) and Z(lambda)=sqrt(C) chi_lambda((12))/d_lambda. The transposition class sum acts by sqrt(C) Z on each representation. Under Q, E Z=0 and E Z²=1. Under P,
E Z=sqrt(C) F(r-2)/F(r),
E Z²=1+2(r-2) F(r-3)/F(r) + ((r-2)(r-3)/2) F(r-4)/F(r).
The latter counts ordered pairs of transpositions: equal, sharing one vertex, and disjoint. The second moment is <=1+2r q³+r² q⁴ <=1+2L+L². For the selected tournament E Z>= L/1040 (sqrt(C)>=r/2). Cauchy-Schwarz on the signed measure P-Q gives
(E_P Z-E_Q Z)^2 <= 2 TV(P,Q) (E_P Z²+E_Q Z²).
Thus max_T TV >= L²/[2*1040²*(2+2L+L²)]. If r>=c n^(2/3), L=r³/(n+r-1)² stays bounded below: for r<=n, L>=c³/4, for r>n, L>=r/4. This proves the converse, allowing r even larger than n.

## Connections and controls
- Same session [universal denominator codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/guard_adjunctions/UNIVERSAL_CODES.md): representation rank is a different register from prime-register cost.
- [Strong Zeckendorf codes](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/geometric_carry/STRONG_ZECKENDORF.md): 2-adic cylinders distinguish all early bits while slot representation aggregates orbit stabilizers.
- [Guard-state geometry](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session165_geometry_representation_20261103/guard_geometry/NOTE.md): algebraic density is not uniformity at growing observer dimension.
- [Peer's neutral monodromy](https://github.com/eliottcassidy2000/each-problem/commit/8c08f854f472b2c2126d88b655fafe5703e43b1a): labeled component count detects stabilizers that class counts erase. Here the class sum of transpositions alone detects failure of Plancherel uniformity at the critical growth scale.

9300 exact integer comparisons (1<=n<=100, 8<=r<=100) even satisfy G_n(r)*r² <= G_n(r-2)*(64n²+8r²). The proof uses the looser coefficient 512. No strong-tournament lower bound, critical limit law, or exact optimizing constant is claimed.
