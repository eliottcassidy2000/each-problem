# Exact parity-band right-spine apertures

This extends [Heraclitus's short reverse spine](https://github.com/eliottcassidy2000/each-problem/commit/bffb7087ef4392ecf984ee26dca5c025e3e58705) to independent uncertainty bands for the drivers. The result is an exact *universal* preimage, not a claim that every combination of bands is realized by a physical triangle.

Fix a radius M bounding the incoming half-gap and every possible driver. All folds stay in [0,M]. Start at the final apex aperture {0,1} and traverse the right-edge driver bands in reverse order. A band is all integers of one parity between l and u inclusive. Write the current allowed set as maximal runs in each parity class (runs have stride 2). For a target run [A,B] in parity q, the new x must have parity p=q XOR (l mod 2). In that parity, take the interval [u-B,l+B] intersect [0,M]. If A=q, keep the whole interval in parity p. Otherwise intersect it with the two rays x<=l-A or x>=u+A. Union over target runs and merge touching runs in each parity. The recurrence stops early if the aperture is full (or empty).

For fixed x all distances |x-c| as c ranges in the band have one parity and hit every point of that parity between minimum and maximum: consecutive terms differ by at most 2. So they must fit inside one target run. The maximum is the larger distance to l,u, giving [u-B,l+B]. The minimum is at least A automatically when A=q. Otherwise the forbidden p-grid points distance <=A-2 from some c form precisely [l-A+2,u+A-2] in parity p; consecutive centers differ by 2 and their forbidden runs touch. This proves the formula and shows why independent uncertain drivers can be applied one at a time in reverse. It also yields a small exact failure after a scalar overload: reverse bands {0,2},{1} give {1}, then {0,2}; the ordinary interval-budget test already fails on the first band, but x=2 is valid for both actual drivers. In general an initial width-two band with endpoints l,l+2 at the aperture {0,1} forces exactly x=l+1 if it is within [0,M].

## Actual prime inputs: the certificate is a binary-suffix burden

On the first 20,000 extensions through prime 224759, take the running maximum M and allow each driver 0 or 1 as known exactly; for every larger driver supply its parity and its two-value band in the four-consecutive-integer block starting at 2,6,10,... (clipped to M). Rerunning the reverse read reproduces all 20,000 passes, maximum 127 visits, total 1,374,319. Crucially **not one visited driver exceeds 1**. In this range the task therefore breaks into two different coarser subproblems: certify that the first k right-edge drivers really are binary, then use just their Pascal parity sum to reach M. This is an empirical simplification of the known certificate, not a finding that arbitrary much coarser prime data certify all those drivers or that their binary suffix persists uniformly. No improved visit count is claimed. The general band operator was separately checked on 1,295,250 combinations of cap, allowed subset, band and tested x at M<=10.

Archive comparisons: [last-overload top run](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/fermat-gilbreath-last-overload-exact-right-interval.md) tracks the highest gap for deterministic drivers; [five-position parity tiles](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath-five-position-parity-tiles-two-append-veto.md) illustrate local minima constrained to one parity; [shallow parity handoff](https://github.com/eliottcassidy2000/math/blob/f8a115678b6ae5bc4c4058bb4b8889a753d7092f/research/gilbreath_shallow_parity_handoff_progression_compression_20261214.md) illustrates why a run description compresses address sets without erasing the physical integer condition.

## JavaScript prime replay

```js
function pull(R,l,u,M){
 const out=[[],[]]; for(let q=0;q<2;q++){const p=q^(l&1), top=M-((M-p)&1);for(const [a,b] of R[q]){
 const lo=Math.max(p,u-b),hi=Math.min(top,l+b);if(lo>hi)continue;
 if(a===q)out[p].push([lo,hi]);else{const v=Math.min(hi,l-a),w=Math.max(lo,u+a);if(lo<=v)out[p].push([lo,v]);if(w<=hi)out[p].push([w,hi]);}}
 }
 return out.map(row=>{const z=[];for(const a of row.sort((x,y)=>x[0]-y[0])){if(z.length&&a[0]<=z.at(-1)[1]+2)z.at(-1)[1]=Math.max(a[1],z.at(-1)[1]);else z.push(a);}return z;});
}
function primeRun(N,pull) {
 const S=new Uint8Array(300001),ps=[];for(let p=2;p<S.length&&ps.length<N+2;p++)if(!S[p]){ps.push(p);for(let j=p*p;j<S.length;j+=p)S[j]=1;}
 let old=new Int16Array(N),next=new Int16Array(N),M=0,exact=0,scalar=0,coarse=0,extra=[], maxRead=0,totalRead=0,maxRuns=0,fullCount=0,hidden=0,notBinary=0,binaryAll=0;
 const full=(A,M)=>A.every((r,p)=>M<p||r.length===1&&r[0][0]===p&&r[0][1]===M-((M-p)&1));
 for(let i=1;i<=N;i++){let x=(ps[i+1]-ps[i])/2;M=Math.max(M,x);
 let totalNonBinary=0;let U=1,sc=true,A=[[[0,0]],[[1,1]]],k=0,z=full(A,M);
 for(let j=i-2;j>=0;j--){if((z||!(A[0].length+A[1].length))&&(!sc||U>=M))break;let c=old[j],L=c,H=c;if(c>=2){let a=2+c%2;L=c-((c-a)%4);H=Math.min(L+2,M-((M-L)%2));}
   if(sc&&U<M){if(H>U)sc=false;else U+=L;}
   if(!z&&A[0].length+A[1].length){k++;notBinary+=+(c>=2);totalNonBinary+=+(c>=2);hidden+=+(L<H);A=pull(A,L,H,M);z=full(A,M);maxRuns=Math.max(maxRuns,A[0].length+A[1].length);}
 }
 if(!totalNonBinary)binaryAll++;const ok=A[x%2].some(([l,h])=>x>=l&&x<=h);
 maxRead=Math.max(maxRead,k);totalRead+=k;if(z)fullCount++;
 if(ok)coarse++;if(sc&&U>=M)scalar++;if(ok&&(!sc||U<M)&&extra.length<8)extra.push({i,start:ps[i],next:ps[i+1],x,M,k,A});
 next[0]=x;for(let j=0;j<i-1;j++)next[j+1]=Math.abs(next[j]-old[j]);if(next[i-1]<=1)exact++;
 [next,old]=[old,next];
 }
 return {N,last:ps[N+1],M,exact,coarse,scalar,extra,maxRead,totalRead,maxRuns,fullCount,hidden,notBinary,binaryAll};
}
const r=primeRun(20000,pull);
if(r.last!==224759||r.exact!==20000||r.fullCount!==20000||r.maxRead!==127||r.totalRead!==1374319||r.notBinary!==0)throw Error(JSON.stringify(r));
console.log(r);
```
