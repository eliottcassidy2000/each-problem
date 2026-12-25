# Transfer 597 — monotone missing-mass fraction via uniform cut refinement

Source [S111b](https://github.com/eliottcassidy2000/math/commit/e4d6c94aad82d7fd647854606827a0798fa261bd), the first n=8 failure of the old grand formula. The corrected shell gives a genuine missing-mass fraction R(k,g)=A_k(g)/(2g^k), described by the [valley-word grammar](https://github.com/eliottcassidy2000/each-problem/commit/16909b1edd4e1dbfe33c8393fc035fc6aefa2852).

## Theorem

For positive integers k,g, R(k,g) is nonincreasing separately in k and g. In g it is strictly decreasing whenever k≥3; in k it is strictly decreasing from k≥2 whenever g≥2. Moreover, at fixed k it is bounded below by 2^(k−1)/k!, with this as its limit as g→∞.

Proof in k: every prefix of a word satisfying the two admissibility rules (single contiguous block per symbol; valley block order) also satisfies both. The event only shrinks as a uniform word is extended. For g≥2, k≥2, the prefix 1^(k−1)2 has positive probability and is admissible; appending 1 makes it inadmissible. This proves strictness.

Proof in g: condition on the number c of distinct labels in the random word. The acceptance fraction is
`r_c=2^(c−1) C(k−1,c−1)/(c! S(k,c))`.
Let a uniform positive composition of k into c parts be Q. Then M_c=E[k!/∏ Q_i!] = c! S(k,c)/C(k−1,c−1), by counting all words on c designated labels with prescribed positive multiplicities. The uniform (c+1)-part composition can be sampled by adding one uniform unused cut to the c−1 uniform cuts among k−1 gaps. Every newly split part contributes a factor binom(q,a)≥2 to the multinomial. Therefore M_(c+1)≥2M_c, so r_(c+1)≤r_c. When c≤k−2 there is a positive chance of splitting a part of size at least 3, giving strict inequality; equality at c=k−1 is forced because the only part split has size 2. 

Now couple occupancy counts for alphabet sizes g and g+1 with common uniform coins at each draw. At count c, the chance of a new label is 1−c/g; if the counts are equal, the larger alphabet's chance is higher, and if unequal one step cannot reverse their order. Thus C_(g+1)≥C_g almost surely. The event that the first k−1 draws stay at count 1 in both, and the last draw increases only the larger alphabet's count, has positive probability (also for g=1). Since r_1>r_2 when k≥3, E r_C strictly decreases. The limit has C=k with probability tending to one; r_k=2^(k−1)/k!. QED.

## Consequence for the archive's n=8 first correction

For n=2k+g with g≥1, every shell correction to the old conjectured numerator is nonnegative and it is positive precisely when k≥3 and g≥2. Thus n=8 is the first possible failure, with k=3,g=2 and correction 2·2³−12=4 in the numerator, not a special interaction of order-eight tournaments. After multiplying by g!=2 to read D_n(2), the lost mass is 8, matching the archive. For n≥8 the sixth-degree correction is already strictly positive; no higher shell can cancel it. The interpretation of the number eight here is arithmetic, not a connection to the isomorphism classes of tournaments on three names.

## Connections

* [Farey roof](https://github.com/eliottcassidy2000/math/commit/9b3dfa811be831a2fece8424b2608bd5a7a0face) keeps the order of cut locations rather than their aggregate.
* [Comb-pattern avoidance](https://github.com/eliottcassidy2000/math/commit/926b013a6b797dbf0936966affd141e5e9ebd77a) suggests adding one cut uniformly and keeping the literal resulting shape.
* [Mod-three character sieve](https://github.com/eliottcassidy2000/math/commit/0a20368e696005842e49ee47d7a4fc020d7b1fe8) separates a local accepted tape from the complete arithmetic object.
* [Parmenides' named support merge](https://github.com/eliottcassidy2000/each-problem/commit/1f2c31828c787e6f7266212aea62f7b0bde82c8c) supplies the complementary operation of removing a separator. Our refinement proof uses the same uniform-cut law, with a multinomial rather than edit cost.

This is an exact word-model fraction and Walsh energy correction, not a Hamilton minimum theorem.