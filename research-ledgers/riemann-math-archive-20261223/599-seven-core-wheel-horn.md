# Transfer 599 — the 792 seven-core horn, with a marked second-digit gate

Source: [death-star S58](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L3150-L3171), which correctly sharpened the terminal killer component length to 1/(7v) and distinguished consecutive shapes from the open all-shape tail. We give a new residue-dependent sufficient all-height certificate for a spread branch, not a solution of the full tail.

## 1. Exact core-conditioned unit wheel census

Let P run through all 792 seven-subsets of {1,…,12}. Keep the seven named translates B_a of the mod169 unit wheel from transfers 597–598. An additional B_a may be any unit multiplier; the actual positive speed is not required to be small. Classify three possible obstructions:
- C10: three additional unit translates can cover five fibers, with any one fiber omitted;
- C11: four additional translates can cover all six fibers;
- C12: five additional translates can cover all six fibers.

The exact profile counts (C10,C11,C12) are:
  (False,False,True) 627;
  (True,True,True) 83;
  (False,True,True) 72;
  (True,False,True) 10.
Thus 93/792 and 155/792 respectively survive C10 and C11. In contrast **none** of the 792 cores can cover all six fibers with just three extra unit translates, even though ten unrestricted translates can cover the entire wheel. C12 always holds simply by adjoining the other five members of {1,…,12}; all 12 cover because the run of residues ±1,…,±12 can be reached by an allowed multiplier for every unit, or directly by the replay.

The proof is an exhaustive integer certificate with the same least-covered-site branching as transfer 598, now starting with the seven fixed masks. A branch is impossible if any remaining fiber has >2k uncovered sites when k additional masks remain; each mask meets each fiber exactly twice. Also discard a mask meeting fewer than h−2f(k−1) of the h uncovered sites across f target fibers. Each completion must meet the chosen missing site; order branching and delete previously tried incident masks, so every possible completion is tested. Code verifies affirmative witnesses by actual residues. Counts: 31,432 nodes for three extras and full wheel; 171,340 for C10; 507,190 for C11; 4,752 for C12, total 714,714. The repeated 714 is a search-order count, not an invariant.

The archived worst consecutive core P0={1,2,4,7,9,11,12} has (False,False,True). Example with C10 true: P=(1,2,3,5,6,7,8), extra multipliers (11,50,9), omitted fiber 1. The ten full-wheel exclusion means this omitted fiber is essential. Example with C11 true: P=(1,2,3,4,5,7,9), extra (24,11,23,50).

## 2. Direct sharp horn corollary at threshold 1/14

Let W=P union five positive distinct killers, none divisible by169. Let r be the number of unit speeds in W (7≤r≤12), H_u=max of these, and H_d=max divisible-by-13 speed (zero if none). Let v>max W be the sixth killer.

A. An *uncovered complete wheel* gives a unit time t=j/169 at which all unit speeds have distance ≥14/169 and all divisible speeds ≥1/13. The closed good interval at target 1/14 has half-width at least L=min(27/(2366 H_u),1/(182 H_d)), omitting the second term if H_d=0. Any interval of length ≥1/(7v) cannot fit in a single open bad component of v, and disjoint bad components cannot cover a connected interval. Consequently v≥max((169/27)H_u,13H_d) guarantees M≥1/14, with *no* divisibility restriction on v. For r≤9 transfer 597 gives the required uncovered full wheel; for r=10 the new core census gives it for every P; for r=11 it holds for the 637 cores outside C11. If v divisible by13 but not169, the original marked time itself already passes v, so no height threshold is needed.

B. A *usable partial wheel* gives a one-sided interval. For the divisible speeds, contrary binding slopes at distance 1/13 are possible only when their divided residues are opposite. For r=10, there are two such names; if opposite, only one fiber is blocked, and all 699 cores outside C10 still have an uncovered usable j. If nonopposite, no fiber is blocked and every P passes. For r=11 just one divisible speed, so no opposite binders; again use the 637 cores. This is the same marked-slope argument as transfer 598. In the direction of all distance-1/13 binders (or either if none), unit names have margin 27/2366, nonbinding divisible names margin ≥15/182, and binding names improve as long as the phase move is ≤1/7. If 169|v, move exactly 1/(14v); v≥(169/27)H_u suffices because v>H_d. More generally if v is arbitrary, move at most 1/(7v) to a safe endpoint, requiring v≥max((338/27)H_u,(26/15)H_d). The inequality at a binder follows from v>H_d and movement by at most 1/7 in its improving direction. For r≤9 the partial-wheel exclusions of 598 likewise apply (with at most floor((12−r)/2) blocked fibers).

In particular for the worst archived P0 both ten- and eleven-unit subtypes are excluded under the stated spread conditions, no restriction on the shape of the five killers. These are sufficient all-height certificates only; no claim that all five-killer configurations satisfy the ratio assumptions, or that every survivor realizes a bad board. The same modular certificate is a criterion of actual residue names, not a randomized occupancy count.

## Archive and peer bridges
- [S110f forest-count formula correction](https://github.com/eliottcassidy2000/math/commit/40255026a46306b575a5eb78c2f4e14f23ec5ec6): a finite core-specific count replaces an unwarranted global symmetry formula.
- [S111 composed window leg](https://github.com/eliottcassidy2000/math/commit/739bce0178c91122a0bc3376975ea702403a6d68): two-stage window means first choose a literal unit mark, then transport to the last killer endpoint.
- [S248 two and three in edge orbits](https://github.com/eliottcassidy2000/math/commit/21a5c18c96e62b94a63816b4373a79c19db48418): two marks per fiber drive a strict three-extra versus four-extra distinction when seven sites are fixed.
- [Hardy's next-digit rigidity](https://github.com/eliottcassidy2000/each-problem/commit/34d2349e7480bf879ca4b4d0c3ad57fde54a4fd7) infers a second-digit scalar structure from a hypothetical fully covered seven-bank; the new gate uses actual fixed first masks, yielding a stricter ten-bank threshold without asserting a real flat. Ramanujan's higher-wheel pair minimum suggests an analytic route to comparable sharp banks for 13^j, j≥3.

Next: classify all surviving ten/eleven covers by their named core deck; one can require compatibility with other prime-power grids, but no CRT real-rank inference follows from separate residue ranks.
