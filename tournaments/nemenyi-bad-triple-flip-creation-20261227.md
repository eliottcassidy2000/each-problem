# Opus S51 transfer: the source–sink flip can create triangles

Source: [S51 rank-criticality](https://github.com/eliottcassidy2000/math/commit/2fb49f36b6b176316215a00c54f43a447d417e76). The code in beta2_badtt_rc_n6.py computes transitive-triangle boundary rank, i.e. the directed flag 2-skeleton, not the full path boundary. We use that exact convention here.

For a transitive marked triple a→b→c, a→c, reversing a→c removes the transitive support {a,x,c} iff a→x→c, and adds it iff c→x→a. For every other outside x its support remains transitive. On a fixed labeled complete 1-skeleton, orient each edge canonically rather than by the tournament: all unchanged triangle boundary columns are identical. Therefore if r is common-column rank, rank before=r+rank of the deleted-column images in the common quotient, rank after=r+rank of the added-column images. This remains exact over every field. The #bad=3 condition from the archive does not force the added-column set to be empty.

## Explicit order-six counterexample
Rows (bit j records i→j, zero-based): [48,41,3,5,14,28]. Marked B={1,3,5}, order 1→5→3. Full flag H1 dimension 0; deleted flag dimensions [0,1,0,1,0,1] over GF(2). Reverse 1→3: lose {1,3,5}, **gain {1,2,3}** because 3→2→1. New rows [48,33,3,7,14,28]. H1 becomes rank 1 despite the extra column. The corresponding actual path H1 ranks are identical on all eight queried comparisons (parent, flipped, six cards), computed independently adding differences between all two-paths with a common forbidden shortcut. No global flag/path equality inferred.

## Replay
All 1024 order-five and 32768 order-six labeled tournaments, plus 100000 deterministic order-seven samples (LCG seed 123456789, multiplier 1664525, increment 1013904223, reduction mod 2^21), tested over GF(2). Restrict to parent H1=0 and exactly three cards with H1=1. All marked triples transitive and rank-critical in that bank. Counts:
- n=5: 120, lost/gained 1/0 all.
- n=6: 4320, 2880 with 1/0, **1440 with 1/1**.
- sampled n=7: 5872, 2706 with 1/0, 2448 with 1/1, 718 with 1/2.
Thus the surgical claim fails within its own exhaustive rung even though rank-criticality survives. The order-seven bank is not exhaustive. See rooted graph criterion in the companion transfer for an integral proof of the explicit witness.

```js
function census(n,lim){let ed=[],E=Array.from({length:n},()=>Array(n));for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){E[i][j]=E[j][i]=1<<ed.length;ed.push([i,j])}
let tri=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)for(let k=j+1;k<n;k++)tri.push({v:[i,j,k],mask:(1<<i)|(1<<j)|(1<<k),z:E[i][j]|E[j][k]|E[i][k]});
function rank(a){let piv=[];let r=0;for(let z of a){while(z){let i=31-Math.clz32(z);if(piv[i])z^=piv[i];else{piv[i]=z;r++;break}}}return r}
let seed=123456789,stats={},bad=[];for(let t=0;t<lim;t++){seed=(Math.imul(seed,1664525)+1013904223)>>>0;let b=lim===2**ed.length?t:seed%2**ed.length;
let arc=(i,j)=>i<j?!!(b&E[i][j]):!(b&E[i][j]);let tt=[],cy=[];for(let x of tri){let [i,j,k]=x.v;(arc(i,j)===arc(j,k)&&arc(j,k)===arc(k,i)?cy:tt).push(x)}
let r=rank(tt.map(x=>x.z));if(r!==ed.length-n+1)continue;
let B=[];for(let i=0;i<n;i++)if(rank(tt.filter(x=>!(x.mask&(1<<i))).map(x=>x.z))===(n-2)*(n-3)/2-1)B.push(i);
if(B.length!==3)continue;let bm=B.reduce((a,b)=>a|(1<<b),0),q=tt.find(x=>x.mask===bm);let k=q?'TT':'cyclic';stats[k]=(stats[k]||0)+1;
if(!q){if(bad.length<5)bad.push({b,B,reason:'cyclic'});continue}
let rc=rank(tt.filter(x=>x!==q).map(x=>x.z))===r-1;stats['RC'+rc]=(stats['RC'+rc]||0)+1;
let a=B.find(i=>B.filter(j=>j!==i).every(j=>arc(i,j))),c=B.find(i=>B.filter(j=>j!==i).every(j=>arc(j,i)));let uniform=Array.from({length:n},(_,i)=>i).filter(i=>!B.includes(i)).every(x=>arc(a,x)===arc(c,x));let lost=0,gained=0;for(let x=0;x<n;x++)if(x!==a&&x!==c){if(arc(a,x)&&arc(x,c))lost++;if(arc(c,x)&&arc(x,a))gained++}let key='flip '+lost+'/'+gained;stats[key]=(stats[key]||0)+1;
if(!rc||!uniform)if(bad.length<5)bad.push({b,B,reason:[rc,uniform]});
}
return {n,lim,stats,bad}}
for(let [n,l] of [[5,1024],[6,32768],[7,100000]])console.log(census(n,l));
```
