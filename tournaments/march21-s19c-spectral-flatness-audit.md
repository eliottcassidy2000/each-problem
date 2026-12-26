# S19c: what flat tournament spectra actually certify

The [archived toolkit notes](https://github.com/eliottcassidy2000/math/commit/fd3ef948907e377d80dbd57652a2a0626c0a3b87) advertise spectral flatness and describe several package prototypes. This note checks a precise standalone invariant, not a deployment or a Hamilton extremal claim.

Let S be the sign-skew adjacency of an odd-order regular tournament of order n. Then S1=0, the sum of the squared singular values on 1-perp is n(n−1), and
||S²+nI−J||_F² = tr(S⁴)−n²(n−1).
This follows by expansion, or by summing (sigma_i²−n)² over 1-perp. Zero is exactly the doubly regular design condition: S²=J−nI gives dot products −1 for different rows. If i beats j, regularity makes the number a of common outneighbors equal to the number of common inneighbors. Their row dot product is 4a−(n−2), hence a=(n−3)/4, and conversely.

The zero is therefore an exact single-scalar read of an entire common-neighbor table on the regular class, not an exact read of the vertex-named table off the zero locus. It does not order Hamilton counts. For instance the two circulants at n=7 with outsteps {1,2,4} and {1,2,3} have respective Hamilton counts 189 and 175, while at n=11 the sets {1,3,4,5,9} and {1,2,3,4,5} give 95095 and 93027. These are comparisons, not an extremal census. Replay uses dp[1<<i,i]=1 and dp[M+{j},j]+=dp[M,i] for i in M and j outside M with (j−i) mod n in the outstep set. Sum the final row.