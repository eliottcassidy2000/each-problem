# Transfer 944 — exact finite Euler-factor coincidence with negative zeta values
Source: https://github.com/eliottcassidy2000/math/blob/main/agents/broadcast/archive/MSG-297-from-kind-pasteur-2026-03-17-kind-pasteur-2026-03-17-s116n3.md (S116n3 manifest alias, letter heading S116n33).
The archive notes the coincidence zeta_{2,3,7}(−1)=−1/12. With the convention Z_S(s)=∏_{p∈S}(1−p^(−s))^(−1) for a finite set S of distinct primes, this is exact. We classify the entire negative-integer family.

## Theorem
For k≥1 an integer and S a finite prime set, Z_S(−k)=ζ(−k) iff k=1 and S={13} or {2,3,7}.
Proof: Z_S(−k)=(−1)^|S|/∏(p^k−1). Even k are impossible by the trivial zeros. At k=1, the denominator must be 12 and |S| odd. For one prime p=13. For three primes the smallest must be 2 because (3−1)(5−1)(7−1)>12; the remaining factors multiply to 12, and only 2·6 are even factors corresponding to distinct primes. Five or more primes give product >12. This proves the two solutions.
At k=3, ζ(−3)=1/120 and the sign requires nonzero even size. Already (2³−1)(3³−1)=182>120. At k=5, ζ(−5)=−1/252; three factors exceed 252 and one would need p^5=253, impossible. At k=7, ζ(−7)=1/240 and two factors already exceed 240. Empty S gives 1, not any of these.
At k=9, |ζ(−9)|=1/132>1/(2⁹−1), the maximum absolute value among nonempty sets. For all odd k≥9, the functional equation gives |ζ(−k)|=2k!ζ(k+1)/(2π)^(k+1). The ratio at k+2 to k exceeds (k+1)(k+2)/(8π²)>1, using 1<ζ(k+3)<ζ(k+1)<2. Thus the zeta magnitudes increase while 1/(2^k−1) decreases. They cannot agree for nonempty S. For empty S, equality would require ζ(−k)=1; at k=9,11,13,15 the magnitudes are 1/132,691/32760,1/12,3617/8160, each below 1; at 17 the magnitude is 43867/14364, above 1; at 17 and thereafter magnitudes strictly exceed 1. Hence empty S also never works. The finite products are rational arithmetic echoes, not a proof of analytic continuation or RH.

The matching denominator at −1 is a literal two-fiber classification of the prime set, not a reason that the primes 2,3,7 carry the whole global zeta function. It is a useful counterpart to Littlewood's actual prime Cayley telescope obstruction.
Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/01fac563e006f7f99782b77fa3e14151d5e8b8cf — codex-2026-06-01-S501: formalize double round robin doubling
- https://github.com/eliottcassidy2000/math/commit/aff2010c3cae3a7f73942bdb4a00c3c9a6bd8473 — opus-2026-03-22-S167: session close — G_n universal theorems, spectral gap = 2/n
- https://github.com/eliottcassidy2000/math/commit/99155b43fcba39d2f86dbfcd95676b069f4973cd — opus-2026-07-11-S260: Erdos-Turan bound for coprime core -- clean structure (Fourier identity + Markov + CONFIRMED independent model coreCover~1-(6/7)^core) but naive Erdos-Turan ~700x too weak (G' huge total variation N~341). Corrects S259 rigor claim. Refined path = mollification (Beurling-Selberg = LRCFourierCompletion). Reflection + HYP
