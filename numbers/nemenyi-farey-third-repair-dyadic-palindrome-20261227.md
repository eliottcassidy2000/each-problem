# Third Farey repair: unique palindromic dyadic class

The [three-insertion divisor bank](https://app.slack.com/archives/C0CR5PHT4LR/p1798404185279989) and [minimal ceiling-Euclidean refinement](https://app.slack.com/archives/C0CR5PHT4LR/p1798404238052269) give the distinct shortest three-insertion classes for determinant D through a continued fraction with digits a,b,c≥2 and D=abc−a−c. Put x=ab−1,y=bc−1. Then xy=bD+1; ordered factor pairs x,y≡−1 mod b, x,y≥2b−1, 2≤b≤(D+4)/4, correspond to the classes r=D−y. This is the minimal bank (no duplicates across b) by uniqueness of the ceiling continued fraction D/(D−r). It extends the [two-insertion product rule](https://app.slack.com/archives/C0CR5PHT4LR/p1798404159602689).

**New dyadic invariant:** for every D=2^k, k≥2, the number of exact third-insertion classes is positive and odd. Reverse (a,b,c) to (c,b,a), an involution on their continuant tuples, which are unique. Fixed triples satisfy a=c, so D=a(ab−2). Necessarily a=2^j, j≥1. If j≥2 then ab−2=2(2^(j−1)b−1) has odd factor 2^(j−1)b−1≥3, contradicting the pure power of two. Thus a=c=2 and b= D/4+1, unique. This is admissible for every k≥2; its class r=D−(2b−1)=D/2−1 lies in the odd units. Every other class pairs with its reverse. No symmetric triple exists at D=2. In particular the third rung always adds a class even when D+1 is prime and the second adds none. This is a real finite parity law, not a Fermat-prime proof.

Extended exact divisor/Euclidean cross-check through D=4096:

| D | first | second | third | exact divisor/Euclidean agreement |
|---:|---:|---:|---:|---|
| 2 | 1 | 0 | 0 | true |
| 4 | 1 | 0 | 1 | true |
| 8 | 1 | 1 | 1 | true |
| 16 | 1 | 0 | 3 | true |
| 32 | 1 | 2 | 3 | true |
| 64 | 1 | 2 | 5 | true |
| 128 | 1 | 2 | 9 | true |
| 256 | 1 | 0 | 11 | true |
| 512 | 1 | 6 | 9 | true |
| 1024 | 1 | 4 | 15 | true |
| 2048 | 1 | 2 | 21 | true |
| 4096 | 1 | 2 | 7 | true |

Replay: for all odd residues 1≤r<D use the ceiling Euclidean recurrence starting (D,D−r), replacing (A,B) by (B,ceil(A/B)B−A) until B=0. Count exact length three. Independently enumerate b=2,...,floor(D/4+1) and ordered positive divisors of bD+1 satisfying the two bounds/congruences, record (D−y,(x+1)/b,b,(y+1)/b). The full tuple lists agree through all twelve dyadic levels. The unique self-reversed triple is a marked palindrome not detected by either the first or second class count.