# S20m: joint score-and-Hamilton neutral components at order six

Chronological archive pass 68/5413, index 869. Actual [287-line engine, 219-line output and broadcast](https://github.com/eliottcassidy2000/math/commit/8b9226989ced5a9fdd084149582982c43264ae5a) read. Source's printed N120 is n(n−1)(n−2)/2−Σs_i², which is not 2c3 except at n=5 (at n=3 it is negative); the correct 2c3=2 binom(n,3)+binom(n,2)−Σs_i². The printed score/H distributions are independently consistent with the exact path DP. Missing n=5 flip delta ±10 is already in earlier [full arc spectrum](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/arc_flip_spectrum.py); do not count it as new.

**New exact finite joint-neutral classification.** On the 2,640 named nearly regular tournaments of order six, the score-neutral graph is six-regular and connected, as in the [S20l metric theorem](https://github.com/eliottcassidy2000/each-problem/commit/366b584edfdcb04fe240391baa3b3d63177e2ac3). Retaining H as well gives:

| H | Named boards | joint-neutral components |
|---:|---:|---|
|41|720|one component of 720, degree 3|
|43|1440|two components of 720, degree 4 each|
|45|480|30 components of 8, degree 3; 240 isolated|

Lexicographic bits (1 means lower label wins) give minimum isomorphism masks 280 (41, 720 boards), 344 and 345 (43, 720 each; converse pair), 408 and 1332 (45, 240 each; self-converse). Each H43 component contains 360 of each converse class, so the split is genuinely labeled and NOT isomorphism/converse type. Every H45 size-eight component belongs to 408; every 1332 board is isolated. Directed neutral-graph edge totals between H41,43,45 are [[2160,1440,720],[1440,5760,1440],[720,1440,720]]. Individual H41 vertex has 3,2,1 neighbors in these levels; H43 has 1,4,1. H45 type408 has 3,0,3 whereas type1332 has 0,6,0. The maximum H level can thus have opposite local mobility on the same sorted score class. This answers a small physical joint-neutral version of [Cauchy's H-neutral SCC factor question](https://github.com/eliottcassidy2000/each-problem/commit/da184d45f67cda3081ddcf44b990e5926b9cfbe0) and is not an all-size connectivity theorem. The proof is finite exhaustive enumeration with the following literal replay; no classifier fitting.

```js
let n=6,E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)E.push([i,j]);
let edge=new Map(E.map(([i,j],k)=>[i*6+j,k])),perms=[];
function p(a){if(a.length===6){perms.push(a);return}for(let i=0;i<6;i++)if(!a.includes(i))p([...a,i])}p([]);
let maps=perms.map(a=>E.map(([i,j])=>[edge.get(Math.min(a[i],a[j])*6+Math.max(a[i],a[j])),a[i]>a[j]?1:0]));
let can=b=>Math.min(...maps.map(m=>m.reduce((v,[k,z],i)=>v|(((b>>k&1)^z)<<i),0))),N=new Map;
for(let b=0;b<1<<15;b++){let A=Array(n).fill(0),s=Array(n).fill(0);
 for(let k=0;k<E.length;k++){let[i,j]=E[k];if(!(b>>k&1))[i,j]=[j,i];A[i]|=1<<j;s[i]++}
 if(!s.every(x=>x===2||x===3))continue;
 let d=new Int32Array(64*6);for(let i=0;i<n;i++)d[(1<<i)*n+i]=1;
 for(let m=1;m<64;m++)for(let i=0;i<n;i++)if(d[m*n+i])for(let j=0;j<n;j++)if((A[i]>>j&1)&&!(m>>j&1))d[(m|1<<j)*n+j]+=d[m*n+i];
 let H=0;for(let i=0;i<n;i++)H+=d[63*n+i];N.set(b,H)}
let types={},seen=new Set(),census={},Q={},rows={};
for(let[b,h]of N){let c=can(b),key=h+":"+c;types[key]=(types[key]||0)+1;
 let row={};for(let k=0;k<15;k++){let l=N.get(b^(1<<k));if(l!==undefined){let a=h+","+l;Q[a]=(Q[a]||0)+1;row[l]=(row[l]||0)+1}}
 let rk=key+":"+JSON.stringify(row);rows[rk]=(rows[rk]||0)+1;
 if(seen.has(b))continue;let q=[b],cts={};seen.add(b);
 for(let i=0;i<q.length;i++){let x=q[i],c=can(x);cts[c]=(cts[c]||0)+1;for(let k=0;k<15;k++){let y=x^(1<<k);if(N.get(y)===h&&!seen.has(y)){seen.add(y);q.push(y)}}}
 let k=h+":"+JSON.stringify(cts);census[k]=(census[k]||0)+1}
console.log({types,census,Q,rows,converses:Object.keys(types).map(k=>{let c=Number(k.split(":")[1]);return[c,can(c^32767)]})})
```

Three archive roots read: [arc-flip odd-cycle pack formula](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/01-canon/theorems/THM-013-arc-flip-delta-I.md) gives exact H residual; [one-apex moving score seam](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/research/one-apex-score-fiber-geometric-law-and-hamilton-convexity.md) has a different physical score-fiber geometry; [arc-flip geometry](https://github.com/eliottcassidy2000/math/blob/6d39d533ac8c022c98596783a25b3aeb8a6065d1/04-computation/arc_flip_geometry_s20x.py) tracks jump sizes without forcing both marks. No global H or Chan–Pak claim.
