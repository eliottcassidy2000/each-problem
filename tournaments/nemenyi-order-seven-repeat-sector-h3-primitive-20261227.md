# Transfer 631 — S71b: the archived topological ranking reverses under regular paths

[Archive S71b](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4) called the middle H=171 regular seven-board homologically trivial. In the archived **distinct** convention this holds (homology trivial, not a proof of contractibility). In regular GLMY it is false.

Use row masks (100,97,82,7,11,28,56). Raw exact signed ranks with unit pivots give
```json
[{"D":true,"r":[{"p":1,"A":21,"F":{"rank":0,"nonunit":0},"U":{"rank":6,"nonunit":0}},{"p":2,"A":63,"F":{"rank":21,"nonunit":0},"U":{"rank":36,"nonunit":0}},{"p":3,"A":147,"F":{"rank":81,"nonunit":0},"U":{"rank":108,"nonunit":0}},{"p":4,"A":261,"F":{"rank":195,"nonunit":0},"U":{"rank":234,"nonunit":0}},{"p":5,"A":303,"F":{"rank":270,"nonunit":0},"U":{"rank":297,"nonunit":0}},{"p":6,"A":171,"F":{"rank":165,"nonunit":0},"U":{"rank":171,"nonunit":0}}],"h":[0,0,0,0,0]},{"D":false,"r":[{"p":1,"A":21,"F":{"rank":0,"nonunit":0},"U":{"rank":6,"nonunit":0}},{"p":2,"A":63,"F":{"rank":21,"nonunit":0},"U":{"rank":36,"nonunit":0}},{"p":3,"A":189,"F":{"rank":116,"nonunit":0},"U":{"rank":143,"nonunit":0}},{"p":4,"A":567,"F":{"rank":444,"nonunit":0},"U":{"rank":489,"nonunit":0}},{"p":5,"A":1701,"F":{"rank":1488,"nonunit":0},"U":{"rank":1566,"nonunit":0}}],"h":[0,0,1,0]}]
```
The distinct complex has H1,...,H5=0, while regular H1=H2=0,H3=Z,H4=0. These computed integral statements follow because all raw boundary and forbidden submatrix ranks hold in every characteristic, and UCT rules out torsion (in degrees with both adjacent Betti ranks checked). The Paley7 regular complex is acyclic by the earlier Mersenne line-resolution, and the carousel has H1=Z by the line cover. Thus the middle seven-board is the one with this regular high-dimensional class, not Paley.

There is a smaller named relative certificate. The distinct complex is a subcomplex of the regular one; their groups agree through degree2. In degree3 the quotient is the direct sum of 7 rooted bipartite repeat cycle spaces, each rank1 by the [repeat-sector theorem](https://github.com/eliottcassidy2000/each-problem/commit/f05b41d7e1f501d07425fbcd63e542e3ee247431). Select cycle coefficients at the literal paths 
`0530,1531,2102,3053,4054,5305,6306`.
They read a primitive coordinate from each root's cycle. Exact unit elimination on the forbidden rows of degree4 gives 123 kernel columns. Projecting their allowed boundaries to these seven coordinates yields the following set of integer vectors:
```json
{"K":["0530","1531","2102","3053","4054","5305","6306"],"rows":[[0,0,0,0,0,0,0],[1,0,0,0,0,0,0],[-1,0,0,0,0,0,0],[-1,0,0,0,0,-1,0],[-1,0,0,0,0,0,1],[0,-1,0,0,0,0,0],[0,1,0,0,0,0,0],[0,1,0,0,0,-1,0],[0,1,0,0,0,0,1],[0,0,0,0,1,0,0],[0,0,0,0,0,0,1],[0,0,0,1,0,0,0],[-1,0,0,-1,0,0,0],[0,1,0,-1,0,0,0],[0,0,0,-1,0,0,0],[-1,0,0,0,1,0,0],[0,1,0,0,1,0,0],[0,0,0,0,-1,0,0],[0,0,0,0,0,1,0],[0,0,0,-1,0,-1,0],[0,0,0,0,1,-1,0],[0,0,0,0,0,-1,0],[0,0,0,0,0,0,-1],[0,0,0,-1,0,0,1],[0,0,0,0,1,0,1]],"nulls":[]}
```
The third coordinate is IDENTICALLY ZERO; the other six coordinate unit vectors all appear with signs. Hence the relative H3 is Z, detected by the coefficient of 2102. The long exact sequence of the two complexes gives H3(regular)=H3(relative) because distinct H2 and H3 vanish. This is an integral primitive detector, not a real-valued fitted invariant.

For an independent explicit cycle, the following finite chain has zero full boundary and reads -1 at 2102:
```json
[["6541",1],["0541",-1],["0654",1],["3216",1],["2165",1],["3026",1],["4302",1],["2402",1],["2102",-1],["2432",-1],["2632",1],["0264",1],["2652",-1],["1052",1],["2152",1],["3106",1],["6521",-1],["0521",1],["4310",1],["2410",1],["2431",1],["2631",-1],["2641",1],["0241",1],["6321",1],["1065",1]]
```
To reproduce the short relative certificate enumerate 567 allowed four-paths; build each raw signed boundary, omitting only adjacent degeneracies; eliminate forbidden rows with +/-1 pivots while applying the same subtractions to the full boundary columns. When a column has no forbidden residual, save its full boundary's seven coefficients. Crucially, the primitive detector annihilates boundaries of Omega4, not every raw allowed four-path. Distinct vs regular is therefore not a cosmetic convention but changes actual integral topology.
