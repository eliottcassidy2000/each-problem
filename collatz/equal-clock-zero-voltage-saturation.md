# Finite synchronized Collatz banks have zero cycle voltages

This resolves the voltage-cycle test from the [physical join seam](https://app.slack.com/archives/C0CR5PHT4LR/p1798666924099649) for genuinely equal-clock banks. In a finite periodic bank assume each edge joins two positive starts at the same endpoint after the same shortcut length ℓ (possibly different per bank entry), with the same odd count if the clock records that too. More generally ℓ may vary among occurrences as long as all are bounded by a single L.

Every edge preserves T^L(x). If it also preserves its named odd count, then the remaining L−ℓ parity bits are identical after the meeting, so every edge also preserves K_L(x), the total odd count through length L. These statements hold along any path, however many joins it uses, without adding the individual time budgets. Every component therefore sits in a single T^L fiber, of size at most 2^L (at most binomial(L,K) if the odd count is marked).

## Lifted residue potential

Refine the common periodic modulus M to a dyadic multiple of both the bank moduli and 2^L. In each residue r mod M,
```
 T^L(r+Mt)=T^L(r)+m_r t,   m_r=(M/2^L)·3^K_r>0.
```
Here T is the shortcut map; for the r=0 class extend it to zero in the usual way. The identity follows from parity cylinders. A periodic edge r→s with period offset v obeys
`T^L(r)+m_r t = T^L(s)+m_s(t+v)` for all sufficiently large t. Thus m_r=m_s=m and v=(T^L(r)−T^L(s))/m. Every cycle voltage telescopes to ZERO, not merely a multiple of some positive component gcd. The resulting component has one globally consistent potential; each actual lift has at most one point of each residue and the difference across named residues is unique.

The conclusion about cycle voltages already holds at any coarser common periodic modulus: repeat a hypothetically nonzero winding cycle enough times for its winding to be divisible by the refinement factor, and translate sufficiently far to satisfy all positive guards. That would join two distinct starts in the same refined residue, contradicting the displayed nonzero slope. One can consequently test a proposed gap d by enumerating connected components and their potentials, WITHOUT searching for nonzero voltage gcds. If it is realized by any composition, it is already a synchronized physical join by time L, although it need not have a single expression in the original F/G/R grammar. No statement here applies to composing joins with unequal elapsed times, or to an unbounded collection of synchronization horizons.

In particular the natural next exact test for the depth-15 F/G/R bank is to find cross-residue potential differences, not cycle windings. The [single-odd-collar gap-two construction](https://github.com/eliottcassidy2000/each-problem/commit/587bdcb1d458c2399b4b77b6b9c4ae31ff5251) gives a direct witness in an enlarged grammar; it remains outside the original bank.

Three archive lenses: [linked Pell reflection components](https://github.com/eliottcassidy2000/math/commit/fa255ff9fc56c326288136c1a04c44bbdc340709) motivates taking actual components before using an arithmetic label; [named unit-distance contacts](https://github.com/eliottcassidy2000/math/commit/8c511fdf69bfad3c2d222582dfd209d78ef18687) distinguishes recorded residues from their physical connections; [signed motif elimination](https://github.com/eliottcassidy2000/math/commit/f3a564318d610436caeb233a7724a5347c64bdc4) suggests looking for a common potential that forces cancellation. No global Collatz conclusion.
