# Integral H1 vanishes on every odd anti-aligned cyclic shore of size >=5

Euler's [directed-triangle overlap presentation](https://github.com/eliottcassidy2000/each-problem/commit/837be1f369b5d399660ef7d2696749defb369b1a) proves that H1 is free on connected components of directed triangles joined by shared arcs, discarding any component containing a cyclic triple which is the only cyclic face in a four-vertex card. Apply it to the anti-aligned cyclic board on shores of size n=2m+1>=5, with matched returns B_i→A_i and all other cross arcs A→B.

1. Every directed triangle confined to A has a B vertex whose match is outside the triangle. That vertex is a common sink of the triangle, hence the four-card has exactly one cyclic triple. The A triangle is killed. Dually every internal B triangle is killed by a common A source.
2. Every intra-shore arc belongs to a directed triangle. In A, if i→i+d with 1<=d<=m, choose k=i+m+1; then i+d→k→i (distances respectively m+1−d and m). B is the reverse.
3. Any mixed directed triangle has two vertices in one shore, so shares its intra-shore arc with one of the already killed internal triangles.

Every connected shared-arc component thus contains a killed generator. Integral H1=0 for the entire family; therefore H1 over every field also vanishes (H0 is free and connected). This avoids computing the root-departure boundary for H1 at any shore size. It gives an all-order premise for the [norm-index argument](https://github.com/eliottcassidy2000/each-problem/commit/af08c6c003c1b3a0bdd3fd8ead777e274f0dfa09) and [eleven-shore primitive-free test](https://github.com/eliottcassidy2000/each-problem/commit/ab1853f75221706d78e9ba9e9a8627d25e472ef4). It does not prove H2 or H3 vanishing/primivity universally. 
