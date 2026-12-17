# Every rectangular perfect Mondrian piece count from 24 onward

Starting with [Slaughter's exact 24-piece integer rectangle](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/tree/1560b50294a73f1dab4d3aaaf141dafbf181c64a), there is a simple alternating-strip ladder through every piece count ≥24. No further change of aspect ratio is needed to separate the rectangles: clear common denominators by one uniform scaling at each finite stage. Combining the construction with the [upstream computer-assisted exclusion through 23](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/blob/1560b50294a73f1dab4d3aaaf141dafbf181c64a/minimality/README.md) gives the complete nontrivial piece-count spectrum for strictly rectangular canvases, conditional only on that quoted lower-bound result. It does not turn rectangles into square canvases.

## The ladder and the collision proof

Use the exact starting width W₀=16128, height H₀=13200 and piece area A=8870400. In each round append one vertical strip of area A at the full current height, then one horizontal strip of area A at the full new width. Set X_j to the width of the horizontal strip in round j≥0 and Y_j to the height of the vertical strip in round j; then
```
X_j = W₀ ∏_{k=0}^j (25+2k)/(24+2k),
Y_j = H₀ ∏_{k=0}^{j−1} (26+2k)/(25+2k).
```
This follows because the total area is (24+2j)A at the beginning of round j. The two new tile shapes are (A/Y_j,Y_j) and (X_j,A/X_j). Both large sides strictly increase in their own family. All are longer than √A, so they are never squares, and two new tiles are congruent up to rotation exactly when their large sides coincide.

From the [coordinate sheet](https://github.com/FreemanSlaughter/perfect-mondrian-rectangle/blob/1560b50294a73f1dab4d3aaaf141dafbf181c64a/construction/rectangular24_coordinates.csv), the largest starting side is 14080, and the only starting side at least 13200 is 14080. Every X_j≥16800. A Y_j can therefore hit an old large side only at 14080, whose 2-adic valuation is 8. The v₂(Y_j) sequence strictly increases, beginning 4,5,7,8. Its only candidate is Y₃=1281280/87≠14080.

The v₂(X_j) sequence strictly decreases, beginning 5,4,2. Hence X_j can equal Y_k only in the two valuation matches (j,k)=(0,1),(1,0). But 16800≠13728 and 226800/13≠13200. This proves all new and old shapes remain distinct. Every stage is rational, so uniform integer scaling gives an integer-coordinate witness, preserving the inequality of canvas sides: just after each horizontal step W/H has increased relative to the previous round, and after each vertical step it is larger still.

## The fixed 24-piece pattern has 262 excluded axis ratios

For a second exact comparison, divide the displayed vertical coordinates by two to get the affine-primitive 16128×6600 grid, piece product A₀=4435200. Widths w_i are distinct. Under horizontal scale u and vertical scale v, the only newly squared tile or rotated congruence occurs when
```
v/u = w_i w_j / A₀           (1≤i≤j≤24).
```
Indeed the equality of a scaled width and the other scaled height is sufficient because the tile areas agree. This gives the whole forbidden set, not just a necessary bound. The 300 unordered products with repetition occupy 262 ratios: 228 singleton, 30 double, and four triple. Ratio 1 gives rotated pairs (1,11),(2,18); ratio 2 and the square ratio 672/275 give none. The minimum area for a reduced aspect parameter v/u=b/a in the fixed affine pattern is achieved by scales (u,v)=(a,b): the primitive coordinate gcd on each axis is one. In particular the 24-piece square derived from this pattern has side 4435200, distinct from the independently exhibited 39- and 42-piece squares. No new global uniqueness or minimum-area claim is made.

As a further separation from group-theoretic 24: any perfect equal-area tiling of a nonsquare rectangle with more than one tile has trivial Euclidean symmetry. A symmetry must fix every shape and hence every individual tile. A half turn would give all tile centers the same position. A horizontal or vertical reflection would force centered strips; each strip has to extend the full width or height to achieve coverage, making the equal-area strips congruent. Diagonal reflections and quarter turns in a square cannot fix a nonsquare tile; if a fixed square tile is allowed, two such fixed axis-aligned squares on the same diagonal are disjoint only with gaps off that diagonal, so they cannot tile the canvas alone. For the nonsquare-canvas claim only the first two cases are needed.
