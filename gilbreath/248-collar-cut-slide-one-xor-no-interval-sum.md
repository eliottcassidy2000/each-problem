# A two-site XOR survives the first slide of the 248-gap collar; no interval sum does

Use the [actual mixed 248-gap collar](https://github.com/eliottcassidy2000/math/commit/2e671ad9c49b4373452c9c40ec0ccd819e3e953f), with ranks measured relative to the end of the gap at prime 191,913,031. Take the union of the three length-17 folds to depth 188 ending at offsets 58,59,60. The depth-172 seed on offsets 42 through 60 is

    24,24,0,2,0,2,4,6,4,4,0,0,0,2,2,2,0,2,0.

Keep heights above four exact; elsewhere supply cap four and the mod-four residues. Thus ten cold sites can independently swap 0↔4. This is a conditional chart around genuine consecutive primes, not a prime realization claim for the edited seeds.

Let a,b,c mark swaps at offsets 44,48,50. All remaining cold bits are irrelevant to the three outputs. Exact enumeration of 1,024 local alternatives gives the following table, with i=a+2b+4c:

| i | depths 188 at offsets (58,59,60) | depths 189 at offsets (59,60) |
|---:|---|---|
| 0 | (12,10,0) | (2,10) |
| 1 | (8,6,0) | (2,6) |
| 2 | (4,2,0) | (2,2) |
| 3 | (0,2,0) | (2,2) |
| 4 | (8,6,0) | (2,6) |
| 5 | (4,2,0) | (2,2) |
| 6 | (8,6,0) | (2,6) |
| 7 | (4,2,0) | (2,2) |

Thus the two overlapping parents **always agree on their cap-four verdict**. Condition on both passing the breach test (both above four): precisely i=0,1,4,6 remain. **One sparse bit a XOR c separates 10 from 6**, whether observing parent offset 59 or the next-row child at offset 60. The adjacent child at offset 59 is identically 2, so the mark can be dropped there instead. In raw top-flag coordinates the actual reference value of [x_44=4] XOR [x_50=4] is 1 (the swap-bit version is 0).

## No single contiguous integer sum can certify the actual 10

If an interval excludes 44, flip only a. If it excludes 50, flip only c. Either gives the 6 case while leaving the count unchanged. If it contains both 44 and 50 it also contains 46: flip c (4→0) and the irrelevant site 46 (0→4). That preserves the exact sum and still gives 6. Therefore **every** single contiguous integer sum fails, even as a certificate of the actual 10, rather than a decoder for all alternatives. An individual bit is a special case. The answer to the cut-slide question depends on which observer is allowed; no global guard has been inferred.

## Reproducible local check

```js
function source(){
const A=191905000,B=191918000,K=191913031,c=new Uint8Array(B-A+1),s=new Uint8Array(Math.floor(Math.sqrt(B))+1);
for(let p=2;p<s.length;p++)if(!s[p]){for(let j=p*p;j<s.length;j+=p)s[j]=1;for(let j=Math.ceil(A/p)*p;j<=B;j+=p)c[j-A]=1;}
const P=[];for(let v=A;v<=B;v++)if(!c[v-A])P.push(v);
const k=P.indexOf(K),R=[P,P.slice(1).map((v,i)=>v-P[i])];if(R[1][k-1]!==248)throw Error("gap");
for(let d=2;d<=190;d++)R[d]=R[d-1].slice(1).map((v,i)=>Math.abs(v-R[d-1][i]));
return {P,k,val:(d,j)=>R[d][k+j-d]};
}
const q=source();
const x=Array.from({length:19},(_,i)=>q.val(172,42+i)),z=x.flatMap((v,i)=>v%4===0&&v<=4?[i]:[]);
function apex(s){for(let n=s.length-1;n;n--)for(let i=0;i<n;i++)s[i]=Math.abs(s[i]-s[i+1]);return s[0];}
const expected=[[12,10,0],[8,6,0],[4,2,0],[0,2,0],[8,6,0],[4,2,0],[8,6,0],[4,2,0]];
for(let m=0;m<2**z.length;m++){
 const y=x.slice();z.forEach((j,i)=>{if(m>>i&1)y[j]=4-y[j];});
 const out=[0,1,2].map(i=>apex(y.slice(i,i+17)));
 const a=[2,6,8].reduce((m,j,i)=>m+((x[j]!==y[j])<<i),0);
 if(out.join()!==expected[a].join())throw Error([m,out]);
}
```
