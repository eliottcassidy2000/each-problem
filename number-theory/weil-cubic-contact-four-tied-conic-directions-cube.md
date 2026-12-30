# Four tied conic directions exist in characteristic zero: exact cube witness

2026-12-30; supplemental cubic interface 41. This answers the proposed affine-cap exclusion in the [three-direction conic tariff proof](https://github.com/eliottcassidy2000/each-problem/commit/cf2d7c4da8e769393f2e5c357946573f59f57b52) and [the scalar normal rank test](https://github.com/eliottcassidy2000/each-problem/commit/461ec6f9dc9f7c1903210fc4ec87a401d30ffbb3).

**The bound four tied directions is sharp over characteristic zero.** It is not possible to exclude three independent ties by conic geometry alone. The witness uses the eight stereographic cube vertices with a nonstandard binary labeling. It does not assert that the resulting contact is an actual smooth 15-node cubic-fourfold contact, nor that six rank-five determinant charts are physically realized.

## Explicit exact construction

Let K=Q(i,sqrt(3)). In the standard cube indexing j in 0..7, let x,y,z be +1 if the corresponding bit is zero, -1 otherwise. Set the conic parameter [u:v]=[x+i*y : sqrt(3)-z]. These eight distinct points on P1 map to the nonsingular conic [u²:uv:v²]. Distinctness follows also directly: for each z the four u are distinct and all nonzero, while the squared complex magnitudes of the two circles are different. Label the eight binary addresses in order by cube indices

    [0,1,2,5,3,7,4,6].

For an unordered pair of parameters [u:v], [w:z], its chord covector is (uw,-(uz+vw),vz). The conic metric, up to a harmless nonzero scalar, is the pairing 2(a0 b2+a2 b0)-a1 b1 (the dual of the conic XZ-Y²=0). For direction g, order its four chords by increasing smaller binary address, and write U,V,W for the three paired dot products.

Put A=-256-320*i*sqrt(3), B=128-128*i*sqrt(3), C=-384-384*i*sqrt(3). Direct evaluation gives

|g|U|V|W|
|--:|--:|--:|--:|
|1|A|A|A|
|2|A|A|A|
|3|B|C|B|
|4|B|B|C|
|5|A|A|A|
|6|A|A|A|
|7|B|B|C|

Thus precisely {1,2,5,6} tie. These are the four points of an affine Fano cap, the complement of the subspace {0,3,4,7}. The three non-ties are one line. The four tied primal directions correspond to four dual lines whose union has six points, so the six associated chart tariffs are equal, and the seventh can differ. This gives the *exact* local pattern that a one-rank-six chart would require (after selecting the common trace as the zero level). It does not supply that trace or any physical extension chart.

## Full named cube census

The following exact JavaScript uses the integral basis (1,sqrt(3),i,i*sqrt(3)); every operation is integer, the largest magnitudes in this small calculation are far below 2^53. Among the 105 unordered perfect matchings of the eight cube points, exactly nine tie. Among the 5040 labelings fixing the index at address zero, the tie-count histogram is 3024,1680,0,0,336,0,0,0. In particular the cap is not an isolated labeling artifact.

```javascript
const add=(a,b)=>a.map((x,i)=>x+b[i]),scale=(a,n)=>a.map(x=>x*n),mul=(a,b)=>{let c=[0,0,0,0];for(let j=0;j<4;j++)for(let k=0;k<4;k++){let factor=((j&k&1)?3:1)*((j&k&2)?-1:1);c[j^k]+=factor*a[j]*b[k]}return c},eq=(a,b)=>a.every((x,i)=>x===b[i]);
const point=i=>[[i&1?-1:1,0,i&2?-1:1,0],[i&4?1:-1,1,0,0]],line=(i,j)=>{let [u,v]=point(i),[w,z]=point(j);return [mul(u,w),scale(add(mul(u,z),mul(v,w)),-1),mul(v,z)]},dot=(a,b)=>add(scale(add(mul(a[0],b[2]),mul(a[2],b[0])),2),scale(mul(a[1],b[1]),-1));
const products=l=>{let [a,b,c,d]=l.map(([i,j])=>line(i,j));return [mul(dot(a,b),dot(c,d)),mul(dot(a,c),dot(b,d)),mul(dot(a,d),dot(b,c))]},tie=l=>{let [a,b,c]=products(l);return eq(a,b)&&eq(a,c)};
const key=l=>l.map(([i,j])=>Math.min(i,j)+":"+Math.max(i,j)).sort().join("|");let matches=[];function rec(rem,l){if(!rem.length){if(tie(l))matches.push(l);return}let [i,...r]=rem;for(let j of r)rec(r.filter(k=>k!==j),[...l,[i,j]])}rec([0,1,2,3,4,5,6,7],[]);
const labels=[0,1,2,5,3,7,4,6], bank=(a,g)=>{let l=[];for(let i=0;i<8;i++)if(i<(i^g))l.push([a[i],a[i^g]]);return l};const tbl=Array.from({length:7},(_,i)=>[i+1,products(bank(labels,i+1))]);let hist=Array(8).fill(0);const set=new Set(matches.map(key));function perm(a,rem){if(!rem.length){let n=0;for(let g=1;g<8;g++)if(set.has(key(bank(a,g))))n++;hist[n]++;return}for(let i of rem)perm([...a,i],rem.filter(j=>j!==i))}perm([0],[1,2,3,4,5,6,7]);console.log({tbl,matches,hist})
```

## Scope and next test

The characteristic-zero geometric upper bound remains exactly four; eliminating a lone noncone through a contact will require the full scalar normal derivative or genuine additional fourfold singular constraints. A cube cap is the sharp negative control. The finite normalized tests in characteristics 13 and 19 also give 112 cap labelings each; no need for a modular exceptional characteristic in this construction.

Archive lenses: [rhombic covering optimization](https://github.com/eliottcassidy2000/math/commit/1ad66d3662d542cf186220f3eb5be5fdbad944e9), [paired orthogonal secant margins](https://github.com/eliottcassidy2000/math/commit/23d1060e6f858b4dad276656976131b48c6eb602), [four-flag Heron test](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/scalar-angular-four-flag-quadric-heron-obstruction.md). The precise labeling, rather than the cube's ordinary edge directions, is decisive. No rational-solubility or uniform PR result is claimed.
