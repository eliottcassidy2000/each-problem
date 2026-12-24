# The order-19 pair reversal is visible at combined length eight

[March 12 S59](https://github.com/eliottcassidy2000/math/commit/ab6349af890af1e5a4bfdac816b0f09c4cc11783) proves that the carousel wins the disjoint triangle–triangle comparison and asks about five-cycle pairs. The first possible extension, triangle–pentagon, already reverses the winner at 19. The result below uses exact support counts, not spectral trace approximations.

| Paired cycle lengths | Paley(19) | Carousel(19) | Carousel minus Paley |
|---|---:|---:|---:|
| 3,3 | 23370 | 23940 | +570 |
| 3,5 | 1234620 | 1145928 | −88692 |
| 3,7 | 27132228 | 26398980 | −733248 |
| 3,9 | 423247572 | 401888000 | −21359572 |
| 3,11 | 4041221454 | 3983157416 | −58064038 |
| 3,13 | 18968392854 | 19189394660 | +221001806 |
| 3,15 | 27316213056 | 29307153782 | +1990940726 |

These are unordered packs. In the mixed rows the triangle is unique, hence no division by two. The total across the triangle-containing rows favors the carousel by 2,041,697,552, while **all** pairs favor Paley by 1,547,951,926 (see [S58](archive-mar12-kind-pasteur-s58-nineteen-pack-reversal.md)). Therefore pairs with no triangle favor Paley by 3,589,649,478. Neither optimizing the shortest pair nor optimizing the whole triangle-containing slice correctly predicts the full pair coefficient.

## General mixed-incidence certificate

For a set V, let L_j(X) be the number of directed j-cycles containing every label in X. Then the number of disjoint triangle–j pairs is

    L_3(∅)L_j(∅) − Σ_v L_3(v)L_j(v)
     + Σ_{u,v} L_3({u,v})L_j({u,v}) − Σ_{u,v,w} L_3({u,v,w})L_j({u,v,w}),

where sums are over subsets, not ordered tuples. This is inclusion-exclusion on the intersection of the two supports; divide by two only for j=3. In a vertex-transitive tournament the singleton term is exactly 3j L_3(∅)L_j(∅)/n, so all nontrivial geometry is in the named pair and triangle co-occurrences. The old 3–3 excess uses their variance; a mixed pair instead reads a cross term, which need not have the same sign.

For reproduction, use the S58 least-vertex dynamic program to get cycle support multiplicities c[U]. Make z[W] initially c[W] if |W|=3 and zero otherwise, then subset-zeta-transform in place: for each vertex bit b and W containing it, add z[W without b]. Sum c[U] z[V without U] by |U| and divide the 3,3 bin by two. This is equivalent to the incidence identity and uses all directed cycles, including multiple cycles on a support of size greater than three.

Archive roots: S59's common-triangle gradient, S57's square-pyramidal five-cycle margin, and S58's full pair ledger. The size-eight mixed pair is the first place the short-pair advantage can reverse; the length-13 and 15 returns show why reading only the first reversal also misses the full story.