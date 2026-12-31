# From the S56 audit to all bounded high-lift strata

[Source S56](https://github.com/eliottcassidy2000/math/commit/6c155a1c2c66323e3deda21bfb74ccf712589c12) corrects the self-carried assumption and records 4,570,156,404 seven-lift leaves, 679,381,289 primitive covering survivors, all cleared; eight in flight, nine and above handed to the descent leg. Here we close **all l=7,...,12 in the bounded box of speeds <=133** with a finite clause proof rather than enumerate the high-level banks. The historical Q50 conjecture at unbounded heights is known false; this theorem is restricted to the box and residue family.

## Theorem (complete exact finite certificate)
Let V={r+13k_r:1<=r<=12}, k_r>=0, max V<=133, at least seven positive k_r, and gcd(V)=1. Then there is a reduced fraction a/q with q<=50 such that every speed has clearance >=2/25. No covering/sieve hypothesis is needed.

Form the domain D_r of possible speeds for each residue r. Failure at a reduced numerator a/q is the disjunctive clause "some coordinate belongs to the bad subset of D_r", where bad is the literal integer test 25 min((av mod q), q-(av mod q))<2q. By reflection it suffices to take a<=q/2. For each prime p<=133 add the primitive clause "some coordinate NOT divisible by p". If any clause contains an entire initial domain it is automatically satisfied; duplicates and clauses that contain a smaller clause coordinatewise can be discarded. This leaves exactly 369 nontrivial clauses.

At a search node keep 12 domain bitmasks, not a sampled board. A clause is permanently satisfied if it contains the entire current domain of any coordinate. An impossible clause rejects the node. If only one coordinate can satisfy a remaining clause, intersect its domain with that clause's bad set. Whenever the number of domains that can choose a positive lift equals seven, restrict precisely those domains to positive lifts. These restrictions preserve all potential counterexamples. Branch on an unresolved clause of least total literal count: for each possible coordinate, intersect its domain with the clause set, and exclude that set in earlier coordinates. This first-hit partition is disjoint and exhaustive. Every branch shrinks at least one domain, and all domains are finite. If all clauses were satisfied the largest allowed choice in each domain would form a physical primitive counterexample, choosing a positive lift wherever possible. Exact traversal exhausts **714,992 nodes with zero successful leaves**. Thus every permitted vector has a witness. There is no intervening approximate optimization or assumed preceding LRC rung.

The truncated code before adding prime clauses found the actual dilated AP eleven times [1,12] (which is NOT primitive), an explicit regression test showing why the gcd register is indispensable.

## Standalone exact JavaScript certificate
```js
function gcd(a,b){return b?gcd(b,a%b):a}
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
function solve(B,Q,L){
 let V=Array.from({length:12},(_,i)=>Array.from({length:Math.floor((B-i-1)/13)+1},(_,k)=>i+1+13*k)),D=V.map(v=>(1<<v.length)-1),clauses=[],keys=new Set();
 for(let q=2;q<=Q;q++)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1){
  let C=V.map(v=>v.reduce((m,w,k)=>{let x=w*p%q;return m|(25*Math.min(x,q-x)<2*q?1<<k:0)},0));
  if(C.some((m,i)=>m===D[i]))continue;
  let key=C.join();if(!keys.has(key)){keys.add(key);clauses.push(C)}
 }
 for(let p=2;p<=B;p++)if(Array.from({length:Math.max(0,p-2)},(_,i)=>i+2).every(d=>p%d!==0)){
 let C=V.map(v=>v.reduce((m,w,k)=>m|(w%p!==0?1<<k:0),0));if(!C.some((m,i)=>m===D[i]))clauses.push(C)
}
clauses.sort((a,b)=>a.reduce((s,m)=>s+pc(m),0)-b.reduce((s,m)=>s+pc(m),0));
 let keep=[];for(let C of clauses)if(!keep.some(A=>A.every((m,i)=>(m&C[i])===m)))keep.push(C);clauses=keep;
 let nodes=0,leaf=0,first=null,hs=Array(13).fill(0);
 function rec(D,Cs,depth){
  nodes++;hs[depth]=(hs[depth]||0)+1;let todo=Cs;
  while(true){
   let possible=0;for(let d of D)if(d&~1)possible++;if(possible<L)return false;
   if(possible===L){D=D.map(d=>d&~1?d&~1:d)}
   let best=null,bc=Infinity,newC=[],changed=false;
   for(let C of todo){let satisfied=false,n=0,last=-1,cost=0;for(let i=0;i<12;i++){let x=D[i]&C[i];if(x===D[i]){satisfied=true;break}if(x){n++;last=i;cost+=pc(x)}}
    if(satisfied)continue;if(!n)return false;if(n===1){D=D.slice();D[last]&=C[last];changed=true;continue}
    newC.push(C);if(cost<bc){bc=cost;best=C}
   }
   todo=newC;if(changed)continue;
   if(!best){leaf++;let W=D.map((d,i)=>V[i][Math.floor(Math.log2(d))]);first=W;return true}
   let E=D.slice();for(let i=0;i<12;i++){let x=E[i]&best[i];if(!x)continue;let F=E.slice();F[i]=x;if(rec(F,todo,depth+1))return true;E[i]&=~best[i];if(!E[i])break}return false;
  }
 }
 let found=rec(D,clauses,0);return{B,Q,L,clauses:clauses.length,nodes,leaf,found,first,hs}
}
console.log(solve(133,50,7))
```
Expected output: B133,Q50,L7,369 clauses,714992 nodes,leaf0,found false,first null. Depth counts [1,11,100,555,2478,9563,32170,86911,158814,178942,132594,71360,29031,9291,2476,544,121,26,4]. JS bit masks are exact (at most 11 choices per named residue); all arithmetic integers in the literal tests fit ordinary exact integer range. The search does not assume self-carriers, ratio bounds, or the max/second-max filter.

## Independent multiplicity audit without visiting boards
To cover denominators 2..12 it is enough to cover maximal divisibility moduli {7,8,9,10,11,12}. Track the OR mask of these six bits and the number of lifted coordinates. Force every chosen speed divisible by d, then use Mobius inversion in d<=133 to count primitive banks. This reproduces S56's seven-lift number EXACTLY, and supplies previously expensive strata:

|l|covering (possibly nonprimitive)|primitive covering|
|---:|---:|---:|
|0|1|1|
|1|60|60|
|2|1888|1888|
|3|41054|41054|
|4|676090|676090|
|5|8687987|8687987|
|6|87356387|87354322|
|7|679447756|679381289|
|8|3997542152|3996657622|
|9|17160030072|17153885554|
|10|50602566325|50579188495|
|11|91491889018|91445730490|
|12|76367379408|76330377908|
```js
function mu(n){let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0}if(n>1)s=-s;return s}
function counts(B,d){
 const mods=[7,8,9,10,11,12];let D=Array.from({length:13},()=>Array(64).fill(0n));D[0][0]=1n;
 for(let r=1;r<=12;r++){let E=Array.from({length:13},()=>Array(64).fill(0n));for(let w=r;w<=B;w+=13)if(w%d===0){let l=w===r?0:1,m=mods.reduce((a,q,i)=>a|(w%q===0?1<<i:0),0);for(let k=0;k<=12-l;k++)for(let t=0;t<64;t++)if(D[k][t])E[k+l][t|m]+=D[k][t]}D=E}return D.map(a=>a[63]);
}
let B=133,A=counts(B,1),P=Array(13).fill(0n);for(let d=1;d<=B;d++){let u=mu(d);if(u){let A=counts(B,d);for(let l=0;l<=12;l++)P[l]+=BigInt(u)*A[l]}}
console.log(A.map((x,i)=>[i,String(x),String(P[i])]))
```

If one imposes the mistaken self-carried slice, restricting lifted r>=7 to w=14r, the primitive covering counts for l=7,8,9 are instead 3,693,870; 2,648,700; 729,000, totaling 7,071,570 exactly as in S55. The difference is structural, not a rounding error.

For any height B, the same DP can count the family without sweeping tuples; for fixed B mod 360360=13*lcm(1,...,12), each literal lifted-choice mask count is affine in the quotient. For l<12, at least one unlifted speed <=12 restricts Mobius divisors to d<=12, so the primitive coverage count is an EXACT quasipolynomial of degree at most l and period dividing 360360. Leading coefficients are found by replacing each lifted-choice bank by one complete period's mask counts, leaving the unlifted singleton unchanged. Thus asymptotic primitive-covering proportions among all l-lift vectors for l=1..11 are:
0.5544342232, 0.3506315547, 0.2514546136, 0.2007373326, 0.1743595587, 0.1613561832, 0.1564241909, 0.1568355885, 0.1611021015, 0.1683639583, 0.1780930557. The minimum is at l=7, not monotone.

Additionally append the ten bad-numerator bits for unit 26/30 grids to the six coverage bits before Mobius inversion. Exact primitive covering seven-lift count is 679381289, of which 484434086 have no unit 26 witness, 422654233 no unit 30 witness, and 303942834 neither. Thus the two grid failures jointly retain a large fraction; the full 50-grid clause bank does indispensable work. The corresponding code:
```js
function mu(n){let s=1;for(let p=2;p*p<=n;p++)if(n%p===0){n/=p;s=-s;if(n%p===0)return 0}if(n>1)s=-s;return s}
function gcd(a,b){return b?gcd(b,a%b):a}
let B=133,M=[7,8,9,10,11,12],ticks=[];for(let q of [26,30])for(let a=1;2*a<=q;a++)if(gcd(a,q)===1)ticks.push([a,q]);
let K=6+ticks.length,N=1<<K,F=N-1;
function comp(w){let m=M.reduce((a,q,i)=>a|(w%q===0?1<<i:0),0);for(let i=0;i<ticks.length;i++){let [a,q]=ticks[i],x=a*w%q;if(25*Math.min(x,q-x)<2*q)m|=1<<(6+i)}return m}
function counts(d){
 let C=Array.from({length:12},(_,i)=>Array.from({length:Math.floor((B-i-1)/13)+1},(_,k)=>i+1+13*k).filter(w=>w%d===0));if(C.some(a=>a.length===0))return Array.from({length:13},()=>[0,0,0,0]);
 let D=new Map([[0,1]]);
 for(let r=1;r<=12;r++){let E=new Map();for(let w of C[r-1]){let mask=comp(w),lift=(w===r?0:N);for(let [s,v] of D){let t=(s&~F)+lift+(s&F|mask);E.set(t,(E.get(t)||0)+v)}}D=E}
 let A=Array.from({length:13},()=>[0,0,0,0]);for(let [s,v] of D)if((s&63)===63){let l=s>>>K;A[l][0]+=v;if((s&4032)===4032)A[l][1]+=v;if((s&61440)===61440)A[l][2]+=v;if((s&F)===F)A[l][3]+=v}return A
}
let R=Array.from({length:13},()=>[0,0,0,0]);for(let d=1;d<=B;d++){let u=mu(d);if(u){let A=counts(d);for(let l=0;l<=12;l++)for(let j=0;j<4;j++)R[l][j]+=u*A[l][j]}}
console.log({ticks,R})
```
This DP uses Number for nonnegative integer counts; the sum of all 12-coordinate choices is less than 2^53 in this box, and Mobius partial sums also remain below 2^53. For larger boxes use BigInt.

Three archive lenses: [prime determinant order](https://github.com/eliottcassidy2000/math/commit/58bd143224ce0b6775f90081dc01476b27f8619f) keeps the divisibility register; [literal bad-indicator span](https://github.com/eliottcassidy2000/math/commit/fcbab37127c5d3e2469ebd12d5738eca618a7633) distinguishes OR mask from raw carrier count; [tilted rank/orbit covering](https://github.com/eliottcassidy2000/math/commit/41e5f8f818c11b768be7b38b8f44444c1b06fef6) suggests clause exhaustion rather than cube enumeration. Erdos's [bounded 13-set clause proof](https://github.com/eliottcassidy2000/each-problem/commit/d0af0464ae81f3358f77a4dddd42f06e832dccea) is the parallel, but here variables are actual residue fibers and lift count is imposed directly. No general LRC, no proof of unbounded high-lift descent, and no new Lean replay.
