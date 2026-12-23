# Prime-power aliquot dilation and exact finite-precision source recovery

Source: [S78 two exact observations](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session78_fourth_power_aliquot_20261027/ALIQUOT.md). This extends the prime case without using the prior invalid substitution of a composite as a prime. It also separates finite residue recovery from full integer recovery.

Fix a prime p and k>=1. Let P=p^k and R=(P-1)/(p-1), a unit modulo p. Put x=s(n), y=s(Pn). Writing n=p^a m with p not dividing m, the standard divisor-sum formula gives
```
c=(y-Px)/R = sigma(m),
d=(y-x)/R = p^a(pc-(p-1)m).
```
The last parenthesis is positive and nonzero mod p because it reduces to m. Hence a=v_p(d) and **n=(p^(a+1)c-d)/(p-1)**. Both divisions by R are exact for actual observations. This handles every prime-power dilation including 4, in contrast to treating 4 as prime. Example n=3,P=4 gives x=1,y=16,R=3,c=4,d=5, and n=3.

## The finite precision theorem
For every h>=1 the residue n mod p^h is determined by x mod p^h and y mod p^h, uniformly in the size and p-adic valuation of n. In fact calculate c,d from the same two formulas in Z/p^h using the inverse of R. If d=0 mod p^h, then the actual a>=h, so n=0 mod p^h. Otherwise the exact a<h is determined by this residue, and the displayed expression for n is valid modulo p^h since p-1 is also a unit there.

Proof is the valuation and integer identity above; no need to reconstruct the exact carry or bound n. In particular **two sources with identical aliquot dilation observations modulo p^h are necessarily congruent modulo p^h**. In the S78 hostile example 27 and 35 have all doubling outputs equal mod8, and indeed the underlying sources are congruent mod8. They differ as ordinary integers, but not in the protected finite precision coordinate.

For any composite modulus M, read s(n) and one s(p^k n) for each different prime p dividing M, all modulo M. Apply this theorem separately to the prime-power divisors and recover n mod M by CRT. This gives r+1 named readings for r distinct prime divisors and is an upper bound, not a universal lower bound for alternative composite-dilation read schemes.

## Exact checks and numerical echoes
An independent proper-divisor multiples sieve through 100000 tested p=2,3,5,7, k=1,2,3, n<=min(2000,floor(100000/p^k)); at each tested source reconstructed the exact integer and every residue p^h for h=1,...,5 by the modular rule. Total 105455 modular checks. No extrapolation of this finite test is needed for the proof.

Historical connections: the 37 slope in s(2^a 25)=37*2^a-31, the distinct 13-fibre carries 40 and 48, and fourth-power mod16 budget exclusion have different roles. At 16 the observer guarantees the actual source's four low bits, while the fourth-power board only constrains possible residues of a sum. The old divisor board retains local factors by prime-power tensoring; here projection to each p^h retains precisely enough arithmetic to decode a source residue. This does not imply forward aliquot termination.
