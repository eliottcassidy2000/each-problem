# Exact odd self-converse 3-adic chart enumeration and a golden singularity

**Pass 198/5413 · kind-pasteur:2026-11-13:s27s2 · 2026-12-24. Proved all-order recurrence and asymptotic.**

The [KP S27/S28 close-out](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-3362-from-kind-pasteur-2026-11-13-kind-pasteur-2026-11-13-s27s2.md) asks how chart structure and self-converse exact pairing fit the recurrence problem. S28 censuses self-converse and merged full-slot classes but does not derive this refined count. Here the [one-pivot chart theorem](https://github.com/eliottcassidy2000/each-problem/commit/485fcac021084cc5188c5ee90affa161b11f9a0c) gives an exact ordinary-isomorphism enumeration of **self-converse chart tournaments of every odd order**, with a golden-ratio shared singularity. It is not A002785 for unrestricted tournaments or a full-Q class count.

## 1. From a self-converse chart to a colored grammar body

Every tournament automorphism group has odd order (an order-two automorphism would reverse the arc between a swapped pair). If T is self-converse, its group of automorphisms and anti-automorphisms has order 2|Aut(T)|. There is an anti-involution J, and all such J are conjugate by automorphisms: their cyclic order-two subgroups are Sylow 2-subgroups and a conjugating anti-element can be multiplied by an involution to become an automorphism without changing its conjugacy. Thus isomorphism classes of pairs (T,J) are exactly self-converse ordinary classes. This is crucial: no overcount by the number of anti-involutions per tournament.

An anti-involution can fix at most one vertex (the arc between two fixed vertices would reverse), hence for odd order 2m+1 it has a unique fixed pivot v. Normalize v to a sink by switching its original outneighbors, then delete v. The body B is in G (ordinal/C3 grammar). Mark each body vertex by the binary indicator of whether it was switched; J exchanges the two colors because it reverses the pivot arc. Switching commutes with reversal, and complementing the switch mask has no effect on the internal tournament, so J restricts to an anti-involution of B with no fixed vertices and complementary colors on pairs.

Conversely take such a binary-colored B∈G with anti-involution and complementary colors, attach a sink v, then switch the marked vertices. The result is a chart tournament, and extending J to fix v reverses every arc. The color condition both gives the correct pivot arc and preserves the reversal of body arcs. This is a bijection on isomorphism classes of the enriched objects; forgetting J on the chart side is justified by Sylow conjugacy above.

## 2. Completely explicit ordinary generating functions

Let A(x) enumerate nonempty binary-colored G by total number of vertices, S(x) its strong members (including colored singletons). Exact canonical decomposition gives

    A=S/(1−S),
    S=2x+(A(x)^3+2A(x^3))/3.                             (2)

The 2x counts the colors and the Burnside diagonal term counts cyclically identical triples, not an artificial S3 reflection. These are S268 canonical grammar identities with binary colors retained.

Let E(x) enumerate nonempty even colored bodies with marked anti-involution exchanging colors and no fixed vertex, with x marking the number of swapped vertex pairs; F(x) their strong members. For a nontrivial strong body the canonical top quotient is C3. Its anti-involution on the three children swaps two and fixes one. The fixed child is a nonempty E-body; one swapped child is an arbitrary nonempty colored G-object and the other is its color-complemented converse. Fix the distinguished child at a canonical top port, then the cycle direction fixes which swapped child is read; there is no further rotation factor. Hence F=A E.

An arbitrary ordered list of strong components under J reverses the list, with chosen arbitrary colored G-object as its left half (possibly empty), paired right half forced, and optional central strong anti-invariant child. Consequently

    1+E = (1+A)(1+F),
    E = A/(1−A−A²).                                    (3)

The variables match because one ordinary vertex on the left contributes one swapped pair. These equations retain actual color and pair orientations, not just a scalar autocorrelation. They determine over the integers every odd SC chart class, with constant term1 for the isolated one-vertex tournament.

First values (m=0,...,10 for order 2m+1):

    1, 2, 8, 44, 256, 1536, 9400, 58304, 365312, 2306696, 14654272.

The even colored-body anti structure is only used for this odd-order chart theorem; even-order self-converse charts need a separate treatment because there is no fixed pivot.

## 3. Independent literal census

For body 2m, prescribe J=(0 1)(2 3)... and fixed switch colors on each pair (even marked, odd unmarked). Every anti-invariant body board has m² independent unordered edge-orbit bits: m pair edges and two orbits for each pair of pairs. Enumerate all 2^(m²) boards, test G via greedy homogeneous-pair/cyclic-triple contraction. The centralizer of J preserving these fixed colors acts by simultaneous permutation of the m pairs; quotient by its m! permutations to count colored bodies up to isomorphism. The arbitrary switch-color choices cause no extra count, since the full centralizer is transitive on assignments choosing one marked vertex per pair.

|m|literal anti boards|G boards|classes|
|--:|--:|--:|--:|
|1|2|2|2|
|2|16|16|8|
|3|512|256|44|
|4|65536|5888|256|

All agree with (3), total66,066 literal boards. To reproduce: for each unordered edge representative (i,j), a bit sets i→j or reverse, and J(j)→J(i) or reverse respectively. Then independently contract homogeneous modules and compute the least upper-triangle mask among pair permutations.

## 4. The golden singularity controls the shared exponential rate

Eliminating S in (2) gives B(A(x))=D(x), where

    B(y)=y/(1+y)−y³/3,
    D(x)=2x+(2/3)A(x³).

A has nonnegative coefficients, each positive (colored transitive chains exist), and positive radius since decorated ternary/binary rooted trees with n leaves have at most exponentially many shapes and colorings. On the real branch from zero B is increasing until

    B'(α)=0, α(1+α)=1, α=(√5−1)/2.

For 0<x<ρ, the radius of A, A(x)<α: reaching α at an interior point contradicts B'(A) A'=D'>0. Further ρ≤α/2<1 because A(x)≥2x and A≤α. Thus D is analytic near ρ; the bounded A(x) has finite limit as x↑ρ. If that limit were below α then the implicit-function theorem would continue A through its positive radius, contrary to Pringsheim's theorem for nonnegative series. Consequently A(ρ)=α. Since all coefficients positive and the series converges absolutely on |x|=ρ, |A(x)|<α at every other point of that circle (strict triangle inequality). There B' cannot vanish because |A|(1+|A|)<1, and B has no pole. The implicit-function theorem gives analytic extension there. At ρ, B''(α)=-2/(1+α)^3−2α<0 and D'(ρ)>0. The local inverse has square-root expansion in a slit neighbourhood:

    A(x)=α−K sqrt(1−x/ρ)+O(1−x/ρ),
    K=sqrt(2ρ D'(ρ)/(-B''(α))).

The denominator 1−A−A² in (3) vanishes at exactly this same golden critical value. Thus

    E(x)= α/[(1+2α)K]·(1−x/ρ)^(-1/2)+O(1).

The displayed expansions have convergent Puiseux continuations near ρ; there are no other singularities on its circle by the preceding strict modulus argument. Standard binomial singularity transfer (from these local expansions) gives

    [x^m]A ~ K/(2√π) ρ^(-m) m^(-3/2),
    [x^m]E ~ α/((1+2α)K√π) ρ^(-m) m^(-1/2).

Numerically (truncated-series evaluation, not exact constants) ρ≈0.1494002467, K≈0.6047069085; the second prefactor≈0.2578739609. Thus odd SC chart classes at order2m+1 grow with the *same* exponential rate in m as colored G on m vertices but an extra factor linear in m owing to the singular denominator. The golden ratio here is imposed by the analytic derivative of the exact ternary substitution grammar, not numerical coincidence. It is not a claim about the growth rate of all self-converse tournaments.

## 5. Cross-topic map

KP S27/S28's audit distinguished chart-only spectra from all slot-profile pairings; this result connects chartability to self-converse structure through the fixed pivot without treating Q as injective. S284 ternary host birth grammar and symmetry-refined necklaces give the actual canonical child data. S270 marked anti-involution Burnside and Cauchy's S18c anti-cycle pairing alert us that named symmetry and an ordinary class are different distributions; here Sylow conjugacy removes the named-J overcount. S285 pentagon coherence likewise has a marked graph versus ordinary quotient boundary. The golden singularity is a precise enumeration bridge, not a spectral selector. Chan–Pak, Mersenne prime omissions, and the full A000568 recurrence are still open.
