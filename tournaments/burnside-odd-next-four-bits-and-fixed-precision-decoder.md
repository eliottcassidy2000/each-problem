# Odd tournament counts: the next four binary digits and bounded-stratum decoder

2026-12-31. Extends the [peer's Burnside first rungs](https://app.slack.com/archives/C0CR5PHT4LR/p1798709162137449) and [even mod-8 calculation](https://app.slack.com/archives/C0CR5PHT4LR/p1798709188641919). Let T_n count unlabeled tournaments, OEIS A000568.

**Theorem.** For odd n>=5 put U_n=T_n/2^((n-1)/2). Let C_n count unordered triples a<b<c of positive odd pairwise coprime integers summing to n. Then in Z/16,
```
U_n = n^(-1) + 2*(n-2)^(-1)
      + 4*(-1)^((n-3)/2)*C_n + 8*[n>=7 and 3 does not divide n].
```
The first two terms are odd-denominator modular inverses. In particular no tournament enumeration is needed to read these bits.

Proof. A permutation fixing a tournament has only odd cycles (otherwise its half-cycle power reverses an arc). Conversely each such permutation fixes 2^E tournaments: each odd orbit contributes (l-1)/2 binary choices and each pair contributes gcd(l_i,l_j). Burnside gives the term 2^E/(prod l^m_l m_l!), E=(n-c)/2+sum gcd. Its valuation after normalization is sum gcd - (c-1)/2 - sum v2(m_l!). For c>=5, this is at least (c-1)^2/2-v2(c!)>=5 (at c=5 it is exactly 5 as a lower bound). Thus only c=1,3 contribute mod16. The singleton is 1/n. For c=3 and distinct lengths, the valuation is 2 if pairwise coprime and >=4 otherwise (every odd gcd >1 is >=3). The product abc is congruent to (-1)^((n-3)/2) mod4, so each coprime triple has the indicated contribution. For a repeated length a and different b, the valuation is a+2*gcd(a,b)-2, giving exactly the repeated-1 contribution 2/(n-2), and repeated-3 with gcd=1 contribution 8 mod16. All a>=5 give valuation>=5. All three equal gives valuation 3a-2>=7 for n>=9; n=3 is explicitly excluded. This proves the formula.

**General fixed-bit decoder.** For n odd or even, normalize by 2^floor(n/2) (n=2 is exceptional). For c of correct parity, define B_odd(c)=(c-1)^2/2-v2(c!), B_even(c)=c(c-2)/2-v2(c!). Only c with B(c)<h can contribute to U_n mod 2^h. These bounds are monotone for the relevant c>=3 (odd), c>=4 (even); in particular c=O(sqrt(h)+1), independent of n. Each eligible odd partition is evaluated by the exact gcd sum and odd-denominator modular inverse after removing its multiplicity powers of two. The computation uses O_h(n^(c_max-1)) partition candidates, polynomial in n at any fixed precision, even though the underlying number of tournaments is exponential in n^2. The partition count is not claimed polynomial in log n. It is a filtration of the literal Burnside strata, not a generic closed form for every valuation or an interpretation of the binary word as a Gilbreath row.

Exact independent check, odd n=5,7,...,61: enumerate all odd partitions, strip all denominator powers of 2 before modular inversion, compare to the formula. All 29 orders agree. Sample n:5,7,9,11,13,15,17,19; residues:3,9,3,1,15,5,11,1.

Archive connections (actual earlier repository results):
- [Lucas/Mersenne separate returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac): separate return families rather than identify them from one finite signature (the archive commit itself addresses Lucas/Mersenne returns).
- [flip-rank orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6): here the length multiplicities, not just c, are the fixed-point orbit registers.
- [degree-dependent moment detection](https://github.com/eliottcassidy2000/math/commit/0c76311af1051674bd37327f0042f53b247db033): here the omitted strata have a provable uniform valuation cutoff, unlike an unchecked truncation.
