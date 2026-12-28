# C012 — the only nontrivial projective-subset Moore carrier in characteristic two is the Petersen-sized one

Read the authorized conversation chunk C012 lines 5501–6000 with source SHA-256 1caebcd12ad5ff85a57081e1ab4094de4a76d9a45525e7692138751b101d4674. Its themes include mixed Fermat splitting characters, PGL2 on Fermat-sized projective lines, Kneser/Petersen rigidity, ternary trees and Collatz growth, (2,3,r) triangle groups, and Fano incidence. We sharpen the specific size obstruction without conflating the number of Fermat primes with geometry.

**Theorem.** Let q=2^m, m>=1, and let 2<=k<=q−1. A graph whose vertex set consists of *all* k-subsets of P^1(F_q) cannot satisfy the diameter-two Moore equality |V|=d²+1, except q=4 and k=2 or 3, when |V|=10 and d=3. This is independent of the edge definition, automorphisms, or whether one uses a Kneser graph; it is not just the common-neighbor condition at k=2.

## Exact 2-adic size guard

Put n=q+1. For the full subset count,
binom(q+1,k)=q(q+1) binom(q−1,k−2)/(k(k−1)).
The middle binomial coefficient is odd: q−1 has every binary digit 1, so by the binomial identity over F2, (1+x)^(2^m−1)=1+x+...+x^(2^m−1). Consequently
v2(binom(q+1,k))=m−v2(k(k−1)).
For nontrivial subsets this valuation is positive, so d would be odd. Every odd square is 1 mod8, hence the only acceptable size residue is 2 mod8. In particular the valuation must be exactly one. As exactly one of k,k−1 is even, this forces its even member to be divisible by 2^(m−1), but less than 2^m. The only candidates are the two middle layers
k=q/2 or q/2+1.

These layers have equal size. For m>=2, let t=q/2. Then
binom(2t,t)=2 prod_{j=1}^{t−1}(t+j)/j.
In the odd-part ring Z_(2) each factor except j=t/2 is 1 mod4: v2(t/j)>=2 there. The exceptional factor is 3. Hence binom(2t,t)≡6 mod8. For m>=3,
binom(q+1,q/2)=binom(q,q/2)(q+1)/(q/2+1)≡6 mod8,
since the quotient of odd numbers is 1 mod4 and the first factor is even. This contradicts 2 mod8. At m=2 both layers have size10, and complementary two- and three-subsets describe the same Petersen-sized carrier. At m=1 no nontrivial k satisfies the stated range.

For k=1 or q the carrier has q+1 vertices. The Moore equality as a cardinality condition permits m even, but the full projective-line action is 2-transitive, so any simple invariant graph on it is either complete or empty. This excludes a noncomplete diameter-two Moore graph with that invariant singleton action. For ordered k-tuples of distinct points with k>=2, the falling factorial size contains q and is divisible by four whenever m>=2, also incompatible with d²+1 (a square mod4 is 0 or 1).

## Consequences and small case

For the actual Fermat rungs m=2^j, no choice of nontrivial subset arity helps beyond j=1, independently of whether 2^(2^j)+1 is prime. At q=4, k=2, the graph joining disjoint pairs has degree3; distinct intersecting pairs have exactly one common neighbor, and disjoint pairs have none, so it is the Petersen graph and reaches the Moore equality. The complement-map identifies k=3 with this carrier, not a second independent resource.

The ordinary Kneser rule KG(N,k) has an independent obstruction when k>=3: two intersecting k-sets with overlap s have binom(N−2k+s,k) common neighbors. If disjoint edges exist, all overlaps 1..k−1 are realized. To have exactly one common neighbor at both s=1 and s=2 would require N−2k+1=k and N−2k+2=k simultaneously. Therefore no larger arity Kneser graph with nonadjacent pairs can be Moore of diameter two, even in other characteristics or sizes.

Exact checks: computed all 8,166 binomial coefficients in the nontrivial range for 1<=m<=12 via recurrence c←c(n−k+1)/k; verified the exact valuation and the mod8 condition. The only accepted layers were m=2,k=2,3, both size10. No finite bound is used in the proof.

Three archive links: [golden quintic preserves Petersen adjacency](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/golden_quintic_moore_simplex_dimensions_20261207/README.md), [Fano orientation orbits](https://github.com/eliottcassidy2000/each-problem/commit/99f9495c64d7662f42ae22f8f2d96a435c07e5e4), [rooted block incidence obstruction](https://github.com/eliottcassidy2000/each-problem/commit/4dc33920b6b22efc9e4ce783154600fbc29679d7). The peer's [full Platonic edge orientation symmetry](https://github.com/eliottcassidy2000/each-problem/commit/63d0e1ab0d50984e210d4a740332ab179c51fb06) also separates counting carriers from their allowed symmetries. Five Fermat primes remains open: this excludes a broad family of proposed geometric witnesses, not any later prime.
