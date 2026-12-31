# Intermediate even-order saturators of the score–circulation rank bound

For an even-order skew tournament adjacency matrix A, let s=A1, a=||s||²/n, and C=PAP for P=I−J/n. The Frobenius block identity and paired singular values give

    tr(A⁴)−2a² ≥ [n(n−1)−2a]²/(n−2),   n≥4.

Equality requires Cs=0 and the squared singular values of C on the n−2-dimensional space perpendicular to 1,s to be identical (including the trivial zero-energy case). Since every entry of s is odd, s is nonzero. Under equality A acts on span(1,s) with squared singular value a, and on its orthogonal complement with squared singular value λ²=[n(n−1)−2a]/(n−2). Thus

    AAᵀ=λ² I+(a−λ²)(J/n+ssᵀ/(na)).

If a=λ² this is exactly a skew conference matrix. Otherwise the diagonal n−1 shows |s_i|=d for some fixed odd d. There are equally many +d and −d scores, and the two shores are internally regular: A1=s and As=−d²1 show the within-shore row sums vanish. Put m=n/2; m is odd. Distinct same-shore rows have Gram entry 2k, where k=(d²−n+1)/(n−2) is an odd integer (the rows disagree in an odd number of positions outside their named pair, since they have equal scores). Opposite-shore rows have Gram entry 0. The near-regular d=1 branch consists precisely of deleted vertices of doubly regular tournaments, by regularizing with one apex. The case d=m is realized by an ordered sum of two equal-size doubly regular tournaments.

## An explicit strict intermediate family

Let R be the skew adjacency of any doubly regular tournament of order m≥7. Thus R1=0 and RRᵀ=mI−J. Put B=J−2I and take

    A = [[R, B], [−Bᵀ, −R]].

This is an actual tournament on 2m sites: all cross-arcs point from the first shore to the second except for the reverse perfect matching on the diagonal of B. The signed scores are +(m−2) on the first shore and −(m−2) on the second, giving 1<d=m−2<m. R and B commute. Direct multiplication gives

    AAᵀ = diag((m+4)I+(m−5)J, (m+4)I+(m−5)J).

The squared singular value is (m−2)² on the two-dimensional space of shore constants and m+4 on its complement. Hence the rank bound is attained. The first member has order 14 from the 7-site Paley tournament. This construction is conditional only on the existence of the chosen odd doubly regular founder and works in particular for every Paley order m≥7 congruent to 3 mod 4. It asserts nothing about classifying every strict intermediate d or about qualitative probability representation.
