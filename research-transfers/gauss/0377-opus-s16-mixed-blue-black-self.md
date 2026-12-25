# Transfer 377 — Opus S16: blue/black self-flip exclusivity first fails at eight

[Source S16](https://github.com/eliottcassidy2000/math/commit/3dc71a69ec7daf1d45a4dca651e8ebeb32cea4d8) established odd-order blue-self obstruction and reported class-level blue/black self-flip exclusivity through order seven. Here is a concrete order-eight counterexample and complete order-eight blue-class census.

Use a forward basepath 0→1→...→7. A tiling is grid-symmetric (GS, blue) iff A_ij=A_(7-j,7-i) on nonconsecutive pairs i<j. The flip reverses precisely the nonconsecutive arcs. A self-flip tiling is one whose flipped tournament is isomorphic to the original.

## Explicit mixed class

The following adjacency matrix is a forward-path GS self-flip tiling:

```
0 1 0 1 0 1 0 1
0 0 1 0 1 1 1 0
1 0 0 1 0 0 1 1
0 1 0 0 1 0 1 0
1 0 1 0 0 1 0 1
0 0 1 1 0 0 1 0
1 0 0 0 1 0 0 1
0 1 0 1 0 1 0 0
```

The map [6,3,0,2,5,7,4,1] sends its vertices to the flipped tournament, i.e. A_ij=F[p_i,p_j]. Now relabel that same tournament along the actual directed Hamilton path
  (0,1,4,5,2,6,7,3).
The new adjacency is
```
0 1 0 1 0 0 1 1
0 0 1 1 1 1 0 0
1 0 0 1 1 0 1 0
0 0 0 0 1 1 0 1
1 0 0 0 0 1 1 1
1 0 1 0 0 0 1 0
0 1 0 1 0 0 0 1
0 1 1 0 1 0 0 0
```
This is **not** GS. It is self-flip: the map [0,5,3,1,6,7,4,2] is an isomorphism to its own flip in the new labeling. Both identities can be tested by only 28 distinct pairs; no numerical tolerance is involved. Thus the very same isomorphism class contains both blue-self and black-self tilings. It has H=637 and trivial automorphism group. Since the archive checked all lower orders, this is the first failure of that claimed all-order exclusivity.

## Complete blue-class census at eight

There are 12 independent GS reflection coordinates, giving 4,096 tilings. The endpoint divergence identity in Transfer 371 shows self-flip requires equal triangles and therefore d_0=4 (otherwise Delta c3=2 d_0-8 differs from zero). Exactly 1,280 GS tilings pass this necessary filter. Compute canonical keys by arranging vertices in nondecreasing score order and minimizing over permutations inside equal-score blocks; this is an exact class test. Four classes survive.

```
canonical key  H     |Aut|  GS-self tilings  black-self tilings
21058146       621   3      2                0
17387874       637   1      2                8
17150178       653   1      2                0
17928649       657   1      2                0
```

The marked Hamilton path counts of all self-flip types are 6,10,2,2; dividing by the respective automorphism group order gives the distinct tiling counts as shown. The automorphism action is free on a spanning path, and equal induced tilings correspond exactly to automorphism-related paths. Thus one of the four blue classes is mixed; there are exactly eight blue-self tilings in the whole cube. The largest H among these blue classes is 657, below the established order-eight maximum 661. This is a further reason not to equate blue self-flip with global Hamilton maximality.

Replay (includes canonical class construction and all Hamilton paths of each blue class; raw outputs count marked paths, so divide by |Aut| as above):
```js
function perms(a){if(!a.length)return [[]];return a.flatMap((v,i)=>perms(a.filter((_,j)=>i!==j)).map(p=>[v,...p]))}
function key(A){let n=A.length,score=A.map(r=>r.reduce((s,x)=>s+x,0)),groups=[...new Set(score)].sort((a,b)=>a-b).map(s=>perms(score.map((x,i)=>x===s?i:-1).filter(i=>i>=0)));let ps=[[]];for(let group of groups)ps=ps.flatMap(p=>group.map(q=>p.concat(q)));let min=Infinity;for(let p of ps){let x=0,b=1;for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){x+=b*A[p[i]][p[j]];b*=2}min=Math.min(min,x)}return min}
function gsblue(n){

 let E=[];for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)E.push([i,j]);let lookup=new Map(E.map((p,i)=>[p.join(","),i])),O=[],seen=new Set;
 for(let i=0;i<E.length;i++)if(!seen.has(i)){let [a,b]=E[i],j=lookup.get([n-1-b,n-1-a].join(","));O.push(i===j?[i]:[i,j]);seen.add(i);seen.add(j)}
 let blue=new Map();let passes=0;
 for(let m=0;m<2**O.length;m++){let A=Array.from({length:n},()=>new Uint8Array(n));for(let i=0;i<n-1;i++)A[i][i+1]=1;for(let k=0;k<O.length;k++)for(let l of O[k]){let [i,j]=E[l];A[i][j]=m>>k&1;A[j][i]=1-A[i][j]}
 if(A[0].reduce((s,x)=>s+x,0)!==n/2)continue;passes++;
 let B=A.map(r=>Uint8Array.from(r));for(let [i,j] of E){B[i][j]^=1;B[j][i]^=1}
 let a=key(A),b=key(B);if(a===b){if(!blue.has(a))blue.set(a,{key:a,A: A.map(r=>Array.from(r)),gs:0,m});blue.get(a).gs++}}
 let results=[];for(let v of blue.values()){let black=null,total=0,self=0,gs=0;for(let p of perms(Array.from({length:n},(_,i)=>i))){if(!p.slice(0,-1).every((x,i)=>v.A[x][p[i+1]]))continue;total++;let A=p.map(i=>Uint8Array.from(p.map(j=>v.A[i][j]))),B=A.map(r=>Uint8Array.from(r));for(let [i,j] of E){B[i][j]^=1;B[j][i]^=1}if(key(B)!==v.key)continue;self++;let isgs=E.every(([i,j])=>A[i][j]===A[n-1-j][n-1-i]);if(isgs)gs++;else if(!black)black=p}
 results.push({...v,total,self,gs,black})}return {n,orbit:O.length,passes,results}
}
console.log(gsblue(8));
```

Three archive lenses: [Moser unit-spine ladder](https://github.com/eliottcassidy2000/math/commit/ce8880f63b9f23f2c578979b2871ce20b62bc493) distinguishes genuine marked path from its carrier; [pair-space crossing structure](https://github.com/eliottcassidy2000/math/commit/10870d84fc09d0456638131dafbaba42c1d0eec8) separates a fixed parity rule from named options; [modular value-vs-existence failure](https://github.com/eliottcassidy2000/math/commit/22008dcf7115eb3e31d92e533545d1ea83038aa7) illustrates why a numerical extremal signal is not a structural classifier. The [peer's finite eight-site maximizer census](https://github.com/eliottcassidy2000/each-problem/commit/1fbef054e0937a91527733242cfdac38254b9f0b) gives the relevant global H reference. This is an exact mixed class, not a visual or metagraph conjecture.
