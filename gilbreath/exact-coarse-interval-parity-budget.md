# Exact query cost of a zero strip of Gilbreath parities

Let x[0],...,x[N-1] be arbitrary bits, D the adjacent XOR operator, and 1 <= r < N. The target is to decide whether all N-r entries of D^r x vanish. One permitted query reads x[i] XOR x[j] for any two named sites. In the prime application x[i] = (p[i]-1)/2 mod 2 on a consecutive block of odd primes; each query is the parity of the sum of consecutive half-gaps between its endpoints. Reduction of absolute differences mod 2 gives the stated D^r, with a row-depth shift of one if one starts indexing from the half-gap row.

Put M = the least power of 2 at least r and assume N >= M. The exact worst-case number of reads, adaptive or fixed, is N-r if r is a power of two, and N-M/2 otherwise. Thus the penalty over unrestricted XOR queries is r-M/2 at a non-power depth. This is a query lower bound for arbitrary bit completions, not a lower bound under additional constraints from the actual prime sequence.

## Proof

For a transcript of zero XOR answers on the zero input, let G have the queried pairs as edges. All bit assignments constant on each component of G are still consistent with the transcript. Thus every component indicator must lie in ker D^r, or the algorithm falsely accepts one such indicator. Conversely if each component indicator is in the kernel, query a spanning tree in each component. One can reconstruct the input modulo the component indicators and evaluate D^r exactly. The optimum is therefore N minus the maximum number of parts in a partition into indicators in ker D^r. This also gives an exact finite optimization for N < M, not evaluated here.

D^M x = 0 follows from D^r x = 0, so kernel indicators repeat every M sites where both sides are present. The recurrence D^r x = 0 is monic at the last site, hence any such indicator extends uniquely to an infinite periodic word: the infinite recurrence implies D^M = 0 and the extension agrees with the initial strip. For r=M the kernel is precisely the M-periodic words, and partitions into individual residue classes are optimal.

Otherwise M/2 < r < M. Every period of a kernel word has even parity: D^(M-1) annihilates it and the coefficients of this power are all 1 mod 2. Since N >= M, every nonempty component indicator uses at least two sites among the first M; there are at most M/2 parts. The partition by residues mod M/2 attains it: its component indicators already satisfy D^(M/2)=0. This proves both bounds.

Smallest non-power example: r=3, N=4. There is just one target bit, but it is parity across four sites; exactly two interval reads are needed. At r=M-1 and N=M, the target is likewise one bit while the exact budget is M/2. Exhaustive set-partition replay checked 33 admissible (N,r) pairs through N=9 by XORing the convolution column signatures in each part.

## Actual-prime scope

[Shiu's congruent-prime strings](https://doi.org/10.1112/S0024610799007863) give arbitrarily long strings of consecutive primes all 1 mod 4q for every fixed integer q >= 1. All half-gaps within such a string are divisible by 2q, which persists under any number of absolute differences as long as the window fits. In particular for any prescribed finite width and depth, the entire corresponding triangle or trapezoid of interior zeros modulo 2q occurs on actual consecutive primes. This forbids a location-independent uniform maximum zero-run length, even simultaneously in the parity and odd-modulus models. It supplies no first-column failure and gives no upper bound as a function of location.

## Structural crosswalk

- [Dyadic odd-orbit degree decoder](https://github.com/eliottcassidy2000/proven-conjectures/commit/f2e936d955f44c9589734cfa1fe15e5bfa217ba6): independent block sizes name graph degrees there; here a dyadic phase labels the query components, but a single parity per period forbids individual phases at non-power depths.
- [Rooted distance chart](https://github.com/eliottcassidy2000/math/commit/862b839e60b1846e3aae058d7b78e77d95feae4d) in the [marked-read atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/atlas/2026-12-12-shannon-marked-reads-and-common-witnesses.md): pair comparisons leave component gauges; this note prices the requirement that every remaining gauge land in the target kernel.
