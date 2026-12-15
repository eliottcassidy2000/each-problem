# Two wrong XOR replies cost eight on the combined 248-gap guard

Use the [three-witness cube and three sufficient equality flags](https://github.com/eliottcassidy2000/each-problem/commit/b744faa620be5896b6a2e79972b705522a89f82b) for the supplied combined magnitude envelope. A probe is a binary XOR of named unary height flags. The goal remains verification of the actual passing row, not a full decision on other safe completions.

| Wrong binary replies allowed | Optimal adaptive probes | Optimal fixed probes |
|---:|---:|---:|
| 0 | 3 | 3 |
| 1 | 5 | 6 |
| 2 | **8** | **10** |
| 3 | 10 | 13 |
| 4 | 14 | 17 |

The adaptive table is an exact small minimax computation, while the fixed table follows from elementary code distances. Synthetic witness rows carry no assertion about new actual prime prefixes.

## Why the minimax table transfers exactly

On the eight witness inputs, any allowed probe restricts to an affine function of three independent packet switches; a known constant in it can be removed. The seven nonconstant linear probes therefore include every useful lower-bound query. In the actual supplied chart, compute those same seven parities on the three sufficient equality flags: the reference has zero deviation, and no unsafe row does. Thus the very same strategy certifies the actual chart, regardless of what it does on other safe rows.

After a transcript, store for each of the eight cube words the number of replies inconsistent with it, capped at e+1. If the zero word is impossible, reject; if all seven others are impossible, accept. Try each linear form and require both branches to succeed with the decremented depth. Constant probes can be ignored: the honest constant branch spends no fault budget and provides no information. The optional pruning compares one surviving nonzero word to zero: if their remaining lie budgets sum to at least the remaining number of questions, an adversary can keep both words compatible by charging a conflicting reply to either word that still has budget. This uses the full adaptive transcript, not a fixed-code bound. The replay below finds no seven-query tree for two lies and finds an eight-query tree.

For fixed probes the witness cube needs a binary linear code of dimension three and minimum distance D=2e+1. The length is at least D+ceil(D/2)+ceil(D/4): puncture the support of a minimum-weight word, leaving a dimension-two residual code of distance at least half that weight rounded up, then repeat. At these distances, concatenating seven-symbol simplex blocks (distance four) with the identity block (distance one), or deleting one column from one or two simplex blocks, attains the table. In particular two wrong replies cost one full simplex plus three flags, not just repeating the one-lie read bank.

## Exact adaptive replay

```js
function solve(k,e,max=22){
 const n=1<<k,rows=Array.from({length:n-1},(_,i)=>Array.from({length:n},(_,x)=>{let a=(i+1)&x,w=0;for(;a;a&=a-1)w^=1;return w;}));
 const memo=new Map();
 const enc=v=>v.reduceRight((z,x)=>z*(e+2)+x,0); 
 function rec(v,t){
  if(v[0]>e||v.slice(1).every(x=>x>e))return true;
  if(!t)return false;
  if(v.slice(1).some(x=>x<=e && 2*e-v[0]-x>=t))return false;
  const id=enc(v)*100+t;if(memo.has(id))return memo.get(id);
  for(const b of rows){
   const y=v.map((x,i)=>Math.min(e+1,x+b[i]));
   const z=v.map((x,i)=>Math.min(e+1,x+1-b[i]));
   if(rec(y,t-1)&&rec(z,t-1)){memo.set(id,true);return true;}
  }
  memo.set(id,false);return false;
 }
 let t=0;while(t<max&&!rec(Array(n).fill(0),t))t++;
 return {k,e,t,N:memo.size};
}
for(const [e,expect] of [[0,3],[1,5],[2,8],[3,10],[4,14]]){
 const r=solve(3,e);if(r.t!==expect)throw Error(JSON.stringify(r));console.log(r);
}
```
