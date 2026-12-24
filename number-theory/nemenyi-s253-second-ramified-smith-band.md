# S253: second positive Smith band for ramified multiplicity at p>=5

Source: [S253 uniform jet first band](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session253_cross_problem_frontiers_20261111/niche/PROOF.md), which leaves the next band open. Assume p>=5, p|m, distinct integer nodes x_i, minimum pair valuation e>=1. Translate x_0=0, write x_i=p^e h_i and choose a unit h_a. Put v=v_p(m) and

    delta=min_(i!=0,a) v_p(h_i(h_i-h_a)),

with empty minimum infinity. Then the first two positive Smith exponents (both of multiplicity one) are

    lambda_1=e+v,
    lambda_2=2e+v+min(delta,e).

This includes nested configurations. Delta is zero iff at least three residue classes appear among the normalized h_i (including zero); otherwise it records their closest nontrivial separation from the two classes. The formula is independent of the chosen unit reference because Smith exponents are intrinsic.

## Proof

Use the inherited residual matrix after clearing the m zero exponents:

    R_(i,t),s = binom(m+s,m-t) x_i^(s+t), t=1..m, s>=0.

All entries divisible by p^(e+v), and the (a,1),0 entry mx_a has exactly that valuation. Over Z_p use it as pivot and clear its column/row; the remaining block has exact Schur entries

    B_(i,t),s = R_(i,t),s - R_(i,t),0 R_(a,1),s/(mx_a), s>=1,

omitting the pivot row. The pivot divides each entry over Z_p, so elementary row/column operations are unimodular and the residual Smith list is the remaining one.

At t=s=1 the formula is especially simple:

    B_(i,1),1 = binom(m+1,2)* x_i (x_i-x_a).

Its minimum valuation is 2e+v+delta, as p|m, p>=5. At (a,2),1 one obtains

    B_(a,2),1 = -m(m²-1)x_a³/12,

with exact valuation 3e+v. Both entries belong to column1.

For all indices t+s=L>=3, the inherited consecutive-factor bound gives R valuation >=eL+v-v_p(L!). The correction term in B has valuation >=eL+v-v_p(t!)-v_p((s+1)!). For p>=5, both are >=3e+v when L>=3, and >=3e+v+1 when L>=4. For the latter, note v_p(L!)<= (L-1)/4 and v_p(t!)+v_p((s+1)!)<=(L-1)/4; L=4 gives integer 0 and L>=5 gives at most L-4. The same estimates hold for e>=1. Thus the second exponent is exactly the minimum of the two explicit valuations above.

If delta<e, only the L=2 entries can survive after normalization mod p, hence exactly one surviving column. If delta>=e, at 3e+v the only potentially additional column is s=2,t=1. It equals

    B_(i,1),2=binom(m+2,3) x_i (x_i²-x_a²).

Since all h_i are 0 or h_a mod p in this regime, the last factor h_i(h_i²-h_a²) vanishes mod p; binom(m+2,3) has valuation v. Thus column2 vanishes after the normalization. Column1 survives by the (a,2),1 entry. The associated graded rank is one, proving multiplicity one exactly. This reasoning holds at delta=e as well. Together with the inherited rank-one first band, it yields the two claimed Smith factors.

Examples: p=5,m=5; e=2, normalized nodes 0,1,2 give exponents 3,5; 0,1,6 give 3,6; 0,1,26 give 3,7; two nodes 0,1 also 3,7. These require multiplying normalized nodes by p^e before constructing the Hasse matrix. The all-order proof above uses explicit residual entries, not a conjectured Smith partition.

Three historical roots: THM-4010 Hasse first-band kernel, THM-4443 arbitrary precision, S252 integral probe Smith loss. This extends one ramified band, not the complete nested Smith partition; p=2,3 and unramified m at this second threshold remain separate.
