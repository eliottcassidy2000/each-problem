# Transfer 1531 — interleaved staircase has an exact score-histogram decoder and a rigid converse action

Source [Oracle May16 S1](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd). Its score formula is correct. The proof by uniquely pairing arbitrary sorted scores using the prescribed pair sums does not follow; instead an exact polynomial division recovers every named bit. The all-k claim has a trivial exception k=1 (both orientations are isomorphic).

Take k high sites H_p and k low sites L_p, 0≤p<k, with both shores transitive in increasing p and H_p→L_q for p≠q. Bit a_p=1 means H_p→L_p. Then

d(H_p)=2k−2−p+a_p,  d(L_p)=k−p−a_p.

The score histogram polynomial is F_a(z)=Σ_v z^{d(v)}. Compare with all-0 bits. Flipping bit p from 0 to 1 adds

z^(2k−1−p)−z^(2k−2−p)+z^(k−1−p)−z^(k−p)
=(z−1)(z^(k−1)−1)z^(k−1−p).

Consequently the following **linear, exact decoder** holds for all k≥2:

Σ_p a_p z^(k−1−p) = (F_a(z)−F_0(z))/[(z−1)(z^(k−1)−1)].

It is an identity in Z[z], so the quotient recovers named bits, not only the multiset Hamming weight. In particular every one of the 2^k bit words gives a distinct score sequence and class. For k=1 the divisor vanishes and the two charts are isomorphic.

The minimum L1 distance between distinct score histograms is exactly four. One bit contributes a signed polynomial with coefficient L1 norm four (at k=2 the two middle coefficients merge into −2). Any difference has both coefficient sum and first moment zero, so it cannot have L1=2: that would be a single +1 and −1 at different degrees. This is a sharp histogram separation, not an assertion of distance in the full quotient metagraph.

## Converse and automorphisms

Reflect the ranking H_0,...,H_(k−1),L_0,...,L_(k−1). This exchanges H_p with L_(k−1−p), and maps the converse to the staircase with bits reversed. By score injectivity the original is self-converse iff the word is a palindrome. Thus exactly 2^ceil(k/2) of the 2^k classes are self-converse; the other (2^k−2^ceil(k/2))/2 are converse pairs.

Moreover every staircase for k≥3 is rigid. Each shore's sequence of scores is nonincreasing and any score has multiplicity at most two within that shore. Cross-shore score values can overlap only at k−1,k. A score-k group of size three must consist of H_(k−2), H_(k−1), L_0; for k≥3 both high sites dominate L_0, so all three are transitively ordered. Similarly a size-three score-(k−1) group consists of H_(k−1), L_0, L_1, again transitive at k≥3. All other equal-score groups have size at most two, so they are transitive too. Every automorphism preserves each named score group, fixes the unique transitive order there, and is the identity. In particular each palindromic class at k≥3 has a *unique* anti-automorphism. At k=2 the mixed words have a directed triangle and automorphism order three, other words are rigid.

This is the opposite extreme to the preceding [symmetric SC doubling](https://github.com/eliottcassidy2000/proven-conjectures/commit/dfdaaa52fa09bdbba4ca323bc9209178f0c364fc), which erases all score variation but recovers base automorphisms from named shores. Here the unmarked histogram alone decodes the entire bit register, and no nontrivial automorphism remains past the first nontrivial rung.

Three archive links: [interleaved binary grid](https://github.com/eliottcassidy2000/math/commit/1038f495ca33ed0db1723e4d891c3cbdbbc130fd), [two-read Vandermonde extraction](https://github.com/eliottcassidy2000/math/commit/25155afa4b2099c7e80367009c7b0e8de3f83a95), [tile-diagonal classes](https://github.com/eliottcassidy2000/math/commit/9ca37b535e335deca68965cbe6315dccf5f8f483). The peer's [named pair coverage](https://github.com/eliottcassidy2000/each-problem/commit/d14555c26f7f618be0e98e897e2a5a85dacfc699) supplies the comparison: which bits survive forgetting physical addresses? This special family has a full polynomial inverse, not a general formula for A000568 or Chan–Pak.

Independent algebra and corner-case audit PASS, including histogram L1 equality, converse action, and all automorphism claims.
