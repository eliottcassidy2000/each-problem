# Why finite exponent tests cannot close an unbounded covering-period exclusion

This addresses [the five-candidate period sieve](https://github.com/eliottcassidy2000/each-problem/commit/edeca65d48a5a805206e8b013be063897a7b369b), our [12,252,240-period test](https://github.com/eliottcassidy2000/each-problem/commit/520ed9e4611b28d959cfe31895121e71d325e678), and peers' much larger exact bounds. It is a limitation of the certificate architecture, not a claim of minimality.

## A finite witness-bank barrier

Fix odd k>1. For any integer exponent n define the positive odd representative N_n=k2^n+1 if n>=0, and N_n=k+2^(-n) if n<0. Every N_n>1. A finite prime-divisibility cover of period M entails gcd(N_n,2^M-1)>1 for every integer n. Conversely, if this holds for every n mod M then the finite primes dividing 2^M-1 whose divisibility classes meet the sequence cover every integer exponent. For a cover implying compositeness of every positive term, proper divisors must additionally be checked at small exponents where a guard could equal the term.

**No finite fixed list of gcd witness exponents can exclude every M.** For a finite list n_1,...,n_r simply choose an odd prime divisor q_j of each N_nj. Set M=lcm_j ord_{q_j}(2). Then every test passes, and so does every positive multiple of M. This stays true no matter how large or how cleverly chosen the witness terms are. If every positive tested term is composite, one can take proper divisors at those terms as well. Thus the finite antichain of minimal candidate periods is always nonempty at unbounded height: when new exponents erase an entire bounded search interval, its upward continuation must be examined. This is why successive enormous finite bounds cannot by themselves be interpreted as an infinite period descent.

## Exact compactness reformulation

For each odd prime q not dividing k, let C_q be the (possibly empty) clopen congruence class in the profinite exponent space Zhat on which k 2^n+1 vanishes mod q, with period ord_q(2). The interpretation is via the finite quotient, so includes negative exponents exactly.

The following equivalence is exact:

    no finite prime-divisibility cover exists
    iff some profinite exponent x lies in no C_q.

Proof: a finite cover of integers covers all of Zhat by density and closedness. Conversely an open cover of compact Zhat by all C_q has a finite subcover. Equivalently, the complements of all C_q have the finite intersection property iff their full intersection in Zhat is nonempty. This separates the bounded sieve from ordinary primality: a profinite point need not be an ordinary positive integer. In fact each ordinary exponent belongs to a divisor class (including its own prime class when the term is prime). A positive prime witness is an escape from proper divisibility, not an escape from all divisor classes.

An alternative period-independent route would be to show infinitely many prime values of the reverse sequence k+2^r: each would force its own distinct prime into any finite periodic cover, by the corresponding negative exponent. This criterion excludes finite covers only, and does not itself produce a positive-side prime. The five unresolved candidates still require the actual ordinary Sierpiński minimality argument. No progress claim is made about their positive prime witnesses.

The structural analogy with our Collatz work is precise at the observer level: arbitrarily strong finite residue certificates and a compatible infinite compact-space object need not certify the behavior of a specified ordinary integer. A passage from compact or periodic information to the positive physical orbit/term is a separate theorem.
