# The all-one bridge chain obeys a two-term recurrence at every length

In the [bridge-chain transfer](https://github.com/eliottcassidy2000/each-problem/commit/3e93f90f6dc93173e9ca4999aeda0efac7cdb817), take the internal port label 1 at each block. Write H_k for the resulting count on k triangles. Then H_1=3, H_2=17, and H_(k+2)=5H_(k+1)+4H_k for k≥1. The asymptotic growth per triangle is (5+sqrt(41))/2.

This is not an extrapolation of seven terms. After two triangles the same operator M extends the frontier each time. It is linear on at most 16+256 states, a single ordered pair or an ordered list of two pairs over four endpoint labels. Start at the two-triangle state x and let v=(M²−5M−4I)x. The output h sums single-run states. The executable integer certificate verifies h(M^i v)=0 for 0≤i<272. Cayley–Hamilton implies h(M^i v)=0 at all later times. The initial values at one, two, and three triangles are 3,17,97 and obey the same recurrence. No eigenvalue or integer is inferred by floating point. This evaluates one explicit word at every length, not its all-length optimality. In particular its count, not necessarily the global minimum, is 584393 at eight triangles.

```js
function count(s,initial,first=0){
 // Each pair is the entry and exit label, 3 denotes an older block.
 let bank=initial??new Map([["",1n]]);
 function key(R){return R.flat().join("")}
 for(let b=first;b<s.length;b++){
   let out=new Map();
   for(let [k,w] of bank){
    let R=[];for(let j=0;j<k.length;j+=2)R.push([+k[j],+k[j+1]]);
    let old=R.length, n=old+3;
    function arc(i,j){if(i<old&&j<old)return false;
     if(i>=old&&j>=old)return (j-i+3)%3===1;
     if(i<old)return R[i][1]===s[b-1]&&j===old;
     return !(i===old&&R[j][0]===s[b-1]);}
    function start(i){return i<old?3:i-old;}
    function paths(W,m,t,last){
     if(W.length===n){
      let R1=[];for(let j=0;j<W.length;j++)if(j===0||j===t){R1.push([start(W[j]),0]);}
      R1[0][1]=start(W[(t||n)-1]);if(t)R1[1][1]=start(W[n-1]);
      let z=key(R1);out.set(z,(out.get(z)??0n)+w);return;
     }
     for(let i=0;i<n;i++)if(!(m>>i&1)&&(i>=old||i===last)){
      let p=W.at(-1),v=last+(i<old?1:0);
      if(p===undefined||arc(p,i))paths([...W,i],m|1<<i,t,v);
      if(p!==undefined&&!t)paths([...W,i],m|1<<i,W.length,v);
     }
    }paths([],0,0,0);
   } bank=out;
 }
 return bank;
}
const step=x=>count([1,0],x,1);
const evalH=x=>[...x].filter(([k])=>k.length===2).reduce((u,[k,v])=>u+v,0n);
const x=count([0,1]), y=step(x), z=step(y);
if(evalH(x)!==17n||evalH(y)!==97n)throw Error("seeds");
let w=new Map();
for(let k of new Set([...x.keys(),...y.keys(),...z.keys()]))
 w.set(k,(z.get(k)??0n)-5n*(y.get(k)??0n)-4n*(x.get(k)??0n));
for(let i=0;i<272;i++,w=step(w))if(evalH(w)!==0n)throw Error("residual");
```