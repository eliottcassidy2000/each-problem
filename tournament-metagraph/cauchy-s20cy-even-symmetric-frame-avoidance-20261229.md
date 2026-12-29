# Even-order symmetric-frame accessibility: every nonloop common-involution flip is explorer-blue

Transfer 1192. [S20cy](https://github.com/eliottcassidy2000/math/commit/6474337c07aaeb181bc51ef96d2dd4261db9b89f) insists on the literal explorer definition: both tilings must be reversal-symmetric, not just both classes SC. [Transfer 1191](https://github.com/eliottcassidy2000/each-problem/commit/6eeff511a8a8a2b13386ee2e16c701f51c6ae3cc) proved the common-involution criterion at odd order and left the even middle-edge restriction.

**Theorem (all even orders).** Let α be any reversing involution of an even tournament, and let e={u,αu} be one of its swapped pairs. If reversing e changes the isomorphism class, then there exists an α-symmetric Hamilton frame not using e. Equivalently every nonloop class edge admitting a common anti-involution has a literal grid-symmetric single-cell flip witness, at every order.

### Proof (half-frame insertion)

Write the pairs of α as P_i, and in each pair call t_i the endpoint that beats its partner. By a half-frame we mean a directed path x_1→…→x_m choosing one endpoint of every pair, with x_m=t_i for its pair. Appending the reflected reverse α(x_m),…,α(x_1) yields an α-symmetric Hamilton path: the middle edge exists by the tail choice; all subsequent arcs exist by anti-symmetry.

A partial half-frame on any subset of pairs extends to a full half-frame, **preserving the relative order of its existing pair labels**, by inserting the tail t_j of each missing pair into the current directed path. For any vertex z and directed path, insert z before the first vertex it beats (the preceding vertex, if any, beats z), or append it when it beats none. If the insertion is not at the end the central tail is unchanged, and if at the end the new last vertex is t_j. Thus every existing noncentral pair stays noncentral throughout.

Suppose the marked pair P={u,αu} contains non-twins (there is a third vertex whose contacts to the two endpoints differ). There is another pair Q whose tail t_Q receives an arc from at least one endpoint w of P. Otherwise t_Q beats both endpoints of P for every other Q. Anti-symmetry then forces both endpoints of P to beat α(t_Q); hence they have identical contacts everywhere, contradicting non-twinness. Start the two-pair directed half-frame w→t_Q. Its marked pair P is noncentral. Extend it by the insertion lemma; the resulting full symmetric Hamilton path cannot use e, because a swapped pair occurs consecutively in such a path only in the middle position.

Finally, if the marked pair were twins outside their own edge, reversing e would just interchange their labels and preserve the tournament class. A nonloop common-involution flip therefore always has non-twin endpoints, so the extension applies. Because the resulting path avoids e, it survives after the flip and its reversal is still α; labeling by that same path gives the required one-cell grid-symmetric transition. The converse is immediate from the fixed reversal of a pair of grid-symmetric charts.

This resolves the even-order existence gap. It does not say every frame avoids e, that every SC-SC class edge admits a common involution, or that explorer-blue and class-blue are the same observer. Order 8 still has 23 SC-SC edges not realized by any common-involution flip. Those are genuine residual edges, not an artifact of a missing symmetric frame.

### Algorithmic consequence and finite validation

The constructive witness uses a search for Q and w in O(n²), then greedy insertion of the remaining tails in O(n²). The even middle-edge count in transfer 1191 can be positive, but never equals the full symmetric-frame count for a nonloop common flip. A random finite test of 10,000 involution-conditioned boards each at n=8,10, and 1,000 at n=12 found respectively 87,4,0 boards with a unique feasible central pair. Every observed unique central pair had twin endpoints; the proof now removes any dependence on sampling. The theorem only concerns actual single-arc flips, not a simultaneous pair-of-cells operation.

### Three new archive lenses
- [Paley orientation scope correction](https://github.com/eliottcassidy2000/math/commit/c41e3a06224915595d73d83133a333a4fffdb088): the exact arc convention matters; an anti-involution is not an unrestricted permutation.
- [Triangular sequence and insertion ratios](https://github.com/eliottcassidy2000/math/commit/78491270f42b93755e63ad6447989b3f32a3af24): the meaningful transferable move is successive ordered enlargement, not the historical numerical identification. Here insertion preserves the already marked order.
- [Hadwiger–Dehn–Niven dimension boundary](https://github.com/eliottcassidy2000/math/commit/32fe48360ce15f0f62d906c863dfeefa59c64474): an obstruction on a named coordinate requires an actual geometric witness; here a two-pair witness suffices and extends constructively.
- Littlewood's [supplementary code](https://github.com/eliottcassidy2000/each-problem/commit/f221cd560aafcf8dba6e6f45498578277fb31024) distinguishes a cheap aggregate approximation from exact recovery. Likewise the existential edge lift is exact but does not read its full multiplicity; the signed path and middle-edge counts of transfer 1191 are still the correct reconstruction data.
