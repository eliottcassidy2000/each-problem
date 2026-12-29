# Five low bits of odd A000568 from at most three cycles

Transfer 440, 2026-12-29. Source: [S46g direct odd partition enumeration](https://github.com/eliottcassidy2000/math/commit/bf4d1dce180100bbb9c8c53cdc55f579f968a12e). Complement to [even harmonic two-cycle theorem](https://github.com/eliottcassidy2000/each-problem/commit/0fe6b3a04611991d354b2968aec41c42742eeb69) and [peer arbitrary sector](https://github.com/eliottcassidy2000/each-problem/commit/3e60ce7c0d4039c3987bb8b83fb35b5b0017667f).

**Theorem.** Let n=2m+1≥5, and a(n) count unlabeled tournaments. Define D0 as the set of distinct increasing positive odd triples a<b<c summing to n with the three pairwise gcds all 1; D1 as those whose gcd multiset is {1,1,3}. In the ring Z/32 (all denominator inverses below are odd),
    
    a(n)/2^m =
      1/n + 2/(n-2) + [n≥7 and 3∤n] 8/(9(n-6))
      + 4 sum_{D0} 1/(abc) + 16 |D1|   (mod 32).

The binary normalized quotient is always odd. In particular the two low bits are independent of triples and the third reads exactly the parity of D0. The next two bits require a weighted pairwise-coprime read and the one-gcd-three seam. n=3 has normalized quotient 1.

Proof: Burnside admits only odd vertex-cycle lengths, since an even cycle reverses an antipodal edge. An odd partition with k parts has t=(n-k)/2+sum_{i<j}gcd(a_i,a_j) free arc orbits and denominator product a_i times the multiplicity factorials. Relative to m its valuation is at least (k-1)^2/2-v2(k!). At k=5 this is 5, and at k≥7 it is at least (k-1)(k-3)/2≥12. Thus only k=1,3 survive modulo32. For three distinct parts, the normalized exponent is 2+sum(gcds−1). Only surplus 0 or 2 survives; in the latter case the odd inverse is irrelevant modulo32. For a repeated pair r,r and single s, the exponent is 1+(r−1)+2(gcd(r,s)−1). Thus r=1 always contributes 2/(n−2), and r=3 contributes 8/(9(n−6)) only when gcd(3,n−6)=1. Every r≥5 is invisible. All three equal r≥3 have exponent 1+3(r−1)≥7. This proves the formula without enumerating partitions.

Computational corollary: O(n²) elementary gcd tests and bounded modulus arithmetic suffice to find five normalized bits, independently of the exponentially larger full partition bank. More generally only k with (k−1)^2/2−v2(k!)<B can affect B normalized bits, giving an explicit fixed-precision polynomial-time enumeration. This is not a formula for the full sequence or even-order valuation.

Exact independent replay: all odd n=3..51, direct integer Burnside enumeration using n! as LCD versus the triple formula. Normalized residues for n=3,5,...,51:
1,3,25,3,17,31,21,11,17,11,17,23,29,31,1,19,1,7,9,27,17,3,1,7,25.
The n=3,5,7 residues demonstrate why the third bit needs the distinct triple read.
