# S179: three matching crosses give the literal 24-cell/permutohedron dictionary

26 Dec 2026. Chronological source [opus S179](https://github.com/eliottcassidy2000/math/commit/206f582e4573991d52b9715dc11f008d4309837e), actual `04-computation/cell24_permutohedron_s179.py` and `05-knowledge/results/cell24_permutohedron_s179.out`, especially Parts 2–7. The source records the 24 vertices, 38 named score points and the proposed D4 two-sheeted arc picture. Here is a precise positive relationship and equivariance obstruction; no identification of the two polytopes.

## Exact Hadamard coordinates

For a four-tournament with named scores s=(s₁,s₂,s₃,s₄), sum 6, define
    x=s₁+s₂−3, y=s₁+s₃−3, z=s₁+s₄−3.
These are coordinates of s−(3/2)1 on the orthonormal vectors (1,1,−1,−1)/2, (1,−1,1,−1)/2, (1,−1,−1,1)/2 in the sum-zero hyperplane. The inverse:
    2s₁=3+x+y+z, 2s₂=3+x−y−z,
    2s₃=3−x+y−z, 2s₄=3−x−y+z.
The score lattice is exactly the affine coset x+y+z odd. Vertex permutations act as permutations of the three coordinates and even coordinate sign changes, the signed tetrahedral action of S4. Its action on the three perfect matchings of K4 has kernel the Klein four group and image S3; this is the actual threefold matching symmetry, not all of D4 diagram triality acting on four tournament isomorphism classes.

The six centered arc contributions are ±(e_i−e_j)/2 before transformation. Split the six unordered edges into the three disjoint perfect matchings. In each matching the two root directions after transformation are orthogonal diagonals of one coordinate plane; adding their two independent signed half-contributions gives exactly one of the four unit coordinate directions in that plane. The three matchings occupy all three coordinate planes, one apiece.

Consequently the **literal score-fiber generating function** in x,y,z is
    (X+X⁻¹+Y+Y⁻¹)(Y+Y⁻¹+Z+Z⁻¹)(Z+Z⁻¹+X+X⁻¹).
Each term of the product corresponds uniquely to a labeled tournament; the coefficient at a point counts its exact score fiber. This is a fixed three-register map, not just an equality of cardinalities.

Expansion gives the following complete shell law:
| named scores | squared radius | coefficient | count |
|---|---:|---:|---:|
| permutations of (±2,±1,0) |5|1|24|
| (±1,±1,±1) |3|2|8|
| permutations of (±1,0,0) |1|4|6|

Thus 38 scores and 24+2·8+4·6=64 tournaments, exactly reproducing S179, with an explicit factorization from the three perfect matchings. Inverse scores yield its four sorted score sequences. The two radius-three converse classes split according to the parity of the three signs. The shell radius directly records the number of cyclic triangles: c₃=4−Σ_i binom(s_i,2) = (5−(x²+y²+z²))/2, taking values 0,1,2. In particular the three shell coefficients are 2^c₃ in this order-four model only.

## The actual 24-cell connection

Let Q=conv{±e_i±e_j:i<j} be the D4 root 24-cell in R⁴, and H the sum-zero hyperplane. The twelve roots e_i−e_j form A3. Orthogonal projection onto H leaves them unchanged; every e_i+e_j projects to (e_i+e_j−e_k−e_l)/2, the midpoint of two A3 roots, and similarly for −e_i−e_j. Hence both the orthogonal projection and the central section Q∩H are **exactly** the A3 root cuboctahedron. Proof of the section equality: the A3 roots lie in the section, while the section lies in the projection, already their convex hull.

In the Hadamard coordinates that cuboctahedron C has vertices permutations of (±1,±1,0); let O=conv{±e₁,±e₂,±e₃}. The centered score permutohedron is exactly
    Pi₃−(3/2)1 = C+O
in H coordinates. Indeed its 24 score vertices are permutations of (±2,±1,0). For any covector u, with absolute coordinates a≥b≥c, the support function of C+O is (a+b)+a=2a+b, precisely that of these 24 vertices. This is a literal Minkowski relation between the projected 24-cell and the score polytope, not a claim that the 24-cell itself is three-dimensional.

## Why the proposed two-sheet arc cover is not equivariant

Coordinate S4 acts on D4 roots in three orbits of sizes 12,6,6: the difference roots, the positive sum roots, and the negative sum roots. The ordered arcs of K4 form one orbit of size 12, stabilizer order two. Each sum root is fixed by independent swaps of its two support coordinates and its two complement coordinates, stabilizer order four. An equivariant map must send a point to a point whose stabilizer contains its own. Thus there is **no S4-equivariant map from the whole D4 root set to the ordered arc set**, let alone a two-sheeted cover. The difference-root orbit maps bijectively and equivariantly to arcs; the sum sheets project to unordered edges. The free 24-element orbit of transitive score vertices is likewise not an equivariant copy of the D4 vertices. Numerical equality does not identify the regular actions. This also corrects the source's 192 edge count: a D4 root has eight neighbors at inner product +1, giving 24·8/2=96; inner product −1 counts a different set of pairs.

## Exact replay

```js
function cross(a,b){return Array.from({length:4},(_,i)=>{let v=[0,0,0];v[i<2?a:b]=i%2?1:-1;return v})}
let m=new Map();
for(let a of cross(0,1))for(let b of cross(1,2))for(let c of cross(2,0)){
 let v=a.map((x,i)=>x+b[i]+c[i]),key=v.join();
 m.set(key,(m.get(key)||0)+1);
}
let hist={};for(let [v,c]of m){let r=v.split(",").map(Number).reduce((s,x)=>s+x*x,0);let k=[r,c].join();hist[k]=(hist[k]||0)+1}
if(m.size!==38||hist["5,1"]!==24||hist["3,2"]!==8||hist["1,4"]!==6)throw Error("shell");
let roots=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)for(let a of [-1,1])for(let b of [-1,1]){let v=[0,0,0,0];v[i]=a;v[j]=b;roots.push(v)}
let deg=roots.map(u=>roots.filter(v=>u.reduce((s,x,i)=>s+x*v[i],0)===1).length);
if(deg.some(x=>x!==8))throw Error("24-cell edges");
console.log(hist,deg.length*deg[0]/2);
```

The useful generalization target is a score-factorization through perfect-matching decompositions of larger complete graphs: order four is special because its three matching coordinate planes become literal orthogonal-axis crosses. This does not prove an unrestricted Chan–Pak or Moore-57 assertion.
