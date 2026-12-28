# Transfer 248/5415: tight consecutive-core locus through defect five

Pinned index 4893 Klein July24 S419 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2812-from-klein-2026-07-24-klein-s419-two-self-containe.md). Archive independently classifies defects one and two at h=1/14. Using ordered harmonic peeling and incremental exact interval subtraction, we independently replay both and extend through **defect five** at the actual tight threshold.

For subsets of 13 positive distinct integer speeds with exactly d strangers >13 and 13−d retained from [1,13], the only sets with max clearance ≤1/14 for d≤5 are the consecutive AP [1,13] (d=0) and GW=[1,11]∪{13,24} (d=1). There are no counterexamples or additional tight sets with d=2,3,4,5. The AP and GW attain ≥1/14 at t=1/14, and their safe interval list at strict h=1/14 is empty. This is not the unrestricted conjecture.

Exact replay counts (visited prefixes by remaining stranger count, from 1 through d; maximum per-prefix speed cap in the same order; number of final candidates):
- d1: visits 13; cap 52; final 97, one hit GW.
- d2: visits 812,78; caps 62,54; final 707, zero hits.
- d3: visits 14976,4828,286; caps 76,107,87; final 2976, zero hits.
- d4: visits 162955,140260,19678,715; caps 71,136,113,103; final 9324, zero hits.
- d5: visits 1404079,3267874,1281994,63182,1287; caps 84,135,184,195,148; final 23255, zero hits.
No intermediate empty safe set occurred in any replay. The d5 branch tree is over six million visited prefixes but only 23,255 completed checks, because the exact final gap cap eliminates most branches.

## Self-contained replay

Scale time by 14 and use reflection to retain only [0,7]. An interval is stored as four integers (a,b,c,d) representing (a/b,c/d). The forbidden bands for speed v are [(14j−1)/v,(14j+1)/v]. Subtract these, ignoring zero-length remnants: strict safe time exists exactly when a positive-length interval survives (openness and continuity). Every rational endpoint comparison uses cross multiplication. The first-speed bound is [transfer 247](https://github.com/eliottcassidy2000/each-problem/commit/5817d62c3107b1a7969fa2414e0aacafd3b59577), applied to the longest surviving scaled interval L. For k strangers, the necessary inequality is (7−k)L≤12 Σ_(j=0..k−1)1/(w+j). Start at the weaker integer cap and decrement until the harmonic test holds. k=1 gives the literal band-width cap. Recurse on all ordered possible first strangers and stop at the final one.

Below the integer representation is exact in these replays: after refinement all new speeds are ≤195, the unreduced preliminary cap exceeds the final harmonic cap by at most k−1. Products in interval subtraction and longest-gap comparisons are well below 2^53; harmonic denominators are bounded by the product of k consecutive speeds (≤154^5 at k5, ≤198^4 at k4, and smaller thereafter). The large-product comparison has a BigInt fallback. No floating approximate geometric predicate or optimization tolerance is used.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
const cmp=(an,ad,bn,bd)=>an*bd-bn*ad;
const sub=(G,v)=>{let H=[];for(let i=0;i<G.length;i+=4){let a=G[i],b=G[i+1],c=G[i+2],d=G[i+3];let j=Math.max(0,Math.ceil((v*a-b)/(14*b)));let end=Math.floor((v*c+d)/(14*d));for(;j<=end;j++){let L=14*j-1,R=14*j+1;if(cmp(L,v,a,b)>0){if(cmp(L,v,c,d)>=0){H.push(a,b,c,d);a=c;b=d;break;}H.push(a,b,L,v)}if(cmp(R,v,a,b)>0){a=R;b=v;}if(cmp(a,b,c,d)>=0)break;}if(cmp(a,b,c,d)<0)H.push(a,b,c,d)}return H};
const longest=G=>{let n=0,d=1;for(let i=0;i<G.length;i+=4){let a=G[i+2]*G[i+1]-G[i]*G[i+3],b=G[i+1]*G[i+3];if(a*d>n*b){n=a;d=b}}return [n,d]};
const harm=(w,k)=>{let n=0,d=1;for(let i=0;i<k;i++){n=n*(w+i)+d;d*=w+i;let g=gcd(n,d);n/=g;d/=g}return[n,d]};
const cands=(arr,k)=>{let res=[];function rec(i,v){if(v.length===k){res.push(v);return}for(let j=i;j<=arr.length-(k-v.length);j++)rec(j+1,v.concat(arr[j]));}rec(0,[]);return res};
const run=k=>{let vis=Array(k+1).fill(0),mx=Array(k+1).fill(0),hits=[],tested=0,empty=[];function go(G,V,last,r){vis[r]++;if(!G.length){empty.push({V,r});return}let [n,d]=longest(G);let cap=Math.floor(12*r*d/((7-r)*n));while(cap>last){let [p,q]=harm(cap,r);if((Number.isSafeInteger(12*p*d)&&Number.isSafeInteger(q*(7-r)*n))?12*p*d>=q*(7-r)*n:BigInt(p)*12n*BigInt(d)>=BigInt(q)*BigInt(7-r)*BigInt(n))break;cap--}mx[r]=Math.max(mx[r],cap);if(r===1){for(let v=last+1;v<=cap;v++){tested++;if(!sub(G,v).length)hits.push(V.concat(v))}return}for(let v=last+1;v<=cap;v++)go(sub(G,v),V.concat(v),v,r-1)}
for(const C of cands([...Array(13)].map((_,i)=>i+1),13-k)){let G=[0,1,7,1];for(const v of C)G=sub(G,v);go(G,C,13,k)}return{k,vis,mx,hits,tested,empty}};
for(let d=1;d<=5;d++)console.log(JSON.stringify(run(d)));
```

This validates the tight threshold (not the higher near-tight 3/41 threshold for defect five). Defect six and beyond remain open in this replay.
