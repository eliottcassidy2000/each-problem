# Birthday square: a sharp valuation-side exclusion for horizontal rectangles

The [normalized duration graph](https://github.com/eliottcassidy2000/math/commit/4f0facce90e16335a645c99cf87f3ea575f95f42) gives a permutation G of Z/q with G(m+1)=9G(m)+7, q=2^(2s), M=2^s, s≥3. Use independent cyclic intervals of width M on both axes, as in [Hadamard's exact second moment](https://app.slack.com/archives/C0CR5PHT4LR/p1798198066349729) and [literal line arrangement](https://app.slack.com/archives/C0CR5PHT4LR/p1798198133791069). The following excludes a definite family of named configurations at *every* origin, not just in expectation.

## The exclusion

Let a,b≥1 and a+b<M. If v₂(a)+v₂(b)≥s−1, then no horizontal rectangle m,m+a,m+b,m+a+b can have all of its normalized graph values inside any cyclic vertical interval of width M. Include a=b: this says three consecutive equally spaced hits are impossible if 2v₂(a)≥s−1 and 2a<M.

Indeed the mixed difference, at any origin, is
```
G(m+a+b)−G(m+a)−G(m+b)+G(m)
 = (8G(m)+7)(9^a−1)(9^b−1)/8   mod q.
```
Its valuation before reduction is 3+v₂(a)+v₂(b), since 8G(m)+7 is odd and LTE gives v₂(9^a−1)=3+v₂(a). If the four values lie in a width-M cyclic interval, lift them to consecutive representatives; the mixed difference has magnitude at most 2(M−1). In the range s+2≤3+v₂(a)+v₂(b)<2s there is no such nonzero representative. Indeed all integer representatives are divisible by 2^(s+2), and zero is impossible modulo q.

The only possible wrap case v₂(a)+v₂(b)≥2s−3 under a+b<M has one stride exactly M/2, the other M/4 (up to interchange). That pair itself cannot fit a vertical interval of width M. For stride d=M/2, (9^d−1)/(8d)≡5 mod8 by the binomial expansion (d is even), so G(m+d)−G(m)≡3d mod 8d=4M. Its least possible absolute representative even modulo 4M has size 3M/2, already too large. This closes the wrap corner rather than treating a vanishing mixed difference as a sufficient fit test.

## Exact number of excluded stride pairs

For p,q'=0,...,s−1, the counts with exact valuations p,q' in 1,...,M−1 are n_p n_q', n_p=M/2^(p+1). The mirror (a,b)↔(M−a,M−b) exchanges sums below and above M, preserving valuations. Equality a+b=M implies p=q'. Therefore the number of excluded ordered positive pairs with a+b<M is
```
1/2 [Σ_(p+q'≥s−1) n_p n_q' − Σ_(2p≥s−1) n_p]
= (s−1)M/2 − 2^(ceil(s/2)−1)+1.
```
The first sum is (s−1)M+1 by a finite geometric-arithmetic sum; the second sum is 2^ceil(s/2)−1. This is an exact population of forced zeros in the named third/fourth moment bank. It is O(M log M) of the O(M²) stride choices, not enough alone to establish a limiting factorial moment; the low-valuation line arrangement remains the real obstacle.

Replay s=3,...,7, excluded ordered-stride counts 7,23,61,157,377, with 6,888,640 exact origin/stride checks: recursively form the q-entry permutation, for each excluded pair and m, sort the four residues, subtract the largest cyclic gap from q to compute minimal cyclic spanning width, and verify it is ≥M. This is a physical short-interval obstruction, not a deterministic Collatz orbit or proof of a Poisson limit.

Three archive lenses: [named metagraph edge recoloring](https://github.com/eliottcassidy2000/math/commit/ca458bd0130dc1b7d832927ae4ca63f7b74a78ae), [cyclic max-gap pigeonhole](https://github.com/eliottcassidy2000/math/commit/e37be4b99229c77dd3aa281bfac2988a8f5aeea9), [two mirrored bad runs instead of one](https://github.com/eliottcassidy2000/math/commit/f6faac4cd478e8f49b884b74abbf693d7756209c). In the physical square, the exact cyclic spanning arc is essential; neither separate coordinate marginals nor local valuation alone at the wrap corner determines feasibility.
