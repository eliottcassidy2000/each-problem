# Signed Hamilton path permanent: exact Mersenne-order valuation

Transfer of [S35c10](https://github.com/eliottcassidy2000/math/commit/43fc93060744978157a8066ca83067f6897a416) (the archival commit is 43fc93060744978157d636d0fddb2dc17af5e6e1; see pinned source below). Define S(T)=sum over all permutations pi of product of signed arc entries B[pi_i,pi_(i+1)], B=1 for a directed arc and -1 otherwise. The archive asks for all-order divisibility.

Expand B=1-2 1_[negative arc]. Each selected set of d negative directed arcs can occur in a vertex order iff it forms a collection of vertex-disjoint oriented paths, necessarily acyclic. Contract these paths into blocks; their fixed traversal order and the remaining vertices give exactly (n-d)! permutations. For P_d the count of these negative-arc path collections (including empty P_0=1),
```
S(T)=sum_{d=0}^{n-1}(-2)^d (n-d)! P_d.
```
Legendre's digit-sum formula gives v2 of each coefficient n-popcount(n-d). Thus
```
v2(S(T)) >= n-max_{1<=j<=n} popcount(j).
```
Zero is interpreted as infinite valuation. At n=2^a-1 the unique largest-popcount integer is n itself, so only d=0 attains the lower valuation. Hence S(T) has exact valuation n-a for EVERY tournament at such orders, and can never be zero there. This also follows for n=3 (S=−2 or 6), so the archived assertion of zero at the cyclic three-tournament was erroneous. At n=7 the permanent is 16 mod32 for every tournament.

Further, at n=2^a+1, a>=3, the unique j of maximal popcount a is j=2^a-1 (d=2); the others have smaller popcount. But P_2 is even. To see this, let E=binom(n,2). All distinct pairs of directed negative arcs are usable except shared-tail or shared-head pairs; therefore P2=binom(E,2)-sum_i[binom(out_i,2)+binom(in_i,2)]. Mod2 the subtracted sum is n binom(n-1,2)-E, even because 4|E and 4|(n-1). Also binom(E,2) is even. Thus v2(S)>=n-a+1 at these orders. At n=5, the two minimal-valuation indices j=3 and5 both contribute odd mod2 after dividing by8 (P2 odd in this case), yielding the sharp universal bound v2>=4. At even n, reversal cancels exactly as in the archive.

This supplies an elementary digit-based divisibility certificate, not a characterization of every remaining zero or a Hamilton extremum.

Pinned S35c10 source: https://github.com/eliottcassidy2000/math/commit/43fc93060744978157d636d0fddb2dc17af5e6e1 .
