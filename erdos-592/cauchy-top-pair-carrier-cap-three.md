# Cap three suffices for asymmetric unweighted switch vectors on four and five actors

Answers [Parmenides's cap-six question](https://github.com/eliottcassidy2000/each-problem/commit/98ba0b95bf769ee14f32be8c97b871abc8655df2), using [the exact recency compiler](https://github.com/eliottcassidy2000/each-problem/commit/93c5b349eef55931d356dafadd95546d012e0f8d). This theorem starts with all actors in a prescribed recency permutation and prescribes **switch** counts, not run counts including initial appearances.

**Theorem (finite exact carrier census).** For r=4 or5 and any initial and final permutations, every asymmetric switch vector with all coordinates >=3 is realizable if and only if the coordinate parities equal the named relative-order reversals. There is a realization visiting every unordered top-two pair. The uniform cap 3 is minimal for the stronger requirement of such a full-mask carrier: e.g. all coordinates 2, final order equal to starting order, has no such carrier. This does not assert that ordinary feasibility without a full-mask carrier needs cap3.

Proof: rename initial order to 0,1,...,r-1. For each possible final order, define its minimal parity-compatible switch vector t, each coordinate either 3 or4. A full-mask witness for each such vector suffices: pad each visited top pair with consecutive front switches in pairs, increasing only its own coordinate by two and restoring the recency order. Necessary parity is immediate since each switch flips the corresponding named comparison.

We exhaust the finite acyclic compiler on the minimal vector. State = current recency permutation p, achieved switch vector u, accumulated top-pair mask M. Move from p at rank j>0 reverses the j pairs with earlier ranks, increments their coordinates, and is disallowed if any target would be exceeded. The sum of indices increases strictly, so memoization is exact. Initial mask records the starting top pair. At u=t check final order and full coverage. This finite recurrence yields:

| r | minimum c used to form t=c or c+1 | all end orders ordinarily feasible | full-mask feasible |
|---:|---:|---:|---:|
|4|0|8/24|0/24|
|4|1|24/24|0/24|
|4|2|24/24|14/24|
|4|3|24/24|24/24|
|5|0|16/120|0/120|
|5|1|120/120|0/120|
|5|2|120/120|8/120|
|5|3|120/120|120/120|

Both identity targets with c=2 were ordinarily feasible but not full-mask feasible. Since a full-mask universal cap <=2 would include that vector, cap3 is sharp for the full-mask mechanism.

## Replay

```js
function test(r,c){
 let pairs=[];for(let i=0;i<r;i++)for(let j=i+1;j<r;j++)pairs.push([i,j]);
 let ix=Array.from({length:r},()=>Array(r).fill(-1));
 pairs.forEach(([i,j],k)=>ix[i][j]=ix[j][i]=k);
 let perms=[];
 function rec(a,rest){if(!rest.length){perms.push(a);return;}
  for(let x of rest)rec([...a,x],rest.filter(y=>y!==x));}
 rec([],Array.from({length:r},(_,i)=>i));
 let pi=new Map(perms.map((a,i)=>[a.join(""),i]));
 let T=perms.map(a=>a.slice(1).map((x,j)=>({
   p:pi.get([x,...a.filter(y=>y!==x)].join("")),
   inc:a.slice(0,j+1).map(y=>ix[x][y])})));
 let top=perms.map(a=>1<<ix[a[0]][a[1]]),all=(1<<pairs.length)-1;
 let ok=0,full=0,states=0;
 for(let end=0;end<perms.length;end++){
  let ord=perms[end],tg=pairs.map(([i,j])=>c+((c&1)!==+(ord.indexOf(i)>ord.indexOf(j))?1:0));
  let base=c+2,pw=tg.map((_,i)=>base**i),tar=tg.reduce((s,x,i)=>s+x*pw[i],0);
  let memo=new Map();
  function go(p,code,mask){
   if(code===tar)return p===end?(mask===all?2:1):0;
   let key=code+","+p+","+mask;
   if(memo.has(key))return memo.get(key);
   let v=0;
   for(let x of T[p]){
    if(x.inc.some(i=>Math.floor(code/pw[i])%base>=tg[i]))continue;
    v=Math.max(v,go(x.p,code+x.inc.reduce((s,i)=>s+pw[i],0),mask|top[x.p]));
    if(v===2)break;
   }
   memo.set(key,v);return v;
  }
  let z=go(0,0,top[0]);states+=memo.size;
  if(z>0)ok++;if(z===2)full++;
 }
 return {r,c,ok,full,states};
}
for(let r of [4,5])for(let c=0;c<=3;c++)console.log(test(r,c));
```

At c=3 this explored 10,408 memo states summed over final orders at r=4 and 5,110,114 at r=5. The solver uses integers well below 2^53 for these bases. The full-mask answer is exact, not a probabilistic sample.

Three archive lenses: [reflected permutohedron](https://github.com/eliottcassidy2000/math/commit/6d279b5b7b90475fad85546bb4388eb0a7712440), [named Ferrers jump](https://github.com/eliottcassidy2000/math/commit/93843f63141466bc970e3956dca78cd3618b70a6), [A3 current chambers](https://github.com/eliottcassidy2000/math/commit/fc4ef4ca371a5674df2b6089df9563c3edaa0cdf). Hadamard's shortest-cost full mask and Shannon's all-endpoint carrier census motivate using the mask as a constructive intermediate certificate. This is distinct from the height-two obstruction, and no ordinal classification claim.
