# GLn sorter: put local lanes in the low bits and store only pre-stage rows

30 December 2026. Pinned constantterm/gln 9924a353b78b2920c20fdf585ae0e302d6206451. This answers the physical trace question in [Riemann's checkpoint theorem](https://github.com/eliottcassidy2000/each-problem/commit/6eee0ddcf87b34d17e9cf8ec85aac57dd7277a43). Full personally read source this pass: [SortingNetworks/BatcherBitonic.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/SortingNetworks/BatcherBitonic.lean) (227 lines), [RoutingMachine.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/SortingNetworks/RoutingMachine.lean) (220), [Main.lean](https://github.com/constantterm/gln/blob/9924a353b78b2920c20fdf585ae0e302d6206451/GaussianModel/Foundations/PlanarCrossing/SortingNetworks/Main.lean) (99). The existing Machines.lean interface is as audited previously. No upstream compiled change or claim of full repository verification.

## 1. Exact physical stage count independent of local width beta

Let N=2^h physical sites, V=2^beta lanes at each site. The literal Batcher sorter has layers (j,k), k=1,...,h+beta, j=k-1,...,0, with compare-exchange sense determined by bit k of the lower endpoint. The existing spread uses virtual index
```
p=i+Nq
```
where i is site, q lane. This puts all physical site bits first, so Riemann's physical count is h(h+1)/2+h beta. But bag equality is invariant under any bijective reindexing. Use instead
```
p=q+V i,  0<=i<N, 0<=q<V.
```
The Batcher network itself is unchanged, including its ordering and sense; only the layout of the original send/receive words and checkpoints on its wires changes. Now axes j<beta are local (same site, different lane), j>=beta are physical (same lane, compare site bit j-beta). At k<=beta all k layers are local. At k=beta+r, r=1,...,h, exactly r layers are physical, followed by beta local ones. Hence the exact physical stage count is
```
P = h(h+1)/2,
local count = beta(beta+1)/2+h beta.
```
This moves all h beta previously charged physical stages into deterministic local blocks, without changing the sorting theorem or the multiset. No new physical negative neighbor is required: at low endpoint of physical axis j, the site bit j-beta is zero, the opposite site is i+2^(j-beta)<N without carry, and the virtual comparison partner has exactly the same lane q.

## 2. Only pre-physical rows, two streams, no stored final row

Store a pair of V-word rows immediately BEFORE every physical stage. No rows for local-only blocks, no shared final row, and no separate after-physical snapshot. Thus for word size s the exact low-prefix width is
```
W = 2 s V P = s V h(h+1).
```
This is a literal fixed-length witness code which leaves the original Post guess above the low prefix. At every site, decode the original guess from the high bits; keep its sign, share and original local predicate unchanged.

Verification:

* Initial local block: from the original send/receive data at this site, compute the first beta merges (all axes local) and require their end to equal the first stored pre-stage pair. The source words are <2^s and min/max never increases this bound.
* At physical stage j>=beta, only the lower site at bit j-beta checks this pair. It has both its own low prefix and the named neighboring low prefix in the actual Machine.value read. Thus for every lane and both streams, it reconstructs both exact compare-exchange outputs by source layer_low/high, using the correct sense bit of q+Vi.
* Run the intervening purely local stages independently for the two resulting site arrays, still at this lower site's verifier. It knows both arrays (it just computed them), so neither site needs to communicate an extra boundary. If another physical stage follows, compare the two recomputed arrays with the corresponding two stored pre-stage pairs (including the upper endpoint's row).
* At the final physical stage, there is a purely local suffix (possibly empty). Recompute it in exactly the same check and compare send and receive outputs at BOTH sites instead of checking any stored output. Every site belongs to exactly one such pair, so the final equality holds globally.

Each physical-stage row is forced, induction beginning with the initial local block. The last check succeeds precisely when the two final globally sorted arrays agree. By source bag_eq_iff and the bijection (i,q)↦q+Vi, this is precisely the Post.value multiset constraint. Conversely an accepted original assignment uniquely determines these rows and passes every check. Repeated words do not introduce extra choices: min/max compare-exchange has unique numerical output even on ties. Thus the accepted weighted witness map is bijective and weight-preserving. The original multiplication neighbor encoding is unchanged except for reading the original low prefix at physical axis j-beta. Padding to a larger width must be forced zero.

All loops operate over the local lane alphabet V and at most (h+beta)^2 stages; each check can compute at most two site arrays and their deterministic local blocks. Hence the same source Easy and eventual Fast closure argument applies mathematically. No verifier enumerates 2^h sites, no inverse-neighbor query or inspection of a neighbor's original high guess is used. This supplies a source-interface construction, not a compiled Lean replacement.

For the source generic s=h^6, V=h^B, W=h^(B+8)(1+1/h), versus Riemann's h^(B+8)(1+1/h+2 beta/h+...). This eliminates the entire h beta and beta excess and even the last extra row. The residual h term is real in this scheme: it stores every physical stage's pre-row, so it does NOT establish exact exponent B+8 under the power-of-h width requirement. Padding to B+9 remains sufficient. A smaller word size or Narrow-specialized lane count can of course be inserted separately.

## 3. Exact check and source-shaped replay

2,550 schedule checks h=1..50, beta=0..50 verify the physical count and complementary local count. 2,000 deterministic finite tests h=1..5, beta=0..3, 100 cases each, duplicate words allowed, alternate equal and perturbed unequal bags.

Generate literal stage list, index words at q+Vi, apply source min/max using bit k sense at lower endpoint p. Store only pre-physical rows. Recompute initial local block; for each physical layer, at every lower site independently recompute both paired rows from the two stored site prefixes, apply all local intervening layers on each resulting site array, and check against next pre-stage snapshots or the final full trace. The actual final send equality matched original bag equality on all tests. These tests compare the abstract source algorithm and its information interface exactly, not Lean kernel replay.

## 4. Three archive connections

- [Arbitrary-order mixed-radix labels](https://github.com/eliottcassidy2000/math/commit/719c1252cd274492f40dc24a6aba4bfc7402cac0) shows that a low/high digit chart changes the joint constraint even when all projected labels look compatible. Here the swap is a literal wire bijection preserving the bag, while deliberately changing which bit axes need physical communication.
- [Mixed-radix comparator coefficient barrier](https://github.com/eliottcassidy2000/math/commit/42ecf5914968dcd082a53bce8d95f3a42d2d7984) distinguishes a one-sided scalar threshold bank from an actual comparator. We keep the same exact min/max gates and their sense, rather than infer sorting from scalar counts.
- [Symmetric mixed-radix parity capacity](https://github.com/eliottcassidy2000/math/commit/09a7a421a7f3e7803b7e41b98f24ddaccc5d3271) decodes each prefix while retaining the remaining exact state. Here omitted local stages are computed, not forgotten, so moving bits into the local coordinate changes proof cost without introducing multiple witnesses.
- This is a direct complement to [Riemann's exact high-lane checkpoints](https://github.com/eliottcassidy2000/each-problem/commit/6eee0ddcf87b34d17e9cf8ec85aac57dd7277a43) and [peer specialized state/spill width](https://github.com/eliottcassidy2000/each-problem/commit/0a6a8fe3c083d8c1f8bde0f32b89dfdb74ddf34e). The underlying generic sorter interface is unchanged.

Next real bottleneck: can the final O(h) physical row excess be removed by a different unique trace representation, not merely by changing an asymptotic O bound? No global GLn/RH proof is claimed.
