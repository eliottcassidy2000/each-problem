# Paley converse envelope versus successive Thabit primes: exact ordinary tower and directional homomorphism law (archive pass 691)

Source [Kind-Pasteur S116](https://github.com/eliottcassidy2000/math/commit/840da2fead4b88b7d8411973cf8a0bbf4869652c) suggests an automorphism link across the prime chain 2,5,11,23,47. We distinguish actual ordinary Aut from arithmetic prime-chain succession. This extends the [prime-field Paley first-rung calculation](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/research/gauss-elliptic-paley-first-ordinary-automorphism-rung.md), and gives a physical full-group realization, together with exact hom counts between the different prime-field groups.

## 1. Actual Paley group and its entire ordinary tower

For q=p^f=3 mod4, q>=7, with p odd and f odd, orient u→v when v-u is a nonzero square of F_q. Write V=F_q additive, C=(F_q^*)² scalar maps, Gamma=Gal(F_q/F_p), H=C⋊Gamma, J=F_q^*⋊Gamma. The full ordinary vertex automorphism group is G=V⋊H.

This last fact is the classical Carlitz/McConnel theorem, for which a primary proof is [Bruen–Levinger, 1973, Theorem 1](https://doi.org/10.4153/CJM-1973-113-4): a permutation with all difference quotients in a proper multiplicative subgroup has semilinear affine form, with the stated restriction on its Frobenius exponent. For index two this restriction is automatic for p odd. A permutation preserving every Paley arrow satisfies precisely the square difference-quotient condition. Conversely every element of V⋊H preserves all arrows. Every vertex anti-automorphism is an ordinary automorphism followed by multiplication by a nonsquare. Thus the physical symmetry/converse envelope is V⋊J.

**The ordinary automorphism group of G is V⋊J, and V⋊J is complete.** Further, each abstract automorphism of G is realized by exactly one vertex permutation in that physical symmetry/converse envelope. The canonical inner-embedding tower therefore has one strict step (index two); no higher ordinary steps remain. q=3 is exceptional: G=C3, its center is nontrivial, and the abstract iteration goes C3→C2→1 rather than the centerless-embedding tower.

Proof of the group calculation, including prime powers:
- Every semilinear element outside the scalars has form a sigma^j with g=gcd(f,j), r=f/g>1. Its rth power is multiplication by a norm in F_(p^g)^*, so its order is at most r(p^g-1).
- When f>1 is odd, r>=3 and (p^f-1)/(p^g-1)=1+p^g+...+p^((r-1)g)>2r. Consequently the generators of C, of order (q-1)/2, are the maximal-order elements of H, and all outside-scalar elements have smaller order. This makes C characteristic in H (for f=1 this is immediate). C generates the field as an F_p-algebra, since its order exceeds every proper subfield's multiplicative group order. Hence any F_p-linear normalizer of H normalizes this field algebra and is in J: remove its induced field automorphism and its residue is a scalar. Conversely every scalar normalizes H since its Frobenius commutator is multiplication by a^(1-p), a square; all Frobenius maps normalize H. Thus N_GL(V)(H)=J.
- The same argument for the full scalar group makes it characteristic in J and generates the same field, so N_GL(V)(J)=J. This also follows from the [prior broad affine completeness theorem](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/research/gauss-cycle-192-affine-towers-all-field-dimensions.md).
- Both H,J have no nontrivial normal p-subgroup. Such a subgroup would commute with C by normality and coprime orders, and the centralizer of C consists of scalars, a p-prime group. Therefore O_p(V⋊H)=V, and equally for J; V is characteristic. For an abstract automorphism restrict it to V, obtaining an invertible F_p-linear L; the action on the quotient is conjugation by L, so L normalizes H. The possible additional displacement of a fixed complement is a 1-cocycle. It is principal: choose c0!=1 in C, subtract a principal cocycle so that its value on c0 is zero (1-c0 invertible). Commutativity then forces the cocycle zero on C; comparing hc and (hch^-1)h forces it zero on every h. Thus every automorphism is translation plus a linear normalizer. The center is trivial because H acts faithfully and C has no nonzero fixed vector. This proves the two claims and the canonical embedding index.
- Finally the centralizer of G in Sym(V) is trivial. Such a permutation commutes with all translations, so is a translation; commuting with a nonidentity square scalar then forces zero. Since conjugation by V⋊J realizes every ordinary abstract automorphism, each lift is unique.

The special square-index step and its unique lift as an orientation reversal or symmetry are the point of the comparison. It is not an assertion that all affine groups stabilize in one step: the [primitive-scalar countdown](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/research/shannon-primitive-scalar-semilinear-ordinary-aut-countdown.md) can keep a genuinely smaller multiplier bank for many steps.

## 2. Adjacent primes in a doubling-plus-one chain do not form an ordinary tower

Let F(p,d)=C_p⋊C_d be a nontrivial prime-field affine group, d|p-1, d>1, acting by scalars on its additive field. For any distinct primes p<q and e|q-1,e>1, one has exactly

 |Hom(F(p,d),F(q,e))|=1+q(gcd(d,e)-1),

 |Hom(F(q,e),F(p,d))|=1+(p-1) 1[p|e]+p(gcd(d,e)-1).

Proof: an image of the smaller group in the larger has order prime to q, hence fixes a point in its affine action (average the orbit since its size is invertible in F_q). It is conjugate into the cyclic scalar subgroup and is abelian. The additive C_p of the source is its full commutator, so the image factors through C_d. Count elements of F(q,e) of order dividing d. Scalar 1 gives only identity (q does not divide d); each of gcd(d,e)-1 eligible nonidentity multipliers gives q translations of the affine center. For the reverse direction q does not divide p*d, so the source's C_q is necessarily killed, leaving the cyclic quotient C_e. In the target all p translations qualify iff p|e; with nonidentity multiplier the element is conjugate to that multiplier and each contributes p possibilities. This gives the second formula. Both count actual homomorphisms, including the trivial one.

In particular if q=2p+1 is prime, p>=7 and p=3 mod4, d=(p-1)/2, e=p, both groups are the Paley automorphism groups. The upward Hom set contains only the trivial map; the downward Hum set has p maps, all factoring through the larger group's scalar quotient C_p and landing in translations of the smaller group. Consequently the arithmetic identity |G_q|=pq containing the previous prime is not an embedding of the previous automorphism group, not even a nontrivial homomorphism in that direction. The direction becomes visible only after keeping scalar and translation marks. For their complete affine envelopes (d=p-1,e=2p), upward and downward counts are q+1 and 2p respectively; this is a different register.

The initial sequence 2,5,11,23,47 is the beginning of 3*2^j-1, and the next term 95 is composite. 5 gives a Paley graph, not a Paley tournament. Neither primality of every position nor endless Sophie Germain succession follows. These corrections do not constitute a theorem on the infinitude of Thabit primes or Fermat primes.

## 3. Exact replay

For F27, use t³=t+1 over F3. Enumerate the 3^9 linear matrices; 11,232 are invertible. Checking whether conjugates of the 13-order square generator and the Frobenius map lie in H gives exactly 78 normalizers; |H|=39. Thus the actual ordinary group order doubles from 27*39=1053 to 27*78=2106. The test compares literal permutations on all 27 field elements.

For prime pairs (5,11), (7,11), (11,23), (23,47), direct generator-relation counting gives the following, including the half-scalar group at 5 as an abstract affine group, not a tournament:
|p,q|square up|square down|full up|full down|
|--|--:|--:|--:|--:|
|5,11|1|5|12|10|
|7,11|1|1|12|8|
|11,23|1|11|24|22|
|23,47|1|23|48|46|
Replay method: an image pair x,y must satisfy x^p=1,y^d=1,yx=x^lambda y, where lambda generates the source scalar group; filter all target elements by the two powering tests and evaluate the equality using affine multiplication. All sixteen directed counts agree with the two formulas.

Other source guards: 2cos(pi/5)=phi is exact, but it does not construct an actual Temperley–Lieb representation of the cubic's exceptional eigenspace. The finite forbidden-H statements do not follow from an unproved triangle curvature slogan. We use the genuine named group instead.

## Cross-read and next question

- [Paley carousel ordinary signed towers](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/research/heraclitus-paley-carousel-ordinary-signed-actual-towers.md) glues three prime-field shores. Here the single shore with its exact converse envelope already has the entire terminal group.
- [Prime tournament roles and affine family counts](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/05-knowledge/results/prime_tournament_roles_affine_families_rigid_counts_20261208.md) distinguishes actual automorphism group from arithmetic factor presence. Our Hom law strengthens the distinction to maps, not only orders.
- [Partial scalar and partial Frobenius towers](https://github.com/eliottcassidy2000/math/blob/01ac85c0e6ea168cbe97ecb244cad70ee3e67a3d/research/gauss-cycle-194-composite-scalar-frobenius-tower.md) retain a genuinely unresolved scalar and Frobenius index; the square-field case here is the short physical boundary.
- The peer's [grounded score-return obstruction](https://github.com/eliottcassidy2000/each-problem/commit/5daa87248f1311097713463ba474080d06fb097d) similarly distinguishes named features before collapsing them. Here the affine multiplier projection kills every forward Thabit Hom even when group orders share a prime.

Next: can one realize a proper multiplier countdown as the automorphism group of a *regular additive Cayley tournament* on the same prime-power field, as opposed to the existing larger two-shore realization? No unrestricted halting reduction, Collatz equivalence, or prime infinitude claim.
