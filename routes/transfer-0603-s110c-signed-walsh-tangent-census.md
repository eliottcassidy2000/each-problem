# Transfer 603 (S110c): the exact signed Walsh support census
The full [S110c source and output](https://github.com/eliottcassidy2000/math/commit/19443d9b5f048c38fd18d59f194a0269928c3a89) explicitly prints 34 positive and 26 negative supports at level four n=5, then incorrectly describes them as 30/30. The coefficient magnitude is insensitive to this error. Here is an all-level sign census in the canonical ascending-label Walsh orientation.

For nonzero level 2k, g=n−2k≥1, component count r from 1 to min(k,g), the total count is
 C=(n)_(2k+r)/(2^r r!) * binom(k−1,r−1).
The difference between positive and negative counts is
 D=(-1)^k (n)_(2k+r)/(2^r r!) [x^k](tan(sqrt(x))/sqrt(x)−1)^r.
Hence counts are (C+D)/2 and (C−D)/2; every nonzero coefficient has magnitude 2^r g! in unnormalized N(S). This refines the earlier [real-rooted squared support law](https://github.com/eliottcassidy2000/each-problem/commit/c722c8203d6e1635b53b634f348905980f87f567), which necessarily forgets signs.

Proof: nonzero supports are even paths of lengths 2l_i, sum l_i=k. Order and orient the r paths, choose distinct labels in 2k+r positions, and divide by 2^r r!. For fixed ordered composition, orientation reversal of one path preserves descent parity because its length is even. Under uniform label assignment the relative permutations within the disjoint blocks are independent uniform: every combination has the same multinomial count. The sign expectation for a path of 2l+1 vertices is A_(2l+1)(−1)/(2l+1)!, where A_j(t) is the Eulerian descent polynomial. Its exponential generating function is (1−t)/(exp((t−1)z)−t), by the standard Eulerian recurrence (insert the maximum into one of the j+1 gaps). At t=−1 this gives 1+tanh z, so the expectation is (−1)^l [z^(2l+1)]tan z. Product over paths and sum over ordered compositions gives D. At n=5,k=2,r=1, coefficient [x²]tan(sqrt(x))/sqrt(x)=2/15, so D=8 and C=60; exactly 34 and 26 as the actual output reports.

There is also a uniform exponential balance bound, not exact signed equality. Let t_l=[z^(2l+1)]tan z. The cosine product gives
 t_l = (4/π²)^l (8/π²) sum_{j≥0}(2j+1)^(−2l−2).
The weights (8/π²)(2j+1)^−2 sum to one (t_0=1), so t_l is the l-th moment of a random variable supported on [0,4/π²] with mean t_1=1/3. Thus (1/3)^l≤t_l≤(4/π²)^l (Jensen and boundedness), and multiplying and averaging the composition yields
 (1/3)^k ≤ (-1)^k D/C ≤ (4/π²)^k.
The entire sign bias points in direction (−1)^k, even when k grows; exact equality of positive and negative counts never holds at a nonempty shell. This is a gauge-specific signed census, not a statement invariant under arbitrary edge-coordinate sign reversal, and not a deterministic Hamilton high-degree tail bound.
