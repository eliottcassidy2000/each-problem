# Opus March S37 transfer: integral typed Walsh rank and covariance discriminant

2026-12-24 · pass 380/5,413 · manifest index 116/raw117. [Pinned source](https://github.com/eliottcassidy2000/math/commit/b1084c4fa99b61f0b14006ad5d669bbd6295c47a). S37 records the correct GS typed-cycle specialization, converse-edge bugfix, and a claimed degree-four rank explosion beyond 200 at n=9. Its own archived coefficient table actually points to rank two. Here is the exact all-degree correction, including a unit integral lattice and covariance determinant.

## The all-degree typed matrix

Use skew signs x_ij=2A_ij−1 for i<j. For an odd-cycle length multiset μ=(l_1,…,l_c), l_j≥3 odd, L=Σl_j≤n, let a_μ count named vertex-disjoint directed cycle packs; a_empty=1. Define the normalized polynomial B_μ=2^(L−c)a_μ. These are the actual typed coordinates of the GS expansion after changing basis, not untyped independence coefficients.

Every nonconstant Walsh support of B_μ is a disjoint forest of paths of positive EVEN edge lengths. Indeed, if the selected edges contain a complete cycle, it must be odd; reversing its containing cycle cancels. Otherwise each selected component is a path; reversing its internal order within its containing cyclic order is a sign-reversing involution for odd length. This preserves the other selected components and all cycle lengths. No branching support can be contained in a cycle pack.

For the surviving forest let the lengths be 2p_1,…,2p_r, d=2Σp_i, f=n−d−r. Orient each even path arbitrarily, with signed product ε relative to the increasing-label sign convention. Reversal does not change ε. For a map φ from the r named paths to c temporarily labeled cycle slots, set e_j=Σ_(φ(i)=j)2p_i, r_j=|φ^−1(j)|, q_j=l_j−e_j−r_j. Only q_j≥0 is permitted. Write m_l for the multiplicity of length l in μ. Then the exact Walsh coefficient is ε times

    K(μ,p) = 2^(r−c) f! / ((n−L)! ∏_l m_l!)
               · Σ_(φ legal) ∏_j (l_j−e_j−1)!/q_j!.

For an empty pack the constant is 1 and other coefficients zero. To prove the formula, allocate the unused f vertices to the free slots (and the n−L unoccupied sites), collapse each named path to a block, arrange the resulting l_j−e_j distinct blocks into an oriented cycle, and choose the 2^r path directions. A singleton block cycle here means closing one path; it is legal since the original cycle has length≥3. Divide by the length-slot factorials. The factor 2^(-c) is from normalization. Integrality also follows directly: all cycle-reversal choices act freely on the family of packs of a fixed undirected edge set, and each selected even path product survives all 2^c reversal choices. Thus coefficients are integers despite the fractional-looking display.

For a fixed d=2k, all coefficient rows are indexed just by partitions p of k with r=length(p)≤n−2k. On the row p take μ_p=(2p_1+1,…,2p_r+1), so L−c=2k. The degree-2k projection of B_(μ_p) is exactly the signed sum V_p of all forests of that path type. Because each cycle must use its maximal even number l_j−1 of selected edges to reach d, each contributes exactly one path; its closure is unique. In particular K(μ_p,p')=δ_(p,p').

Consequently the exact projection rank in degree 2k is

    R(n,k) = #{partitions p ⊢ k : length(p)≤n−2k},

and rank zero in odd degree. For d=0 use rank one. Every rank is valid over EVERY field for the integer coefficient matrix after normalization: the displayed submatrix is the identity, and every other signed row is a duplicate up to sign. All nonzero Smith factors are 1. A complete integral kernel basis is obtained for every nonpivot μ by subtracting Σ_p K(μ,p) B_(μ_p) at the specified degree. This is a coefficient-module statement, not a procedure claiming arbitrary tournament evaluations over characteristic two are equivalent to Walsh coefficients.

At n=9 the degree-four rank is exactly 2, in contrast to the source's rank-over-200 report. P=one 4-edge path, Q=two 2-edge paths are the two signed orbit sums; arbitrary individual monomial evaluations need not be proportional. Rank of those Boolean monomial functions is a different question from rank of the projected typed invariants. In normalized B coordinates the rows (P,Q) are:
    empty,3: (0,0)
    5: (1,0)
    3+3: (0,1)
    7: (12,12)
    9: (24,48)
    3+5: (4,12)
    3+3+3: (0,1)
Conversion to the archive's s=x/2 basis reproduces the six nonzero rows of its own small RREF. In particular the H identity can be examined in a two-dimensional coefficient space, regardless of whether a proof using only these rows addresses other degrees.

## Stacking degrees: determinant, not just rank

Order all μ_p by increasing k, with any same-degree order. As polynomials in x, B_(μ_p) have degree exactly 2k, and their highest layer is V_p. In the complete signed forest basis {1,V_p}, the transformation is therefore integral unit triangular. It has an integral inverse. The total rank is Q(n), the number of partitions of n into odd parts (equivalently distinct parts), including all singleton fill; the nonconstant dimension is Q(n)−1. The first part of this agrees with the archive's count of types, but gives a graded Smith certificate, not merely a count or samples of tournament evaluations. Truncating to degrees up to 2k retains Σ_(j≤k)R(n,j) independent integral rows.

Under uniform independent edge signs, the V_p are orthogonal and centered (except V_empty=1). Their squared norms count their physical supports:
    ||V_p||² = (n)_(2k+r)/(2^r ∏_a mult_p(a)!).
Each support is an ordered selection of its vertices divided by path reversals and equal-length component permutations. Consequently the full covariance matrix of the normalized nonempty typed pack counts has an exact determinant
    det Cov(B_nonempty) = ∏_(p nonempty,2|p|+length(p)≤n) (n)_(2|p|+length(p))/(2^length(p)∏_a mult_p(a)!).
This is strictly positive, and for original unnormalized counts divide by ∏_μ 2^(2(L−c)). The same determinant holds for the bank restricted to types of maximal Walsh degree ≤2k, because it is a downward-closed unit triangular transform; it is not an assertion that a uniform random tournament has independent typed coordinates. In particular at n=5 the determinant for (B_3,B_5) is 30·60=1800. The actual covariance need not be diagonal.

This refines the [marked permutation contraction at arbitrary fugacity](https://github.com/eliottcassidy2000/each-problem/commit/d64b1c0c1ead4ff4c18b81cc8393c1bcf760885a), which sums the typed weights rather than retaining all types, and is complementary to the [physical typed value lattice](https://github.com/eliottcassidy2000/each-problem/commit/faaf7a23580eaa655ad0f762b7505107c52a1293), which concerns signed differences of actual tournament reports rather than the Walsh-coefficient matrix.

## Exact checks and reproducibility

For each n=3,…,9 enumerate all odd length multisets including empty, and every oriented disjoint cycle pack on [n], choosing smallest cycle vertex as start and increasing minima among equal-length cycles. For every partition p with 2|p|+r≤n use one canonical forest of consecutive increasing paths. Record the signed inclusion count of that forest in each directed pack, divide by 2^c, and compare the exact result to K. There are 112,107 oriented pack visits and 158 typed-forest coefficient comparisons, all equal. The combinatorial involution and identity pivots prove the all-order result independently of that finite replay. The archive's full GS converse correction remains compatible with this: even directed cycles cancel in the signed symmetric-function sum, whereas these pack coordinates are literal odd cycles. This transfer does not infer an actual global polynomial identity from the projected degree alone.

## Cross-index and one new question

* [Rigid tower Narayana grammar](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): ordered components yield an exact count only after the internal types are fixed; here equal path-length permutations give the exact factorial tariff.
* [Simplicial face counts and path-homology Walsh layer](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391): a local degree-four register can have a small signed mode space without recovering named homology maps.
* [Two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95): untyped fugacity collapses the length coordinates; the pivot forest retains them before that collapse.
* The peer [two-apex common fixed bank](https://github.com/eliottcassidy2000/each-problem/commit/23dd08b5ba0e63d3df384b0158da65556d86b220) similarly separates a small coefficient read from row-dependent decoding. Here the typed forest basis is exact, but no small deterministic bank for its SECOND moments has yet been proved. The next test is whether the covariance discriminant forces a lower bound for support-balanced orientation banks that simultaneously preserve all typed first and second moments, and how that compares to the peer's cut-coset two-spine bound.

### Immediate second-moment read tariff

Any positively weighted finite orientation bank reproducing all typed means and all pairwise second moments has at least Q(n) points: centered evaluation rank is at most B−1 for B points, whereas the covariance determinant is positive in dimension Q(n)−1. Truncation similarly requires at least Σ_(j≤k)R(n,j). This does not claim attainability or a tariff for H² alone. The peer's [star code moment blindness](https://github.com/eliottcassidy2000/math/blob/8ad3cbafb850cbc6ce17a9df95f51094140f4d06/research/ramanujan-tournament-star-code-sharp-Hamilton-moment-blindness.md) is a complementary conditional result along one named incident-edge register, not this global typed covariance bank.
