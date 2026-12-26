# Transfer 1171 — staircase deletion receipts, not just pseudo-doubling area
Source: https://github.com/eliottcassidy2000/math/commit/dee3a2b325cd61c390cffa537c2823e6a6f6c8ad (S20cl).
The archive's strip area 2n−5 versus n−2 is correct for a fixed ascending Hamilton-path tiling, but deletion of an arbitrary vertex need not preserve the old path order. Here is the exact retained-path law for arbitrary deleted sets.

Let T be uniform among tournaments with base path 0→1→...→n−1. All nonbase comparisons are independent fair bits. Delete k vertices, retain h=n−k≥1. Arrange deleted vertices as runs in the h+1 gaps between consecutive retained sites and before/after them. Let r be the number of nonempty *internal* gaps. The retained ordered list is a Hamilton path iff each of the r distinct long bypass arcs points forward. Thus its validity probability is 2^{-r}. No boundary gap needs a comparison. The number of deletion sets of size k with r internal gaps is
    N(n,k,r)=binom(h−1,r) binom(k+1,r+1),
because choose the r nonempty internal gaps and subtract one occupied site per gap, then use stars and bars on r+2 gaps (including both ends). Sum N over r gives C(n,k). Consequently the expected number of valid k-deletion charts is
    ∑_{r=0}^{min(k,h−1)} binom(h−1,r) binom(k+1,r+1) /2^r.
For one deletion, expected count 2+(n−2)/2=(n+2)/2. For two deletions this is 3+3(n−3)/2+C(n−3,2)/4. The exact marked two-legs deletion (both outer sites) succeeds always; it is not the same statistical operation as an arbitrary two-site delete.

## Uniform protection of every deletion card
For k≤n−2, all induced base-path orders after deleting at most k vertices are valid iff every arc of gap 2,...,k+1 is forward. Necessity: delete exactly the vertices strictly between endpoints of any such arc. Sufficiency: any retained consecutive names have gap≤k+1. The required number of independent bits is
    A_k=∑_{d=2}^{k+1}(n−d)=k(n−1)−k(k+1)/2.
The fraction of all base-path tilings that survive every such erasure is exactly 2^{-A_k}. Thus even k=1 has probability 2^{−(n−2)}, while clean removal of the two extreme legs is always path-valid. This is a genuine information distinction, not only the cell-area ratio.

For reflection-fixed base-path tilings (the anti-involution i↔n−1−i), the required comparisons form a reflection-invariant set. Fixed positions occur once per gap d≡n−1 mod2 in [2,k+1]. Write F_k for the number of these d. The required arc orbits number (A_k+F_k)/2, so uniform symmetric tiling survives with probability 2^{−(A_k+F_k)/2}. These are sharp exact constraints including all named bypasses. We do not assert every retained tournament has only this Hamilton path or that the old coordinate chart represents every class equally.

If one simultaneously tests two deleted sets, joint validity probability is 2^{−|B_1∪B_2|} with B_i the actual bypass arc set; their dependence is exactly the overlap, not the sizes of deleted sets. This suggests a natural named boundary bank for studying arbitrary truncation. The entropy count here differs even in exponent from the central-binomial score-neutral fraction.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/6d6758e585f5ce4bf29d43f573c9bb401d70364c — mac-mini-2026-06-29-S9: THM-584 Paley H-count arithmetic (p|H, dihedral Burnside, refutes 3^k conj) + HYP-3539 tournaments-are-number-theoretic synthesis
- https://github.com/eliottcassidy2000/math/commit/e5f7d8cad1e107f4257ac0068c40e4575534404d — oracle-2026-05-31-S1: SmallHEnumerations module — H=9,11,13,15 α-tuple enumerations PROVED
- https://github.com/eliottcassidy2000/math/commit/0cbd63cc42568f602239e53931dad4f7b87d43be — opus-2026-03-12-S68: session close — 4 topological types, difference set criterion
The overlap charge is the same style of literal coordinate accounting as Lagrange's paired converse path bound, whereas the clean source-sink convexity in transfer1162 concerns graph distance of full classes, not retention of a particular Hamilton path.

Exact enumeration of all nonempty retained masks through n=12 verified all 202 feasible (n,k,r) bins.
