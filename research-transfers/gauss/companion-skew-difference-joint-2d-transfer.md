# Joint skew difference histogram for d and 2d

Companion to [the single-difference orbit law](https://github.com/eliottcassidy2000/each-problem/commit/81966e7a031495b4783aea99e8820eaf3285226a). Let G be an odd order abelian group of size n, S a skew set, d of odd order l=2h+1, t=n/l, and M_j=|S intersect (S+jd)|. The following is a complete bivariate enumerator, with transfer dimension two independent of n and l.

Define T(u,v) with entries T_ab = u^b v^[a=b] for a,b in {0,1}, i.e. [[v,u],[1,uv]]. Put
- C=2 when h=1, and otherwise C=2 (1,u) T^(h-2) (v,1)^T.
- P=tr(T(u,v)^l)-tr(T(-u,v)^l).

Then sum over skew S of u^M_1 v^M_2 = C P^((t-1)/2).

Proof. As in the single-difference result, split the cosets of <d> into the central coset and opposite pairs. In one noncentral coset record adjacent equality bits e_i for its cyclic binary membership word. The opposite coset is reversed complement, so together their selected-selected edges for d count exactly sum e_i. Equality at distance two is equivalent to e_i=e_(i+1), hence the corresponding count is sum [e_i=e_(i+1)]. Each odd-weight equality word has exactly two lifts, and no even-weight word lifts; the trace difference implements both the odd-weight restriction and the factor two. Negative u here is a purely formal filter.

On the central coset let x_1,...,x_h be the first-half membership bits. Its second half is reversed complement, and zero is excluded. For d, paired mirror edges give e_i=[x_i=x_(i+1)], i=1,...,h-1. For 2d, discard the two edges meeting zero and the unique antipodal edge; mirror the rest. Representatives are the h-2 edges within the first half (when h>=2), plus the edge from h-1 to h+1, which gives 1-e_(h-1). Thus M_2 centrally equals sum [e_i=e_(i+1)] + 1-e_(h-1). The initial x_1 can be chosen in two ways, with all e_i otherwise free. This yields C. For h=1 both central counts are zero. Independent factors multiply.

## Exact covariance and extreme boundary

For l>=5, noncentral equality words are parity-conditioned independent fair bits on every proper subset. Each product of an equality bit and one adjacent-equality indicator depends on at most three distinct bits, and its covariance is zero (including when the bit is one of the two endpoints). The same is true on the central coset for its independent bits. Only its terminal complement contributes: Cov(e_last,1-e_last)=-1/4. Consequently Cov(M_1,M_2)=-1/4, regardless of n or the order l>=5. By the marginal law, the correlation is -2/(n-3). For l=3, 2d=-d and M_1=M_2 exactly; the covariance is instead (n-3)/8. Thus the joint histogram detects an order-three difference at second order even though the separate histograms first see the order at their third factorial moment.

If d generates G and M_1=0, all central e_i vanish, so M_2=(n-3)/2, its maximum. Conversely the maximum of M_2 forces every adjacent equality indicator and the terminal complement to equal one and hence M_1=0. This is a sharp two-sided tradeoff, not statistical independence.

In a noncentral factor the conditioning on odd parity is invisible to any mixed moment of M_1,M_2 of exponents r,s with r+2s<l: each summand uses at most r+2s equality bits. This gives an exact marked-moment invisibility region prior to mixing with the separate central coset.

## Replay
Exhaustive comparison of the bivariate coefficient map against all skew subsets and all named nonzero d in cyclic groups of orders 3,5,7,9,11,13,15,17,19,21,25,27: 348164 comparisons. Central factors enumerated by e words; noncentral factors by odd e words, then convolved. Every coefficient agrees.

## Archive connections
The [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) distinguish a cycle closure from a free path; [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95) motivates joint rather than separate reads; and [the corrected skew-residue chart](https://github.com/eliottcassidy2000/math/commit/6de2886923304c550f9da612ae34d883b1d1b5aa) retains named physical sites. Here the terminal complement is precisely the boundary contribution missing in the circular factors. No implication for native Collatz or prime adjacency.
