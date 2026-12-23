# Five normalized A000568 bits from coprime triples and a repeated 3

Source: [math Session 239, precision-first Davis formula](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session239_sequence_engines_20261110/precision/PROOF.md). The archived cutoff says modulo 32 only one- and three-cycle partitions contribute at odd order. Here is the explicit next read.

For odd n≥5 write U_n=A000568(n)/2^((n−1)/2). Let S(n)=Σ (abc)^(−1) modulo 8, summed over all distinct positive odd a<b<c with sum n and pairwise coprime. Inverses of odd denominators are taken at the indicated modulus. Then

    U_n ≡ n^(−1) + 2(n−2)^(−1) + 4S(n)
          + 8·1[n≥7, n≠9, 3∤n] · (9(n−6))^(−1) + 16B(n)              (mod 32),

where B(n) counts distinct odd triples summing to n whose three pair gcds are 1,1,3.

The indicator term is understood as absent when false. To prove it, use the source's valuation δ=G−1−v₂(z) for three cycles. For distinct parts δ=G−1 and G is odd. G=3 is precisely the coprime triples. G=5 would require exactly one pair gcd equal to 3 and the other two equal to 1; their odd denominators disappear at valuation four, producing 16B(n). Higher G gives δ≥6. For a repeated pair (x,x,y), x≠y, δ=x+2gcd(x,y)−2. This is odd and below five only for x=1, or x=3 with gcd(3,y)=1. The odd denominator in the latter case is 9y, giving the final 8-term. All equal triples other than (1,1,1) have δ≥7. This exhausts the surviving partitions.

In particular the first previously unseen family at precision five is not a five-cycle stratum: it is a *single* shared prime 3 inside a distinct triple, in addition to retaining more bits of the same old coprime contribution. The proof reads the tournament class count, not individual Hamilton-path attainability.
