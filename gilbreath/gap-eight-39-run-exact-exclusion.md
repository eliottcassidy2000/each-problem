# Raw cap-four input fence: exclude 39 consecutive gap-eight primes below 3.04×10^18

Extends [40-run exclusion](https://github.com/eliottcassidy2000/each-problem/commit/997d0af46afbbc6913e512ad5656978429b2de1c) for literal consecutive primes. The global admissible wheel cap is still 41 and this finite exclusion does not bound deeper Gilbreath rows.

## Exact finite result

Cut the cycle of reduced residues modulo 19# at every gap >8. Any 39-consecutive-prime run above 19 with every gap <=8 must sit within a component of length 39, 40, or 41. Keep 39 entries, omitting zero, one, or two respectively, discarding any resulting gap >8. There are exactly 12+32+876=920 such marked templates. All are admissible modulo 41#; the consecutive CRT expansion through primes 23,29,31,37,41 gives totals 968,2660,7006,41842,345326 template-address pairs. The distinct start residues number 85366, and the least is 348152921.

For every marked starting phase in 0<=t<10000 complete periods of M=41#=304250263527210, sieve all 39 sites by subsequent primes through 1009. Exactly 3,453,260,000 template-period records are excluded, with last nonzero witness at 463 (one record). No record remains. The raw prime value at each prospective start exceeds 1009, so divisibility never mistakes the testing prime itself for a composite. Small-start runs through the prime 19 are disposed of by the first run of 30 consecutive primes ending at 113 followed by 127 (gap14), as in the preceding proof. Thus no 39 consecutive prime block with gaps <=8 starts below

    3,042,502,635,272,100,000.

In that range the maximum length of such a run is at most 38. This is an improvement over the old 40-run bound at the SAME height, not an all-height bound. The records include duplicate phase starts with distinct marked site sets.

## Integer replay (JavaScript)

All numerical operations in the sieve itself use integers below 2^53 (CRT values below M, modular products below 1009², counts below 3.5e9); the large height is printed by BigInt. No primality estimates or floating rounding are used.

```js
const P=[2,3,5,7,11,13,17,19],W=P.reduce((a,b)=>a*b,1),bad=new Uint8Array(W);
for(let p of P)for(let i=0;i<W;i+=p)bad[i]=1;
let u=[];for(let i=0;i<W;i++)if(!bad[i])u.push(i);
let cuts=[];for(let i=0;i<u.length;i++)if(u[(i+1)%u.length]+(i+1===u.length?W:0)-u[i]>8)cuts.push(i);
let ts=[],hist={};
for(let j=0;j<cuts.length;j++){
 let lo=cuts[j]+1,hi=cuts[(j+1)%cuts.length]+(j+1===cuts.length?u.length:0),k=hi-lo+1;if(k<39)continue;
 let a=Array.from({length:k},(_,i)=>u[(lo+i)%u.length]+Math.floor((lo+i)/u.length)*W);
 function go(omit,start){
  if(omit.length===k-39){let b=a.filter((x,i)=>!omit.includes(i));if(b.slice(1).some((x,i)=>x-b[i]>8))return;
   ts.push({a:b[0]%W,off:b.map(x=>x-b[0])});hist[k]=(hist[k]??0)+1;return}
  for(let i=start;i<k;i++)go([...omit,i],i+1)
 }go([],0)
}
let cs=[],M,cnt=[0,0,0,0,0];
for(let t of ts){let cur=[t.a],m=W;
 for(let [idx,p] of [23,29,31,37,41].entries()){
  let next=[],res=new Uint8Array(p);for(let o of t.off)res[(p-o%p)%p]=1;
  for(let x of cur)for(let k=0;k<p;k++){let y=x+k*m;if(!res[y%p])next.push(y)}
  cur=next;m*=p;cnt[idx]+=cur.length;
 }
 if(!cur.length)throw Error("template unexpectedly inadmissible");
 cs.push({x:cur,off:t.off});M=m;
}
if(ts.length!==920||hist[39]!==12||hist[40]!==32||hist[41]!==876||cnt.join(",")!=="968,2660,7006,41842,345326"||new Set(cs.flatMap(z=>z.x)).size!==85366)throw Error("CRT");
let N=10000,pr=[];for(let p=43;p<=1009;p+=2){let prime=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){prime=false;break}if(prime)pr.push(p)}
let inv=pr.map(p=>{let m=M%p;for(let i=1;i<p;i++)if(m*i%p===1)return i});
let loss=pr.map(()=>0),remain=0,records=0;
for(let {x,off} of cs){
 let allowed=pr.map((p,i)=>{let bs=new Uint8Array(p);for(let o of off)bs[((p-o%p)*inv[i])%p]=1;
  return {bs,good:Array.from({length:p},(_,i)=>i).filter(i=>!bs[i])}});
 for(let s of x){
  if(s<=1009)throw Error("prime equality");records++;
  let sh=pr.map((p,i)=>((s%p)*inv[i])%p),live=0;
  for(let r of allowed[0].good){
   let t=(r-sh[0]+pr[0])%pr[0];
   for(;t<N;t+=pr[0]){
    live++;let i=1;for(;i<pr.length;i++)if(allowed[i].bs[(t+sh[i])%pr[i]]){loss[i]++;break}
    if(i===pr.length)remain++;
   }
  }
  loss[0]+=N-live;
 }
}
if(remain||records!==345326||loss.reduce((a,b)=>a+b,0)!==3453260000||pr.filter((p,i)=>loss[i]).at(-1)!==463)throw Error("exclusion");
console.log({records,remain,limit:String(BigInt(M)*BigInt(N)),last:pr.map((p,i)=>[p,loss[i]]).filter(x=>x[1]).slice(-10)})
```

Last bank exclusions: 277:2,281:2,283:1,307:2,311:2,317:2,331:2,367:1,409:1,463:1.

## Structural relevance

[Staircase address versus survival](https://github.com/eliottcassidy2000/abstract-structures/blob/main/abstract-concepts/gilbreath-staircase-address-survival.md) distinguishes the raw input address from the height along the causal cone. This bound improves only the raw address bank. Three newly considered archive perspectives: [mac-mini S83 joint facet rigidity failure](https://github.com/eliottcassidy2000/math/commit/c87a87dc179329f50b7782b0ebec9c1cfd2eb1a0) warns that a global structural minimum need not certify the actual small-measure event; [monad S6 near-transitive extrapolation failure](https://github.com/eliottcassidy2000/math/commit/98d11f21b555be2088de4bf57825a343c03c665e) motivates complete wheel enumeration rather than fitting the last two extrema; [Opus S271 near-dilate tower](https://github.com/eliottcassidy2000/math/commit/f34eac0faf617b6a8c1f4e0730ef4cb2600db671) suggests retaining a fixed phase chart under growing modulus. Peer [Erdos's rigorous small-core reduction](https://github.com/eliottcassidy2000/each-problem/commit/9e79f76273056b4cc764875fe7dda5fe8f1e1005) similarly enumerates actual admissible core inputs, not heuristic random samples. The missing step for Gilbreath is still the cancellation of height across deeper marked rows; ordinary leading ones are not established for all primes.
