# Transfer 619 — S47b bounded kernel certificate and exact tight boards through W30 (logical 2901)

The [actual S47b diff](https://github.com/eliottcassidy2000/math/commit/42025802212518f4f3dd75fb7eea3c6d37f659aa) comments out LRCWindowPack1 in the root import list while retaining LRCKernelGate; the commit reports file-scale 0xC0000005 crashes and repaired stale olean artifacts. It does NOT establish a complete root build of the migrated census. Here we use a small exact Boolean certificate to avoid emitting one theorem per runner bank. This is a new mathematical check of the bounded problem, not a repair of the Lean environment.

For W=30 there are exactly THREE 13-element sets with M(S)=1/14:
- {1,2,...,13};
- {1,2,3,4,5,6,7,8,9,10,11,13,24};
- {2,4,6,...,26}.

All other 119,759,847 sets have M(S)>1/14, and every one of these admits a strict witness with reduced denominator ≤39. This cutoff is sharp for the strict class: [1,2,3,10,19,21,22,23,24,25,26,27,29] has no strict witness at q≤38. The conclusion is about all distinct positive speeds, not just the covering or primitive subset.

## Proof
Use the active increasing/decreasing branch argument and the complement-clause partition in [transfer 618](https://github.com/eliottcassidy2000/each-problem/commit/d0af0464ae81f3358f77a4dddd42f06e832dccea). The same finite bank with strict comparison 14min(r,q−r)>q is complete at D=2W. After finding an uncovered 13-set E, append its complement as another mandatory hit clause, excluding only E among 13-sets. Iterate until no surviving set. The exact output at D60 is the three displayed sets, with node counts 14, 2055, 4973, then 5936 for exhaustion. All three have a closed witness by transfer 618. Their strict failure at D60 means strict failure at every real t by the maximum lemma. Finally add the three exception clauses from the outset and rerun at D38 and D39; 10033 nodes find the sharp witness at D38, 9396 nodes exhaust at D39 (99 clauses incl three exceptions). Replaying a partition of the Boolean cube is logically distinct from relying on a compiler's output; the integer recursion below is an independently executable mathematical certificate description.

## Exact reproduction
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
let E=[];
for(;;){
 const r=solve(30,60,true,E); console.log(r);
 if(!r.found)break;
 E.push(r.s)
}
console.log(solve(30,38,true,E),solve(30,39,true,E));
```
No full Lean replay performed. This can be formalized through a recursive partition lemma quantified over a selected mask and remaining available mask; leaves need only length, subset, and intersection comparisons. A branch on the minimum residual clause explicitly partitions every compatible 13-set by its first chosen bit, so the verifier need not trust heuristic search or mask sorting (discarded masks can be separately certified by subset tests). These are a separate lowering path for S47b; neither the kernel's performance nor the archived DispatchComplete W is established.

### Fresh archive lenses
[S67f's two-state Toda transfer](https://github.com/eliottcassidy2000/math/commit/b828c0dfed84ee0c215daf221ffff75d62a9f52a) suggests compression of the proof state, with physical clause masks retained instead of a lone scalar;
[S91k's one-pass score aggregation](https://github.com/eliottcassidy2000/math/commit/20d6c0a539f4466b4939ce1c128bae8684885183) highlights why we need the shared joint certificate, not the per-mask observation count;
[S70 deletion-contraction](https://github.com/eliottcassidy2000/math/commit/d9a2d544e4616784fcfbc787ccc466871f4e401e) motivates a literal partition with a deleted prefix and a contracted chosen bit.
Compare [Euler's eight maximal simultaneous dyadic/triadic towers](https://github.com/eliottcassidy2000/each-problem/commit/0b86ca2bdb0817449cf6a67ac70ae6a654656588): keep the extreme admissible regions rather than every subobject. His CRT realizes the full local-pair register at arbitrary height; we have not established an analogous completeness extension of the finite safe mask family.

Scope: finite exact LRC14 classification through W30. All five smaller Sierpiński candidates, general Collatz, and unrestricted LRC remain separate open lanes.
