# S324: Fermat-square and Fermat-cube counts force rigidity

[Source: Busch's floor and the Fermat-target rigidity argument](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session324_busch_inverse_and_gap_structure_20261113/BUSCH_NEMENYI_FERMAT.md).

Put m=2^r and F=2^m+1. For r≥2 every tournament with H=F, F², or F³ is rigid. These targets all have literal ordinary realizers by ordinal composition of the archived F witness; this makes no strong-realizer claim for the powers.

**Proof.** For any prime p dividing F, the order of 2 modulo p is 2m. Since m≥4, p≡1 mod 8 and the supplementary law for 2 gives (2/p)=1. Euler's criterion then makes the order of 2 divide (p−1)/2, so p≥4m+1. On the other side, for m≥4,
```
F^(1/m) = 2(1+2^(−m))^(1/m) ≤ 17^(1/4).
```
Since 17^9<5^16 by direct integer comparison, F³<5^(4m/3). If a strong component had a nontrivial automorphism, a prime p dividing its automorphism order would divide its Hamilton count by the free action on spanning paths and hence divide F. That component would have order at least p and therefore count at least 5^((p−1)/3)≥5^(4m/3) by the archived Busch bound, a contradiction. The ordered component chain prevents extra automorphisms from permuting components.

The extra factor of two in p−1 comes from the signed quadratic-residue mark, not from asserting that each Fermat number is prime. The argument applies to all realizers of the three powers, including padded or differently decomposed ones; it does not decide whether all higher powers are rigid.
