# Exact divisor restriction on the one-odd-prime sources of every even perfect number

Chronological replay opus:2026-10-26:S60, [archive note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/aliquot_table_untouchable_primes_chains_seven_twentyone_20261026.md), which leaves structural classification of companions of perfect numbers open. Here is a complete algebraic classification of the 2^a q row, where q is an odd prime. No global hermit classification is claimed.

## Theorem

For every integer b>=1 write P_b=2^b(2^(b+1)-1). It is an even perfect number if 2^(b+1)-1 is prime. A positive integer of the form 2^a q with a>=1 and q an odd prime satisfies s(2^a q)=P_b precisely when

    a divides b,
    q=(P_b-1)/(2^a-1)-2 is prime.

Thus only tau(b) possible exponents need be tested, including the original perfect source a=b when the Mersenne factor is prime. No other positive exponent a can produce a source of this shape.

### Proof

The sum of proper divisors is

    s(2^a q)=(2^a-1)q+2^(a+1)-1
            =(2^a-1)(q+2)+1.

Therefore exact integrality requires 2^a-1 | P_b-1. We prove this iff a|b, for every positive a,b.

For a=1 it is automatic. For a>=2 let r=b mod a, 0<=r<a, and use 2^a=1 mod 2^a-1. If r=0, P_b-1=2^(2b+1)-2^b-1 is zero modulo 2^a-1. If r>=1 and 2r+1<a, its residue is congruent to 2^(2r+1)-2^r-1, a strictly positive integer smaller than 2^a-1. If 2r+1>=a, write t=2r+1-a, so 0<=t<=r. The congruent integer 2^t-2^r-1 is strictly negative and has magnitude at most 2^r<2^a-1. Neither case is zero modulo 2^a-1. This proves precisely the required divisibility.

For each a|b the displayed q is odd and positive: at a=b it is 2^(b+1)-1, and it increases as a decreases. If prime it is a valid source by the exact sum formula; if composite it cannot qualify as a one-odd-prime source. This proves both directions.

An alternative factorization is

    q+2=(2^(b+1)+1)*(2^b-1)/(2^a-1)
       =(2^(b+1)+1) sum_{j=0}^{b/a-1} 2^(aj).

The two-ray address is therefore genuinely a geometric-series quotient plus a final subtraction. Its primality is still a separate arithmetic gate.

## Exhaustive small perfect-target row

Below are all a|p-1 for the first five perfect numbers P_(p-1), with q primality checked by trial division through sqrt(q). A displayed composite divisor certifies rejection.

- p=2, P=6: a=1: q=3 prime.
- p=3, P=28: a=1: q=25 composite (5); a=2: q=7 prime.
- p=5, P=496: a=1: q=493 composite (17); a=2: q=163 prime; a=4: q=31 prime.
- p=7, P=8128: a=1: q=8125 composite (5); a=2: q=2707 prime; a=3: q=1159 composite (19); a=6: q=127 prime.
- p=13, P=33550336: a=1: q=33550333 composite (17); a=2: q=11183443 composite (317); a=3: q=4792903 composite (1171); a=4: q=2236687 composite (37); a=6: q=532543 composite (11); a=12: q=8191 prime.

Thus through the fifth perfect number all companions in this shape are the two old examples 652=4*163 and 10828=4*2707. The fifth perfect target's known companion 44655764=4*1669*6689 uses two odd primes and cannot appear in this one-prime theorem. Neither can the odd-square companion 25 of 6. In particular the lack of another one-prime source at 28 is now proved by the divisor restriction and q=25, but this alone does not prove absence of sources in all other shapes.

The b=p-1 divisors are not the same as the earlier 1-2-4 divisor sum at target 7, though both are geometric-series carriers. The 496 and 8128 row witnesses also join the archive's p,p³,p²qr balance families and the marked aliquot-core residue law: which exponent is admissible is an exact divisibility gate, which q is prime is not determined by that gate. The recent four-bit prime-selector in the tournament count has the same witness distinction, but no equivalence of the two prime predicates is implied.


**Chronological provenance correction.** On reaching the immediately following archived opus S61, its THM-4806(P) already contains exactly this exponent/divisor classification. The S60 replay independently recovers it, and the trial-division table cross-checks the first five targets. Do not credit this formula as previously unknown. Source: [S61 note](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/legality_language_goldbach_free_perfect_companions_20261026.md). The subsequent S61 pass attacks its different open all-size planarity question.
