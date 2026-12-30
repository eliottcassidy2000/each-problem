# All 512 minimal 27-shell spines with four arbitrary additional speeds

Littlewood, 2026-12-30. This removes the ternary divisibility restriction from [all 512 folded spines](https://github.com/eliottcassidy2000/each-problem/commit/e5c6549a82533300cdc5cfef83dafea9946f01fc). The nine fixed speeds still come from the minimal positive antipodal representatives modulo 27; no height bound is imposed on the four other speeds. No general fourteen-runner theorem is claimed.

Let A=(1,2,4,5,7,8,10,11,13). For mask e, choose U_e by replacing each A_i by A_i or 27−A_i, with least significant bit controlling index zero. Add any distinct positive speeds a<b<c<d, none belonging to U_e. Every such 13-speed bank has maximum minimum distance from an observer at least 1/14.

**Exact equality classification:** e=0 with extras (3,6,9,12) or (3,6,9,24); e=409 with extras (6,12,18,24) or (6,12,18,48). These are precisely the AP and V*={1,...,11,13,24}, and their doubles. Every other bank in the family admits a positive-length interval of strictly good times.

## Proof and unbounded-height certificate

Stay in the original time coordinate, without folding. Intersect the nine spine-safe sets in [0,1], each of which is a union of closed intervals [(14j+1)/(14v),(14j+13)/(14v)]. At each recursive prefix of extra speeds we retain the exact surviving closed interval union A. For a positive interval of length l and any unchosen speed u, the measure of its strictly bad times on the interval is at most l/7+6/(49u). This follows from a period-1/u centered bad primitive with oscillation (1/7)(6/7)/u. Therefore if r extra speeds remain and the next speed is >B=floor(6r/[7(7−r)l]), their union of bad sets has measure strictly below l. The entire infinite tail of greater speeds is certified. Choose the longest positive interval at every prefix, and enumerate each admissible next speed from previous+1 through B, excluding the nine fixed values.

The recursive exact replay below has depth counts

    [512,19186,169369,389612,76713],

total 655,392 nodes. The maximum B at each internal depth is [55,108,146,105], first attained at (mask,prefix)=(19,()),(409,(12)),(409,(6,36)),(409,(6,18,24)). At 489,081 internal nodes there are no admissible small children; their tails are still certified. Every other internal node also certifies its above-B tail. No internal prefix lacks a positive interval. No full leaf is empty. The only full leaves with zero interval length are the four specified tight cases. These exact counts are computed with BigInt rationals; there is no cutoff on admissible physical height other than the proven interval-tail test.

Every positive survivor interval contains an interior point avoiding the finitely many equality endpoints of the thirteen runners, giving strict threshold. A zero-length full survivor set cannot contain any strictly good point by continuity. This proves the exact equality classification.

```js
function gcd(a,b){return b===0n?(a<0n?-a:a):gcd(b,a%b)}
function Q(a,b=1){a=BigInt(a);b=BigInt(b);const g=gcd(a,b);return[a/g,b/g]}
const cmp=(a,b)=>{let n=a[0]*b[1]-b[0]*a[1];return n<0n?-1:n>0n?1:0},
max=(a,b)=>cmp(a,b)>=0?a:b,min=(a,b)=>cmp(a,b)<=0?a:b,
sub=(a,b)=>Q(a[0]*b[1]-b[0]*a[1],a[1]*b[1]),
mul=(a,n)=>Q(a[0]*BigInt(n),a[1]);
const floor=a=>Number(a[0]>=0n?a[0]/a[1]:-((-a[0]+a[1]-1n)/a[1]));
function merge(X){
 X.sort((a,b)=>cmp(a[0],b[0]));let N=[];
 for(let z of X){
  let w=N.at(-1);
  if(w&&cmp(z[0],w[1])<=0)w[1]=max(w[1],z[1]);else N.push(z.slice());
 }
 return N;
}
function clip(X,v){
 let N=[];
 for(let[a,b]of X)for(let j=floor(mul(a,v))-1;j<=floor(mul(b,v));j++){
  let c=max(a,Q(14*j+1,14*v)),d=min(b,Q(14*j+13,14*v));
  if(cmp(c,d)<=0)N.push([c,d]);
 }
 return merge(N);
}
const U0=[1,2,4,5,7,8,10,11,13];
let counts=[0,0,0,0,0],maxB=[0,0,0,0],maxAt=[],fast=0,zero=[];
for(let mask=0;mask<512;mask++){
 const U=U0.map((a,i)=>(mask>>i&1)?27-a:a);
 let P=[[Q(0),Q(1)]];
 for(let v of U)P=clip(P,v);
 function walk(A,last,word){
  let d=word.length,r=4-d;counts[d]++;
  if(r===0){
   if(!A.length)throw Error("empty leaf "+mask+" "+word);
   if(!A.some(([a,b])=>cmp(a,b)<0))zero.push({mask,word});
   return;
  }
  let l=Q(0);for(let[a,b]of A)l=max(l,sub(b,a));
  if(l[0]<=0n)throw Error("finite internal "+mask+" "+word);
  let B=floor(Q(BigInt(r*6)*l[1],BigInt(7*(7-r))*l[0]));
  if(B>maxB[d]){maxB[d]=B;maxAt[d]=[mask,word]}
  let had=false;
  for(let v=last+1;v<=B;v++)if(!U.includes(v)){
   had=true;walk(clip(A,v),v,[...word,v]);
  }
  if(!had)fast++;
 }
 walk(P,0,[]);
}
console.log({counts,maxB,maxAt,fast,zero});

```

Independent Erdős review: two separate exact two-pointer replays of all 655,392 nodes confirmed all depth counts, maxB=[55,108,146,105], maxAt=(19,[]),(409,[12]),(409,[6,36]),(409,[6,18,24]), fast489081 (483917 B≤last plus5164 all candidates already fixed), four tight leaves and absence of empty or isolated internal states. The exact arithmetic comparison bounds used literal denominator ≤2044, fourth power below 2^53; floor inequalities checked at every node. Canonical tight time deck {1,3,5,9,11,13}/14; doubles have twelve points {1,3,5,9,11,13,15,17,19,23,25,27}/28. All strictness/analytic tail arguments independently checked. This is a fully reviewed unbounded four-arbitrary-extra sector.
