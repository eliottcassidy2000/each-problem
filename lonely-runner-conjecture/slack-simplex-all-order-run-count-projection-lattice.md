# All-order run-count bound for the seven-slack simplex

This closes the residual counting inequality D>=3P from [Kind-Pasteur S128c83 / THM-1211](https://github.com/eliottcassidy2000/math/commit/c55e21ea67ebf3ec2bd9d5786b497078ce0a577a). We give a lattice-point proof for every D>=64 and a finite exact integer census for the smaller directions. This proves the **specified six-simplex sojourn ceiling 2/21**, with equality only on the (1,2,3) primitive ray. It is not an unrestricted Lonely Runner theorem.

## Set and runs

Let 0<a<b<D be integers with gcd(a,b,D)=1. Along g(t)=({at},{bt},{Dt}), 0<=t<1, the bad set B consists of all sorted coordinates with g1<=2/7,g2−g1<=2/7,g3−g2<=2/7,g3>=5/7. In each of six ordering regions this is the tetrahedron with successive vertices
```
(1,3,5)/7, (2,3,5)/7, (2,4,5)/7, (2,4,6)/7
```
with that permutation of coordinates. It lies inside its corresponding disjoint box of side1/7. A run is a connected positive-length interval of t in B; isolated vertices do not count. Reflection t→1−t permutes the six tetrahedra, and t=0 and t=1/2 are absent (their coordinates are 0 or 1/2). Hence runs occur in distinct mirror pairs for every direction, not only in the archived finite census.

## Projection lattice

Project parallel to the direction onto the plane of the fastest coordinate: (x,y,z)→(x−(a/D)z,y−(b/D)z). The six projected convex polygons P_sigma are in R². Periodically lifting the needle gives the planar lattice
```
Lambda = Z² + Z(a/D,b/D),   det Lambda=1/D.
```
Indeed the D periods of the fastest coordinate correspond to k=0,...,D−1 and a unique coset k(a/D,b/D) mod Z² by primitivity. Each lattice point in P_sigma describes one line meeting the tetrahedron, at most one positive-length interval by convexity. The fastest coordinate stays in its assigned band inside (0,1), so the line-to-period correspondence is exact for positive intervals. Possible projection tangencies only overcount. Therefore the total run count is bounded by the sum of the six planar lattice point counts.

Write alpha=a/D,beta=b/D. The successive projected edges of each tetrahedron are a permutation of U=(1,0),V=(0,1),W=(-alpha,-beta), all divided by7. Their partial-sum vertices form a chain before projection; every difference of two tetrahedron vertices has coordinate increments either 0 or 1/7 of one sign. After projection each planar coordinate range is at most1/7. Thus each polygon has diameter at most sqrt(2)/7.

The *sum of projected areas* is exactly (3+beta−alpha)/49<4/49. To see this, work before division by7. The orders UVW,VUW,UWV have areas respectively 1/2, (1+beta−alpha)/2,1/2: the fourth vertex of UVW lies inside the first triangle since alpha<beta, VUW adds a triangle of area (beta−alpha)/2, and UWV is the quadrilateral of area1/2 by one shoelace sum. The three reversed orders are translated reflections. This sharpens using six full bounding boxes.

## Lattice count bound

Let lambda be the length of a shortest nonzero vector of Lambda. It is primitive in the lattice and can be extended to a basis. Reduce the second vector along the first to projection length <=lambda/2. The perpendicular line spacing is h=1/(D lambda); since the reduced second vector has length >=lambda, h>=sqrt(3)lambda/2. Hence lambda<=sqrt(2/(sqrt(3)D))<11/(10 sqrt(D)).

For a convex polygon P, slice it by lines parallel to the shortest vector, spaced h apart. If f(y) is the length of a slice, the concavity of f implies that the sampled nonempty slice lengths form a unimodal sequence. The integral between successive samples is at least h times the smaller of the two lengths. Summing gives sum f(y_k)<=area(P)/h+max f. Each line has <=f(y_k)/lambda+1 lattice points, and the number of lines is <=width(P)/h+1. Consequently, using the common diameter and summed area,
```
#runs <= 4D/49 + (6sqrt(2)/7)(1/lambda+D lambda) + 6.
```

If lambda>=3/D, the convex function 1/lambda+D lambda takes its maximum on [3/D,11/(10sqrt(D))] at an endpoint. It is bounded by max(D/3+3,(21/10)sqrt(D)). Since sqrt(2)<10/7, for D>=64 the first case is <=24D/49+474/49<2D/3 (check at64, then the linear gap increases); the second is <=4D/49+(126/49)sqrt(D)+6<2D/3 (use sqrt(D)<=D/8 and D>=64). This disposes of every long shortest-vector direction.

If lambda<3/D, write D u=(r,s) in Z² for a shortest vector u. Each projected polygon has perpendicular width <1/3<h, so meets at most one of the lattice lines parallel to u. If max(|r|,|s|)>=2, its point count is at most D/14+1 by the coordinate range 1/7. Thus the sum is <=3D/7+6<2D/3 for D>=64.

The remaining short vectors have max(|r|,|s|)=1. At least one coordinate is +/-1, so if (r,s)=(ka,kb) modD then gcd(k,D)=1. A zero coordinate would force a or b to be zero modD, impossible. Same signs force a=b. Opposite signs force a+b=D. This is exactly the additive family; the following exact formula finishes it.

## Additive family: exact floor law

For D=a+b and gcd(a,b)=1, write the first two labeled coordinates x={at},y={bt}, so the fastest coordinate is {x+y}. Inside B the fastest coordinate can only be the smallest (reflected case) or largest. It cannot be the middle: g1+g3−g2 lies in [3/7,4/7]. When fastest is largest, z=x+y and the two slow coordinates belong to a triangle or its swap. In the low-x mid-y orientation the triangle vertices are
```
(2/7,4/7), (2/7,3/7), (3/14,1/2).
```
Indeed the first and third gap slacks are equal, leaving a triangular region. The primitive needle in (x,y) has invariant b x−a y in Z; each integer strictly between the extrema of the invariant corresponds to one positive run. For a<b the extrema occur at unique vertices, so no positive edge-run is omitted by strictness. The swapped triangle similarly contributes one open-interval count. Reflection doubles the result.

With C(l,h;m)=ceil(h/m)−floor(l/m)−1,
```
P(a,b) = C(3b−7a,4b−6a;14) + C(3b−2a,4b−2a;7).
```
The widths are D/14 and b/7, so P<=3D/14+2, implying 2P<2D/3 for D>=64. This also gives a sharp asymptotic maximum 3D/14, approached by a=1,b=D−1.

More precisely, for fixed D, replacing a by a+14 and b by b−14 subtracts 2 from the floor expression; for fixed a, increasing D by14 adds 3. Hence a 14×14 residue table suffices for all D. No maximum can use a>14, since the largest gain over a=1 in the base table is only1. The gain lists in each residue of D mod14:
```json
[{"r":0,"gain":[]},{"r":1,"gain":[]},{"r":2,"gain":[]},{"r":3,"gain":[]},{"r":4,"gain":[7]},{"r":5,"gain":[2,3,6]},{"r":6,"gain":[]},{"r":7,"gain":[]},{"r":8,"gain":[4]},{"r":9,"gain":[2,3,7]},{"r":10,"gain":[]},{"r":11,"gain":[]},{"r":12,"gain":[]},{"r":13,"gain":[]}]
```
Restrict to a<D/2 and gcd(a,D)=1. Thus the maximum equals P(1,D−1)+1 exactly when D=4 mod14 and D>=18, D=5 mod14, or D=9 mod14; the r8 gain requires a=4, never coprime to even D. Otherwise maximum is P(1,D−1). For D=14k+r, k>=1, maximum P is 3k for r=0,1,2; 3k+1 for r=3,4,5,6,8; 3k+2 for r=7,9,10,11,12,13. In particular minimum D realizing P=3k,3k+1,3k+2 is respectively 14k,14k+3,14k+7 (positive P; first P=1,2 at D=3,7). This supplies the archived minimal witness ladder with explicit necessary lower thresholds *within the additive family*, not an all-direction extremal classification.

## Remaining finite directions: exact census through 63

The following integer-grid replay covers every positive distinct primitive direction 0<a<b<D<=63. The grid includes all coordinate wrap points and all affine inequalities of every permutation, since L is 7 times the lcm of the three speeds and their three positive differences. No floating approximation of an open interval is used.
```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
function physical(a,b,D){
 let d=[a,b,D],L=7*[...d,b-a,D-a,D-b].reduce(lcm,1);
 if(!Number.isSafeInteger(D*2*L))throw Error("grid");
 let events=new Set([0,L]);for(let x of d)for(let i=1;i<x;i++)events.add(L/x*i);
 let e=[...events].sort((x,y)=>x-y),ints=[];
 for(let j=1;j<e.length;j++){let lo=e[j-1],hi=e[j],t2=lo+hi;
  let k=d.map(x=>{let num=x*t2,den=2*L,q=Math.floor(num/den);if(q*den>num)q--;if((q+1)*den<=num)q++;return q});
  for(let [i,m,n] of [[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]]){
   let l=lo,h=hi;
   for(let [s,c] of [[d[i],2*L/7+k[i]*L],[d[m]-d[i],2*L/7+(k[m]-k[i])*L],[d[n]-d[m],2*L/7+(k[n]-k[m])*L],[-d[n],-5*L/7-k[n]*L]]){
    if(!Number.isInteger(c/s))throw Error("grid division");
    let z=c/s;if(s>0)h=Math.min(h,z);else l=Math.max(l,z);if(h<=l)break;
   }
   if(h>l)ints.push([l,h]);
  }
 }
 ints.sort((a,b)=>a[0]-b[0]);let r=[];
 for(let x of ints){if(r.length&&x[0]<=r.at(-1)[1])r.at(-1)[1]=Math.max(r.at(-1)[1],x[1]);else r.push(x)}
 return r.length
}
let checked=0,nonempty=0,ties=[];
for(let D=3;D<=63;D++)for(let a=1;a<D;a++)for(let b=a+1;b<D;b++){
 if(gcd(gcd(a,b),D)>1)continue;
 let runs=physical(a,b,D);checked++;if(runs)nonempty++;
 if(runs%2||3*runs>2*D)throw Error([a,b,D,runs]);
 if(3*runs===2*D)ties.push([a,b,D,runs]);
}console.log({checked,nonempty,ties});
```
Results: 33715 primitive triples, 25990 nonempty, zero parity or bound failures, unique equality (1,2,3). The additive formula was independently compared to literal run counts for 982 primitive additive directions through D80; 1,368,093 additive floor-law checks through D3000 confirmed the maximal gap and minimal ladder.

## Sojourn conclusion and scope

Each run lies in one permuted side-1/7 bounding box and the fastest coordinate moves at rate D without wrapping. Thus its length <=1/(7D). Multiplying by the all-order run bound 2D/3 yields total sojourn <=2/21. Equality in the primitive run count occurs only (1,2,3); at that ray the interval [5/21,2/7] and its mirror each have length1/21. A nonprimitive common multiple repeats the path, so the same sojourn and equality statement holds up to scaling and permutation. Equal or zero speeds cannot meet B because its sorted coordinate gaps are at least1/7.

This closes the exact restricted six-simplex lemma and the archived D>=3P residual. It does not prove an additional transfer into a general lonely-runner configuration or all conjectural adjacent rungs. Three connections: [previous four-phase simplex](https://github.com/eliottcassidy2000/each-problem/commit/b0614074b7165ecf524105d8f6683474ccbeda8b) measured the related phase mass; [named residue clock](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac) keeps distinct local residue returns; [finite positive-width polytope](https://github.com/eliottcassidy2000/each-problem/commit/31eb6d79f9672956b0d67e6c9cd8c924c360519d) similarly bounds real intersections rather than only point masks. Here the literal projected lattice and additive short vector replace a heuristic scalar counting bound.
