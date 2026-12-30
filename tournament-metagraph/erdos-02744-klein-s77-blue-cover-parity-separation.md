# S77: odd blue fibers do not explain the ordinary coordinate-cover gap

Source: [Klein S77, frozen receipt](https://github.com/eliottcassidy2000/math/commit/fc7d2208b270af14c28682a668254b52ea2bbf4f), HYP-3810. Transfer 462, logical index 2744. The archived parity theorem is sound; the causal identification of parity with flip-rank excess is not.

## Exact order-seven result

Use the path-normalized board (i -> i+1), free arcs (i,j), j-i>=2, in lexicographic order starting at zero. Merge converse isomorphism classes. There are 15 ordinary bits, 272 merged classes, 88 self-converse (SC) and 184 non-SC (NS). Mirror acts on tiles by (i,j)->(6-j,6-i). Its fixed space W has 9 bits, 512 points, and its SC fibers have sizes 1,3,5,7,9 with multiplicities 10,12,16,32,18. No NS fiber meets W.

The *ordinary coordinate rank* for the SC subset is 11, information floor 7: maximum number of SC classes attained by subcubes of dimension 7,8,9,10,11 is 38,54,75,84,88 (last entry reaches full coverage). The NS rank is 10, floor 8: maxima 149,179,184 at dimensions 8,9,10. Thus the actual S77 excess persists and grows in this specific chart.

But the **folded blue coordinate rank is exactly 7**, attaining its information floor. Fix two of the nine mirror-orbit bits to 1, leaving all others open. Three choices work, in orbit index notation (1,5), (2,5), (3,6) with zero-based orbit order determined by first tile. E.g. fix ordinary mask 12322 to all ones and enforce all mirror equalities. Its 128 blue tilings cover all 88 SC classes. Dimension 6 is impossible by counting. Exactly three of the 144 seven-dimensional blue subcubes succeed. This is strictly smaller than ordinary rank, because a single free blue bit can simultaneously change a *pair* of ordinary tile coordinates. The same odd fibers are present in both settings; their parity cannot alone impose the ordinary four-bit excess. No all-order formula follows.

More generally odd-fiber partition parity alone yields no extra dimension whatsoever: for an even K<=2^r partition F2^w (w>=r) into K odd clusters, choose K distinct points in a fixed r-flat, one seed per cluster. The unassigned even number of points can be allocated in pairs to any cluster. That flat covers at the information floor when r=ceil(log2 K). Therefore any causal lower bound must include actual geometry of the fibers or the allowed coordinate chart, not merely their odd cardinalities.

## Reproducible exact census (distinct from spectral/Markov approximations)

The following JS implements the ordinary orbit classification and exhaustive cover check. A path-normalized labeled board is a permutation of a given one exactly when the permuted labels preserve the fixed directed path; its converse is captured by checking the reversed path and complementing all free bits. Thus no isomorphism classes are omitted, and the two sets overlap iff SC. Enumerating fixed masks sizes 8,...,4 for SC and 7,...,5 for NS suffices by subcube monotonicity and the counting floors. The blue test enumerates all 36 choices of two fixed orbit bits and four assignments.

```js
const n=7, tiles=[];
for(let i=0;i<n;i++)for(let j=i+2;j<n;j++)tiles.push([i,j]);
const m=tiles.length,M=1<<m,perms=[];
function perm(a,u){if(a.length===n){perms.push(a);return}
  for(let j=0;j<n;j++)if(!(u>>j&1))perm([...a,j],u|1<<j)}
perm([],0);
let C=new Int32Array(M); C.fill(-1); let SC=[];
for(let t=0;t<M;t++)if(C[t]<0){
  let A=Array.from({length:n},()=>new Uint8Array(n));let k=0;
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
    let b=j-i===1?1:(t>>k++&1);A[i][j]=b;A[j][i]=1-b}
  let id=SC.length,d=new Set(),r=new Set();
  for(let p of perms){let f=1,g=1;
    for(let i=0;i<n-1;i++){f&=A[p[i]][p[i+1]];g&=A[p[i+1]][p[i]]}
    if(!f&&!g)continue;
    let z=0;for(let k=0;k<m;k++){let [i,j]=tiles[k];z|=A[p[i]][p[j]]<<k}
    if(f)d.add(z);if(g)r.add(z^(M-1))}
  SC.push([...d].some(x=>r.has(x)));
  for(let x of [...d,...r])C[x]=id}
let pc=new Uint8Array(M);for(let i=1;i<M;i++)pc[i]=pc[i>>1]+(i&1);
for(let s of [true,false]){
  let cap=SC.filter(x=>x===s).length;
  for(let r=Math.ceil(Math.log2(cap));r<=m;r++){
    let best=0, witness=null;
    for(let mask=0;mask<M;mask++)if(pc[mask]===m-r){
      let f=M-1-mask;
      for(let b=mask;;b=(b-1)&mask){
        let seen=new Set();
        for(let x=f;;x=(x-1)&f){let c=C[b|x];if(SC[c]===s)seen.add(c);if(!x)break}
        if(seen.size>best){best=seen.size;witness=[mask,b]}
        if(!b)break}
      if(best===cap)break}
    console.log(s,r,best,witness);if(best===cap)break}}
const ix=new Map(tiles.map((p,i)=>[p.join(),i])),orb=[],used=new Set();
for(let i=0;i<m;i++)if(!used.has(i)){let [a,b]=tiles[i],j=ix.get([n-1-b,n-1-a].join());
  used.add(i);used.add(j);orb.push((1<<i)|(1<<j))}
let Q=1<<orb.length,blue=Array.from({length:Q},(_,x)=>{
  let t=0;for(let j=0;j<orb.length;j++)if(x>>j&1)t|=orb[j];return C[t]});
let wins=[];
for(let mask=0;mask<Q;mask++)if(pc[mask]===2)for(let b=mask;;b=(b-1)&mask){
  let f=Q-1-mask,seen=new Set();
  for(let x=f;;x=(x-1)&f){seen.add(blue[x|b]);if(!x)break}
  if(seen.size===88)wins.push([mask,b]);if(!b)break}
console.log(wins); // [[34,34],[36,36],[72,72]] in increasing mask order
```

## Further lenses

* [Rigid strata Narayana counts](https://github.com/eliottcassidy2000/math/commit/2d6d6de533058930de152794bca33c92ce012de7): constraints depend on actual named strata rather than an unmarked total.
* [Relative good-vertex architecture](https://github.com/eliottcassidy2000/math/commit/f22f76c31092bfbf790d177a1c96917ef4ba75c6): preserve the marked inclusion when shrinking a carrier.
* [Literal overlap weights](https://github.com/eliottcassidy2000/math/commit/87533b9f8edbe2255f31a001ef9856b1eb6af4b0): coordinates coupled by a shared endpoint must be treated jointly.
* [Cauchy's packed cyclic state](https://github.com/eliottcassidy2000/each-problem/commit/e9d726587a39a70859c8781a6a3a11c9dcc3b299): an exact reduction keeps root information, not merely counts. Here mirror folding is equally exact, but changing the allowed coordinate moves changes the optimization.
