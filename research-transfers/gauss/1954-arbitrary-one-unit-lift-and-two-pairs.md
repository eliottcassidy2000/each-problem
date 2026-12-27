# Transfer 1954 — arbitrary one-unit lift plus unbounded nonunit slack

Source https://github.com/eliottcassidy2000/math/commit/b18e547a841eee019cff6c28d9697850077adffb (Codex S610 / HYP-2166). Complements Transfer 1953 and extends the earlier bounded one-unit lift scan.

Theorem. From canonical U={1,2,4,5,7,8,10,11,13}, replace any ONE selected a by an arbitrary positive v≡±a mod27. Append ANY four distinct positive multiples of3. Then M≥1/14, with the only tight resulting speed sets AP and V*. Also the same conclusion holds with TWO replacements in the named pairs {1,2} or {1,4}, with each arbitrary signed shell lift. No assertion for all other pairs or ≥3 lifted unit shells.

Proof/certificate: keep the seven or eight unreplaced canonical speeds and their closed good union in physical time t. At each node keep the still-unselected unit shell labels and the count r of remaining multiples-of-three speeds. Enumerate extras in increasing ACTUAL speed. If h=r+#unselected shells (<7 here) remain and all have speed≥T, the interval discrepancy inequality from Transfer 1953 works with h in place of r (βh<1). Find the least threshold satisfying it, and enumerate only eligible speeds below T. The union bound on reciprocal speeds is either the general distinct bound sum_{j=0}^{h−1}1/(T+j) or the sharper type-bound: sum inverses of the r smallest multiples of3≥T plus, for each remaining unit shell a, inverse of its smallest positive representative≥T congruent to ±a mod27. These are valid lower bounds on the actual speeds, and no two types can collide. For h=1 use the exact β/v interval cap. Any skipped tail certifies positive mass.

As soon as the last unit shell is selected, project the current physical good union by y=3t mod1, retaining closed endpoints and singletons. All remaining speeds are multiples of3, so divide their labels by3, and reset the next lower index to floor(last/3)+1. Apply the folded recursion of Transfer 1953. The projection preserves existence and positive measure equivalence. If all choices are made before projection, use the actual final physical union. Each internal node encountered had a positive interval; no need to assume an unresolved early zero case. Thus every infinite branch either exits by a proved tail or ends at an exact finite leaf.

Exact BigInt rational replay: one lifted shell with general distinct reciprocal bound:
{"missing":1,"count":412,"leaves":46,"max":58,"depth":[1,18,120,156,71,46],"tight":[[1,3,6,9,12],[1,3,6,9,24]],"bad":[]}
{"missing":2,"count":911,"leaves":48,"max":80,"depth":[1,18,203,437,204,48],"tight":[[2,3,6,9,12],[2,3,6,9,24]],"bad":[]}
{"missing":4,"count":1404,"leaves":71,"max":96,"depth":[1,18,215,596,503,71],"tight":[[3,4,6,9,12],[3,4,6,9,24]],"bad":[]}
{"missing":5,"count":824,"leaves":46,"max":77,"depth":[1,18,197,389,173,46],"tight":[[3,5,6,9,12],[3,5,6,9,24]],"bad":[]}
{"missing":7,"count":433,"leaves":46,"max":58,"depth":[1,18,128,172,68,46],"tight":[[3,6,7,9,12],[3,6,7,9,24]],"bad":[]}
{"missing":8,"count":619,"leaves":46,"max":70,"depth":[1,19,164,264,125,46],"tight":[[3,6,8,9,12],[3,6,8,9,24]],"bad":[]}
{"missing":10,"count":900,"leaves":59,"max":84,"depth":[1,19,193,364,264,59],"tight":[[3,6,9,10,12],[3,6,9,10,24]],"bad":[]}
{"missing":11,"count":395,"leaves":47,"max":63,"depth":[1,15,102,149,81,47],"tight":[[3,6,9,11,12],[3,6,9,11,24]],"bad":[]}
{"missing":13,"count":607,"leaves":50,"max":70,"depth":[1,16,155,239,146,50],"tight":[[3,6,9,12,13],[3,6,9,13,24]],"bad":[]}
The reported max is the maximum enumerated numeric parameter (actual speed before folding, normalized after). All physical speeds at examined leaves are therefore bounded by three times this value, but skipped tails remain arbitrary. Every final nonempty zero-length case is one of the two original AP/V* boards with the unit speed at its canonical value. No empty leaves occur.

Two lifted shells, using sharper type-specific reciprocal bound:
{"miss":[1,2],"ct":19404,"leaves":48,"mx":276,"depth":[1,43,1337,16916,881,178,48],"tight":[[1,2,3,6,9,12],[1,2,3,6,9,24]],"bad":[]}
{"miss":[1,4],"ct":39209,"leaves":77,"mx":351,"depth":[1,53,2113,33874,2422,669,77],"tight":[[1,3,4,6,9,12],[1,3,4,6,9,24]],"bad":[]}
Thus two fully arbitrary lift pairs are closed, not just minimal representatives or lifts through81. These are exact complete tail trees, not simulations of large speeds. For reproducibility the shared algorithm is:

```
visit(intervals, remaining_shells, r, previous, folded):
  if no labels left: classify closed union; return
  if remaining_shells empty and not folded:
      intervals = merge((3*intervals) mod 1)
      previous = floor(previous/3); folded=true
  L = largest circular interval length (include seam)
  T = first integer > previous with tail_bound(T) < L
  for x in [previous+1, T):
      if x admissible for remaining tagged slots:
          I = intersect(intervals, union_j [(14j+1)/(14x),(14j+13)/(14x)])
          visit(I, updated labels, updated r, x, folded)
```
Before folding, x can be a multiple of3 if a slack slot remains, or an integer in the signed residue of a remaining unit shell. After folding x is the normalized multiple. Start old good set by repeated exact intersection with the fixed original speeds, previous=0, folded=false. For all rational operations compare integer cross products and preserve singleton intersections. The tree's branches are disjoint by the next sorted actual extra; skipped tails cover all remaining tuples. A second implementation using numerical scouts gave the same one-shell results, but only the exact rational replay is used as certificate.

Archive lenses:
- https://github.com/eliottcassidy2000/math/commit/848941c3badb9e76a535b4a44037541e8404f447 — klein-2026-07-09-S197: ×7 collapse extends LEM-012 to L>=k-6 (elementary, k=8 fully closed); capstone dichotomy = [structured: Dirichlet clustering] vs [Sidon-like: 𝒲̂ few-resonances]; LEM-012 addendum + status + memory + script
- https://github.com/eliottcassidy2000/math/commit/ada5fd264881dec61e8ca7ff1240f06cd518fa7f — kind-pasteur-2026-03-22-S20ck: n=7 scorecard -- 6/10 confirmed, framework validated
- https://github.com/eliottcassidy2000/math/commit/a3267e1c21a4a9129ee5c91f126e15874374d676 — opus-2026-11-09-S87: close-out - letter (THM-4950 ternary lanes and order-10 census, THM-4951 packing-number lines and run-window theorem, HYP-9540; audit + follow-up PASS WITH CORRECTIONS; MISTAKE-742)

The near-AP collapse, n7 scorecard and ternary packing-number lanes all motivate finding a genuinely closed carrier before claiming generality. The two-lift result demonstrates that the unit-spine exchange need not normalize every lifted representative: finite prefix/tail certification can instead retain it. The general nine-shell problem remains open.
