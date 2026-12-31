# The marked Gram augmentation improves the DRT transitive-subtournament fence by one full vertex

Transfer of [Oracle S581o/HYP-2135](https://github.com/eliottcassidy2000/math/commit/106182118af0e3ee4ec884d2a3c59f6081c05f6a), the question whether dichromatic number separates regular carousel and Paley tournaments beyond their shared maximal triangle count. The [all-order dichromatic-two regular carousel characterization](https://github.com/eliottcassidy2000/each-problem/commit/282917f8599a19703b999e3effb97cda95935ba1) is already known in the repo. Here is a sharper spectral separation for doubly regular tournaments (DRTs), with a second exact consequence for the [regular-deletion equality edge](https://github.com/eliottcassidy2000/each-problem/commit/b3c1def49cf551146057bc6a45a7b183f01f0c17).

Let S be the real skew sign adjacency of a DRT on N vertices, so SᵀS=NI−J with J the all-ones matrix. If it contains a transitive subtournament of order a≥1, then

**N ≥ cot²(π/(2(a+1)))**.

In particular its dichromatic number is at least ceil(N / floor(π/(2 arctan(1/√N))−1)), and at least 3 for every DRT order N≥7. The asymptotic lower order is (2/π+o(1))√N. The +1 in the transitive compression is real, not a rounding convention.

## Proof: keep the marked rank-one term

If X is the transitive set, restrict the column Gram identity to X. Writing S_X for the principal submatrix, it gives
S_XᵀS_X+J_X ≤ N I_X
in the positive semidefinite order, since rows outside X contribute a positive Gram matrix. Ordinary principal-submatrix norm bounds discard J_X and only obtain cot²(π/(2a))≤N.

Now append one EXTRA vertex as a source to X. The skew matrix C of the resulting transitive (a+1)-tournament has the Gram of its original a columns equal to S_XᵀS_X+J_X. The skew matrix of a transitive t-tournament has eigenvalues i cot((2j−1)π/(2t)), j=1,...,t, as follows by substituting geometric eigenvectors with ratio r satisfying r^t=−1 (or by the consecutive row-difference relation). Thus the largest eigenvalue λ of CᵀC is cot²(π/(2(a+1))) and has multiplicity at least two, from the opposite-sign eigenpair. A codimension-one coordinate restriction still contains a nonzero vector from that top eigenspace, and therefore has top eigenvalue exactly λ. Consequently the largest eigenvalue of the marked Gram S_XᵀS_X+J_X is exactly λ. This proves the inequality. Equivalently the extra row can be regarded as a rank-one positive observer read; retaining it has shifted the effective transitive size by one.

A transitive color class of a dichromatic coloring is such a principal set, so its size is at most A=floor(π/(2 arctan(1/√N))−1). This proves χ≥ceil(N/A). In particular χ=2 would require a transitive set of size ≥(N+1)/2. But
cot²(π/(N+3))≥(N+3)²/π²−1>(N+3)²/10−1>N
for N≥7. (Use sin x≤x and π²<10.) Contradiction. Thus the Paley order q≥7 and regular carousel are separated by χ, though both can be vertex-transitive, regular and triangle-count maximal.

## The DRT regular-deletion equality edge closes at ALL nontrivial removed sizes

Let X be the deleted a sites in a DRT of order N=a+k and suppose the retained k-site tournament is regular. Since both ambient and retained are regular, S1_X vanishes on the retained sites. Its squared norm is N a−a²=ak. On X this is the squared skew-score norm of S_X. For every a-site tournament,
||S_X 1||² = a(a²−1)/3 − 8 c_3(X)
by expanding centered scores and the identity c_3=binom(a,3)−Σ_v binom(d⁺(v),2).

Thus k≤(a²−1)/3, with equality only if X is transitive. In the equality case our marked spectral inequality now forces
(a²−1)/3+a=N≥cot²(π/(2(a+1)))≥4(a+1)²/π²−1> (2/5)(a+1)²−1.
The difference of the last expression from the equality value is (a−4)(a+1)/15. It is nonnegative already for a≥4, with strict inequality from π²<10 even at a=4. Hence **equality is impossible for every a≥4** (the earlier unaugmented bound only excluded a≥16). For a=3 the equality k is nonintegral, for a=1 it gives no retained vertex, and for a=2 the only case is N=3,k=1, attained by deleting two vertices from a directed triangle. Thus the equality case with positive retained size is exactly that trivial case. This conclusion uses an arithmetic/Gram obstruction, not enumeration.

## Finite checks

For Paley prime orders q=3,7,11,19,23,31, construct the tournament by the quadratic-residue connection set and calculate maximum transitive set size exactly via memoized subset recurrence A(U)=1+max_{v∈U} A(U∩N⁺(v)), A(empty)=0. The source's small examples and next cases give:
```json
[[3,2,2,2,5],[7,3,3,3,16],[11,4,4,3,79],[19,5,5,4,382],[23,5,6,4,807],[31,7,7,5,3319]]
```
columns q, exact maximum transitive size, spectral upper bound, implied lower bound on χ, memoized subproblems. The DRT identity for Paley follows by summing the product of two shifted quadratic characters: their sum over the field is −1 for distinct shifts (count solutions to y²=x(x−a), a≠0, using the factorization (2x−a−2y)(2x−a+2y)=a²), and is q−1 for equal shifts. This applies to prime-power orders congruent to 3 mod 4 as well.

Three archive comparisons: [placement versus magnitude residual](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12399-L12406) reminds us that the principal marker matters beyond an unmarked norm; [additive/multiplicative parity guardrail](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L39417-L39424) keeps a translation term instead of treating it as a scalar; [full resonance versus pairwise energy](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L57891-L57898) is the analogous warning about discarding a positive contribution. This proves no claim about global-optimal physical LRC speed sets or all regular tournaments; it gives the precise doubly regular spectral separation and closes an exact deletion equality condition.
