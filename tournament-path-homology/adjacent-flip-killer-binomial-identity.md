# A shorter identity for the adjacent-flip killer subtraction

In the [original subtraction proof](https://github.com/eliottcassidy2000/each-problem/commit/1f80783dfebbb4127a02fd45239bb8fd374f4e1e) the one-killer removal count was written as a sum. The [independent closed form](https://github.com/eliottcassidy2000/each-problem/commit/a8cd93a04ca4d753a6dfbe2064dd73ae292d24db) is its exact simplification. For k>=5, set u=2m−2−s and r=k−5. Then
Σ_(s=m+1)^(2m−2) (2m−1−s) C(2m−2−s,k−5)
= Σ_(u=0)^(m−3) (u+1) C(u,r)
= (r+1) Σ_(u=0)^(m−3) C(u+1,r+1)
= (k−4) C(m−1,k−3).
At k=4 both expressions are zero since two gaps cannot both be split with just one optional site. The proof is a binomial identity, independent of whether the histogram actually came from tournament deletion. Together with the two-killer removal count 2C(m−1,k−3), the total loss in killer incidences is k C(m−1,k−3). It also recovers the direct combinatorial interpretation of the factor k−4 as the number of possible internal cuts among k−3 optional sorted marks. No nonadjacent flip assertion.