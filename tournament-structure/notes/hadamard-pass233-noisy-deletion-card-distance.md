# Exact noisy deletion-card distance for every internal mask bank
Archive pass 233: [S296 marked metagraph recurrence](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session296_multicore_metagraph_20261113/metagraph/PROOF.md). The archive shows two adjacent genuine oriented deletions reconstruct a line, and three general proper lower lines suffice. Here we characterize all INTERNAL singleton-deletion banks at every error and erasure level, treating a whole returned card as one symbol.

Let upper order n≥5, E free nonconsecutive chords and line=bitword modulo global complement. Fix representative with corner 1n=0. Every internal deletion i∈{2,...,n−1} preserves this corner. An actual oriented lower card, with forced shortcut (i−1,i+1)=1 in its good phase, decodes to all upper bits with neither endpoint i, by restoring shortcut1 then normalizing corner back to0. A phase-only card (lower complement line) decodes exactly the same bits EXCEPT the shortcut; corner normalization is still possible because corner is a free lower coordinate for n≥5. Thus each card is a coordinate projection of one common binary register, not an unrelated lower class.

## Exact card-symbol Hamming distance
For distinct internal index set I of size t≥1 let B_e be the deletion indices hiding chord e other than the fixed corner. For oriented cards B_{ab}={a,b}∩I. For phase-only cards include additionally the midpoint (a+b)/2 if b−a=2 and the midpoint lies in I. On two upper lines differing in coordinate set S, a card differs iff it sees at least one coordinate in S. Therefore the exact minimum distance of reports (allowing 0 for noninjective) is
d_min=t−max_{e≠corner}|B_e|.
Achieved by single-chord flip. Consequently:
- ORIENTED: t=1 gives0; two adjacent internal indices give1, two nonadjacent give0; every t≥3 gives exactly t−2.
- PHASE-ONLY: t=1 gives0; t≥2 gives t−3 if I contains three consecutive positions, t−2 otherwise.
For oriented t≥3 there is always a nonadjacent selected pair, hence a chord hidden twice and never three times. For phase-only any two selected indices hide one common chord (if adjacent, take one index's shortcut including the other), and exactly three indices can hide a chord only if they form its consecutive endpoint-midpoint triple. These formulas do not include endpoint deletions or arbitrary proper masks; S296's n=5 general three-card construction remains valid even though all three INTERNAL phase-only cards at n=5 fail.

## Sharp resource law with adversarial whole-card errors and known erasures
Correct e arbitrary wrong card symbols and f erased card symbols iff d_min≥D=2e+f+1, by the standard Hamming disjoint-ball argument, with explicit recovery by majority of normalized reads for each free coordinate. If the distance is less, choose single-chord-flip pair and erase/alter the differing cards to form a common transcript. For invalid returned symbols one may normalize arbitrarily, counting the entire bad card as one error; no statistical assumptions.

Write M=n−2 internal indices. Oriented minimum is2 adjacent at D=1; for D≥2 it is D+2 provided ≤M, otherwise impossible.
Phase-only minimum is D+2 if D+2≤ceil(2M/3); otherwise D+3 if ≤M, otherwise impossible. Indeed the largest subset without a consecutive triple has cardinality ceil(2M/3) (each consecutive 3-block contributes at most2, attainable by repeating 110 with truncated tail). In particular phase-only never needs more than one additional internal card compared with the generic oriented budget, but small M can make it impossible. These are exact whole-symbol budgets, not individual bit-read costs and not guarantees when lower cards themselves are anonymized to tournament classes.

## Blue-only refinement
If input promised blue, normalize corner as before and group free chords into reflection orbits. Difference support is now a union of non-corner orbits. The same proof gives exact d_blue=t−max_O |intersection_{e∈O} B_e|, attained by flipping one entire orbit if at least one non-corner orbit exists. This works for any mixture of oriented and phase-only internal cards by using its appropriate B_e per index. It sharply distinguishes genuine reflection-register loss from full-line loss, without relying on pushed class counts.

## Exact controls
All 16,348 nonempty deletion-bank/type combinations through n=14 (n≥5); 1,080,628 individual free-coordinate support checks computed literal visibility exclusions and compared exact extrema to closed formulas. Proof establishes card-symbol equivalence via common corner before counting supports, avoiding reliance on anonymous graph equality.

## Three archive roots and peer
- [kind-pasteur:2026-03-21:S12](https://github.com/eliottcassidy2000/math/commit/c8882b3595da1e0857e9dc06bc9d5fee678b0ab6): Cartan antisymmetric/symmetric attention split and threshold tournament probes. The frame readout likewise uses explicit marked antisymmetric bits, whereas quotienting lower class loses actual incidence; not a claim about learned attention.
- [mac-mini:2026-06-17:S4](https://github.com/eliottcassidy2000/math/commit/ff4d8152bb92a45bd367b6bac6110dcd70803152): LRC arc-width proof distinguishes an actual safe point from an optimum. Here majority gives actual coordinate recovery; the minimum distance proves an adversarial impossibility witness, not only an asymptotic coverage estimate.
- [kind-pasteur:2026-07-20:S128c115](https://github.com/eliottcassidy2000/math/commit/db01969c8ef7eda376f1e765aeb98c9dcd244c65): odd/even skew Pfaffian minors are a parity-pure observer; our lower-line phase quotient drops exactly one chord coordinate per internal face and retains the reflection orbits. Distinct invariants, explicitly named masks.
- Euclid S6023 golden conductor sampling has distance n−maximum phase population; here distance t−maximum hiding population is exact for all fixed bank plans, with a literal triple-consecutive obstruction only after dropping the shortcut phase.

No A000568 merged-class reconstruction or Chan–Pak solution follows; the upper object is the named Hamilton-frame line.
