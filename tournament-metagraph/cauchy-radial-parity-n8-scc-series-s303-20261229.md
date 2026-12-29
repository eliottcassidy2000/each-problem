# S303: radial even/odd cancellation fails at order eight, and the exact SCC generating law

Source [S303](https://github.com/eliottcassidy2000/math/commit/8e033f481f40da11bbab713110d6b9187d907270) observes P_n(−1)=0 at merged orders 5,6,7 and conjectures a weaker balance property. P is the distribution of minimum distance to transitive, equal to feedback-arc minimum f even without the unresolved simultaneous-chart equality for general pairs.

## Exact order-eight counterexample

Independent enumeration by canonical one-vertex extensions, with minimum feedback arc count computed by subset DP (not by sampling tilings), gives:

- Ordinary n=8: 6880 classes; radial coefficients (1,21,151,584,1429,2141,1797,690,66).
- Converse-merged n=8: 3528 classes; radial coefficients (1,12,81,302,731,1091,917,356,37).

Hence the ordinary signed sum is 8 and the merged signed sum is **6**, namely 1767 even-radius and 1761 odd-radius merged classes. The accidental merged cancellation across n=5,6,7 fails at eight. It is not a universal Gorenstein/duality or parity law. Earlier merged profiles are exactly reconstructed at n=3..7: (1,1), (1,2), (1,4,4,1), (1,6,13,11,3), (1,9,38,79,90,46,7,2).

Replay details. Start at the single order-one matrix. To generate order n, append a new vertex adjacent in each of the 2^(n−1) orientation patterns to every canonical order-(n−1) representative, then deduplicate by canonical form. For canonicalization order score groups by increasing outdegree and enumerate all internal score-group permutations, retaining the minimum upper-triangular bit mask. This is exact because every isomorphism preserves scores, and every n-board arises by deleting one vertex from it and reattaching to that card. For each representative, calculate f by recurrence
dp(∅)=0,
dp(S)=min_{v∈S}(dp(S\{v})+|N⁺(v)∩(S\{v})|).
The last vertex v creates exactly those backward arcs; every order is considered. Merge a representative with the canonical converse and count f only once. The 8th extension processed 456×128=58,368 candidates before deduplication, obtaining the exact known 6880 representatives. No OEIS submission made.

## Exact all-order formal series for radius via SCCs

Let U(x,z) be ordinary class counts by order and f including the empty tournament, S(x,z) the corresponding series for nonempty strong classes (singleton included). Let C(x,z) count ordinary self-converse classes including empty, and S_sc count nonempty self-converse strong classes. Then

U(x,z)=1/(1−S(x,z)),
C(x,z)=[1+S_sc(x,z)]/[1−S(x²,z²)],
M(x,z)=[U(x,z)+C(x,z)]/2

where M is the merged radial series.

Proof. The strong components of a tournament occur in a unique order, with all intercomponent arcs forward. The feedback count is additive under this ordered sum: every arbitrary order incurs at least each internal minimum, and ordering the components and their internal optimal orders attains the sum with zero intercomponent cost. Thus an ordinary class is an ordered word of strong classes with multiplicative weight x^n z^f. Converse reverses the component word and replaces each component by its converse, which has the same f (reverse any ordering). A self-converse class is a word of matched outer component pairs and an optional self-converse central strong component. Each arbitrary strong outer choice doubles order and f, giving S(x²,z²). This proves all three identities by exact decomposition.

At the signed specialization z=−1 the paired component contribution becomes entirely unsigned, whereas the central component remains signed:
M(x,−1) = 1/2[ 1/(1−S(x,−1)) + (1+S_sc(x,−1))/(1−S(x²,1)) ].
Thus parity cancellation in the merged radius polynomial is a comparison of two different signed/unsigned composition registers, not a consequence of cube bipartiteness. At n=8 the ordinary signed sum 8 and merged signed sum 6 give self-converse signed sum 4. This identity gives an exact recursive way to locate further exceptions and connects the arithmetic of f to the existing ordinary/twisted Burnside counts without treating radius as a permutation-cycle invariant.

Three archive lenses: [first-return isolation](https://github.com/eliottcassidy2000/math/blob/ea527990b8322a229b4172e00a4cfc023ce7ab9f/01-canon/theorems/THM-1770-the-localisation-lemma-as-first-return-renewal-and-the-pair-only-closure.md), [signed orbit accounting](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418), [rigid-stratum Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7). Peer [two-shelf twisted Burnside law](https://github.com/eliottcassidy2000/each-problem/commit/25403f4746c7d6ad0225bb62ae1f17cb2d2b5741) similarly separates matched-pair structure from an ordinary spectral total. Full feedback radius distribution still requires strong-class information; the series is not an effortless enumeration of A000568. No Chan–Pak proof.
