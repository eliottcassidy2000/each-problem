# Math transfer 419–421: sharp pooled root-pair parity banks

Archive lenses: [S90k, scalar equality versus a named decomposition](https://github.com/eliottcassidy2000/math/commit/30c931d145aa0ecf08d9707aba388349da24f89a), [S90l, exact residue period versus a numerical period analogy](https://github.com/eliottcassidy2000/math/commit/ec73d3ff5fa0332072506a165fa0375d50ddf097), and [S90m, resolution of a fixed coordinate scale](https://github.com/eliottcassidy2000/math/commit/aac4f81350c7f29a24b682e51911cb4c41b48749). We use them as analogues for named incidence, change of characteristic, and an exact read budget, not as assertions about scissors congruence or Bott periodicity.

Use the [fixed-root first-odd-coefficient test](https://github.com/eliottcassidy2000/each-problem/commit/84b23b08e3c16b5e8cae5eb4a56d96a90f4b3ffa). The ordered root pair (a,b) means one path ending at a and one starting at b; the coefficient rows are indexed by monomials in independent skew indeterminates. Ask how many root pairs force **every** off-diagonal directed scalar slope c_ij equal, when the selected first odd coefficients vanish as polynomials.

* n≥5: exactly three root pairs, over any field, with an integral saturated row lattice on the differences.
* n=4 over fields of characteristic other than 2: exactly three. In characteristic 2 exactly four. Each three-pair bank seeing all 12 contacts has one Smith factor 2 on the 11-dimensional difference lattice.
* n=3: even all six pairs leave two constants, one for each directed cyclic orientation.

### Visible arcs and upper/lower bounds

A chart (a,b) misses arcs leaving a, arcs entering b, and the additional arc b→a. Two charts cannot see all arcs: if their end roots or start roots coincide they miss a whole star; otherwise the crossed omissions a1→b2 and a2→b1 leave a nonloop, unless the two root pairs reverse each other. In the latter case both directions of the mutual root pair are unseen. Thus fewer than three never suffice.

For n≥4 take (0,1),(1,0),(2,3). The first two charts together see all arcs other than 0↔1; the third sees those too. The first two overlap on 2→3, and the first and third on 1→2. For n≥5 the singleton monomials of each chart already give integral unit differences. Indeed with at least three free vertices, for every distinct free w,z they equate c_wz with c_bw and c_za. For fixed z this identifies all the incoming b→w values with w≠z; varying z connects all of them and all c_za. Every observable arc is included, so within each chart the rows span the ordinary difference lattice. The overlapping charts span the global difference lattice. All evenness sufficiency identities are integral and so also hold after reduction.

### Four vertices and the exceptional Smith factor

At n=4 with free vertices w,z, the coefficient rows of the fixed-root chart consist of unit differences along the two contact triples

    (b→w, w→z, z→a),     (b→z, z→w, w→a),

and one difference of their representatives multiplied by 2. This follows directly by listing its two permutations of the free sites and three splitting cuts, as in the fixed-root proof. Build the ordinary difference graph by joining within either triple. Integral component contraction leaves one free coordinate per graph component. The double rows give 2 times differences between components. For a fully seeing three-pair bank the ordinary graph has exactly two components; thus the difference lattice has ten factors 1 and one factor 2.

For a short exact replay, enumerate the 12 choices (a,b), a≠b in {0,1,2,3}; group each into its two triples above. For each of the 220 distinct 3-subsets, count visible arcs and components after merging each triple. The frequency table (visible arcs,components): (9,1)→16, (11,1)→168, (11,2)→24, (12,2)→12. In the last case the double edge between the two components follows because the pairwise overlap of chart contact sets is nonempty: for four distinct roots there are at least the two cross arcs from one start to the other end; for shared roots check their two triples directly. Hence the chart union is connected once double rows are allowed. The four charts (0,1),(0,2),(1,0),(1,2) have all 12 visible arrows in one *ordinary* difference component and work modulo 2 as well. At n=3 each chart joins the two arcs of one directed 2-edge path, completing a triangle in the observer graph on the three clockwise contacts, or on the three counterclockwise ones; the two observer triangles never meet.

This matches the [root-perspective contrast atlas](https://github.com/eliottcassidy2000/math/commit/4a4913a5531c24b8aa9029a97034142a98e39cfb): connectivity decides which differences are reconstructible, with the additional integral distinction that a doubled edge disappears in characteristic two. The nearest [anchored reflection boundary](https://github.com/eliottcassidy2000/each-problem/commit/752deeb84174db25c40a8d3193e685f7f9866360) likewise warns that an apparently lost parity comparison can be restored only by retaining the correct named contacts. This is universal polynomial detection, not a guarantee against numerical cancellation on a fixed tournament.
