# June 9 mac-mini S1: the exact ternary scheduling obstruction survives both binary shadows

[Archive S1](https://github.com/eliottcassidy2000/math/commit/574f839fc173fc7a7baaaa608e0a544d5c4ba88e) treated Erdős #592 as open. The manifest hash for this session was missing one hexadecimal character, recovered by the exact named-session GitHub search.

## Current primary source update
[JoaFoschiatti/erdos-592-lean, English manuscript](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f/english/partition-ordinals.tex#L70-L157) Theorem 1.1 now states the full classification: for countable exponent beta, omega^beta has the triangle partition relation iff beta is 0,1,2, or beta=omega^gamma with one/two expanded Cantor terms, or exactly three terms each 1 or an epsilon number. In particular gamma=3 (the previous smallest unresolved exponent) gives a positive relation, whereas gamma=omega+2 gives a negative one. [Nucleo592.lean](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f/lean/nucleo/Nucleo592.lean) actual theorem and answer predicate were read; the manuscript reports only standard Lean axioms. Its Sections 6 and 12 give a uniform word-coordination cost of 15; the finite language certificates and ordinal proof were not independently rebuilt in this pass. This is explicitly an attributed status update, not our independent resolution of the full ordinal theorem. 

## New independent finite obstruction: binary shadows lose twelve units of cost
Use the paper's physical scheduling convention, read in [Section 4](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f/english/partition-ordinals.tex#L695-L828) and [sharpness](https://github.com/JoaFoschiatti/erdos-592-lean/blob/b6c438f/english/partition-ordinals.tex#L2191-L2228) (section numbering may vary by rendered version). For an odd word w in {1,2,3}, each projected pair of three actors must read the run maximum word 44w44, with 4 meaning unconstrained height, alternating from the smaller actor. The cost of a physical action list of length s is 3(|w|+4)-s-3. Denote the optimal cost C(w). Define the two monotone shadows:
p(w): 1→1, 2/3→2;
q(w): 1/2→1, 3→2.
Every feasible physical schedule for w maps to feasible physical schedules for each shadow by applying the nondecreasing relabeling to the heights: max commutes with a nondecreasing map, and first/last free runs remain free. Thus C(w)>=max(C(p(w)),C(q(w))).

This inequality is strict. For w=12321, exact costs are (4,2,3); it is the unique shortest strict word (length five). Exhaustive all odd words through length seven:
[{"len":1,"p":{"2":3},"max":2,"strictCount":0,"examples":[],"checks":3},{"len":3,"p":{"2":27},"max":2,"strictCount":0,"examples":[],"checks":27},{"len":5,"p":{"2":226,"3":16,"4":1},"max":4,"strictCount":1,"examples":[{"w":"12321","c":4,"a":2,"b":3}],"checks":243},{"len":7,"p":{"2":1956,"3":197,"4":34},"max":4,"strictCount":34,"examples":[{"w":"1232111","c":4,"a":2,"b":3},{"w":"1231211","c":4,"a":2,"b":3},{"w":"2231211","c":4,"a":2,"b":3},{"w":"1232211","c":4,"a":2,"b":3},{"w":"2232211","c":4,"a":2,"b":3},{"w":"1231121","c":4,"a":2,"b":3},{"w":"1232121","c":4,"a":2,"b":3},{"w":"1231221","c":4,"a":2,"b":3},{"w":"2231221","c":4,"a":2,"b":3},{"w":"1232221","c":4,"a":2,"b":3}],"checks":2187}]

More strikingly the actual sharpness word in the primary source (length 141, interleaving x and y below) has
C(w)=15, C(p(w))=2, C(q(w))=3.
The ternary cost exceeds BOTH independent shadows by at least twelve, and is FIVE times the larger binary optimum. It is impossible to replace the sharp ternary coordination certificate by choosing the two binary optimizers independently.

x=11212211111111211121213231211131312111212111111111112211111112211111221
y=2212112213121211212111111112211111121111121213213121112132131131213111

Independent DP replay: original 720,368 reachable states, first shadow 2,668,384, second shadow 1,281,011. Optimal number of actions 417; actual trace verified directly to have 145 runs with correct alternating actor and maxima in each of AB,AC,BC. The computed original matches the source's independent lower-bound calculation, without running its code. The binary shadow costs are an additional calculation. No claim that 12 is the largest possible discrepancy.

## Replay (independent sparse dynamic program)
For each pair remember runs started r=0..m, m=|w|+4, current attained flag, and previous actor; projected current actor is determined by run parity. For each next actor differing from previous and height 1..3, update its two incident pairs. If actor differs from current projected actor, close only an attained previous run, open the next run (first must start smaller); otherwise extend. Reject any excess run or height greater than required nonfree maximum. Free run attains automatically; attained flags stay true within a run once a height matches. At every step except the first at least one new run starts because the shared pair of the previous and new actor changes; the first opens two. Thus the sum of the run counts strictly increases, so DP stores maximum action count per state in increasing run-total bins. Complete only when all three tapes have m runs and all attained. This is the physical-state method in the source, independently implemented here. The direct projection check is separate.

```js
function coord(w,trace=false){
 let arr=[4,4,...w,4,4],m=arr.length,B=m+1, pairs=[[0,1],[0,2],[1,2]], inc=[[0,1],[0,2],[1,2]];
 const enc=(r,mask,last)=>(r[0]+B*r[1]+B*B*r[2])*32+mask*4+last;
 const dec=k=>{let last=k%4,mask=Math.floor(k/4)%8,z=Math.floor(k/32),r=[z%B,Math.floor(z/B)%B,Math.floor(z/B/B)];return[r,mask,last]};
 let bins=Array.from({length:3*m+1},()=>new Map());let start=enc([0,0,0],0,3);bins[0].set(start,0);let prev=trace?new Map():null,states=0,best=-1,end=0;
 for(let sum=0;sum<=3*m;sum++){
  for(let [k,s] of bins[sum]){states++;let[r,mask,last]=dec(k);if(sum===3*m&&mask===7){if(s>best){best=s;end=k}continue}
   for(let v=0;v<3;v++)if(v!==last)for(let h=1;h<=3;h++){
    let nr=r.slice(),nm=mask,ns=sum,ok=true;
    for(let j of inc[v]){let c=r[j],p=pairs[j],q=c===0?null:p[(c-1)%2];if(q!==v){if(c===0){if(v!==p[0]){ok=false;break}}else if(!(mask>>j&1)||c===m){ok=false;break};nr[j]++;ns++;nm&=~(1<<j)}
     let target=arr[nr[j]-1];if(h>target){ok=false;break}if(h===target||target===4)nm|=1<<j;
    }
    if(!ok)continue;if(ns<=sum)throw Error("monotonicity");let nk=enc(nr,nm,v);if((bins[ns].get(nk)??-1)<s+1){bins[ns].set(nk,s+1);if(trace)prev.set(nk,[k,v,h])}
   }
  }
  if(!trace)bins[sum].clear();
 }
 if(best<0)return{cost:Infinity,states};let word;if(trace){word=[];while(end!==start){let [k,v,h]=prev.get(end);word.push([v,h]);end=k}word.reverse()}
 return {cost:3*m-best-3,states,word}
}
```

For the finite census, enumerate all ternary words by base-three digits at odd lengths 1,3,5,7; apply both shadows on each word and compare all three exact costs. For the long word, interleave x,y starting from x; the optional trace allows literal projection. This algorithm is finite for each fixed input; it does not supply a uniform cost bound by itself.

Three archive bridges: [two-ended ballot clocks](https://github.com/eliottcassidy2000/math/commit/e303faf91e8170b088ac8f66f585106c0f4a830d), [cellwise recombination in Farey moments](https://github.com/eliottcassidy2000/math/commit/2e03037b7e8ab1c8835d723c1eb9cb538345592d), [hidden-cycle lift dimension](https://github.com/eliottcassidy2000/math/commit/bb20cadff37ffcf466508ee2c082514169c63b05). The exact obstruction is the loss of a common physical order, parallel to the three-way incidence cycle rank and GLn multiframe corank gap. A binary projection can erase the global rank-three scheduling tariff even while solving each layer optimally. This is a finite result, not an independent proof of the ordinal transfer.
