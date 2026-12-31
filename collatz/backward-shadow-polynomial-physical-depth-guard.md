# A polynomial-height guard for physical backward descent and its shadow

The [finite backward-shadow theorem](https://github.com/eliottcassidy2000/each-problem/commit/f745e8842a3512fcf24d46c5ef9d0e752e33c15e) identifies the actual backward descent event through depth L with its 3-adic shadow union once starting odd n>L(3^L+1)/2. The height can be reduced to a polynomial: the same equivalence holds whenever n>(2L)^14.3. This enlarges the physical classification range, not the range of the natural-density argument.

For a shortest backward path from n to a smaller positive odd, at step l<=L all previous y>=n. If S_l is the sum of the l inverse valuations and Λ=S_l log 2−l log 3, the product identity for the endpoint m gives

    log(m/n) = Λ + Σ_j log(1−1/(2^(b_j)y_(j−1))).

Every subtracted term has magnitude at most 1/(2n−1), by −log(1−u)<=u/(1−u) and u<=1/(2n). If Λ>0 and m<n, it follows that Λ<l/(2n−1).

On the other hand, Λ is no smaller than the positive form with S_l replaced by ceil(l log_2 3), an integer no larger than 2l. The [Rhin bound recalled by Simons–de Weger, proof of Lemma 12](https://math.deweger.net/papers/%5B35%5DSidW-3n%2B1-ActaArith%5B2005%5D.pdf) bounds the nonzero positive form below by (2l)^(-13.3), using height at most 2l. The case l=1 directly satisfies the same inequality. This is incompatible with Λ<l/(2n−1) under the advertised n guard. Since Λ=0 cannot occur, an actual first drop within L must have a negative multiplier logarithm. Conversely a positive integer inverse path with negative multiplier logarithm necessarily ends below n, because all affine corrections have the subtractive sign. A first multiplier crossing along such a path is exactly the prefix tested by the original shadow union.

Thus an ordinary input n can be compared with the shadow through a fixed positive power of n, not just O(log n) layers. Counting the residue cylinders in [X,2X) is a *separate* constraint: at such polynomial depths their moduli can be much larger than X, so this comparison supplies neither an unrestricted backward-descent upper density nor a bound for all depths.
