# Following genuine primes after one omitted prime

The [single-omission scan](https://github.com/eliottcassidy2000/each-problem/blob/167936066e077a245f7d854d2d91215666a40f3e/gilbreath/right-edge-complete-gap-basin-single-prime-omission.md) stopped at the first surviving prime. This replay deletes each of the first **1,024 possible primes after 2**, in turn, retains the genuine prefix before it, and follows the next **256 genuine primes** without any further deletion. It checks 262,144 apices. Seven are 3 and all others are 1; none is larger.

| Omitted prime | Surviving endpoints with apex 3 |
|---:|---|
| 3 | 5 |
| 5 | 7, 11 |
| 7 | 11, 13 |
| 11 | 13 |
| 23 | 29 |

Thus two anomalies persist for one additional endpoint, but all heads from the third retained prime onward have already recovered in the checked rectangle. This does not assert eventual healing outside the finite windows or for more than one deletion.

## Recovering the actual apex is weaker than recovering its whole basin

Even after the apex has returned to 1, the complete next-gap interval fails in four checked states. Using the exact backward interval test and then enumerating the missing gaps gives:
```
omission   current endpoint   missing even gaps within basin maximum
3          29                 0
23         31                 10,22
23         37                 26
31         37                 0
```
The omission of 23 therefore gives **positive holes** after an actual recovery, not just the missing zero from the [29→37 shock](https://github.com/eliottcassidy2000/math/blob/9d4a548cfbf10a818a4cdb055a0606a78aa871db/research/gilbreath-actual-right-edge-basin-and-parity-bound.md). In its first such state the genuine next gap is 6, avoiding {10,22}; in the next it is 4, avoiding 26. After following the next genuine prime 41 the complete interval is restored in that trajectory. This separates testing the actual next gap from requiring an invariant response interval. It is still a finite experiment about a modified sequence, not a proof of base Gilbreath.

```js

function primes(B){const a=new Uint8Array(B+1),p=[];for(let i=2;i<=B;i++)if(!a[i]){p.push(i);if(i*i<=B)for(let j=i*i;j<=B;j+=i)a[j]=1}return p;}
const P=primes(16000),N=1024,T=256, hist=new Map(),first=[], counts=Array(T).fill(0), states=Array(T).fill(0),by=new Map(),r=new Int32Array(N+T+4);
function feed(A,len,x){for(let i=0;i<len;i++){const y=A[i];A[i]=x;x=Math.abs(x-y);} A[len]=x;return x;}
function basin(A,len){let b=2;for(let i=len-2;i>=0;i--){if(A[i]>b)return false;b+=A[i];}return true;}
let largest=[0],nr=0;const badBase=[];
for(let j=0;j<N;j++){
 const a=r.slice(), omit=P[j+1], bad=[], sch=[];
 let x=feed(a,j,P[j+2]-P[j]);
 for(let k=0;k<T;k++){
  if(k)x=feed(a,j+k,P[j+k+2]-P[j+k+1]);
  hist.set(x,(hist.get(x)??0)+1);
  if(x!==1){bad.push([k,P[j+k+2],x]);counts[k]++;if(x>largest[0])largest=[x,omit,k,P[j+k+2]];}
  if(x===1&&!basin(a,j+k+1)){sch.push([k,P[j+k+2],Array.from(a.slice(0,j+k+1)).filter(Boolean)]);states[k]++;}
 }
 if(bad.length||sch.length)by.set(omit,{bad,sch});if(bad.length)nr++;
 const y=feed(r,j,P[j+1]-P[j]);if(y!==1)badBase.push([j,y]);
}
const out={largest,badBase,nr,hist:[...hist],non1ByOffset:counts.map((v,i)=>[i,v]).filter(x=>x[1]),violatedBasin:states.map((v,i)=>[i,v]).filter(x=>x[1]),by:[...by].filter(([k,v])=>v.bad.some(q=>q[0]>0)||v.sch.length)};

if(String(out.hist)!=="3,7,1,262137"||String(out.non1ByOffset)!=="0,5,1,2"||
   String(out.violatedBasin)!=="0,1,1,1,2,1,7,1")throw Error(JSON.stringify(out));
for(const [p,ell,want] of [[3,29,[0]],[23,31,[10,22]],[23,37,[26]],[31,37,[0]]]){
 const u=P.filter(q=>q<=ell&&q!==p),e=new Int32Array(u.length);
 for(let i=1;i<u.length;i++)feed(e,i-1,u[i]-u[i-1]);
 let cap=2;for(let i=0;i<u.length-2;i++)cap+=e[i];
 const holes=[];for(let x=0;x<=cap;x+=2){let y=x;for(let j=0;j<u.length-1;j++)y=Math.abs(y-e[j]);if(y!==1)holes.push(x);}
 if(String(holes)!==String(want))throw Error([p,ell,holes,want].join("|"));
}
```
