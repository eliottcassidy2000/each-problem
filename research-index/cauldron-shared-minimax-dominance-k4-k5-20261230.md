# S621: exact four-cauldron shared minimax and a survival-order theorem

Source: [S621's shared removal minimax](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56429-L56435). The Delayer (D) maximizes, Spoiler (S) minimizes the time all pots die; both choose placements in the same pool. Single-start controls D on n≡0,1 mod4, double-start on n≡1,2 mod4. A pot disappears at its first monochromatic additive witness. This is NOT the independent-clock race.

## Exact survival dominance, all orders

At the same next number n and future controller schedule, let virtual active pots V_i inject into physical live pots P_i, with P_i⊆V_i. Allow arbitrary extra physical pots. If D can guarantee survival through horizon H in virtual state V, then D can guarantee it in physical state P.

Proof: simulate a winning virtual D strategy. On a D move select the live physical pot matched to the virtual move. On an S move in a matched physical pot, mirror it in the corresponding virtual pot. On an S move in an unmatched physical pot, simulate any virtual live pot. Adding an ingredient to both preserves inclusion; adding only to virtual also preserves it. If a matched physical pot boils after a mirrored move, virtual must boil too because a witness remains valid in a superset. Whenever a virtual pot dies discard its matching, whether or not the physical pot died. Thus every live virtual pot always retains a distinct live matched physical subset. If any virtual pot survives after H, a physical pot survives. This uses just monotonicity of the existence of an additive witness in the prior set; it works for any arities and any common controller schedule. It implies increasing initial cauldron count can only help D, and gives a safe antichain dominance test based on bipartite matching of ingredient-set inclusions. It is stronger than canonical relabeling and does not assert that arbitrary states with equal sizes are comparable.

## Exact finite minimax extension

For weak distinct, repeated/classical, weak two-or-three, and weak unrestricted distinct finite-sums, the following are the exact final death times (single-start, double-start):

* k=4: weak (20,20); classical (16,14); two-or-three (20,20); finite (20,20).
* k=5 classical: (22,22).

The weak/three/finite k5 general cases are not solved here. The weak single-start k5 search was true at H=23 but capped at H=24; no upper bound is inferred.

Proof by exact Boolean finite horizon. Write F(n,C,H) for D can keep at least one active pot through assignment H. If C empty, false; if n>H with C nonempty, true. For each live pot simulate the deterministic placement/removal of n, canonicalize the resulting masks; on D's turn take disjunction over children, on S's take conjunction. If sum over live pots of max(1,m−|pot|) exceeds H−n+1, true immediately, where m=2 classical and m=3 for all weak variants. Each pot needs at least that many additional assignments to boil; this prune is an unconditional necessary count. Equal pot masks have equivalent children. No bound on the untruncated number of states is needed for this finite test. F(1,empty pots,H−1)=true and F(1,empty pots,H)=false certify exact H, since surviving H−1 means final death≥H and Spoiler can force death by H.

Replayed all 24 archived k≤3 cells correctly. The decisive k4 pairs of node counts for H−1/H, respectively, with specified deterministic move ordering:
```
single weak 72153/7752; strong 2386/517; three 88211/7161; finite 88256/7161
double weak 97359/287818; strong 505/1550; three 103482/176941; finite 103560/178734
k5 strong single 231579/280166; double 430537/61044
```
Independent exact weak/classical k4 replay with different move ordering agrees on all horizons and dominance. The k5 classical results are bounded exact direct replays, not extrapolation.

Executable Javascript (verified for horizons ≤30, so 32-bit masks suffice; abort rather than guess on cap):
```js
function solve(k,single,mode,H,limit=3000000){let mem=new Map,states=0;let pairs=Array.from({length:H+1},(_,n)=>Array.from({length:Math.floor((n-1)/2)},(_,i)=>(1<<(i+1))|(1<<(n-i-1))));function boils(mask,n){if(mode==="strong"&&n%2===0&&(mask&(1<<(n/2))))return true;for(let p of pairs[n])if((mask&p)===p)return true;if(mode==="weak"||mode==="strong")return false;if(mode==="three"){for(let i=1;i*3<n;i++)if(mask>>i&1)for(let j=i+1;j*2<n-i;j++)if((mask>>j&1)&&(mask>>(n-i-j)&1))return true;return false}
let possible=1;for(let i=1;i<n;i++)if(mask>>i&1)possible|=possible<<i;return !!(possible>>n&1)}
function pop(x){let p=0;while(x){x&=x-1;p++}return p}
function f(n,C){if(!C.length)return false;if(n>H)return true;let need=C.reduce((s,x)=>s+Math.max(1,(mode==="strong"?2:3)-pop(x)),0);if(need>H-n+1)return true;let key=n+":"+C.join(",");if(mem.has(key))return mem.get(key);if(++states>limit)throw "cap";let D=single?(n%4===0||n%4===1):(n%4===1||n%4===2);let children=[];for(let i=0;i<C.length;i++){if(i&&C[i]===C[i-1])continue;let c=C.slice(),b=boils(c[i],n);if(b)c.splice(i,1);else c[i]|=1<<n;c.sort((x,y)=>x-y);children.push({c,b,size:pop(C[i])})}
if(D)children.sort((x,y)=>x.b-y.b||x.size-y.size);else children.sort((x,y)=>y.b-x.b||y.size-x.size);for(let {c} of children){let v=f(n+1,c);if(v===D){mem.set(key,D);return D}}mem.set(key,!D);return !D}
try{return {k,single,mode,H,alive:f(1,Array(k).fill(0)),states}}catch(e){if(e!=="cap")throw e;return {k,single,mode,H,cap:true,states}}}
for(const single of [true,false]) for(const mode of ["weak","strong","three","finite"]){
 const H=mode==="strong"?(single?16:14):20;
 const a=solve(4,single,mode,H-1),b=solve(4,single,mode,H);
 if(a.cap||b.cap||!a.alive||b.alive)throw Error("decision mismatch");
 console.log(a,b);
}
for(const single of [true,false]){
 const a=solve(5,single,"strong",21),b=solve(5,single,"strong",22);
 if(a.cap||b.cap||!a.alive||b.alive)throw Error("decision mismatch");
 console.log(a,b);
}
```

## Boundaries

Compare [S618's maximum last-boil](https://github.com/eliottcassidy2000/each-problem/commit/b8262e245ac042eb5fca5426c285fc1fa10dce6a), [S619's independent AP attack clocks](https://github.com/eliottcassidy2000/each-problem/commit/55f99a28910e4c5007feecf7bcd5a6e1e607bc3b), and [S620's matching compiler](https://github.com/eliottcassidy2000/each-problem/commit/cb31b41b9f9e534aa8c220b6f3323a0ccc62f483). In this game S can place undesired numbers in D's chosen pots, so a static matching is insufficient to give the value. The simulation-order theorem instead keeps the causal quantifier order. A future exact solver can cache antichains of upward survival and downward failure certificates rather than requiring state equality; its value remains a minimax calculation, not a Schur-number or Collatz proof.
