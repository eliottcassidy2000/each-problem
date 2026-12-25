# Blue flip: exact triangle drift before quotienting

Source [S77](https://github.com/eliottcassidy2000/math/commit/976e9b49bccb65c3df91a34bcf78d134fe1c5266). Its parity claim can be lifted to an integer identity, and its blue-line multiplicity argument needs a correction.

Fix the descending Hamilton spine n−1→...→0. Flip every nonspine arc to obtain T'. Write d_i for original outdegree. Full converse replaces d_i with n−1−d_i. Reversing the spine back changes only the two endpoint scores: at 0 subtract one, at n−1 add one. All middle scores stay at the converse values. Since c3(T)=binom(n,3)−Σ_i binom(d_i,2) and converse preserves c3, the two endpoint changes give the exact law

c3(T')−c3(T)=d_(n−1)−d_0−1.

For GS (reflection is an anti-automorphism), d_(n−1)=n−1−d_0. The difference is n−2−2d_0. Consequently odd n has no blue self-loop and the blue skeleton is bipartite by triangle parity. At even n, a necessary self-loop condition is d_0=(n−2)/2. Indeed all named scores are unchanged up to converse except the two endpoints; at this central value the endpoint multiset also agrees.

Under uniform GS tilings, the n−2 nonspine bits incident with vertex 0 occupy distinct reflection orbits; they are independent fair bits. Thus d_0~Bin(n−2,1/2) and the entire blue triangle-drift distribution is the reflected binomial row. The fraction of GS words eligible for a blue self-loop is at most binom(n−2,(n−2)/2)/2^(n−2) ~ sqrt(2/(π(n−2))). This is a necessary condition only; equality of triangle count is not isomorphism. This bound tends to zero even if every even-order extremizer eventually qualifies.

## Weight correction

If a cross-edge weight is defined as the total number of GS words in either endpoint class whose complement lands in the other, it is automatically twice the one-way count: complement is a fixed-point-free involution on words for n≥3. There is no further evenness of the one-way count. At n=3 the two GS words lie one per class and complement each other; the directed weight is one. The archive's purported pairing by GS-transpose is not free on GS words, because they are its fixed points. Undirected weight two is consistent with the reported census.

Replay: all 33,866 tilings n=3..7 and all 598 GS subwords satisfy the exact drift (computing triangle count through the score identity). The proof applies to all n≥3. The associated distance code is in [S76 extension](https://github.com/eliottcassidy2000/each-problem/commit/f2592d3fbf6b1eeac9bd67fbc3ee745e1b768cab).
