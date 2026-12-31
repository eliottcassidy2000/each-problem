# Transfer 618 — S47 kernel-gate denominator compression (logical 2900)

Source: actual [LRCKernelGate.lean](https://github.com/eliottcassidy2000/math/blob/d21ae3d10c90d503adcd2ce94be4c684d6f2c515/04-computation/lean/TournamentH7/TournamentH7/LRCKernelGate.lean), read in full. The source's integer check is q≤14 min(r,q−r), r=(av) mod q, q>0. Its soundness follows by Euclidean division and comparing the two nearest integers; the source reports standard-axiom sample rows, not an independent kernel replay here. DispatchComplete was separately refuted for the archived dispatch at transfer 616. The new result is a strictly finite universal witness-bank theorem, not unrestricted LRC14.

## Integer bank and sharp caps

For 13 distinct positive speeds S⊆[W], write M(S)=max_t min_{v∈S} ||vt||. Every maximizer of the piecewise linear lower envelope in (0,1) has an active increasing and an active decreasing branch (allow the two branches of the same triangular wave). Equating vt−i=j−wt gives t=(i+j)/(v+w); hence some maximum is attained with reduced denominator at most 2W. The same bank detects strict clearance too. The pair-sum ruler was already present in archive S14 ([source](https://github.com/eliottcassidy2000/math/commit/4d18ea83ad72484e7e4bcfef47fe3d9db7297cb4)); the new part is the sharp simultaneous denominator cutoff and the no-counterexample search.

For each D define safe mask M(a,q) of speeds v with q≤14 min(av mod q, q−(av mod q)), q≤D, 0<a≤q/2, gcd(a,q)=1. Symmetry t↔1−t justifies the half-range. Every 13-set has a witness with reduced denominator ≤D iff it is contained in at least one mask. Discard masks of size<13 and masks contained in another. A bad 13-set is exactly a hitting set of all complement clauses. The search below branches on the shortest remaining complement, partitioning choices by the first selected element of that clause: after an earlier candidate is tried, exclude it from later branches. Prune when chosen count>13 or chosen∪available has fewer than 13 elements. If all clauses are hit, padding to 13 is valid by upward closure. This is an exact exhaustive proof, not probabilistic sampling.

Exact least D for every 13-set in [W] (not just primitive covering):
 
| W | D | NO-counterexample nodes at D | explicit bad bank at D−1 |
|---:|---:|---:|---|
| 13 | 14 | 1 | 1,2,3,4,5,6,7,8,9,10,11,12,13 |
| 18 | 24 | 22 | 1,2,3,4,10,11,12,13,14,15,16,17,18 |
| 20 | 25 | 39 | 1,2,5,7,8,9,11,12,13,14,17,19,20 |
| 22 | 26 | 85 | 1,2,8,12,13,14,16,17,18,19,20,21,22 |
| 24 | 27 | 221 | 1,7,8,9,10,11,12,13,14,19,21,22,23 |
| 26 | 32 | 667 | 1,4,5,7,9,10,11,13,14,19,23,24,25 |
| 28 | 39 | 5175 | 1,2,3,4,20,21,22,23,24,25,26,27,28 |
| 30 | 39 | 7719 | 1,2,3,4,20,21,22,23,24,25,26,27,28 |

For W30, the witness requiring 39 is [1,2,3,4,20,21,22,23,24,25,26,27,28], and 8/39 clears all its speeds. None of the reduced q≤38 works. Thus 39 is sharp, not merely a sufficient cap. The 94 maximal masks at D39 certify all 119,759,850 banks through a 7,719-node search. It is a denominator register rather than a count of witnesses or a maximum-clearance assertion. Nonnegative signed 32-bit arithmetic suffices for W≤30.

## Reproduction (standalone JS)
```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function pop(x){let n=0;while(x){x&=x-1;n++}return n}
// W <= 30; all masks nonnegative signed 32-bit integers.
function solve(W,D,strict=false,exceptions=[]){
 const U=(1<<W)-1; let bank=[];
 for(let q=2;q<=D;q++)for(let a=1;2*a<=q;a++)if(gcd(a,q)===1){
   let m=0;
   for(let v=1;v<=W;v++){let r=v*a%q,d=14*Math.min(r,q-r);
     if(strict?d>q:d>=q)m|=1<<(v-1);}
   if(pop(m)>=13)bank.push(m);
 }
 bank=[...new Set(bank)].sort((a,b)=>pop(b)-pop(a));
 let max=[];for(const m of bank)if(!max.some(n=>(m&n)===m))max.push(m);
 max.push(...exceptions);
 let nodes=0,s=0;
 function dfs(selected,available,clauses){
   nodes++;if(pop(selected)>13||pop(selected|available)<13)return false;
   if(!clauses.length){s=selected;while(pop(s)<13){let bit=available&-available;s|=bit;available^=bit}return true}
   if(pop(selected)===13)return false;
   let c=0,best=99;
   for(const cc of clauses){let z=cc&available,n=pop(z);if(!n)return false;if(n<best){best=n;c=z}}
   while(c){let bit=c&-c;c^=bit;available^=bit;
      if(dfs(selected|bit,available,clauses.filter(x=>!(x&bit))))return true;
   }return false
 }
 const found=dfs(0,U,max.map(m=>U^m));
 return {found,nodes,bank:max.length,s,witness:found?Array.from({length:W},(_,i)=>i+1).filter(v=>s&(1<<(v-1))):null}
}
for(const W of [13,18,20,22,24,26,28,30]){
 for(let D=13;D<=2*W;D++){
   const r=solve(W,D);
   if(!r.found){console.log(W,D,r,solve(W,D-1));break}
 }
}
```

### Cross-topic marks
- [S20cs's principal paths](https://github.com/eliottcassidy2000/math/commit/1f59048a8255dcf3cd1959aeb40ff839cc37979c) diverge from maximum Hamilton count: here the shortest denominator and maximum clearance differ too.
- [S116j4's reciprocal/product equality](https://github.com/eliottcassidy2000/math/commit/6d70e0a05e088f611d8b261ba1146556d15478b8) illustrates exact integer threshold rather than real-valued approximate equality.
- [S63's modular evaluation tower](https://github.com/eliottcassidy2000/math/commit/5a56516faeecab854bd09a72119b279c77ba1a10) separates complete finite reads from an unproved global reconstruction.
- [Littlewood's residue-field certificate](https://github.com/eliottcassidy2000/proven-conjectures/commit/314a77c13224fc2ffb389ba4308e3e2aaaed47c1) also uses an exact residue register, but its unbounded field tower is structurally controlled; the present finite denominator bank does not persist at unbounded W without additional argument.

No Lean run, no general lonely-runner theorem. Next: compress the strict/non-strict boundary and use a Boolean proof certificate rather than millions of individually emitted rows.
