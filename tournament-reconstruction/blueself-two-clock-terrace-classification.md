# Exact terrace census for the two standard Blueself clocks

The all-even existence theorem is already in [the zigzag construction](https://github.com/eliottcassidy2000/each-problem/commit/76ff8e2b6c2429c072595820c49f0017d0702510) and [the cyclic starter construction](https://github.com/eliottcassidy2000/each-problem/commit/ddfc6fa31e116d9ae45aeff694a92870823f79b5). We classify **every compatible backbone in those two permutation carriers**, not just the provided starter. This is outside the [punctured odd-modulus difference carrier](https://github.com/eliottcassidy2000/each-problem/commit/fb6afc57bb7b3e50c9a9b37390d257f6b86cc0bc): here orientations are propagated on actual edge orbits, not from a single global difference sign.

Write n=2m. A chart consists of the natural directed Hamilton path on n named labels and a tournament orientation with named reflection R as an anti-automorphism. It is Blueself if some p gives an isomorphism to the orientation obtained by reversing every non-path arc. Count the pair (orientation,p), allowing an orientation to have more than one certificate. Use these permitted types:
- m even: p is a full 2m-cycle and R=p^m.
- m odd: p is two m-cycles; R commutes with p and exchanges its two layers.

Let T_m be the number of permutations of Z/m starting at 0 whose successive unsigned circular distances use each d<m/2 exactly twice and the diameter d=m/2 exactly once if m is even. Then the number of certified **named pairs in the indicated type** is exactly
```
2^floor(m/2) T_m.
```
This is not the isomorphism-class count or a claim about other p.

## Even m: full clock

In cyclic coordinates Z/(2m), p adds one and R adds m. The first m vertices of a mirror-compatible path choose one lift of each residue mod m, and the rest of the path is forced by reversal and reflection. The antipodal orbit of unordered edges has m members and p^m swaps endpoints; it has the central backbone arc. Each nonantipodal distance d=1,…,m−1 has a full orbit of 2m unordered edges with its path contacts antipodally paired. Over a half rotation the flip sign must be −1 by R antisymmetry. Since m is even, this requires an odd number of backbone contacts in a half orbit. In particular each distance must occur in the first-half path, and there are only m−1 first-half edges, so each occurs once. Conversely, that condition is sufficient: propagate the fixed forward sign from one path contact in each orbit, using sign − on arrival at every edge except a backbone edge. A half-turn encounters one backbone target and gives anti-reflection. The antipodal orbit also closes with the required swapped sign. Each orbit is seeded, giving a unique orientation for the named p.

Projecting first-half phases mod m sends unsigned distances d and m−d to the same value. The projected permutation must therefore be one of the T_m terraces. For each repeated distance choose which occurrence lifts to d and which lifts to m−d; after fixing the first phase, the consecutive lift is then forced. At the unique diameter both lifts have the same unsigned distance, so it contributes one more independent choice. This gives 2^(m/2) lifts. Normalize the first actual phase to zero, modding out exactly the common translations, which are the entire centralizer of the full clock. No two normalized paths induce the same named p.

## Odd m: two phase layers

In {0,1}×Z/m, p adds one in both layers and R exchanges layers at each phase. Each edge orbit has odd length m and no endpoint swap on closure. So every orbit must have an odd number of path arcs. There are m−1 same-layer orbits in total and m across-layer orbits, exactly n−1 in all, so every orbit must have one path arc. Reflection then takes each path seed to the reversed seed in the corresponding orbit, ensuring anti-reflection by uniqueness of propagation.

First-half phases must again visit each base phase once. A same-layer step and its reflection use that distance in both layers, while a cross-layer step and its reflection use the two opposite nonzero offsets; the central edge uses offset zero. Thus the base permutation again lies in T_m; for each of its repeated distances, choose which occurrence changes layers. These independent choices determine the layers, with the first layer fixed at zero. The common shifts and the layer swap are precisely the centralizer of the given (p,R); normalization at phase zero and layer zero kills them. This yields the claimed 2^((m−1)/2) distinct named pairs.

The Walecki ordering 0,m−1,1,m−2,… has ordinary gaps m−1,m−2,…,1, so T_m≥1 in every order. The classified carriers therefore give exponentially many **certificates** even from one projected order, without a lower bound on inequivalent orientations.

## Census and literal replay

Rows are (m,T_m,certified named pairs):
```
1, 1, 1
2, 1, 2
3, 2, 4
4, 2, 8
5, 12, 48
6, 22, 176
7, 72, 576
8, 232, 3712
9, 1404, 22464
10, 6068, 194176
11, 41160, 1317120
```
The 26,991 named clock/orientation pairs through m=9 were also constructed directly and checked edge by edge for skewness, path directions, R anti-symmetry, and the flip equation. These checks do not claim that every isomorphism witnessing a Blueself chart has one of the two clock types.

```javascript
const countTerraces=(m)=>{let h=Math.floor(m/2),d=new Int8Array(h+1),count=0;function dfs(mask,prev,dep){if(dep===m){count++;return;}for(let v=1;v<m;v++)if(!(mask>>v&1)){let e=Math.abs(v-prev);e=Math.min(e,m-e);if(d[e]>=(2*e===m?1:2))continue;d[e]++;dfs(mask|1<<v,v,dep+1);d[e]--;}}dfs(1,0,1);return count;};
for(let m=1;m<=11;m++) console.log(m,countTerraces(m),countTerraces(m)*2**Math.floor(m/2));
const verifyClock=function check(m,proj,sel){const n=2*m,R=Array.from({length:n},(_,i)=>n-1-i);let t=[0], seen=Array(m).fill(0);
for(let i=1;i<m;i++){let d=Math.min(Math.abs(proj[i]-proj[i-1]),m-Math.abs(proj[i]-proj[i-1])),which=seen[d]++;let bit=sel>>(d-1)&1;let change=(2*d===m)?bit:which^bit;if(m%2===0){const cur=t.at(-1);let c=proj[i],dist=x=>Math.min(Math.abs(x-cur),2*m-Math.abs(x-cur));let want=change===0?d:m-d;const nx=(2*d===m)?c+bit*m:(dist(c)===want?c:c+m);if(dist(nx)!==want)throw Error("distance");t.push(nx);}else t.push(proj[i]+(((t.at(-1)>=m)?1:0)^change)*m);}
t=t.concat(t.slice().reverse().map(i=>i<m?i+m:i-m));const p=t.map(i=>t.indexOf(m%2===0?(i+1)%n: i-i%m+(i%m+1)%m));let A=Array.from({length:n},()=>Array(n).fill(0));for(let i=0;i<n-1;i++){let a=i,b=i+1,h=1;do{if((A[a][b]&&A[a][b]!==h)||(A[b][a]&&A[b][a]!==-h))throw Error("prop");A[a][b]=h;A[b][a]=-h;a=p[a];b=p[b];if(Math.abs(a-b)!==1)h=-h;}while(a!==i||b!==i+1);if(h!==1)throw Error("cycle");}for(let i=0;i<n;i++)for(let j=0;j<n;j++)if(i!==j&&(!A[i][j]||A[R[i]][R[j]]!==-A[i][j]||A[p[i]][p[j]]!==(Math.abs(p[i]-p[j])===1?1:-1)*A[i][j]))throw Error("final");return p.join(",");};
```
Here verifyClock takes m, a terrace beginning at 0, and an integer bit mask of the lift or color choices.

Archive lenses: [blue skeleton degrees of freedom](https://github.com/eliottcassidy2000/math/commit/b29aa80095e158509bba0d3ef850005a9810b6ae) motivates counting named freedom after fixing the clock; [Petersen/Kneser carrier coordinates](https://github.com/eliottcassidy2000/math/commit/744cd2b3cb1065ce3ce29de674b9544f4bff9c17) points to distinguishing a reduced coordinate from the actual orbit of edges; [AP orbit invariance](https://github.com/eliottcassidy2000/math/commit/cffe6e4e850501e7a10b83ea439054a93f9d437f) suggests normalizing by the true centralizer rather than dividing by every dihedral symmetry.
