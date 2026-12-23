# S162: sharp minimal and one-slack uniform module erasers by permanental reads

Status: proved exact local context budget and one-extra-vertex classification for actual tournaments. Source [S162 module barrier](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session162_mrb_square_20261103/square_transfer/MODULE_BARRIER.md). Priority: [S197 universal module content](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/UNIVERSAL_MODULE_CONTENT.md) already proves the extra (k−1)! factor and exact content, including strict physical examples; [UNIFORM-GUARDS](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/chanpak_cofactor_contradiction_20261123/UNIFORM-GUARDS.md) gives the transitive paired test bank. Peer [S216](https://github.com/eliottcassidy2000/each-problem/commit/a81ab2899bf4e5cd8605c38874c87939a62ff032) independently gives the arbitrary binary matrix permanent receiver. Here identify the *exact eraser cost* and classify all minimal and one-slack exteriors; the one-slack formula is a weighted rectangular permanent, with the weights actual internal score coordinates. No global Chan–Pak or permanent-computational shortcut claimed.

## 1. First nonzero coordinate = exact exterior cost

Let B be a nonempty tournament and C_j(B) the ordered nonempty j-path-cover counts. Let M≥2 and choose j₀ the least j for which w_j=(j−1)! C_j(B) is not zero modulo M; if none exists no uniform exterior erases the modulus by S197. A uniform exterior replaces a single vertex by B, with each outside vertex consistently beating all B (shore I) or losing to all B (shore O).

Every Hamilton word with j module visits includes j−1 nonempty exterior bridges, each starting in O and ending in I. They each use at least two outside vertices. Hence an exterior of size less than 2(j₀−1) cannot erase M: at most j₀−1 module visits are possible and every coefficient is a multiple of the already zero w_j. At size 2(j₀−1), take a full identity matching from j₀−1 O vertices to j₀−1 I vertices as the only cut arcs O→I. The coefficient of w_j₀ is exactly one, earlier coordinates vanish, so this exterior erases M. The sharp minimum number of exterior vertices is therefore 2r, where r=j₀−1. This is independent of a choice of test bank and applies at every composite modulus.

## 2. Every minimal and one-slack exterior

Write C for the binary O→I arc matrix (1 iff the arc goes O to I). Work modulo M and abbreviate w=w_(r+1), assumed nonzero. If the exterior has 2r or 2r+1 vertices, at most r+1 module visits occur. Their count is w times the normalized top exterior coefficient b, modulo M. We compute b exactly, not just its residue.

* At size 2r, b=0 unless |O|=|I|=r. In the balanced case b=per(C). Each r-bridge arrangement consists of r matching edges, and their r! permutations are precisely the free factorial already in w. Thus the complete characterization of minimum erasers is M/gcd(M,w) NOT dividing per(C). All are strong when r≥1: a positive permanent supplies r triangles through B covering all exterior vertices, and every B vertex can reach every other B vertex through such a triangle.
* At size 2r+1, b=0 unless the shore sizes are (r+1,r) or (r,r+1). In the O-excess case, delete row i of the rectangular C to obtain C_{−i}. If d_O^+(i) is the outdegree of i **inside O**, then

 b = Σ_(i∈O) (1+d_O^+(i)) per(C_{−i}).                       (1)

Indeed each arrangement of r bridges with one extra vertex is a matching of all I to r of the O vertices, leaving one unused O vertex i. The unused vertex either forms the singleton suffix following the last B-run (one choice), or goes immediately before any matched O vertex j with i→j (d_O^+(i) choices). In the latter case the affected bridge is i→j→its matched I. Prefix placement is impossible because a nonempty prefix must terminate in I. This decomposition and its inverse are unique: each length-three bridge locates the unused first vertex. Once these bridges are fixed their r! permutations work, so division by r! produces (1). No arc inside I is read. By converse, in the I-excess case

 b = Σ_(i∈I) (1+d_I^−(i)) per(C with column i removed).     (2)

Here the extra I is an optional singleton prefix or is appended after a matched I. Again the only residue test is M/gcd(M,w) not dividing b.

These formulas quantify the very first failure of the pure square binary-matrix dictionary: the one-extra-vertex observer must retain the **score on the surplus shore**. All its other physical directions are irrelevant for this top read.

For r≥1 all nonzero b exteriors contain a spanning matching of the minority shore. The corresponding matched vertices and B form a strong induced subtournament. The sole unmatched vertex lies on the majority shore; it joins that strong component unless it is a universal sink (O excess) or universal source (I excess). To see this, an unmatched O is reached from B and reaches B precisely if it has any outgoing exterior arc, as every other exterior vertex already reaches B. The converse proof handles I. Thus among erasers at one slack the only nonstrong cases are an added universal sink/source on a minimum eraser; such addition preserves its count.

## 3. Exact 81-erasure census for an archived real module

Use [S197 cyclic hierarchy example](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/session197/path-polynomials/CYCLIC_MODULE_CONTENT.md), the ten-vertex physical module with outgoing masks
 (382,420,88,706,810,972,18,597,204,327).
Its unordered path-cover vector begins 7857,70551,185274,211989. Multiplication by j!(j−1)! yields first four weighted residues (0,0,0,27) mod 81. Hence j₀=4, r=3, and the exact minimum exterior size is SIX. The practical eraser test is b not divisible by3, despite the original precision 81.

All 2^9 3×3 binary cuts have permanent histogram, ordered by values 0..6,
 (265,150,69,18,9,0,1).
Thus exactly 228 erase, split 159 with perm=1 mod3 and 69 with perm=2 mod3. There are 20 ways to assign three of six labeled exterior vertices to O, and 64 ways to orient both shores internally. Exactly **291,840** rooted labeled six-vertex exteriors erase 81, all strong after substitution. These count labeled exteriors (root fixed), not isomorphism classes.

With seven exterior vertices and O excess, there are 2^12 rectangular cut matrices and 2^6 majority-shore tournaments. Formula(1) gives histogram b mod3:
 (128992,65352,67800).
The orientation inside the minority shore has 8 choices and does not matter. By converse the I-excess histogram is identical. With 35 choices of majority shore and two choices of excess side, there are exactly **74,565,120** one-slack rooted labeled erasers. Among them exactly 2·7·291840=4,085,760 are not strong (choose singleton sink/source and a minimum eraser); the other **70,479,360** are strong. No edge count is inferred from these counts without its label multiplicity.

## 4. Reproduction

Compute the permanent directly by Laplace expansion, and all relevant matrices. The following integer code checks the histograms. Separately enumerated every exterior permutation and the only legal bridge-length patterns for 360 actual rooted exteriors (r=1..3, each of balance, O-excess and I-excess, 40 independent fixed-seed orientations each); compared normalized top coefficients with (1)–(2). This compares the full physical count of maximal exterior fragments; no profile conjecture used.

```js
function per(C){
 if(!C.length)return 1;
 let z=0;
 for(let j=0;j<C.length;j++)if(C[0][j])
  z+=per(C.slice(1).map(row=>row.filter((_,k)=>j!==k)));
 return z;
}
let h=Array(7).fill(0),q=[0,0,0];
for(let m=0;m<512;m++){
 let C=Array.from({length:3},(_,i)=>Array.from({length:3},(_,j)=>m>>(3*i+j)&1));
 h[per(C)]++;
}
for(let m=0;m<4096;m++){
 let C=Array.from({length:4},(_,i)=>Array.from({length:3},(_,j)=>m>>(3*i+j)&1));
 let minors=C.map((_,i)=>per(C.filter((_,j)=>i!==j)));
 for(let s=0;s<64;s++){
  let d=[0,0,0,0],b=0;
  for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)d[s>>b++&1?i:j]++;
  q[minors.reduce((z,p,i)=>z+p*(1+d[i]),0)%3]++;
 }
}
if(String(h)!=="265,150,69,18,9,0,1"||String(q)!=="128992,65352,67800")
 throw Error("histogram");
if(228*20*64!==291840||(65352+67800)*8*70!==74565120)
 throw Error("labeled count");
```

## 5. Structural connections

* S162's square-sum transfer cannot erase 3 from its intact modules. The exact S197 content and this minimum-cost theorem tell how many **uniform** exterior sites would be needed if an erasure were possible. Not every desired residue is an eraser, and the S162 nonuniform attachment changes the actual interface.
* [S146 parity block rank](https://github.com/eliottcassidy2000/each-problem/commit/8bb646e33ca165d8f4f9fe15d34358a825c34b49) uses partial bijections and a hook determinant; here permanent rather than determinant is the exact top count. At one slack the extra row participates through its actual directed outdegree.
* [S152 ear cut harmonic decomposition](https://github.com/eliottcassidy2000/each-problem/commit/25f5a0343fba2e8ecd02595598f5555182cae303) separated score-linear and residual terms. Formula(1) shows why a majority-shore score is literally the sufficient extra mark in this first extension, not merely a numerical echo.
* [S159 nested triangular seams](https://github.com/eliottcassidy2000/each-problem/commit/e63dbdcf2a446c1d0c2e4ad17f4d4fd5a33050b7) preserves a one-end return state; the new criterion instead governs all compatible multi-bridge uniform exteriors at the first informative size.

Open: derive the two-slack coefficient, where one can already get r+2 module visits and simultaneous weight of the next Newton coordinate. The simple permanent/score observer is not guaranteed sufficient once another visit is available.
