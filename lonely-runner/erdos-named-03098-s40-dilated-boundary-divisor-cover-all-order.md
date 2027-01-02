# Named transfer 816: an all-order divisor-cover cutoff for nonaligned dilated boundary families

Source [KPS S40](https://github.com/eliottcassidy2000/math/commit/62556237a86574d4f62dff9be20e810e10654d9e), actual reflection [EOF](https://github.com/eliottcassidy2000/math/blob/62556237a86574d4f62dff9be20e810e10654d9e/07-reflections/the-achievability-gauntlet-periodic-mediant-sporadic-depths-kps-S40.md), script and both output files. S40 correctly already recognizes the composite N=25 mediant (S38's conjectured prime-only obstruction was not a new unsolved global issue by S40). Its targeted order-three census stops at N=28. Here is an all-order theorem for a precisely specified part of that family.

## Result and cutoff

Let S be N distinct positive speeds containing an AP A={a,a+d,...,a+(L-1)d} with d∤a. Suppose there are at most r=3 additional speeds, all <=d(N+1). Then if N reaches the following cutoff, M(S)>=1/N. Columns correspond to upper bounds r=1,2,3.

| d | 1 | 2 | 3 |
|---|---:|---:|---:|
|2|8|14|16|
|3|15|21|27|
|4|20|36|44|
|5|25|45|55|
|6|30|54|78|
|7|35|77|91|

In particular no strict first gap remains in this nonaligned family at high N. This is an explicit tail closure, not a conjecture of sporadic behavior.

To prove it, test the literal times 1/(dq) for 1<=q<=m=floor(N/d). Every core runner is nonzero mod d, so none is divisible by dq. Only extra runners divisible by d can obstruct the grid; write them d z_i, z_i<=N+1. A grid fails exactly when q divides one of the z_i. If all q<=m fail, lcm(1,...,m) divides the product of these at most r integers, at most (N+1)^r. Conversely an uncovered q gives distance at least 1/(dq)>=1/N for every runner. This is a divisor-cover avoidance criterion, not just a denominator factorization heuristic.

For the infinite tail use lcm(1,...,m)>=2^m/(m+1), because each binomial coefficient C(m,j) divides that lcm: for each prime, the valuation from the floor-sum formula is at most floor(log_p m) (one carry per digit). For m large enough, 2^m>d^3(m+1)^4. The first such m for d=2..7 is 21,24,25,26,27,28, and the inequality is permanent since 2((m+1)/(m+2))^4>1 there. This proves the cutoff for N>=120 except potentially d=6,7; for those, exact lcm comparison bridges the earlier portion (lcm> d^3(m+1)^3 for every m>=17). More explicitly the last failing m for this lcm comparison is 10,12,12,15,16,16 respectively. Thus all N>=120 are covered. For N<=120 the exact divisor masks of z in [1,N+1] are enumerated and compared in unions of up to three (allow repeats to pad), giving the sharper cutoffs above. The cutoffs are sufficient for actual APs; they are exact last-failure thresholds of this relaxed divisor-cover bank and need not be optimal for physical APs with further marks.

## Complete order-three classification in the nonaligned near-boundary subfamily

Define the targeted family precisely: d=p=4 or 5, 1<=a<=d+1, d∤a, max(3,N-3)<=L<=N-1; additional speeds lie in [1,d(N+1)] and within d of at least one AP endpoint. Require distinct speeds and gcd=1. This is the nonaligned part of S40's literal targeted near-endpoint construction, without the archived height cap or a lexicographic sample.

Above the cutoff in the table the target p/(pN+3)<1/N is impossible. For p=4 check remaining N=5..43, and p=5 N=5..54. The exact marked peak / hitting-set compiler of S39 applies: a reduced time denominator must be a multiple of pN+3 and <=2W; require core and extra marks safe at this target time; intersect all masks from times where the core is strictly above it, and exhaust all r-element hits. Both attainability and the maximum are thereby checked.

Results:
- p=4: 464 AP charts, 5,399 feasible marked phase cases, 124 search nodes after empty-mask rejection, zero hits.
- p=5: 745 AP charts, 13,038 marked phase cases, 164 nodes, exactly one hit: N=6, S={1,5,6,11,16,17}, t=10/33.

Thus within this exact nonaligned targeted family the p=5 hit is genuinely isolated at all N>=5, and p=4 never occurs. The conclusion is limited to this family. In particular a divisible-by-d AP start is NOT covered, and neither arbitrary speed sets nor different defect arrangements are thereby classified.

## Reproduction

Integer-only JS for the divisor cutoff (first finite loop) and the infinite inequality check:

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
for(let d=2;d<=7;d++){
 let m0=1;while(2n**BigInt(m0)<=BigInt(d)**3n*BigInt(m0+1)**4n)m0++;
 let l=1n,lastM=0;
 for(let m=1;m<=m0;m++){
  l=l*BigInt(m)/gcd(l,BigInt(m));
  if(l<=BigInt(d*(m+1))**3n)lastM=m;
 }
 if(d*(lastM+1)>120)throw Error("tail");
 let last=[0,0,0];
 for(let N=1;N<=120;N++){
  const m=Math.floor(N/d);if(!m)continue;
  const full=(1n<<BigInt(m))-1n;
  let A=[...new Set(Array.from({length:N+1},(_,i)=>{
   let b=0n;for(let q=1;q<=m;q++)if((i+1)%q===0)b|=1n<<BigInt(q-1);
   return b;
  }))];
  A=A.filter(b=>!A.some(c=>b!==c&&(b&c)===b));
  if(A.includes(full))last[0]=N;
  let two=false,three=false;
  for(let i=0;i<A.length;i++)for(let j=i;j<A.length;j++){
   let b=A[i]|A[j];if(b===full)two=true;
   if(A.some(c=>(b|c)===full))three=true;
  }
  if(two)last[1]=N;if(three)last[2]=N;
 }
 console.log(d,last.map(x=>x+1),m0,lastM);
}
```

Exact finite target replay:

```js
const lo=(x,a,d)=>{let r=x*a%d;return Math.min(r,d-r)};
const pop=b=>b.toString(2).replace(/0/g,"").length;
for(const p of [4,5]){
 const maxN=p===4?43:54;let rows=0,cases=0,nodes=0,hits=[];
 for(let N=5;N<=maxN;N++){
  const q=p*N+3,W=p*(N+1),times=[];
  for(let d=2;d<=2*W;d++)for(let a=1;a<=d/2;a++)
   if(gcd(a,d)===1)times.push([a,d]);
  const ts=times.filter(([a,d])=>d%q===0);
  for(let L=Math.max(3,N-3);L<=N-1;L++)for(let a0=1;a0<=p+1;a0++){
   if(a0%p===0)continue;
   const A=Array.from({length:L},(_,i)=>a0+i*p),r=N-L;
   const pool=Array.from({length:W},(_,i)=>i+1).filter(x=>!A.includes(x)&&Math.min(Math.abs(x-A[0]),Math.abs(x-A.at(-1)))<=p);
   const valid=ts.filter(([a,d])=>A.every(x=>lo(x,a,d)*q>=p*d));
   rows++;if(!valid.length)continue;
   const bank=times.filter(([a,d])=>A.every(x=>lo(x,a,d)*q>p*d)).map(([a,d])=>{
    let b=0n;pool.forEach((x,i)=>{if(lo(x,a,d)*q<=p*d)b|=1n<<BigInt(i)});return b;
   });
   for(const [a,d] of valid){
    let allow=0n;pool.forEach((x,i)=>{if(lo(x,a,d)*q>=p*d)allow|=1n<<BigInt(i)});
    if(pop(allow)<r)continue;cases++;
    let set=[...new Set(bank.map(b=>b&allow))];if(set.includes(0n))continue;
    set.sort((b,c)=>pop(b)-pop(c));let minimal=[];
    for(let b of set)if(!minimal.some(c=>(b&c)===c))minimal.push(b);
    function check(mask,budget,idx){
     if(!budget){
      let S=A.concat(pool.filter((_,i)=>Boolean(mask&(1n<<BigInt(i))))).sort((a,b)=>a-b);
      if(S.reduce(gcd,0)===1)hits.push({N,S,time:[a,d]});return;
     }
     for(let i=idx;i<pool.length;i++)if((allow&(1n<<BigInt(i)))&&!(mask&(1n<<BigInt(i))))check(mask|(1n<<BigInt(i)),budget-1,i+1);
    }
    function dfs(mask,budget){
     nodes++;let b=minimal.find(c=>(mask&c)===0n);
     if(b===undefined){check(mask,budget,0);return;}if(!budget)return;
     for(let bits=b;bits;bits&=bits-1n)dfs(mask|(bits&-bits),budget-1);
    }
    dfs(0n,r);
   }
  }
 }
 console.log({p,rows,cases,nodes,hits:[...new Map(hits.map(x=>[JSON.stringify(x),x])).values()]});
}
```

## Source connections

- [Joint Kummer saturation](https://github.com/eliottcassidy2000/math/commit/85e6a75bae20cc66c92c557aa67f253d0acc2dcb) supplies the distinction between a joint conductor and a single scalar read. Our d∤a mark makes every core term safe on all denominator subclocks.
- [Distinct large-order guard witnesses](https://github.com/eliottcassidy2000/math/commit/c157ae2f97832b14dcc0569491255e29fbe41e76) is the Sierpiński converse viewpoint: exceeding a finite divisor bank forces a new guard.
- [Type II prefix-row compatibility](https://github.com/eliottcassidy2000/math/commit/319d400bf4be8706c3430c9909439661bbc04080) also treats literal finite row exclusion, retaining which divisors actually meet the row rather than assuming primality is the whole criterion.

The [independent all-height single-ladder inverse conductor](https://github.com/eliottcassidy2000/each-problem/commit/84b2a7af4d3a6b234a1c201be5c74508cd001d44) and peer retained-union method are complementary; this is a different grid mechanism, via sparse divisor coverage rather than arc measure. No unrestricted LRC result follows.
