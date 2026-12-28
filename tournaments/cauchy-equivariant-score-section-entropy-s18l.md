# An actual finite equivariant-choice obstruction and its entropy

Archive: [S18l, Vitali atom](https://github.com/eliottcassidy2000/math/commit/3a2fd3eca02d9f9f0faf1844e373166e929af28e). The score classes of tournaments are integer-degree fibers, not cosets of a binary linear code; C/Z[i] has the ordinary measurable fundamental domain [0,1)^2. A Vitali selector for R/Q instead uses a dense subgroup and disjoint translated copies of a bounded selector that cover the unit interval and lie in a bounded interval. The following is a literal finite equivariant-section theorem, not a nonmeasurability analogy or an explanation of exceptional Lie algebras.

Let X_s denote the nonempty labeled tournament fiber with prescribed *named* score vector s, and G_s the coordinate stabilizer of s in S_n. Write m_1,...,m_j for multiplicities of its distinct scores.

**Theorem 1 (deterministic choice).** A deterministic S_n-equivariant section of the score map on the orbit of s exists iff all its entries are distinct.

Indeed such a section at s must be fixed by G_s. If s has equal entries i,j, their transposition lies in G_s and reverses the edge ij, which no tournament can admit. Conversely if all scores distinct, they are precisely 0,1,...,n-1. Inductively remove the highest scorer, which beats all others; the tournament is uniquely transitive. Hence choose this unique realization. More generally a subgroup H<=S_n fixes at least one tournament (without prescribed scores) iff H has odd order: even order gives an involution swapping a pair, whereas odd order means each orbit of unordered pairs admits a consistent orientation because no stabilizer can interchange the two endpoints. Independently orient the pair orbits.

**Theorem 2 (randomized choice).** The minimum Shannon entropy in bits of a G_s-invariant distribution supported on X_s is
[
\log_2|G_s|-\log_2\max_{T\in X_s}|\operatorname{Aut}(T)|.
]
The same value is the logarithm of the smallest support. Any invariant law is a mixture of uniform orbit laws, with entropy equal to the entropy of its orbit weights plus the weighted orbit-log-sizes, hence is minimized by the smallest orbit. Each automorphism group is odd order by the first theorem's involution obstruction. In particular the smallest orbit is divisible by 2^(sum_i v2(m_i!)), so at least that many bits of entropy are required. This is a finite randomization cost, not an impossibility of probability measures.

Let g(m) be the classical largest automorphism group order of any m-site tournament. Restricting an automorphism to the named score blocks injects it into the product of automorphism groups of the corresponding induced tournaments. Therefore
[
H_{min}(s)\ge\sum_i\log_2(m_i!/g(m_i)).
]
This bound is attained when the fiber includes an ordered concatenation of regular blocks of respective sizes m_i realizing g(m_i); the score intervals of these blocks are disjoint and the independent block automorphisms give equality.

**Exact regular family.** The classical bound [Dixon](https://www.cambridge.org/core/services/aop-cambridge-core/content/view/682531E83B0A3AA042CFC5852474E914/S0008439500067461a.pdf/div-class-title-the-maximum-order-of-the-group-of-a-tournament-div.pdf#page=1) gives g(n)<=3^((n-1)/2). For n=3^k the regular iterated lexicographic product of C3 has automorphism subgroup of size 3^((n-1)/2), since each new triple gets an independent 3-cycle and the quotient action lifts. Its regularity is immediate (outdegree (n-1)/2), so the entropy minimum is exactly log2(n!)-((n-1)/2) log2 3. At n=27 the support is exactly 27!/3^13.

The [Alspach–Berggren maximum-order theorem](https://doi.org/10.4153/CMB-1973-003-7) further gives g(5*3^k)=5*3^((5*3^k-5)/2) and g(7*3^k)=21*3^((7*3^k-7)/2) (these formulas agree with their base cases). They are achieved in the regular class by inflating the cyclic five-tournament or Paley seven-tournament by the regular ternary product. Indeed C5 admits its rotations, and Paley7 translations and square multipliers give 21 automorphisms. Thus the same orbit-log formula has exact realized values on these two additional infinite sequences. These are deductions using classical theorems, not new maximum-order theorems.

This refines the archive's three-tower conjectural connection into a genuine selection cost: 3 is the recursive scale and 5,7 are distinct finite founder groups. It does not imply that 125 is a minimal choice orbit, or say why H=7 is forbidden.

Archive lenses: [S18l selection proposal](https://github.com/eliottcassidy2000/math/commit/3a2fd3eca02d9f9f0faf1844e373166e929af28e), [endpoint-swap displacement](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/01-canon/theorems/THM-2554-translation-quotient-root-displacement-and-endpoint-swap-parity.md), [marked Gewirtz stabilizers](https://github.com/eliottcassidy2000/math/blob/d741deb8ef853868d39e14bfce04fc7b38378658/research/moore57-double-gewirtz-stabilizer-orbits-rank-157.md). Peer link: [twin-free core species](https://github.com/eliottcassidy2000/each-problem/commit/1457722a756d2d5212df115af0820da5d1a17e84), which similarly distinguishes marked and unmarked orbit counts.
