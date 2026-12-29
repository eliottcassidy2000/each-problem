# Raw cap-four input fence: exclude 40 consecutive gap-eight primes below 3×10^18

Extends the prior exact 41-prime fence https://github.com/eliottcassidy2000/each-problem/commit/66e08e2dd87371f02860f0125ddcb5aa4aede92a and archived six extrema https://github.com/eliottcassidy2000/math/blob/895ba0cf7955d91e13cfff5edd2a602f886d9796/research/gilbreath-gap-eight-six-extremizers-and-sharp-wheel-spacing.md . All claims are on raw consecutive-prime inputs, not the full absolute-difference dynamics.

Cut the reduced-residue cycle modulo W=19# at every gap >8. The maximum component size is 41 (six components); there are two components of size 40, twelve of 39. A run of 40 primes above 19 is in a component of size 40 or 41. In size 40 all sites are required; in size 41 omit exactly one site such that the resulting gap is still ≤8. This includes either endpoint deletion. The enumeration gives exactly 110 marked templates, all admissible, and 24,152 pairs (template, allowed starting residue) modulo M=41#=304250263527210. There are only 12,504 distinct starting residues across those pairs; do not count the duplicate phase addresses as distinct starting integers. The least positive start is 49,284,139,603. Skipping an admissible residue imposes a possible extra primality-avoidance requirement, but our exclusion only needs the necessary condition that the 40 named sites are prime.

Filter every one of the 24,152 template-address pairs in 10,000 complete periods of M by divisibility of the 40 named sites by primes in (41,503]. All 241,520,000 template-phase-period records are eliminated. Last nonzero bank elimination at p=229 (19 records), and no record survives. Each starting integer exceeds 503, so each divisibility witness gives an actual composite, not equality to the testing prime. The initial small primes below 19 cannot be the start: the full first gap≤8 run has just 30 primes, ending at 113 followed by 127. Therefore no 40 consecutive primes with gaps ≤8 start below

3,042,502,635,272,100,000.

The global maximal admissible bound is still 41 and this proof does not decide whether a true 40-run or 41-run occurs later. More importantly, cancellations in deeper Gilbreath rows can create cap-four patterns without a raw gap-eight run. The original leading-one conjecture remains open.

## Reproducible integer replay

```js
const P=[2,3,5,7,11,13,17,19],W=P.reduce((a,b)=>a*b,1),bad=new Uint8Array(W);
for(let p of P)for(let i=0;i<W;i+=p)bad[i]=1;
let u=[];for(let i=0;i<W;i++)if(!bad[i])u.push(i);
let cuts=[];for(let i=0;i<u.length;i++)if(u[(i+1)%u.length]+(i+1===u.length?W:0)-u[i]>8)cuts.push(i);
let hist={},ts=[];for(let j=0;j<cuts.length;j++){
 let lo=cuts[j]+1,hi=cuts[(j+1)%cuts.length]+(j+1===cuts.length?u.length:0),k=hi-lo+1;
 hist[k]=(hist[k]??0)+1;if(k<40)continue;
 let a=Array.from({length:k},(_,i)=>u[(lo+i)%u.length]+Math.floor((lo+i)/u.length)*W);
 for(let omit=0;omit<(k===41?41:1);omit++){
  let b=k===40?a:a.filter((x,i)=>i!==omit);
  if(b.slice(1).some((x,i)=>x-b[i]>8))continue;
  ts.push({a:b[0]%W,off:b.map(x=>x-b[0])});
 }
}
let cs=[],M;for(let t of ts){let cur=[BigInt(t.a)],m=BigInt(W);
 for(let p of [23,29,31,37,41]){let next=[];
  for(let x of cur)for(let k=0n;k<BigInt(p);k++){
   let y=x+k*m;if(t.off.every(o=>(y+BigInt(o))%BigInt(p)!==0n))next.push(y);
  }cur=next;m*=BigInt(p);
 }if(!cur.length)throw Error('admissibility');
 cs.push(...cur.map(x=>({x,off:t.off})));M=m;
}
if(ts.length!==110||cs.length!==24152||new Set(cs.map(x=>String(x.x))).size!==12504)throw Error('CRT');
let N=10000,pr=[];
for(let p=43;p<=503;p+=2){let prime=true;for(let q=3;q*q<=p;q+=2)if(p%q===0){prime=false;break}if(prime)pr.push(p)}
let inv=pr.map(p=>{let m=Number(M%BigInt(p));for(let i=1;i<p;i++)if(m*i%p===1)return i});
let counts=pr.map(()=>0),remain=0;
for(let {x,off} of cs){if(x<=503n)throw Error('prime equality');
 let live=Array.from({length:N},(_,i)=>i);
 for(let i=0;i<pr.length&&live.length;i++){
  let p=pr[i],a=Number(x%BigInt(p)),bs=new Uint8Array(p);
  for(let o of off)bs[((p-(a+o)%p)*inv[i])%p]=1;
  let old=live.length;live=live.filter(t=>!bs[t%p]);counts[i]+=old-live.length;
 }remain+=live.length;
}
if(remain||counts.reduce((s,x)=>s+x,0)!==241520000)throw Error('exclusion');
console.log({M:String(M),limit:String(M*BigInt(N)),counts})
```

Last bank eliminations: [[113,462],[127,272],[131,257],[137,129],[139,110],[149,71],[151,24],[157,17],[163,14],[167,18],[173,8],[179,2],[181,7],[191,2],[193,4],[197,2],[199,2],[211,3],[223,1],[229,19]].
This genuinely strengthens the bounded-start upper bound to 39 in the stated range. The old 41-run fence is still stronger at its larger numerical range. This is distinct from an unconditional infinite upper bound below 41.

Cross-topic connections: the S321 named path repair uses unique prefix data; here the omitted site is an essential name, as shown by the duplicate CRT residue addresses. Shannon's all-budget core argument (https://github.com/eliottcassidy2000/each-problem/commit/e9067f724fa60e2fbcc06a350c691f019dca60fa) likewise first freezes a finite core then counts extensions. The arithmetic difference is that our extension parameter is restricted to actual simultaneous nondivisibility, not arbitrary graph labels. No equivalence to Chan–Pak or original Gilbreath follows.
