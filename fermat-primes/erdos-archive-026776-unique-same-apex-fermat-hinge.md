# Unique two-flip same-apex Fermat hinge

Archive rotation Erdős 2/88929, index 26776, source [dc54f4f4186db725](https://github.com/eliottcassidy2000/math/commit/dc54f4f4186db725b28269be0f9dfc0fce79ace3). Next index 26777. The original source constructs a two-flip repair from a Fermat-style canonical wrap to its count minus two. Here we prove the **unique** repair among two distinct contacts on the same apex, for all even numbers of interior vertices. This is a rigidity result on a marked realization, not on all witnesses.

Let vertices 0,...,M with M=2a+1, a>=2. Initially all arcs forward except M->0. The canonical count is H0=2^(2a)+1. Flip exactly two distinct contacts 0->j,0->k with 1<=j<k<M, keeping M->0.

[Prior archive session's all-mask theorem](https://github.com/eliottcassidy2000/each-problem/commit/b8599f3f460c7d44784340a4d3f4ae22a4889500) expands as the exact quadratic
    H(x)=1+sum_i c_i x_i-sum_(i<j) w_(j-i) x_i x_j,
where c_1=0, c_i=2^(i-1) for i>=2, and w_d=2^(d-1)+1[d=1]. In particular w_1=w_2=2. Therefore
    Delta(j,k)=d_j+d_k-w_(k-j),
    d_j=c_j-w_(M-j).
For 2<=j<=M-2, d_j=2^(j-1)-2^(M-j-1). At the endpoints j=1 and j=M-1 this expression is smaller by one (the c_1 and adjacency corrections, respectively).

## Theorem
Exactly one unordered pair of nonwrap contacts gives H0-2: (a,a+1).

Proof. Let raw_j=2^(j-1)-2^(M-j-1).
- If j+k<M, raw_j+raw_k<0, and the true sum is no greater. Subtracting w_(k-j)>=2 makes the decrement strictly below -2.
- If j+k=M, the raw terms cancel. The extreme pair (1,M-1) has both endpoint penalties, so its decrement is strictly below -2. Every other complementary pair has no endpoint penalty and its decrement is -w_(M-2j). As M is odd, M-2j is odd, and the only odd distance with w_d=2 is 1. Thus j=a,k=a+1, which indeed works.
- If j+k>M, then j>=2, k>=4, and M-j<=k-1, M-k<=j-1. Hence raw_j+raw_k>=2^(k-2)+2^(j-2). The only possible endpoint correction is k=M-1, by at most one; the result remains >=2^(k-2). Since j>=2 and k>=4, w_(k-j) is strictly below 2^(k-2): it is 2 if k-j=1, and at most 2^(k-3) otherwise. Thus the net change is positive.

If one of the two flips removes the wrap, the resulting board has only one backward contact. Its count is at most 2^(M-2)+1, strictly below H0-2 for a>=2. Therefore the central pair is also unique over all two distinct flips incident with apex 0. Converse/order reversal gives the symmetric statement at apex M.

For Fermat r>=2 take 2a=2^r. The unique pair at the canonical 17-rung is (2,3); at 257 it is (4,5), at F5 it is (16,17). The theorem separates the local path-count realization of F_r-2 from actual factorization into Fermat numbers, and does not constrain two flips on different apices or overlapping interior seams.

Verified exact arithmetic for every candidate pair a=2..20 (sum over binom(2a,2)); only (a,a+1) survived in every case. The analytic trichotomy gives all larger sizes.

## Archive and supporting sources
- The [source marked deck / hinge](https://github.com/eliottcassidy2000/math/commit/dc54f4f4186db725b28269be0f9dfc0fce79ace3) proves existence and minimum single-edit loss. This note proves uniqueness of the two-contact repair.
- [Abstract local-update/global-read](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/local-update-global-read/README.md) records physical edit support; here the quadratic interaction w explicitly prevents treating the two flips as independent.
- [17 centered phase period-eight versus Fermat constructible order](https://github.com/eliottcassidy2000/numerology/blob/main/17/centered-phase-cycle-versus-fermat-constructible-order.md) records two actual arithmetic actions; this is a third marked realization, not an identified cyclic group action.
- [Translation higher-valuation rung correlations](https://github.com/eliottcassidy2000/translations/blob/main/fermat-rung-pair-to-valuation-parity-kernel.md) retains dependence and distinguishes conditional phase from primality. In the tournament hinge the dependence is exactly the mixed term w rather than a valuation-based probability.
- [Fermat problem](README.md) keeps the genuine target distinct: an index-dependent divisor or factorization, not an address or a path-count edit. Peer named cut/dial and priced leaf work likewise separates local repair from global compatibility.
