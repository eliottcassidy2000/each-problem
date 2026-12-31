# S621: exact shared-pool minimax through four pots, repeated variants through five

Sources: [actual S621 shared block minimax code](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/04-computation/cauldron_block_turn_minimax_s621.py) and [HYP-2192](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/05-knowledge/hypotheses/HYP-2192-cauldron-block-turn-minimax.md). This uses the [S618 exact future-language horizon quotient](https://github.com/eliottcassidy2000/each-problem/commit/b385277cef695238ced5e0e3bcbb7ad406e3194f) to solve the genuinely alternating quantifiers of a shared pool, not the independent attack streams.

For fixed horizon H, define W(t,state) to mean that the Delayer can force at least one pot alive after placement H. At empty state W=false; at t>H with a nonempty state W=true. At a Delayer move take OR of W over successor states, and at a Spoiler move take AND. The future-language quotient preserves the full successor relation (each placement changes the same retained signature), so these Boolean recursions are exact for every fixed controller sequence. For the two-or-three distinct summand rule retain small singleton and small two-subset-sum masks separately as well as the existing forbidden-target mask. Adding t creates new forbidden targets t+A1 and t+A2; the new two-sum mask gains t+A1; all masks truncate as in S618. No full old cauldron sets are needed.

For each controller schedule W is monotone decreasing in H: a strategy surviving a longer horizon survives every shorter horizon. The value v is therefore certified by the adjacent exact pair W(v−1)=true and W(v)=false. The Boolean evaluation uses short-circuit OR/AND and canonicalizes interchangeable pots; it needs no arbitrary state cap. The bit-mask implementation below is valid for H<=30, while the symbolic set formulation is not horizon-limited.

## Exact values

Column order: D single-start (D,SS,DD,...); S single-start (S,DD,SS,...); D double-start (DD,SS,...); S double-start (SS,DD,...).

| rule | k | D single | S single | D double | S double |
|---|---:|---:|---:|---:|---:|
| distinct two-term |1|3|3|3|3|
| |2|8|9|9|8|
| |3|13|14|14|15|
| |4|20|20|20|20|
| repeated two-term |1|2|2|2|2|
| |2|6|6|6|6|
| |3|11|10|10|10|
| |4|16|18|14|15|
| |5|22|22|22|19|
| distinct two-or-three |1|3|3|3|3|
| |2|8|9|9|8|
| |3|13|14|14|14|
| |4|20|19|20|19|
| distinct finite-sums |1|3|3|3|3|
| |2|8|9|9|8|
| |3|13|14|14|14|
| |4|20|19|20|19|

These independently reproduce every source D-start k<=3 value for all four relation types. New exact results include all opposite-start entries, k=4 for every type and k=5 repeated-summand. At k=4 in the repeated rule the starting controller is not a monotone proxy for delay: S single-start yields 18, while D double-start yields 14. The stronger pointwise order is monotone: if every time controlled by D under schedule 1 is also controlled by D under schedule 2, backward induction on the Boolean recursions shows schedule 2 cannot decrease the value (replace an AND by OR). Starting-block shifts are incomparable under that partial order, explaining why the naive monotonicity fails. The same proof gives monotonicity under adding permissible **boil relations** for fixed strategy only when the state/removal side-channel is respected; we do not assert such monotonicity merely by comparing scalar predicates.

Three archive lenses: [stopped basin currents](https://github.com/eliottcassidy2000/math/commit/95b55e703be284d4a61b3fc91268dd6b68e594e1) keep only live future constraints; [order-sensitive capacity correction](https://github.com/eliottcassidy2000/math/commit/d6df1502ecc2536daf37a83456277beb0a74d2bb) distinguishes changes of controller from changes of predicate; [shared endpoint pieces](https://github.com/eliottcassidy2000/math/commit/15fcf38e15836b9bcb7b661e0f108e28ec0ae943) retain literal overlap. Compare [the independent attack-pool race](https://github.com/eliottcassidy2000/each-problem/commit/d9dee060b43018da453225560198a2185ced472e), where minimax decouples entirely; here the exact state quotient preserves alternating quantification.

## Replay

First script: weak, repeated and finite-sums all four schedules k<=4. The returned lo,hi counts report the adjacent horizon proofs; the k=5 repeated variant uses upward search through H<=24 rather than unnecessarily large horizon.

```js
function survives(H,k,repeats,unbounded,single,spoilerStart){const mask=(1<<(H+1))-1,memo=new Map;let visited=0;
 function rec(t,A){if(A.length===0)return false;if(t>H)return true;let key=t+"|"+A.map(([a,f])=>a+":"+f).join("/");if(memo.has(key))return memo.get(key);visited++;
 let D=single?t%4===0||t%4===1:t%4===1||t%4===2;if(spoilerStart)D=!D;
 let lowMask=(1<<Math.max(0,H-t))-1, futureMask=mask&~((1<<(t+1))-1);
 let prev="";for(let i=0;i<A.length;i++){let [a,f]=A[i],mark=a+":"+f;if(mark===prev)continue;prev=mark;let C=A.slice();if(f&(1<<t))C.splice(i,1);else{let g=(f|(a<<t)|(repeats&&2*t<=H?1<<(2*t):0))&futureMask;C[i]=[(a|(1<<t)|(unbounded?a<<t:0))&lowMask,g];}C=C.map(([a,f])=>[a&lowMask,f&futureMask]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]);let x=rec(t+1,C);if(x===D){memo.set(key,D);return D;}}
 memo.set(key,!D);return !D;
 }let val=rec(1,Array.from({length:k},()=>[0,0]));return {H,k,repeats,unbounded,single,spoilerStart,val,visited};}
function solve(k,r,u,s,b){let lo=0,hi=30;let z=survives(hi,k,r,u,s,b);if(z.val)return {...z,capped:true};while(hi-lo>1){let mid=(lo+hi)>>1,z=survives(mid,k,r,u,s,b);if(z.val)lo=mid;else hi=mid;}return {value:hi,lo:survives(lo,k,r,u,s,b).visited,hi:survives(hi,k,r,u,s,b).visited};}
let out=[];for(let k=1;k<=4;k++)for(let [r,u] of [[false,false],[true,false],[false,true]])for(let s of [true,false])for(let b of [false,true])out.push({k,r,u,s,b,...solve(k,r,u,s,b)});console.log(out);
```

For k=5 repeated replace the final loop by:
```js
let out=[];for(let s of [true,false])for(let b of [false,true]){for(let H=15;H<=24;H++){let z=survives(H,5,true,false,s,b);if(!z.val){out.push({s,b,value:H,hi:z.visited,lo:survives(H-1,5,true,false,s,b).visited});break;}}}console.log(out);
```

Second script: distinct two-or-three, all four schedules k<=4.
```js
function survives(H,k,single,spoilerStart){const mask=(1<<(H+1))-1,memo=new Map;let visited=0;
 function rec(t,A){if(A.length===0)return false;if(t>H)return true;let key=t+"|"+A.map(x=>x.join(":")).join("/");if(memo.has(key))return memo.get(key);visited++;
 let D=single?t%4===0||t%4===1:t%4===1||t%4===2;if(spoilerStart)D=!D;
 let lowMask=(1<<Math.max(0,H-t))-1, futureMask=mask&~((1<<(t+1))-1);
 let prev="";for(let i=0;i<A.length;i++){let [a,c,f]=A[i],mark=A[i].join(":");if(mark===prev)continue;prev=mark;let C=A.slice();if(f&(1<<t))C.splice(i,1);else{let g=(f|(a<<t)|(c<<t))&futureMask;C[i]=[(a|(1<<t))&lowMask,(c|(a<<t))&lowMask,g];}C=C.map(([a,c,f])=>[a&lowMask,c&lowMask,f&futureMask]).sort((x,y)=>x[0]-y[0]||x[1]-y[1]||x[2]-y[2]);let x=rec(t+1,C);if(x===D){memo.set(key,D);return D;}}
 memo.set(key,!D);return !D;
 }let val=rec(1,Array.from({length:k},()=>[0,0,0]));return {H,k,single,spoilerStart,val,visited};}
let out=[];for(let k=1;k<=4;k++)for(let s of [true,false])for(let b of [false,true]){for(let H=3*k;H<=24;H++){let z=survives(H,k,s,b);if(!z.val){out.push({k,s,b,value:H,hi:z.visited,lo:survives(H-1,k,s,b).visited});break;}}}console.log(out);
```
