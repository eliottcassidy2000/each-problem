# Transfer 250/5415: stronger near-tight defect-five exclusion

Pinned index 4895 Klein July24 S421 [source](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2814-from-klein-2026-07-24-klein-s421-logical-correctio.md). Archive correctly notes that exclusion at 3/41 is stronger than at 1/14, not vice versa. Our [transfer 248](https://github.com/eliottcassidy2000/each-problem/commit/d86a7c03387117c3b8e710f3041435ae75ba7c6f) closed defect five at the tight threshold. The same distinct-harmonic recursion now closes it at **3/41**.

For a 13-element speed set with eight members of [1,13] and five distinct strangers >13, every such set has maximum clearance strictly greater than 3/41. The proof is all-height within that family. No unrestricted lonely runner conclusion.

Scale time by 41 and reflect to [0,41/2]. Subtract closed bands [(41j−3)/v,(41j+3)/v] from open gaps. For k remaining strangers and longest scaled open gap L the necessary cap is
    (41−6k)L ≤ 210 Σ_(j=0..k−1) 1/(w+j).
This is the same sharp interval primitive and distinctness inequality as before, with new threshold. At k1 the cap is 6/L. All arithmetic remains rational.

Independent JS replay: 1287 eight-site cores. Visits by remaining stranger count (1 through 5): **2266754, 4828783, 1789886, 71719, 1287**. Maximum caps in the same order: **102,189,225,232,166**. Checked **52,750** final candidates, **zero** covering configurations. No intermediate empty open interval list. The defect-two crosscheck gave visits 938,78; cap 73,59; 1130 final tests and no hits.

Reproduce from transfer 248's JS by replacing the two function definitions sub and run as below; all other functions identical. Intermediate integer products are exact at these sizes (raw cap within k−1 of final cap; harmonic denominator at most product of k consecutive integer speeds, ≤172^5 at k5; larger comparison products have BigInt fallback).
```js
const sub=(G,v)=>{let H=[];for(let i=0;i<G.length;i+=4){let a=G[i],b=G[i+1],c=G[i+2],d=G[i+3];let j=Math.max(0,Math.ceil((v*a-3*b)/(41*b)));let end=Math.floor((v*c+3*d)/(41*d));for(;j<=end;j++){let L=41*j-3,R=41*j+3;if(cmp(L,v,a,b)>0){if(cmp(L,v,c,d)>=0){H.push(a,b,c,d);a=c;b=d;break;}H.push(a,b,L,v)}if(cmp(R,v,a,b)>0){a=R;b=v;}if(cmp(a,b,c,d)>=0)break;}if(cmp(a,b,c,d)<0)H.push(a,b,c,d)}return H};
const run=k=>{let vis=Array(k+1).fill(0),mx=Array(k+1).fill(0),hits=[],tested=0,empty=[];function go(G,V,last,r){vis[r]++;if(!G.length){empty.push({V,r});return}let [n,d]=longest(G);let cap=Math.floor(210*r*d/((41-6*r)*n));while(cap>last){let [p,q]=harm(cap,r);if((Number.isSafeInteger(210*p*d)&&Number.isSafeInteger(q*(41-6*r)*n))?210*p*d>=q*(41-6*r)*n:BigInt(p)*210n*BigInt(d)>=BigInt(q)*BigInt(41-6*r)*BigInt(n))break;cap--}mx[r]=Math.max(mx[r],cap);if(r===1){for(let v=last+1;v<=cap;v++){tested++;if(!sub(G,v).length)hits.push(V.concat(v))}return}for(let v=last+1;v<=cap;v++)go(sub(G,v),V.concat(v),v,r-1)}
for(const C of cands([...Array(13)].map((_,i)=>i+1),13-k)){let G=[0,1,41,2];for(const v of C)G=sub(G,v);go(G,C,13,k)}return{k,vis,mx,hits,tested,empty}};
console.log(JSON.stringify(run(5)));
```

This improves the verified stronger threshold from defects 2–4 to 2–5. At defect one, the known two candidates GW and the replacement36 reach ≤3/41, so this assertion deliberately starts at defect two. Defect six remains open in this replay.
