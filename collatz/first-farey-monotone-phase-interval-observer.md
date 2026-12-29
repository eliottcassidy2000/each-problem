# Monotone phase-interval observer compresses the octave prefix bank

More efficient alternative to the [mechanical phase trie](https://github.com/eliottcassidy2000/each-problem/commit/07768cfecf2875a9c668a786f10b9eda5c9e5d2d). Instead of enumerating a separate octave path for every mechanical tape, enumerate the actual positive valuation sequence once. Its allowable mechanical-phase set is always one interval, and the budget condition is one order-statistic of named thresholds. For the 48-site, seven-high-budget candidate the complete symbolic transition graph has **93,221 states, 190,843 edges**, with at most 4,262 states at a single layer. This observer is a new compact necessary compiler for the physical arithmetic pass; it alone does not certify an eight-high window or exclude a cycle.

Let P_i=Σ_(j<i) k_j be the cumulative actual dyadic valuation, with z_0=0. For the first rational clock q_i=floor(iK/h), threshold t_i={−iK/h}, and mechanical starting phase φ∈[0,1), the declared physical octave is
    z_i(φ)=q_i+1[φ≥t_i]−P_i, i>0.
(The cut on i=0 is omitted.) For fixed valuation prefix, every z_i is nondecreasing in the same φ. Feasibility z_i≥0 gives lower interval constraints; count of sites with z_i>0 is also nondecreasing, so an upper budget gives an upper interval constraint. Explicitly:
- P_i>q_i+1 is impossible.
- P_i=q_i+1 requires φ≥t_i, and then z_i=0.
- P_i<q_i makes this site necessarily high (increase base count).
- P_i=q_i contributes one high iff φ≥t_i (add conditional threshold).
Store only (i,P_i,lo,hi,base,sorted active thresholds), where φ∈[lo,hi), active thresholds lie strictly between lo and hi, and base includes all thresholds folded below lo. To add a lower cut, move all newly mandatory thresholds into base; to respect budget d, if more than d−base active thresholds remain, set hi to the next smallest one and discard that threshold and all later ones. An empty interval or base>d kills the candidate. All subsequent transitions depend only on this state. Since each feasible octave rise is at most one and at most d sites are high, a valuation step k never exceeds d+2, giving finite branching.

Induction proves this update is exact for all symbolic mechanical phase cells, not just a relaxation. The actual candidate's tiny phase perturbation is handled as in the prior mechanical-tape bank: choose the adjacent exact mechanical cell matching the actual floor sequence; then widen its limiting phase by 10^-9. This does not change symbolic state logic. Physical seed-class recursion uses the actual k_i and the hull of the limiting phase interval, so each distinct k-prefix is tested once rather than separately across several compatible tapes. Distinct complete valuation prefixes have disjoint odd congruence classes unless one extends the other; stopping at a singleton of an ancestor therefore does not duplicate its seed later.

## Exact compiler
For the first Farey h=72057431991,K=114208327604, all cuts are integer residues divided by h. No float determines a transition.
```js
function compiler(L,d){
const K=114208327604n,h=72057431991n;
let raw=Array.from({length:L},(_,i)=>(h-K*BigInt(i)%h)%h),cuts=[...raw].sort((a,b)=>a<b?-1:1);cuts.push(h);let q=Array.from({length:L},(_,i)=>Number(K*BigInt(i)/h)),ci=raw.map(x=>cuts.indexOf(x));
let layers=[new Map],all=[[]],root={P:0,lo:0,hi:L,base:0,marks:[],next:[]};layers[0].set("0,0,"+L+",0",root);all[0].push(root);let counts=[1],edges=0;
for(let i=0;i<L-1;i++){let map=new Map,list=[];for(let st of all[i]){let {P,lo,hi,base,marks}=st;for(let k=1;k<=Math.min(d+2,q[i+1]+1-P);k++){
let pp=P+k,l=lo,u=hi,b=base,ms=marks;
if(pp===q[i+1]+1)l=Math.max(l,ci[i+1]);
else if(pp<q[i+1])b++;
else {let c=ci[i+1];if(c<=l)b++;else if(c<u){ms=marks.slice();let ix=0;while(ix<ms.length&&ms[ix]<c)ix++;ms.splice(ix,0,c)}}
if(l>lo){let idx=0;while(idx<ms.length&&ms[idx]<=l)idx++;b+=idx;if(idx)ms=ms.slice(idx)}
if(b>d||l>=u)continue;
if(ms.length>d-b){u=Math.min(u,ms[d-b]);ms=ms.slice(0,d-b)}
if(l>=u)continue;
let key=[pp,l,u,b,...ms].join(","),next=map.get(key);if(!next){next={P:pp,lo:l,hi:u,base:b,marks:ms,next:[]};map.set(key,next);list.push(next)}st.next.push([k,next]);edges++;
}}
all.push(list);layers.push(map);counts.push(list.length);
if(list.length>1000000)break;
}
return {root,all,counts,edges,cuts}}

let c=compiler(48,7);
if(c.counts.reduce((a,b)=>a+b,0)!==93221||c.edges!==190843||c.counts.at(-1)!==4262)throw Error("compiler mismatch");
```
Independently compared the entire accepted phase cell set against direct per-cell evaluation of the floor and high count for 452,051 seeded variable-length prefix checks at (L,d)=(12,2),(17,3),(48,7), all exact matches.

The symbolic state bound allows precompilation of legal observer edges once. Every physical seed calculation still needs the exact residue, canonical affine endpoint and actual descent or other exclusion; a compact symbolic graph is not a convergence argument. The [previous legal forced-pair symbolic barrier](https://github.com/eliottcassidy2000/each-problem/commit/37d8e438573c20a1636019239ede74323b24d2c4) remains relevant.
