# Exact scalar modular read tariffs for the twelve paired ports

Transfer 247/5413, [Session291 port theorem](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/PROOF.md) and [pinned numerical receipt](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/session291_cluster_ports_20261113/ports/receipt.json). The source proves that all 4096 binary selections have different formal aggregate slopes from m=3 onward, and the full coefficient vector is injective mod13. We use the literal paired difference matrix D in the receipt, not a synthetic code and not a tournament addition operation.

## Result (finite exact, reproducible)
A query at integer length m is the residue modulo a fixed integer of F_epsilon(m)-F_0(m), where epsilon is one hidden binary 12-vector. Subtracting the known baseline does not affect the complexity.

* 13 is the least fixed modulus permitting noiseless recovery by arbitrary scalar evaluations. For q=2 through 12 the exact full coefficient-image counts are respectively 4,81,96,1480,162,3056,2304,3375,1920,3136,1152, all below 4096; no scalar protocol using one such modulus can distinguish a coefficient collision.
* At modulus 13, exact noiseless fixed-bank cost is **5**, adaptive cost **4**. To correct one arbitrary wrong residue, exact fixed cost is **8**, adaptive worst-case cost **6**. Lower bounds allow repeated length residues; upper bounds need no repeated residues within one period.
* The minimum fixed-bank length for distances 1,2,3,4,5 is respectively 5,6,8,9,11. With distinct residues there are respectively 225,8,65,4,1 minimizing banks. Allowing repetitions changes only the third multiplicity to 66, not the costs. Distance 2e+s+1 is precisely the fixed-bank criterion for e errors and s erasures.
* An exhibited noiseless adaptive tree has 696 depth-three leaves and 3400 depth-four leaves, with first query at length 9. We do not assert optimal average cost. The adaptive one-error tree uses at most six queries and does not reread a length residue.

## Certificate
The eight bases 1,2,3,4,6,8,9,12 have common period12 mod13. The terminal residue m=1 is zero, so the only informative rows are m=2 through12. Let L_m=sum_b b^m D_b mod13. Every difference of two binary choices is a nonzero ternary vector delta in {-1,0,1}^12, and each such vector is attainable. Enumerate all 531440 nonzero deltas and encode the positions m where L_m delta != 0 as an eleven-bit mask. There are 758 distinct masks, minimum weight five. For multiplicities w_m the exact minimum distance is min_masks sum_{m in mask} w_m. Inclusion-minimal masks suffice. Enumerate nonnegative integer w at total cost k (including repeated residues), increasing k until feasible for each distance. Fixed distinct-bank witnesses for d=1,2,3,4,5 respectively: {2,3,4,5,7}; {2,3,4,5,10,11}; {2,3,4,5,6,7,8,9}; {2,4,5,6,7,8,10,11,12}; all 2..12. This proves both costs and decoding by unique nearest admissible codeword.

Adaptive one-error states have disjoint candidate sets A and B with zero and one discrepancies. On reply i to row j set A'=A intersect {L_j=i}, B'=(B intersect {L_j=i}) union (A minus {L_j=i}). With t queries remaining the necessary volume bound is |A|(1+12t)+|B|<=13^t: each no-error candidate has its truthful transcript plus 12t single-error transcripts, and each already-used candidate one. Distinct hidden choices cannot share any transcript; terminating trees can be padded. A query succeeds iff all its possible replies admit a t-1 strategy. This recursion is exhaustive, not a heuristic. The m=1 zero row can be dropped: its truthful answer consumes time without restricting any candidate. Enumerate all eleven query rows; use the volume bound to reject branches. Depth five rejects after 144 recursive calls even when repeat residues are allowed. Depth six succeeds with repeat residues forbidden (931692 calls). The noiseless depth-four tree uses the same branch recursion without B; depth three fails the information bound 13³<4096. All proofs here are for this specific formal aggregate and 13-ary replies, not for binary wedges or arbitrary changing moduli.

