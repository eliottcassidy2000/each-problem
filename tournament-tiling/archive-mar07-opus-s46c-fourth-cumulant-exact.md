# Fourth cumulant: the linear triangle contribution cancels exactly
Archive pass opus:2026-03-07:S46c. [Historical OPEN-Q-022](https://github.com/eliottcassidy2000/math/commit/8afc350c11cc5fe0f4a326d41f7a6e5e1a7cd6b3). Let X be the number of forward comparisons in a uniformly random vertex order and κ_4 its fourth cumulant. Let κ_4^tr be the same quantity for the transitive order. For n≥5,
`κ_4−κ_4^tr = 48(t5+2p33)/(n)_4 − 48 t3²/(n)_2².`

Proof. Write w_d for the sum of 2^(number of cycles) over odd-cycle packings of deficit d, so w_0=1, w_2=2t3 and w_4=2t5+4p33. The Worpitzky identity from S46b is equivalently
`F_T(x)=Σ_d w_d (1−x)^d A_(n−d)(x)`,
where A_s is the Eulerian polynomial for a transitive tournament on s vertices. Evaluate at x=e^t, then center at (n−1)/2 and divide by n!. The d-th contribution to the centered moment generating function is exactly
`w_d ((n−d)!/n!) (2sinh(t/2))^d M^tr_(n−d)(t)`,
since d is even, and M^tr_s is centered at (s−1)/2. This identity proves the moment hierarchy at all orders: to obtain order r, truncate at deficits d≤r. It does not truncate the total number of touched vertices at r+1: two disjoint triangles already use six at deficit four, and at deficit 2k a pack of k triangles uses 3k.

For the fourth moment, the d=2 factor contributes t²+t⁴/12+O(t⁶). The centered transitive variance on n−2≥3 vertices is (n−1)/12. It follows that the *central* fourth moment changes by 2(n+1)t3/(n)_2+24w_4/(n)_4. The variance changes by 4t3/(n)_2. In subtracting three squares of the variance, the linear term is exactly 6[(n+1)/12][4t3/(n)_2], canceling the linear triangle term. The remaining square is the negative term in the formula. Aside from the transitive contribution, the fourth cumulant is therefore a difference between a weighted cycle-packing count and a product of two triangle densities.

This pinpoints why separated comparison positions, though pairwise uncorrelated when disjoint, cannot simply be removed from the fourth cumulant. S43b supplies the extra positional measurement that can separate t5 and p33, while the entire scalar cumulant sequence cannot distinguish boards with the same weighted deficit row.
