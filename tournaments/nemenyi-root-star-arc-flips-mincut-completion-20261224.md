# Exact simultaneous root-star flip law and minimum-cut completion

Archive index 4, [kind-pasteur S5 arc-flip identity](https://github.com/eliottcassidy2000/math/commit/9a8253c4c69664f5a3069920d8b1d234442d3b70). The [S4 determinant certificate](https://github.com/eliottcassidy2000/each-problem/commit/6f691ddc5b76a6b8a1ae13f3c95205a6b94bb993) proves the known odd-cycle formula, so the archived PROP-001 follows by taking its finite difference. This extension resolves exact simultaneous root-star differences and an optimization problem rather than repeating the historical identity.

Fix B and add one root v; S is v's outneighbor set. Write L(a),R(a) for Hamilton paths of B starting, ending at a. Write W(a,b) for ordered nonempty spanning two-path covers (P,Q) ending at a and starting at b respectively (a≠b). Then
```
H(B+v_S)= Σ_(a∈S)L(a)+Σ_(a∉S)R(a)
             +Σ_(a∉S,b∈S) W(a,b).
```
Indeed a Hamilton path has v at its beginning, end, or a unique internal cut; the latter requires a→v→b, so the split is necessarily a∉S,b∈S. Distinct decompositions give distinct paths. This is the exact rooted port law, including arbitrary exterior signs.

**Mixed flips:** for distinct a,b outside S,
H(S∪{a,b})−H(S∪{a})−H(S∪{b})+H(S)=−W(a,b)−W(b,a)≤0.
All mixed third differences vanish. Unlike a general arc flip, the root-star interaction has fixed sign: submodular in the outneighbor set. In particular for a collection of proposed flips the cost is its sum of individual marginal changes plus pair interactions, with sign reversed if one flips into S and one out. This is exact even for many simultaneous root-star flips; no extra support grade can appear.

**Pinned minimum completion:** given the W,L,R bank, one minimum-H root completion with arbitrary pinned incoming/outgoing arcs is a single directed s–t minimum cut. Put source shore S; edge b→a has capacity W(a,b), vertex→sink capacity L(a), source→vertex capacity R(a). Pin required memberships by capacities greater than the sum of all finite capacities. Every completion corresponds to the cut cost above. If the fixed base is strongly connected and we require the full tournament to be strongly connected, impose at least one in- and one out-neighbor (sufficient and necessary); minimize over at most m(m−1) named ordered pin pairs if not already pinned. This is polynomial in the size of the supplied numerical bank, not a polynomial algorithm to compute the Hamilton counts W themselves. It does not solve maximizing H, general arc flip bundles, or Chan–Pak.

Exact control: 48 generated bases m=2..7 (8 per size), all 2,016 root orientations; independent subset-endpoint DP matched the cut cost and every two-bit finite difference. Construct W by permuting B and allowing either no nonarcs (every split works) or exactly one nonarc (only the split at it works); compare to full augmented-board subset DP. This procedure keeps named labels, never assumes independent endpoints.

Three roots: [two-index equality gap](https://github.com/eliottcassidy2000/math/commit/f0277379d0ae6345454c6476e5eb35710e28ee01), [local skein differences](https://github.com/eliottcassidy2000/math/commit/f885be23e3208889225750f5d63a07d563517f76), [signed gauge](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L55725-L55736). The [peer's extension variance separation](https://github.com/eliottcassidy2000/each-problem/commit/e283cb3ffa99f0aca1377b8805dd841bbd6229c8) uses the same two-port bank for conditional random moments; the present sign law instead gives an exact deterministic optimization with pinned marks.