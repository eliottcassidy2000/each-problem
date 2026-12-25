# Exact runner-up of the first-crossing intercept envelope

Source: [sharp suffix envelope](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/collatz_sharp_suffix_envelope_20261202/README.md). Transfer 647/7425, base 1880.

Let an active prefix fix p odd positions and length h. For final odd count s>=p the suffix odd positions are t_j (p+1<=j<=s), strictly increasing, t_{p+1}>=h, t_j<=L_{j-1}=floor(log2(3^(j-1))). The crossing is at k=L_s+1. The archive proves the unique maximum at t_j=L_{j-1}. There is a simple exact gap to the second largest correction, or a certificate that no other completion exists.

For each index j define eligibility: j=p+1 and L_p>h, or j>p+1 and L_{j-1}-L_{j-2}>=2. If there is at least one eligible index, the second-largest distinct intercept is
 B_max - min_{eligible j} 3^(s-j)*2^(L_{j-1}-1).
If no eligible index exists the maximizing suffix is the only suffix. Empty suffix included.

Proof. A one-unit decrement of any eligible position, leaving others fixed, is legal and costs exactly the displayed quantity. For an arbitrary different feasible suffix take the *first* j where t_j<L_{j-1}. Its preceding position agrees with maximum (or its lower limit is h); strict increase implies j is eligible. Its own contribution loses at least the displayed value and every other loss is nonnegative. This proves both claims. In fact the eligible minimizing index is unique: powers of 2 and 3 cannot coincide at distinct indices. Thus the runner-up schedule is unique as well. Example p=h=0,s=5: L=(0,1,3,4,6), eligible j=3,5; losses 36,32. The known maximum 319 has runner-up 287. This provides an exact screening interval rather than a mere upper bound, conditional on finite coefficient crossing. It complements the recent Lagrange bounded-clock and Ramanujan bridge tariffs: an extremal suffix may be rare, but these coefficients are not unconditional integer merger guarantees.
