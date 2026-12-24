# Arbitrary single-deletion conflict graphs persist at near-maximum size

Combine the [single-owner graph realization](https://github.com/eliottcassidy2000/each-problem/commit/6b4fcbd17f8199a0e87200240d456e543145712a) with the [translation-repair lemma for marked shields](https://github.com/eliottcassidy2000/each-problem/commit/08aafb55dc7d86ad7b18950514b65602418de029). This gives a limitation on what multiplicative near-maximality alone can say about the lower tail of joint release. It does not prove either signed mean for Erdős #142.

Write R=r₃(N), d=R/N. For each sufficiently large N and every simple graph on s≤floor(d^(-1/4)) vertices, there is a 3-AP-free B⊂[1,N] of cardinality (1−o(1))R, an owner x∈B, and s specified holes, each with exactly one blocker pair containing x, whose joint conflict graph after deleting x is precisely the prescribed graph. The error is uniform over these graphs. All the holes may be placed below the owner, as in the necessary orientation for a max-sum exact extremizer.

## Isolate the entire marked patch

Take the old marked set A and candidate set Y of the graph realization. Preserve the union U=A∪Y, of size K=O(s²) and span O(s⁶), not just the old sites. Start with an actual maximum F⊂[1,N], |F|=R. Suppose the translation of U may be chosen in a window of W shifts all fitting inside [1,N]. Averaging over those shifts, the following cleanup costs suffice:
- Coincidences between translated U and F: at most KR/W on average.
- A progression with one translated U site and two filler sites: for each fixed pair in F, at most three possible completion locations and thus at most 3K translation/site incidences. Delete one filler endpoint per incidence, costing O(KR²/W) on average.
- A progression with two sites of translated U and one filler: delete every such possible filler completion, costing O(K²) for every shift.

Some translation has total cleanup O(KR²/W+K²) (the coincidence term is absorbed). After cleanup, **no progression involving both the surviving filler and any marked site of U** remains, whether that site is initially occupied or only later inserted. Add the old sites, leaving the candidates empty. The resulting B is AP-free. Every blocker and every simultaneous insertion test on the specified candidates is exactly as in the original patch, because a mixed progression cannot be created by deleting the owner or inserting a candidate. The lower bound on size discards the positive contribution from A, so this is a valid uniform loss bound.

For s≤d^(-1/4), K=O(d^(-1/2)), span O(d^(-3/2))=o(N), and K²/R=O(N/R²)=o(1). The last two estimates follow already from the ternary {0,1}-digit lower bound R≳N^log₃2. Take W proportional to N; Roth gives d→0, so KR/N=O(s²d)=o(1). The full relative loss is O(s²d+s⁴/R), uniformly. The same argument works in a specified physical window of W shifts at that modified cost.

## Consequence and precise limit

For an exact maximum, the entire graph of individually released holes from one owner must be complete, because two compatible holes would replace one point and increase size. In contrast, the near-maximum examples here can have an independent set of all s marked holes, or any intermediate joint pattern, while preserving the singleton blocker law exactly. Thus a proof using joint release must exploit the actual optimization constraint or an additive deficit at the scale of the release. Relative near-maximality alone cannot force even a local clique among marked sites. Nothing here controls the incidence of such patches among uniformly chosen owners of actual extremizers.

## Three archive lenses

- [S160 priority tilings](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S160.md) preserves the literal first-applicable witness; the cleanup preserves every originally programmed blocker, not an average.
- [S249 joint heat/support covariance](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S249.md) keeps two named observables separate; here marginal release and simultaneous compatibility are independent registers.
- [S264 full-profile-neutral rooted trades](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/00-navigation/S264.md) motivates clearing the exterior once for the entire marked union, not refitting the exterior after each local choice.