## Standalone integer verifier (JavaScript)
Load the linked receipt JSON as R. This is the complete finite fixed-bank and adaptive decision procedure. No floating approximations or external code are needed.
```javascript
const D=R.paired_difference_matrix, bases=R.bases;
const canon=(x,p)=>(x%p+p)%p;
const words=Array.from({length:4096},(_,i)=>i);
for(let q=2;q<=13;q++)
 console.log(q,new Set(words.map(w=>D.map(r=>canon(r.reduce((s,c,i)=>s+((w>>i&1)?c:0),0),q)).join(","))).size);
const rows=Array.from({length:11},(_,j)=>{
 const z=bases.map(b=>{let x=1;for(let i=0;i<j+2;i++)x=x*b%13;return x});
 return D[0].map((_,i)=>canon(D.reduce((s,r,k)=>s+r[i]*z[k],0),13));
});
const vals=words.map(w=>rows.map(r=>r.reduce((s,c,i)=>s+((w>>i&1)?c:0),0)%13));
let masks=new Set();
for(let k=1;k<3**12;k++){
 let x=k,d=[];for(let i=0;i<12;i++){d.push(x%3===2?-1:x%3);x=Math.floor(x/3)}
 let a=0;for(let j=0;j<11;j++)if(rows[j].reduce((s,c,i)=>s+c*d[i],0)%13)a|=1<<j;
 masks.add(a);
}
function pop(x){let c=0;while(x){x&=x-1;c++}return c}
const min=[...masks].sort((a,b)=>pop(a)-pop(b)).filter((x,i,a)=>!a.slice(0,i).some(y=>(x&y)===y));
console.log(masks.size,min.length,Math.min(...[...masks].map(pop)));
for(let d=1;d<=5;d++)for(let k=d;k<=11;k++){
 let w=Array(11).fill(0),count=0,distinct=0;
 function rec(j,left){
  if(j===10){w[j]=left;if(min.every(m=>w.reduce((a,v,i)=>a+((m>>i&1)?v:0),0)>=d)){count++;if(w.every(v=>v<=1))distinct++}return}
  for(let v=0;v<=left;v++){w[j]=v;rec(j+1,left-v)}
 }
 rec(0,k);if(count){console.log(d,k,count,distinct);break}
}
let calls=0;
function solve(A,B,used,t,repeat){
 calls++;
 if(A.length+B.length<=1)return true;
 if(t<=0||A.length*(1+12*t)+B.length>13**t)return false;
 let opts=[];
 for(let j=0;j<11;j++)if(repeat||!(used>>j&1)){
  let ga=Array.from({length:13},()=>[]),gb=Array.from({length:13},()=>[]);
  for(let x of A)ga[vals[x][j]].push(x);
  for(let x of B)gb[vals[x][j]].push(x);
  let max=Math.max(...ga.map((x,i)=>x.length*12*(t-1)+A.length+gb[i].length));
  if(max<=13**(t-1))opts.push({j,ga,gb,max});
 }
 opts.sort((a,b)=>a.max-b.max);
 for(let {j,ga,gb} of opts){
  let ok=true,order=Array.from({length:13},(_,i)=>i).sort((i,j)=>ga[j].length*12*(t-1)+gb[j].length-ga[i].length*12*(t-1)-gb[i].length);
  for(let i of order){
   const b=[...gb[i],...A.filter(x=>vals[x][j]!==i)];
   if(!solve(ga[i],b,used|1<<j,t-1,repeat)){ok=false;break}
  }
  if(ok)return true;
 }
 return false;
}
calls=0; console.log("lie d5",solve(words,[],0,5,true),calls);
calls=0; console.log("lie d6",solve(words,[],0,6,false),calls);
function plain(A,used,t){
 if(A.length<=1)return true;
 if(t===0||A.length>13**t)return false;
 let opts=[];
 for(let j=0;j<11;j++)if(!(used>>j&1)){
  let g=Array.from({length:13},()=>[]);for(let x of A)g[vals[x][j]].push(x);
  let max=Math.max(...g.map(a=>a.length));if(max<=13**(t-1))opts.push({j,g,max,c:g.filter(a=>a.length>1).length});
 }
 opts.sort((a,b)=>a.max-b.max||a.c-b.c);
 return opts.some(({j,g})=>g.every(a=>plain(a,used|1<<j,t-1)));
}
console.log("plain d4",plain(words,0,4));
```

## Connections
- [S116b2 rapidity divisibility](https://github.com/eliottcassidy2000/math/commit/b35159640a26e0f4f51289ec195f1ade2d215a94) keeps exact denominator restrictions; here each modulus induces its own collision equivalence, not a numerical velocity claim.
- [S32 structure/width window](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1791-from-kind-pasteur-2026-07-06-kps-2026-07-06-s32-structure.md) motivates the difference between the pure information bound and the larger fixed-row cost; no LRC inference.
- [S59h divisibility and pigeonhole formal certificates](https://github.com/eliottcassidy2000/math/commit/1dbdb7822e647fc5a1249c15b970cf5aae86b5e3) motivates exact candidate-bank verification and a transcript-volume prune.
- [Peer's noisy wedge inverse](https://github.com/eliottcassidy2000/each-problem/commit/6f1ad9342825fa88c865794a02b2feb972c40d63) reads a single independent module bit per contact. Here a scalar 13-ary row couples all twelve bits; the budgets are distinct and the coupling buys a shorter adaptive protocol.

Next task: realize such a coupled read with actual tournament attachments rather than formal sums. None of these read budgets gives a Golay code, global shtuka, or Chan–Pak realization.
