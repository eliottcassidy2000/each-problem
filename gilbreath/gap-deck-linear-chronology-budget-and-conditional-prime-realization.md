# Ordered gap decks can lose almost one bit per site

This is about **interior** Gilbreath difference triangles, not the leading-one conjecture. The combinatorial statements are unconditional. The general realization by consecutive primes is conditional on Dickson's conjecture. A finite width-three prime witness is separately verified below.

## Near-linear chronology budget

Let a word have n positions, and let its width-r deck count all contiguous ordered r-tuples, without recording their locations. Take 2 ≤ r ≤ n, n ≥ 2(r−1), and an even integer D>0. The carrier is the set of gap words g_j = D + 2D b_j, where b_j belongs to {0,1}, with the first and last r−1 bits fixed to 0. Retain the prefix, suffix, every deck through width r, endpoint span and the parity of every half-gap. One observable fiber then contains at least

    2^(n−2(r−1)) / binom(n−r+2^r, 2^r−1)

different leading absolute-difference columns. Thus any additional fixed-length binary record that always reconstructs that column needs n−O_r(log n) bits in the worst case. The explicit bound also works with growing r, e.g. the loss is o(n) whenever 2^r log(n+2)=o(n).

Proof: there are 2^(n−2(r−1)) words. The largest deck is a histogram of n−r+1 words in 2^r bins. The suffix and that histogram give all smaller decks: count their occurrences starting at indices 0 through n−r using prefixes of the width-r blocks, then take the remaining occurrences from the suffix. In particular the span is fixed. The half-gap parity word is constant because the two half-gaps differ by the even integer D. If a_t is the leading entry at depth t, then a_0=D+2Db_0 and for t≥1,

    a_t/(2D) = XOR_{j=0}^t ( binom(t,j) mod 2 ) b_j.

At depth one the subtraction of the constant baseline leaves binary XOR after normalization, and all later absolute differences are binary XOR as well. This Pascal matrix is unit lower triangular, so the column is injective on the carrier. The same proof works with gaps D and D+E for any positive E divisible by 4, preserving any additional fixed congruence bank whose lcm divides E. The scaling and offset should be subtracted at depth zero, not at the later layers.

## Explicit first-crossing and apex collision for every width r

Choose n=2^k−1 ≥ 2r+1. Put a single 1 at index r−1 in one word, and at index r in the other. Each 1 appears exactly once in each slot of the width-r deck, with an identical number of all-zero words left over. The endpoints, span and half-gap parity also agree. The first positive leading entry at a positive depth is at r−1 versus r by the diagonal of Pascal's triangle. At the apex n−1 = 2^k−2 exactly the even positions are selected (expand (1+z)^(2^k−2) over F2 as the product over the set bits of 2^k−2). Hence one apex is 2D and the other 0. In particular a fixed height threshold in (0,2D] sees the shift in the first crossing, provided the initial gap row is excluded. This explains why a chronology mark is needed even though the *entire* half-gap parity board agrees. Direct recurrence and deck counting replayed the construction for r=2,...,257.

## Conditional consecutive-prime lift (including common start residues)

For the n-gap word choose D divisible by every prime ≤n+1, by 2, and by an arbitrary fixed anchor modulus M. Let S be the n+1 partial sums including zero, L=max S. For each integer h in [0,L] not in S pick a distinct prime q_h>L, also not dividing D, and impose a≡−h mod q_h; impose a≡1 mod D. By CRT there is such a. Put Q=D prod q_h. The linear forms Qx+a+s (s∈S) are admissible: at primes dividing D they are identically 1 modulo that prime; at q_h they are identically s−h, nonzero by the length bound; at all other primes they omit residue classes because each form forbids one class and the prime exceeds n+1. Dickson would produce arbitrarily large x with all these forms prime. Every omitted position is then composite because it is divisible by q_h and larger than q_h. Consequently all chosen words, independently and in the same initial residue 1 modulo M, have consecutive-prime realizations under this assumption. No use of assumed independence of consecutive prime gaps is needed. The construction does not bound how large a prime interval is needed.

## Unconditional finite benchmark

Trial division on both complete intervals gives gap words (6,12,6,12,2,6,12) at 71843–71899 and (6,12,2,6,12,6,12) at 327473–327529. Their width-three decks and both two-gap boundaries agree. Their leading columns are (6,6,0,0,4,2,2) and (6,6,4,2,2,0,0). This benchmark uses two closed walks in a de Bruijn graph; the counting theorem gives near-linear ambiguity without needing an explicit decomposition of every fiber into swaps.

## Historical lenses

- [S15 pair-danger containment](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L18377-L18385): a counting argument needs containment by a finite observable bank, not an exact description of every attainable deck.
- [Thin fixed-locus blue fibers](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L31713-L31717): count fibers *inside* a constrained subspace; ambient ambiguity alone says nothing about the constant-parity carrier.
- [S662 fraction-first boundary state](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55918-L55928): a recursive observer may require named boundary state, not a packet ledger. Here the unit Pascal column actually recovers every missing input bit.
