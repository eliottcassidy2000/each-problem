# LRC(14): literal blocker certificate through speed 43

This extends the bounded [speed-26 certificate](https://github.com/eliottcassidy2000/each-problem/commit/67a8898f8c0d0c76b51df99da800687a318916f3). Every 13-element bank of distinct positive speeds at most 43 has a witness with reduced denominator at most 45. There are exactly two banks which have no witness with denominator at most 44:

- {3,22,23,24,25,26,27,28,29,31,34,37,40}, witnessed by 22/45;
- {20,22,23,25,26,28,29,32,35,36,37,38,41}, witnessed by 1/45.

Their actual maximum clearances are 11/59 at 29/59 and 20/61 at 1/61, respectively, up to reflection. To check these last statements one can check all grid times through denominator 86: at a positive maximum of the lower tent envelope two active slopes have opposite signs (a tent's own two slopes are allowed), so the time is k/(u+v), with u,v speeds in the bank, possibly equal. Late grid witnesses need not mean small maximum clearance. No unrestricted result follows.

## Cover proof and exact replay

Each tick a/q defines the *literal* bad set of speeds v for which 14 min(av mod q,q−av mod q)<q. A bank misses all ticks exactly when it hits every bad set. Reflect to 2a≤q. Deduplicate and discard supersets of retained bad sets, which cannot add a hitting condition. At each node choose the smallest remaining clause after removing excluded speeds; there must be a first selected element in it, so branch on which this is and exclude all earlier elements for that branch. A disjoint family of residual clauses gives a lower bound on the number of slots still needed. The greedy disjoint family suffices for pruning, without assuming it is maximum. The recursion includes all banks, as each branch respects these necessary conditions. If all clauses are hit with fewer than 13 choices, arbitrary unused speeds could matter for classification; neither of the two successful leaves at cutoff 44 has spare slots.

At B=43, cutoff 44 gives 190 minimal masks and 28,397 recursive nodes; cutoff 45 gives 192 minimal masks and 25,483 nodes. This uses neither subset census nor any assumption that the first witness must be a true maximizing time.

```js
const run=(B,Q)=>{if(B>1e6)throw Error('out of scope for Number products');let mp=new Map();
for(let q=2;q<=Q;q++)for(let a=1;2*a<=q;a++){let e=0n;for(let v=1;v<=B;v++){let r=v*a%q;if(14*Math.min(r,q-r)<q)e|=1n<<BigInt(v-1)}if(!mp.has(e))mp.set(e,[a,q]);}
const pc=x=>{let c=0;for(;x;x&=x-1n)c++;return c};
let vv=[...mp.keys()].sort((x,y)=>pc(x)-pc(y));let E=[];for(const e of vv)if(!E.some(f=>(e&f)===f))E.push(e);
let stats={nodes:0,lower:0,dead:0,leaf:0}, sols=new Set();
const visit=(S,X)=>{stats.nodes++;let R=13-pc(S),F=[],U=0n,br=0n,best=99;
for(const e of E) if(!(e&S)){let f=e&~X;if(!f){stats.dead++;return;} F.push(f);let c=pc(f);if(c<best){best=c;br=f}}
if(!F.length){stats.leaf++;sols.add(S);return}
if(R<=0){stats.lower++;return}
F.sort((a,b)=>pc(a)-pc(b));let lb=0;for(const f of F)if(!(f&U)){lb++;U|=f}
if(lb>R){stats.lower++;return}
for(let f=br;f;f&=f-1n){let g=f&-f;visit(S|g,X);X|=g}
};visit(0n,0n);return { B,Q, masks:mp.size,clutter:E.length,stats,nsol:sols.size,samples:[...sols].map(String)}};
for (const q of [44,45]) {
  const r=run(43,q);
  const banks=r.samples.map(s=>Array.from({length:43},(_,i)=>i+1)
    .filter(v=>BigInt(s)&(1n<<BigInt(v-1))));
  console.log(r, banks);
  if(q===44 && (banks.length!==2 || banks.some(v=>v.length!==13)))
    throw Error("expected two full leaves");
  if(q===45 && banks.length) throw Error("expected no blocker");
  for(const v of banks) {
    let best=[0,1], peaks=[], witnesses=[];
    for(let d=2;d<=86;d++) for(let a=1;2*a<=d;a++) {
      const m=Math.min(...v.map(x=>{const y=x*a%d;return Math.min(y,d-y)}));
      if(d<=45 && 14*m>=d) witnesses.push([a,d]);
      if(m*best[1]>best[0]*d) {best=[m,d];peaks=[];}
      if(m*best[1]===best[0]*d)peaks.push([a,d]);
    }
    console.log({witnesses,best,peaks});
  }
}
```
