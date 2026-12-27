# Hexagonal cells: the seven-color return and exact transition ownership

For regular monochromatic hexagonal cells of circumradius r, minimizing over the coloring and the consistent ownership of shared boundary points, the exact chromatic numbers are

| radius | colors |
|---|---:|
| 1/4 ≤ r ≤ 1/√13 | 7 |
| 1/√13 < r < 1/√12 | 12 |
| 1/√12 ≤ r < 1/√7 | 9 |
| 1/√7 ≤ r ≤ 1/2 | 7 |

This extends the [open-interval shell calculation](https://github.com/eliottcassidy2000/math/blob/842541087bb45927b3ed037e530f3a7e0e964a0a/research/hexagonal-cell-coloring-seven-to-nine-exact-transition.md) and [Gauss's starting interval](https://github.com/eliottcassidy2000/each-problem/commit/dd0421ce2798e7eff5ebc073993671727899b943). These are monochromatic-cell colorings, not claims about arbitrary point colorings. No minimality of the finite 23-cell certificate is asserted.

## Lower-radius shell and seven colors

Write Q(a,b)=a²+ab+b² with center generators u=(√3,0), v=(√3/2,3/2) before scaling by r. Opposite cell displacements fill w+2H, H the unit closed hexagon. On the low-radius open interval the interior conflict shells are exactly {3,4,7,9}: shell 1 has maximum squared distance 13 and drops out. The already computed minima at shells 7 and 9 are squared distances 7 and 12; their center distances already exceed 4, as do the maximums at shells 3 and 4 (using the inball of 2H). Shell 12 is in the orbit of w=2u+2v=3(√3,1). Its minimum is at the vertex (√3,1) of 2H, in the radial direction, with norm of the remaining vector equal to 4. All shells Q≥13 have minimum distance at least √39−2>4. The smaller shell minima at Q=3,4 are <√13, by the inball.

Map each lattice cell to the residue a+5b mod 21. Color by the seven classes {3j,3j+1,3j+5} mod 21, j=0,...,6. These partition by residues modulo 3. Internal nonzero differences are ±1,±4,±5; none is hit by a vector with Q in {3,4,7,9}. Thus seven suffice.

The 23 cells in the replay below do not admit six colors for that shell graph. Each graph edge witnesses an interior unit pair on the *entire closed* interval [1/4,1/√13]. Hence the finite noncoloring applies regardless of boundary ownership. The old cliques give the lower bounds for the upper intervals, including the indicated owned transition radii.

## A single ownership rule for all endpoints

At a point on a common boundary, give it to the lexicographically least incident center. For a given cell, reflecting through its center swaps its incident-center inequalities. Therefore it cannot own both of any opposite vertices. More generally it cannot own any point on one of each pair of opposite faces when that face's across-edge neighbor has lower lexicographic order (the same neighbor also occurs at the endpoints). This convention is consistent and translation invariant.

At r=1/√13 the Q=1 contacts attaining the maximum of w+2H use opposite local vertices, so cannot both be owned. Indeed a maximum of the strictly convex squared norm on the displacement polygon must be a vertex; a vertex of the difference body 2H uses opposite unique support vertices of H. At r=1/4 the Q=12 minimum is also a vertex of the difference body, so the same rule excludes it. At r=1/√12 the Q=9 minimum comes from the supporting side, not a unique vertex; both chosen points must lie on the corresponding opposite faces, and the disadvantaged face is entirely excluded. At r=1/√7 the Q=7 minimum is the vertex from the old shell calculation. At r=1/2 opposite vertices are the only diameter pairs of a single cell, so they too are excluded. All unrelated shell distances or internal witnesses stay strict at the relevant endpoint. These checks justify each inclusive or exclusive bracket in the table.

## Exact finite replay

```js
function test(V,k,limit){let n=V.length,Q=(x,y)=>x*x+x*y+y*y,S=[3,4,7,9],G=V.map(([x,y],i)=>V.map(([u,v],j)=>S.includes(Q(x-u,y-v))?j:-1).filter(j=>j>=0)),col=Array(n).fill(-1),A=Array(n).fill(0),cnt=Array.from({length:n},()=>new Int8Array(k)),uc=G.map(x=>x.length),total=0, ans;
const pc=Array.from({length:1<<k},(_,i)=>i.toString(2).replace(/0/g,'').length);
function rec(t,d){if(++total>limit)return null;if(t===n){ans=col.slice();return true}let p=-1,m=-1,q=-1;for(let i=0;i<n;i++)if(col[i]<0){let z=pc[A[i]];if(z===k)return false;if(z>m||(z===m&&uc[i]>q)){p=i;m=z;q=uc[i];}}
for(let c=0;c<=d&&c<k;c++)if(!(A[p]>>c&1)){col[p]=c;for(let j of G[p]){if(!cnt[j][c]++)A[j]|=1<<c;uc[j]--;}let r=rec(t+1,Math.max(d,c+1));if(r!==false)return r;for(let j of G[p]){if(!--cnt[j][c])A[j]^=1<<c;uc[j]++;}col[p]=-1;}return false;}
let r=rec(0,0);return{n,k,r,total,ans}}
const V=[[-4,0],[-4,2],[-3,-1],[-3,0],[-3,1],[-2,-2],[-2,-1],[-2,0],[-2,1],[-2,2],[-1,-3],[-1,-2],[-1,-1],[-1,0],[-1,1],[0,-3],[0,-2],[0,-1],[0,0],[1,-4],[1,-2],[1,-1],[2,-3]];
const r=test(V,6,1e6);
if(r.r!==false||r.total!==267)throw Error(JSON.stringify(r));
const classes=Array.from({length:7},(_,j)=>[3*j,3*j+1,(3*j+5)%21]);
const valid=new Set(classes.flat());
if(valid.size!==21)throw Error("not a partition");
const col=[];classes.forEach((a,i)=>a.forEach(j=>col[j]=i));
for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++) {
 if(![3,4,7,9].includes(x*x+x*y+y*y))continue;
 for(let j=0;j<21;j++)if(col[j]===col[((j+x+5*y)%21+21)%21])throw Error("color conflict");
}
console.log(r,classes);
```

The recursion chooses an uncolored vertex by saturation, computes its forbidden labels from actual colored neighbors, and tries all already introduced colors and one canonical new color. A branch with no allowed label fails; all branches are checked modulo color relabeling. The recorded 267 nodes are below the explicit cutoff.

## Three archive connections

* [Half-open Mersenne interval partition](https://github.com/eliottcassidy2000/math/commit/943903ca8541cafc2fcfad46ebd7623aa7b8702f) emphasizes that boundary membership has to be specified, not inferred from open intervals. Here one lexicographic choice works on all four transition contacts.
* [Antipodal hexagonal receiver switches](https://github.com/eliottcassidy2000/math/commit/93066285dc6cd249acb88f278a1cf9b76e90e41a) repeats the distinction between a contact seen in the carrier and a contact still legal after port assignments.
* [Exact exclusion tiers in the elliptic-integral relation census](https://github.com/eliottcassidy2000/math/commit/e68fffc8fe24ea76e20104f3d3594ce6f192bf14) is a contrast between a fully completed finite tier and an extrapolated global claim. The finite six-color obstruction here transfers to the plane only because its entire graph is literally embedded as interior cell conflicts.
