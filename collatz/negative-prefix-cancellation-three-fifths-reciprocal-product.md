# Prefix cancellation raises the marked minus-rail product to 3/5

Follow [the truncated-cylinder shell certificate](https://github.com/eliottcassidy2000/each-problem/commit/de5775e63b746dcb871d2306a605698ce6f26048) and [Lagrange's clipped physical count](https://github.com/eliottcassidy2000/each-problem/commit/8ce8592e62eff88d315964957bd44a05a31f937b). In any distinct path of positive odd magnitudes under the odd-to-odd 3u−1 recurrence, the reciprocal sum over u≥50m is <1.526289. Thus the high portion has product \(\prod(1-1/(3u))>3/5\). After the last low height this gives a global lower factor \(3p_v/5\) for the existing 50m marked cost/height bank. This note does not claim a new count of certified minima or ordinary Collatz convergence.

## Additional prefix bound

For a window \([a,h)\), choose the **physical lower endpoint a** as the landing threshold. Count all starting path vertices in \([0,h)\). At a fixed complete depth r, starts landing below a inject into path vertices below a. Write A for that exact initial lower-population count. All remaining complete starts of cost e must be at least \(\lceil a 2^e/3^r\rceil\). The exact odd cylinder has step \(2^{e+1}\), with at most \(\lceil2L/3\rceil\) units among L consecutive cylinder sites, and at most one possible nonunit globally. Hence the population in \([0,h)\) is at most A plus the sum of the trimmed unit ceilings, plus r+1; subtract A to bound the actual population in \([a,h)\). Importantly the bad count uses all starts between \(a2^e/3^r\) and h, not only starts already in \([a,h)\). Terminate the e sum when \(a2^e\ge 3^rh\).

At every cut take the minimum between this cancellation estimate and the older explicitly counted landing-population estimate. Use 64 cuts through b=65, 24 through b=110, and 8 through b=160, where the b-shell is \([2^{b-1},2^b)\). At scale \(10^{15}\) the rounded upper bank is 1512899090282937. The older b=161..512 upper bank costs 13374400298396. Its Chernoff remainder beyond b=512 is <0.000015, as proved in the predecessor. The loss is at most the sum divided by \(3-1/50,000,000\), hence <509/1000. The standard degree-12 exponential upper series with twice its first omitted term then certifies exp(509/1000)<5/3.

## Exact replay (JavaScript)

```js
function refined(B,bins){
const ceil=(a,b)=>(a+b-1n)/b,min=(a,b)=>a<b?a:b,max=(a,b)=>a>b?a:b;
let C=[[1n]],P=[1n],Q=[1n],F=[1n,1n];for(let b=1;b<=2*B+30;b++){P[b]=P[b-1]*2n;Q[b]=Q[b-1]*3n;C[b]=Array.from({length:b+1},(_,i)=>(C[b-1][i-1]??0n)+(C[b-1][i]??0n));}
function bound(b,lo,hi){
let best=2n+ceil(hi-lo,3n);
let r0=0;while(Q[r0+1]<=P[b-1])r0++;
for(let r=Math.max(1,r0-8);r<=r0+4;r++){
const K=Q[r]*hi, L=(K-1n).toString(2).length; // ceil(log2 K)
for(let q=Math.max(0,b-10);q<b;q++){
if(BigInt(r+1)+F[q]>=best)continue;
let count=BigInt(r+1)+F[q], E=L-q;
for(let e=r;e<E&&count<best;e++){
const l=max(lo,ceil(P[q+e],Q[r])), len=max(0n,hi-l);
count+=C[e-1][r-1]*ceil(2n*ceil(len,P[e+1]),3n);
}
best=min(best,count);
}
 if(lo>0n){
 let count=BigInt(r+1);
 for(let e=r;Q[r]*hi>lo*P[e]&&count<best;e++){
 const len=max(0n,hi-ceil(lo*P[e],Q[r]));
 count+=C[e-1][r-1]*ceil(2n*ceil(len,P[e+1]),3n);
 }
 best=min(best,count);
 }
}
return best;
}
let total=0n, high=0n, rows=[];const scale=10n**15n,H=50000000n;
for(let b=2;b<=B;b++){
const low=P[b-1],hi=P[b],s=bound(b,low,hi);
F[b]=min(F[b-1]+s,bound(b,0n,hi));
if(b<26)continue;
const lo=max(low,H);if(lo>=hi)continue;
let bins=b<=65?64:b<=110?24:8; let x=lo, sum=ceil(scale*(b===26?bound(b,lo,hi):s),hi);let n=0n;
for(let j=1;j<=bins;j++){let y=lo+(hi-lo)*BigInt(j)/BigInt(bins);let cy=bound(b,lo,y);sum+=ceil(scale*cy*(y-x),x*y);x=y;n=cy;}
high+=sum;rows.push([b,String(sum),String(n)]);
}
return {partial:String(high),rows,F:F.map(String)};
}
function run(B){
let C=[[1n]],P=[1n],Q=[1n],L=[0],F=[1n,1n],S=[0n,0n],old=[], winners=[];const ceil=(x,y)=>(x+y-1n)/y;
for(let b=1;b<=B+10;b++){P[b]=P[b-1]*2n;Q[b]=Q[b-1]*3n;L[b]=Q[b].toString(2).length;C[b]=Array.from({length:b+1},(_,i)=>(C[b-1][i-1]??0n)+(C[b-1][i]??0n));}
function opt(b,low,fs,fullOld=false){let lo=BigInt(low),M=P[b],len=M-lo;
 let cap=1n+ceil(len,3n),best=cap,w=[]; 
 let r0=0;while(Q[r0+1]<=M/2n)r0++;
 for(let r=Math.max(1,r0-(fullOld?6:13));r<=r0+5;r++){
 let bad=0n;
 for(let E=r;E<=L[r]+2;E++){
 const q=b+L[r]-E;if(q>=1&&q<b&&(!fullOld||q===b-1)){
 let v;
 if(fullOld)v=BigInt(r+1)+bad;
 else v=BigInt(r+1)+bad+(fs[q]??(1n+ceil(P[q],3n)));
 if(v<best){best=v;w=[r,E,q];}
 }
 const n=ceil(len,P[E+1]);bad+=C[E-1][r-1]*ceil(2n*n,3n);
 if(bad>=best)break;
 }
 }
 return [best,w];
}
for(let b=2;b<=B;b++){
 let [f]=opt(b,0,F),[s,w]=opt(b,P[b-1],F),[o]=opt(b,0,[],true);
 if(F[b-1]+s<f)f=F[b-1]+s;
 F[b]=f;S[b]=s<o?s:o;old[b]=o;winners.push([b,w]);
}
let [special,w]=opt(26,50000000n,F);
const total=(arr,start)=>arr.slice(start).reduce((s,v,i)=>s+Number(v)/2**(i+start-1),0);
return {F:F.map(String),S:S.map(String),old:old.map(String),winners, special:[String(special),w], stats:[total(S,2),total(S,27)+Number(special)/50000000,total(old,26)]};}
const a=refined(160,0), b=run(512), D=10n**15n;
let tail=0n;
for(let i=161;i<=512;i++){
 const p=2n**BigInt(i-1);tail+=(D*BigInt(b.old[i])+p-1n)/p;
}
if(a.partial!=="1512899090282937" || tail!==13374400298396n)throw Error("tail");
const high=BigInt(a.partial)+tail+15000000000n;
if(high*50000000n*1000n>=509n*D*(3n*50000000n-1n))throw Error("loss");
let S=0n, F=1n;
for(let k=1n;k<=13n;k++)F*=k;
for(let k=0n,f=1n;k<=13n;k++){if(k)f*=k;S+=(k===13n?2n:1n)*(F/f)*509n**k*1000n**(13n-k);}
if(3n*S>=5n*F*1000n**13n)throw Error("exp");
```
