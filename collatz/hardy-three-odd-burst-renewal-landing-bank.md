# Bursts of three-odd heptagons can be paid by a deterministic renewal bank
2026-12-30. Extends [Nemenyi's deterministic suffix landing bank](https://github.com/eliottcassidy2000/each-problem/commit/f3d83310065dd32eb55ecd8004ffc6f1f5136061) and the spaced-low-block grammar. The goal is to admit actual short clusters of low-credit heptagons, rather than relying only on aggregate density or single-low separation.

Write H(z)=35z⁴+21z⁵+7z⁶+z⁷ for high blocks (4–7 odd letters), L(z)=35z³ for the three-odd low block, and B(z)=1+7z+21z² for severe low blocks (0–2 odd letters). Read the blocks backwards from a marked actual endpoint, retaining the internal chronological parity word in each block.

Choose a fixed positive integer R. Allow the following tiles:
- one high block H;
- a burst of j consecutive L blocks followed in the backward reading by 2j+1 high blocks, 1≤j≤R;
- one severe low B followed by six high blocks.
Any concatenation of these tiles is admissible; also allow an incomplete tile at either boundary of the observed suffix, with length bounded by 3R+1 or 7, whichever is larger. Thus the language really permits adjacent low-credit blocks when R≥2. It is not the isolated-low grammar.

At z=1/λ, total weight of tiles is
  Q_R=H+B H⁶+Σ_{j=1}^R L^j H^(2j+1).
The infinite completed-tile weight is H/(1−LH²)+B H⁶ if LH²<1. Exact rational tests give:
| maximum burst R | λ | Q upper (decimal display) | summable exponent s |
|---:|---:|---:|---:|
| 1 | 74/25 | .971627 | 99/100 |
| 2 | 149/50 | .986741 | 199/200 |
| any fixed finite R | 299/100 | .994379 | 999/1000 |
For the last row bound Q_R by Q_∞; the exact inequalities LH²<1 and Q_∞<1 hold. Also λ<3^s in each row, checked by integer powers. These are strict certificates, not numerical root estimates.

Proof: complete concatenations have total weight at most 1/(1−Q_R); an optional partial tile at either end multiplies this by finite factors depending on R and λ only. Every word stopped at the first whole-block suffix attaining at least n odd letters has total odd count in [n,n+6], so its weight is ≥λ^(−n−6), irrespective of the number of blocks. This bounds all such eligible words by C_R λ^n. For the physical shortcut map an actual word of length 7r and K≥n odd letters obeys 2^(7r)y=3^K x+c, so it contributes one residue y mod3^n independent of x. On the output shell [3^(n−1),3^n), the residues each contribute at most one integer y. The reciprocal-s power sum therefore converges by λ<3^s. The same conclusion is valid under arbitrary choice of eligible suffix, all even lifts, and the three injective affine birth-arm maps of the linked deterministic theorem.

The bounded boundary condition matters. For every fixed R the first-hit suffix of a parsed longer history inherits at most two incomplete tiles; no assumption of a completed renewal at the exact crossing is needed. One may use unbounded j in the *completed* tiles at λ=299/100, provided partial boundary tiles have uniformly bounded lengths. One cannot conclude the same bound on arbitrary cutoffs inside an unbounded, unpaid run: its L weight exceeds one. This is the precise obstacle to forgetting the recovery mark.

The R=2 language permits arbitrarily many repeated LLHHHHH bursts, a low fraction 2/7, while the older pure separation grammar would disallow adjacent lows entirely. These are independent combinatorial sectors and not a proof that all physical bad arms are covered. The missing condition is to force or pay the complementary histories, including unpaid bursts.

Connections: [physical marked-shell transport](https://github.com/eliottcassidy2000/each-problem/commit/0a21ed7a555a7fc2e179b518b900d81c1d224a32), [half-clock modular mixing](https://github.com/eliottcassidy2000/each-problem/commit/6cf862ed77e1a4a1bc2d6cedb0cb06fd92559bf3), [physical early mergers](https://github.com/eliottcassidy2000/proven-conjectures/commit/fb53fe6b95fd996c7757b877cbf2d7eb4d3b2a5b). Archive lenses: [named boundary matching](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/boundary_support_20261020_seven.md), [ternary normalization](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/results/ternary_bridge_20260925.md), [Fano chart erasure](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/fano-heptagon-four-charts-sharp-erasure-recovery.md).

## Prepaid orientation removes the burst cap at a marked reset
Following Hadamard's independent observation that a backward tile can prepay its low burst, reverse the burst tiles to H^(2j+1)L^j and severe-low tile to H^6 B, with j arbitrary. Completed weights are unchanged, so λ=299/100 still works. Starting at a named tile reset and reading backwards, a partial final tile may consist only of a run of high blocks; distinct such prefixes have total weight at most Σ_{m≥0}H^m<∞, not one contribution for every possible future j. If it has reached the three-odd burst, the total partial-prefix weight is bounded by Σ_{j≥1}H^(2j+1)Σ_{i=0}^j L^i, finite since L>1 and LH²<1. The finite severe tile's prefixes cost a fixed constant. Thus **unbounded runs of consecutive three-odd blocks** are allowed, with exactly 2j+1 preceding high blocks paying the burst, and the first odd-depth crossing can occur anywhere inside the tile. This sector approaches low density 1/3: it is a stronger density allowance for the three-odd type than prepaid tiles that charge all low types identically. It still needs the actual marked reset and permits neither arbitrary starting positions inside a low run nor arbitrary bad-arm eligibility.
