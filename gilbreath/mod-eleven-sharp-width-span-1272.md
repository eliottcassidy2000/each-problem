# The mod-eleven sharp-width tent has exact minimum admissible span 1272

Use the [mod-eleven shape classification and all-scale slope census](https://github.com/eliottcassidy2000/math/blob/e5273508593739eebf93b11d9ff6cfb1f72694d3/research/gilbreath-mod-eleven-tent-exact-three-scale-slopes.md). At width 25, write the half-gaps as m+s z_i with m,s positive integers. Integrate the signed tent increments 0,1,…,11,11,…,1,0 and translate the minimum to zero to obtain z. Write T=Σ z_i. The total span is 2(sT+25m).

A single word attains the minimum: **289399, scale 3, m=6, T=162**, with these 26 offsets:
```
0, 12, 24, 42, 72, 120, 144, 198, 288, 420, 504, 534, 624, 648, 738, 768, 852, 984, 1074, 1128, 1152, 1200, 1230, 1248, 1260, 1272
```
The sorted set is invariant under reflection in 636. The permitted large-prime entrances mod 210 are 29 and 169, exchanged by reflection; at 11, 13, 17, 19 and 23 the respective numbers of surviving classes are 2, 2, 2, 3 and 7. Hence the full wheel has exactly 336 surviving residue classes for the start.

**Proof of optimality.** For a competitor of span at most 1272 the half-span budget is 636. The slope census gives T≥176 when 3∤s and T≥108 when 3|s but 105∤s; always T≥100. Consequently s≥7 is excluded by the uniform bound; s=4 and s=5 are excluded by 176, and s=6 by 108. At s=3, admissibility forces m divisible by 3, since otherwise the offsets form a full progression mod 3. Enumerate only s=1,2,3 and cap m by floor((636−sT)/25). A prime p≥29 cannot block a set of 26 offsets, and p=2 is automatic. For the other eight primes, the prefix sum h_i of z gives offset residue 2(im+s h_i); the factor 2 can be dropped when counting residues. The replay returns exactly the displayed word and verifies admissibility and uniqueness.

The shape was also tested at **every scale and translation** against actual consecutive odd primes through 200 million. There are 11,078,911 windows of 26 odd primes. Of those, 8,758 pass both endpoint ties, 597 also match the positive initial and terminal magnitudes, and none has the full required tent. This is a finite check, not a nonoccurrence theorem. A window starting at 2 cannot have its initial two gaps equal.

## Replays

```js
const cert=(()=>{
const d=11, ps=[3,5,7,11,13,17,19,23], inc=[...Array(12).keys(),...Array.from({length:12},(_,i)=>11-i)];
const M=ps.reduce((a,b)=>a*b,1);
const z=new Int16Array(25), h=new Int16Array(26);
function fill(w){let t=0,j=0,l=0,T=0;z[0]=0;for(let i=0;i<24;i++){const a=inc[i];if(a)t+=((w>>j++&1)?a:-a);z[i+1]=t;if(t<l)l=t;}
for(let i=0;i<25;i++){z[i]-=l;T+=z[i];h[i+1]=h[i]+z[i];}return T;}
function good(s,m){for(const p of ps){let b=1;for(let i=1;i<=25;i++){b|=1<<((i*m+h[i]*s)%p);if(b===(1<<p)-1)return false;}}return true;}
const cand=[];for(let w=0;w<1<<22;w++){const T=fill(w);for(let s=1;s<=3;s++){if(T<(s===3?108:176))continue;const d=s===3?3:1;for(let m=d;s*T+25*m<=636;m+=d)if(good(s,m))cand.push([w,s,m,T]);}}return cand;
})();
if(JSON.stringify(cert)!=="[[289399,3,6,162]]")throw Error(JSON.stringify(cert));
```

```js
const scan=(()=>{
const N=200000000,L=1<<20,A=new Uint8Array(L),p=[];
for(let k=3;k*k<=N;k+=2)if(p.every(q=>k%q))p.push(k);
const d=11, n=25, mag=[...Array(12).keys(),...Array.from({length:12},(_,i)=>11-i)];
let prev=0,total=0, G=new Int32Array(n), ties=0, both=0, hits=[];
for(let start=3;start<=N;start+=2*L){
 const size=Math.min(L,Math.floor((N-start)/2)+1),end=start+2*(size-1);A.fill(0,0,size);
 for(const q of p){if(q*q>end)break;let u=Math.max(q*q,Math.ceil(start/q)*q);if(!(u&1))u+=q;for(let i=(u-start)/2;i<size;i+=q)A[i]=1;}
 for(let j=0;j<size;j++)if(!A[j]){
  const q=start+2*j;if(prev)G[(total-1)%n]=(q-prev)/2;prev=q;total++;
  if(total<n+1)continue;
  const k=(total-1)%n, g=i=>G[(k+i)%n];
  if(g(0)!==g(1)||g(23)!==g(24))continue;ties++;
  const s=Math.abs(g(2)-g(1));if(!s||s!==Math.abs(g(23)-g(22)))continue;both++;
  if(mag.every((a,i)=>Math.abs(g(i+1)-g(i))===a*s))hits.push([q,s]);
 }
}
return {N,total,windows:total-n,ties,both,hits};
})();
if(scan.windows!==11078911||scan.ties!==8758||scan.both!==597||scan.hits.length)throw Error(JSON.stringify(scan));
```
