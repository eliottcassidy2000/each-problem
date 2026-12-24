# S72 transfer 476: exact mixed-derivative energy depends on three component counts

The manifest source [S72 checkpoint](https://github.com/eliottcassidy2000/math/commit/aa9a560240c40588eb689326baea12a522bc3368) is administrative only. The same named session's substantive [degree-drop proof](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203) was located by commit search. Its reversal argument is correct; [S69's completed all-order support theorem](https://github.com/eliottcassidy2000/each-problem/commit/a264b1eb8609b57ab89a75c7a4b15dd1cbf21ae4) already proves the nonzero-degree lower bound. Here we extend the theorem to the full second moment of each individual derivative.

## Theorem
Let F be a marked linear forest on n vertices with k edges, and let s be its number of singleton components, o its number of nonsingleton odd-order components and e its number of even-order components. Under independent uniform orientation of the unmarked edges, the exact energy of the mixed +/− flip derivative is
 E[(D_F H)^2] = 4^(k−n+1) Σ_t (t!)² [z^t] P_(s,o,e)(z),
where
 P_(s,o,e)(z) = s!o!e! [x^s y^o w^e] exp(z B(x,y,w)),
 B(x,y,w) = 1/(1−x−2y−2w) − 1/(1+x+2y−2w) − x.
If F is not a linear forest the energy is zero. Thus for fixed n,k the mean-square derivative cannot distinguish the detailed lengths of its component paths beyond these three counts. This is an exact unconditioned orientation average, not a regular-score-class estimate.

## Proof
The even-block Walsh coefficient of a valid larger linear forest G with t components, all odd vertex order, and c nonsingleton components is ±2^c t!/2^(n−1). Deriving in each of the k marked edges multiplies by 2^k and removes those factors. Orthogonality of residual characters gives the squared sum over G⊇F. In particular the remaining problem is to count each superforest with weight 4^c z^t.

Each component of G is a concatenation of an unordered group of F components. It has odd order iff the group contains an odd number of odd-order F components (singleton or nonsingleton). For a group of size l≥2 containing q nonsingleton paths, there are l!·2^q/2 undirected concatenations: order the original components, orient each nontrivial one, then identify global reversal. The same formula holds for a single nontrivial odd path. Multiply by 4 for the resulting nonsingleton component. A lone singleton instead has weight 1. In exponential generating functions for the three distinguishable F-component types, the ordinary group contribution is therefore 2 times the sequence count made from x,2y,2w, selecting odd total number of x,y entries. Taking the odd part subtracts the two geometric series above; subtract x to correct the exceptional singleton from weight 2 to weight 1. Finally exponential of z times the group series enumerates a set of groups, which are the components of G. Multiplying by s!o!e! recovers the labeled F-components. This yields exactly the stated moment.

The formula depends on count of odd components rather than their lengths because connecting two endpoints of an existing path requires no reordering of its interior. No assumption that two actual boards with the same degrees have the same pointwise derivative is needed.

## Exact replay
The weighted numerator Σ_t(t!)²[z^t]P is an integer. For n=6 its values by (s,o,e) are:
```json
{
  "6,0,0": "668160",
  "4,0,1": "21504",
  "3,1,0": "2784",
  "2,0,2": "896",
  "2,0,1": "64",
  "1,1,1": "192",
  "1,1,0": "16",
  "0,2,0": "64",
  "0,0,3": "0",
  "0,0,2": "0",
  "0,0,1": "0"
}
```
For example, a spanning path plus singleton has (1,1,0), weighted numerator 16, k=4, scale 1/4, giving squared derivative 4. Two odd nontrivial paths have (0,2,0), numerator 64, squared derivative 16. For the empty mark at n=6 the numerator 668160 gives E H² = 668160/1024 =652.5.

Independently compute G forest weights directly for all edge masks at each n≤6, then run the superset zeta transform to give the sum for every F. Compare to the group-partition recursion: choose the group containing the least remaining component, enumerate its subsets with odd number odd-order components, and multiply by the orientation and nonsingleton weights just proved. All 33,864 masks pass. The 1,933 linear forests in orders 3..6 split as 7,34,206,1486; the rest give zero.

## Archive and peer lenses
- [Path reversal degree drop](https://github.com/eliottcassidy2000/math/commit/5687d76c1c1fe69e7ba217917d737937df668203): exact cancellation at top degree, here squared and summed over all legal completions.
- [Even forest parity / named higher-order probes](https://github.com/eliottcassidy2000/math/commit/e086b99cee9cfe39c8fb49ce6520c41c8cb10274): keeping the marked set changes the relevant forest count.
- [Fixed-coordinate resolution](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749): a local probe may recover a component register without recovering physical positions.
- Peer [one-degree-below-top derivative zeros](https://github.com/eliottcassidy2000/each-problem/commit/11b56e90a3360eec5e8a10fef11c8d51cfd9ac3c) determines individual zero tests; this independent average instead quantifies the total energy.

Open: at fixed n,k choose (s,o,e) maximizing the energy under the realizable component sizes, and compare with conditioning on score class. This is not a general Hamilton-extremum theorem.
