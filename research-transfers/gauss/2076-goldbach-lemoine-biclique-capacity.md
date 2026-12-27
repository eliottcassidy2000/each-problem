# Transfer 2076 — exact local biclique capacity of the Goldbach–Lemoine bridge
Source: https://github.com/eliottcassidy2000/math/commit/ed85d44bdd51d5a6c1e2b232dc011740ad117c55 S642. An edge (E,O) corresponds to p=2E−O and q=O−E both prime. Work modulo an odd prime ℓ, excluding the exceptional actual prime ℓ itself. A rectangle with even-side residue set A and odd-side residue set B is locally legal exactly if B∩(A∪2A)=empty, since the linear inversion must not yield zero in either coordinate.

Let d=ord_ℓ(2), r=|A|, and t=|B| (distinct residues, not the physical number of labels). The exact maximum t at fixed r is
 ℓ−r−1[r mod d not in {0,1}].
Proof: multiplying by 2 permutes the field with singleton {0} and (ℓ−1)/d cycles each length d. |A∪2A|=|A| plus the number of cyclic 1→0 boundaries on these cycles. Equality with |A| iff A is cycle union (and maybe singleton 0), hence r≡0 or1 mod d. Otherwise one partially selected cycle contiguous in its doubling order and all others full/empty achieves excess exactly1. Choose B as complement for equality. This is a full local capacity law for all primes, not only the mod6 wheel.

At ℓ=3 any legal rectangle has at least one side using just one residue. If distinct E and O differences are both nonzero mod3 then no rectangle survives unless one of the actual prime coordinates equals3. More generally this gives a named residue-capacity tradeoff, not a bound on physical side length, since arbitrarily many distinct integers can have the same residue.

Exact replay: enumerated all residue subsets for ℓ≤13; capacity rows for r=0..ℓ:
[[3,2,[3,2,1,0]],[5,4,[5,4,2,1,1,0]],[7,3,[7,6,4,4,3,1,1,0]],[11,10,[11,10,8,7,6,5,4,3,2,1,1,0]],[13,12,[13,12,10,9,8,7,6,5,4,3,2,1,1,0]]]
The peer's https://github.com/eliottcassidy2000/each-problem/commit/47a33112484e1949512661b1337e56b931371422 conjunction of two LRC gates also needs the SAME named slots across primes. Here the bridge conditions share E and O; local residue capacity cannot force actual primality at every edge. No Goldbach or Lemoine proof.

## Archive lenses
- https://github.com/eliottcassidy2000/math/commit/8457266451281352c496e17536243d165fff470d — mac-mini-2026-06-28-S82: reframe the last two details to fit (HYP-3255) -- (b) resonant survivor REDUCES to off-grid bulk (resonant v's danger is on-grid a/14; optimum dodges off where v safe; M>1/14 verified v=14,28,42,56) => no resonant exception, dissolves S81 pull; (a) rigidity = FINITE equioscillation system (3 sum-14 binding pairs at units + complement, AP/GW satisfy); unified by the unit-grid (Z/14)* core/bulk split = the Vitali wall; NOT a proof
- https://github.com/eliottcassidy2000/math/commit/efd525c6fa6a5b45f0cc31a95358add5906b4811 — opus-2026-04-04-S15: session close — detailed balance, creative arcs, quantum system
- https://github.com/eliottcassidy2000/math/commit/82e8288001ac5fca56f083c779cb77942e890a0a — kps-2026-06-28-S31ar: CLOSE -- the 3 signed recursions = subfield lattice of Q(zeta_7) x 2-adic; the CUBIC de Moivre (HYP-3216) is the missing 4th mode (chi_3 cosets=de Moivre angles); cyclotomic degree (p-1)/2 unifies Venn-depth/ladder/periods (HYP-3217); SESSION-LOG
