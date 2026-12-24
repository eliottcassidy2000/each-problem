# The directed-triangle pair census fails at cyclic order thirteen

For a cyclic Cayley tournament on Z/n, take i→j when j−i lies in the named connection set. At n=13 compare
`S={2,7,8,9,10,12}`, `T={1,2,4,7,8,10}`.
Both have 91 directed triangles and exactly (1729,2002,364) unordered distinct triangle pairs meeting in (0,1,2) vertices respectively. With B the symmetric triangle-overlap matrix including self loops, their (W,K)=(Σ_i rowSum_i(B)^2,tr(B³)) are (255801,165841) and (255671,166153). Thus the three-triangle correction (3/2)(3W−K) of [Transfer 212–214](https://github.com/eliottcassidy2000/each-problem/commit/61e49d7b61ee41164093f687265656efde3d9117) is 902343 versus 901290, a gap of **1053**.

Exhausting the 2^((n−1)/2) cyclic connection masks gives, for n=1,3,5,7,9,11,13, respectively 1,1,1,2,3,4,5 distinct pair profiles and 0,0,0,0,0,0,1 profiles that split in the triple correction. This proves minimality among cyclic tournaments (not arbitrary abelian Cayley tournaments). As a quick arithmetic check, the difference is a multiple of 13, as the rotation has free orbits on all three-occurrence configurations at this prime order.

The failure retains two effects. In the simple overlap graph, the number of centered unordered wedges changes by 65, while the number of triangles changes by −52. The connected weight on a triple of distinct cycles is the number of its wedges minus its triangle indicator, so its change is 65−(−52)=117, multiplied by nine in the trace. Contributions with a repeated cycle are fixed by the pair census. This does not assert equality of either of the other length-nine terms.

## Exact replay

```javascript
function read(n,S){const D=new Set(S),t=[];for(let x=0;x<n;x++)for(let y=x+1;y<n;y++)for(let z=y+1;z<n;z++)if(D.has(y-x)===D.has(z-y)&&D.has(y-x)!==D.has(z-x))t.push((1<<x)|(1<<y)|(1<<z));const B=t.map(x=>t.map(y=>Number(Boolean(x&y)))),p=[0,0,0];for(let i=0;i<t.length;i++)for(let j=0;j<i;j++){let x=t[i]&t[j];p[x?(x&(x-1)?2:1):0]++}let W=B.reduce((v,r)=>v+r.reduce((x,y)=>x+y,0)**2,0),K=0;for(let i=0;i<t.length;i++)for(let j=0;j<t.length;j++)if(B[i][j])for(let k=0;k<t.length;k++)K+=B[j][k]*B[k][i];return {t:t.length,p,W,K,term:3*(3*W-K)/2}}

for(let n of [1,3,5,7,9,11,13]){
 const f=new Map(), l=(n-1)/2;
 for(let b=0;b<1<<l;b++){
  let S=Array.from({length:l},(_,j)=>b>>j&1?j+1:n-j-1);
  let x=read(n,S), key=[x.t,...x.p].join();
  if(!f.has(key))f.set(key,new Set);
  f.get(key).add(x.term);
 }
 console.log(n,f.size,[...f.values()].filter(s=>s.size>1).length)
}
console.log(read(13,[2,7,8,9,10,12]),read(13,[1,2,4,7,8,10]))
```
