# No neutral wedge in prime tournaments through order twelve

Through order 12, the isomorphism-neutral graph of any module-free tournament is a matching. An arc is neutral if reversing just that arc produces an isomorphic tournament. This extends [the first prime neutral witnesses](https://github.com/eliottcassidy2000/each-problem/commit/7c609480012dc98dda15e3c79cb5a934b2956599), which already exclude prime neutrality through order 7.

## Exhaustive signed replay

Mark one neutral arc, and choose an isomorphism p from the reversed tournament back to the original. Any even vertex cycle of p has a unique antipodal pair orbit with sign product negative. A single marked reversal can correct only one such orbit. Hence p has exactly one even cycle, and the mark lies on one of its antipodal pairs. Up to labeling put its vertices first in cyclic order, the mark at {0,e/2}, and all other cycles in consecutive order by length. If the even cycle is proper and coprime to every outside cycle length, it is a module: the cross-pair orbit runs through the Cartesian product with each outside cycle, with no reversal mark on it. Skip that type.

The following is pseudocode for the exact search. Pair bits are 1 for the lower endpoint beating the higher. “Closure” repeatedly adds any outside vertex whose arcs to the current set are not uniform.
```
for each partition of n with one even part e:
  skip if e<n and all other parts are coprime to e
  p = consecutive cycles, even part first
  E0 = {0, e/2}
  for each orbit of unordered pairs:
    set offsets by walking once around the orbit
    next_offset = offset xor [p reverses endpoint order] xor [pair = E0]
    skip this partition if any orbit fails to close
  for each choice of one seed bit per pair orbit:
    form A by xor of seeds and offsets
    test primeness: pair closure must be all n for every pair
    if prime:
      for each E1 != E0 incident to E0:
        if score(tail) != score(head)+1: continue
        flip E1 to obtain B
        search the score-preserving bijections B -> A
          (visit smallest score class first, check all prior arcs)
        report witness if any bijection succeeds
```
All loops are exhaustive: cycle types and the chosen marked pair capture any first neutral edge; the parity recursion captures all orientations it permits; primeness and the remaining isomorphism checks are exact. Chart counts refer to this generation, with repetitions across witnesses, not isomorphism types.

| n | charts | prime charts | wedges |
|---|---:|---:|---:|
| 8 | 16 | 8 | 0 |
| 9 | 128 | 48 | 0 |
| 10 | 544 | 112 | 0 |
| 11 | 4096 | 576 | 0 |
| 12 | 81984 | 17040 | 0 |

No all-order exclusion is asserted. Archive lenses: [pair-cycle signs](https://github.com/eliottcassidy2000/math/commit/569e22137775ca4147f87dd43ec8de94b07aa126) similarly retain sign products on full cycles; [moved-module cutoff](https://github.com/eliottcassidy2000/math/commit/844b40190a5d0bd4697c9482c6ad2b6d188187a5) gains depth via modules, which the present search forbids; [near-automorphism counts](https://github.com/eliottcassidy2000/math/commit/e828e155366f53bd5aa2c817ff08ed9d57c5ac9b) distinguish fixing cube edges from swapping endpoints.