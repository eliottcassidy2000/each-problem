# Longer consecutive-prime cap handoffs and a parity-only obstruction

The [one-million analysis](https://github.com/eliottcassidy2000/each-problem/commit/b5393172dc8849b19644db844cd3c02e5a5036f3) distinguished the expensive global cap-eight-to-six transition from the cheap final wall check. This replay tracks both exact prices, using the [all-depth interval formula](https://github.com/eliottcassidy2000/each-problem/commit/542a4006eee4dec230d8389eb34ffb76d91b9c8b) and the [late cap-six wall clock](https://github.com/eliottcassidy2000/each-problem/commit/e191a1e7eef56032a68ebe0fbff791156b892a36).

The sieve includes prime 2. Depth starts at the prime row. Replay the ordinary wall explicitly until cap six, then certify every later wall value of the finite array by full parity, forced initial zeros and the indicated separator coordinates. The early read bank assumes the cap-eight row and its parity are supplied; a read means one exact coordinate or one XOR of top flags, not XOR of raw heights.

## Exact counts

| Primes | Last prime | First cap 8 → cap 6 | Interval XOR hybrid | Arbitrary XOR hybrid | Late wall coordinate reads (cap-six model) |
|---:|---:|---:|---:|---:|---:|
| 1,000,000 | 15,485,863 | 139 → 141 | 186,907 | 124,511 | 4 |
| 2,000,000 | 32,452,843 | 159 → 161 | 374,230 | 249,626 | 7 |
| 4,000,000 | 67,867,967 | 159 → 161 | 750,312 | 500,492 | 7 |

At both larger prefixes the late certificate in the supplied cap-six model is literally the same: five forced zeros, then separator coordinates **5 and 45**. The two packed witness intervals are [0,5] and [6,45]; the maximum odd-time block is 25. The exact cap-drop fit at four million has 249,822 even runs of length at least three, 500,492 all-even triples, and two mixed runs. Going from two million to four million increases the early interval price by 376,082 but changes neither the entry depths nor any late witness. Coordinate 45 would absorb later odd-time blocks of length at most 46 on an extension of the **same** supplied cap-six row, not on a newly delayed row.

[The independent stronger cap-four check](https://github.com/eliottcassidy2000/math/blob/af327b694ff62e649212d1824721c5bbb4390e86/research/gilbreath_cap_four_five_million_prime_prefix_and_all_prefix_certificates.md) proves the actual cap at depth 161 is four through five million, and reduces the late price to **five** on both larger prefixes under that stronger promise. The early cap-six-target costs in the table remain unchanged.

## Where supplied parity stops helping

Let s be the proposed dropout delay, and let L_i be the lengths of the even runs in the divided supplied row. **For every safe reference, the cap-drop certificate requires at least Σ floor(L_i/(s+1)) reads**, even with adaptive exact-coordinate reads and arbitrary top-flag XORs. It is a sharp lower bound using parity alone, minimized over compatible safe references.

Pack floor(L_i/(s+1)) disjoint full windows in each run. Each window either contains an exactly read interior height, which pays for itself, or contributes an uncovered nonzero Pascal syndrome. Fix the observed separators and restrict all other even sites to the extreme alphabet, preserving the observed flags. The uncovered packed syndromes are independent, because their supports are nonempty and disjoint. Every additional probe on this subcube supplies at most one equation. Conversely, place an interior even height at every (s+1)st position in each run, with all other even heights zero. These exact readings hit every even window, and the odd sites are free blockers. This attains the bound.

In particular, even the one-million fixture's 124,511 even triples force at least 41,504 reads *from the parity pattern alone*. This is not an arithmetic lower bound on algorithms given the primes. It says a capped-data proof that treats unseen heights as arbitrary cannot reach a constant global-handoff budget merely by supplying parity. For a fixed prep depth and a fixed delay, [the consecutive-prime residue-run result](https://github.com/eliottcassidy2000/math/commit/9656c6225913bf0c424d86f7880c6d7882008644) supplies arbitrarily long even stretches of the true parity row at moving anchors. This blocks any parity-only uniform certificate budget there, **conditional on applying the capped model**. It does not prove a cap, and it is distinct from the unresolved gaps in the *fixed-anchor Pascal transform*.

## Next test

A proof-oriented replacement for pricing the global handoff is to certify a smaller family of cones sufficient for the anchored wall, or use arithmetic constraints to certify the uncovered syndromes in batches. The true prep depth drift is evidence against extrapolating a fixed finite prep depth; it does not say that a local wall proof cannot avoid that drift.

## Replay

```js
function scan(limit,count){
 const c=new Uint8Array((limit>>1)+1);
 for(let p=3;p*p<=limit;p+=2)if(!c[p>>1])for(let j=p*p;j<=limit;j+=2*p)c[j>>1]=1;
 const a=new Uint16Array(count-1);let used=0,last=2;
 for(let p=3;p<=limit&&used<a.length;p+=2)if(!c[p>>1]){a[used++]=p-last;last=p;}
 if(used!==a.length)throw Error("short sieve");
 let len=a.length,t=1,b8=null,d8=0,max=0;
 for(let i=1;i<len;i++)max=Math.max(max,a[i]);
 for(;;){
  if(a[0]!==1)throw Error("early wall at "+t);
  if(max<=8&&b8===null){b8=Uint8Array.from(a.subarray(1,len),v=>v/2);d8=t;}
  if(max<=6)break;
  max=0;let x=a[0];
  for(let i=0;i<len-1;i++){const y=a[i+1],z=Math.abs(x-y);a[i]=z;x=y;if(i&&z>max)max=z;}
  len--;t++;if(t>1500)throw Error("limit");
 }
 function early(s){
  const d=s+1,Q=2**Math.floor(Math.log2(d)),r=d-Q,supp=[];
  for(let j=0;j<=s;j++)if((j&s)===j)supp.push(j);
  const C=[0,0],unhit=[0,0];let runs=0,mixed=0,peak=0,lastMixed=null;
  for(let i=0;i<b8.length;){if(b8[i]&1){i++;continue;}let j=i+1;while(j<b8.length&&!(b8[j]&1))j++;
   const L=j-i;if(L>s){
    runs++;peak=Math.max(peak,L);const S=[i-1],bad=new Uint32Array(L+1);
    for(let k=i;k<j;k++)if(b8[k]===2)S.push(k);
    if(S.length>1){mixed++;lastMixed=[i,j];}
    S.push(j);
    for(let k=i;k+s<j;k++){let bit=0;for(const z of supp)bit^=+(b8[k+z]===4);bad[k-i+1]=bit;}
    for(let k=1;k<=L;k++)bad[k]+=bad[k-1];
    const dp=S.map(()=>[Infinity,Infinity]);dp[0]=[0,0];
    for(let z=1;z<S.length;z++)for(let y=0;y<z;y++){
      const l=S[y]+1,u=S[z],g=u-l,n=g+1,due=z<S.length-1?1:0;
      let ci=0,ca=0;
      if(g>s){
       if(bad[u-i-s]!==bad[l-i])continue;
       ca=n-d;
       if(n>=2*Q)ci=n-Q;
       else{const seen=new Uint8Array(n-Q);for(let z=0;z<ca;z++) for(let h=0;h<=r;h++)if((h&r)===h)seen[z+h]=1;ci=seen.reduce((a,v)=>a+v,0);}
      }
      dp[z][0]=Math.min(dp[z][0],dp[y][0]+due+ci);
      dp[z][1]=Math.min(dp[z][1],dp[y][1]+due+ca);
    }
    if(dp.at(-1).some(x=>!isFinite(x)))throw Error("unsafe mixed");
    C[0]+=dp.at(-1)[0];C[1]+=dp.at(-1)[1];unhit[0]+=L-s;
   }
   i=j;
  }
  return {s,runs,mixed,peak,C,windows:unhit[0],lastMixed};
 }
 const q=Uint8Array.from(a.subarray(1,len),v=>(v/2)&1);
 for(let h=1;h<q.length;h*=2)for(let i=0;i<q.length;i++)if(i&h)q[i]^=q[i^h];
 let blockMax=0,prev=-1,last2=-1,ints=0;const hits=[],pick=[];
 const sep=new Int32Array(q.length);for(let i=0,last=-1;i<q.length;i++){if(a[i+1]===2||a[i+1]===4)last=i;sep[i]=last;}
 let init=0;while(init<q.length&&!q[init]){if(a[init+1]!==0)throw Error("unsafe initial block");init++;}
 const first=[];
 for(let k=0;k<=q.length;k++)if(k===q.length||q[k]){
  if(k<q.length&&first.length<18)first.push(k);
  if(prev!==-1){const len=k-prev;for(let j=blockMax;j<len;j++){const lo=j,hi=j+prev;ints++;if(last2<lo){last2=sep[hi];if(last2<lo)throw Error("late witness missing at "+k);hits.push(last2);pick.push([lo,hi]);}}blockMax=Math.max(blockMax,len);}
  prev=k;
 }
 return {count,last,d8,d6:t,handoff:early(t-d8),wall:{init,maxGap:blockMax,ints,hits,total:init+hits.length,pick,first}};
}
for(const [limit,count] of [[15485863,1e6],[32452843,2e6],[67867967,4e6]])console.log(scan(limit,count));
```
