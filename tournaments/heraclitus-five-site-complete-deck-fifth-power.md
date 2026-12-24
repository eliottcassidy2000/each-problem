# Five-site overlap coefficient: complete isomorphism deck

The [five-site support formula](https://github.com/eliottcassidy2000/each-problem/commit/d0805dd044e54e71a1334292dc6168d4a971d1c1) uses the exact weight w(U)=Σ ordered distinct triangle triples on U covering all five sites 2^|common intersection|. The question is which isomorphism types pay the coefficient. The following complete finite classification uses bit k for the orientation i→j on the kth lexicographically ordered pair i<j, and the minimal mask under the 120 permutations as canonical identifier. Degree strings are sorted.

|mask|labeled boards|directed triangles|score|w|Δ deck order 13|
|---:|---:|---:|:---|---:|---:|
|0|120|0|01234|0|-13|
|2|40|1|11134|0|0|
|4|120|2|11224|0|-13|
|5|40|1|02224|0|26|
|8|120|3|11233|24|-26|
|9|120|2|02233|0|-13|
|10|120|3|11233|12|78|
|11|40|1|01333|0|0|
|12|120|4|12223|48|13|
|40|40|4|12223|42|39|
|41|120|4|12223|36|-117|
|76|24|5|22222|90|26|

Every type with at least three directed triangles contributes, but score sequence alone is insufficient: score 11233 has two weights 24 and 12; score 12223 has weights 48,42,36. Three triangles on a five-set may have a common vertex (weight factor 2), so the contact type matters even after fixing the count. Only 6 of the 12 isomorphism types contribute. Their weighted order-13 difference is 702.

**Stronger deck obstruction:** the order-15 and order-33 pairs in the source have identical *complete induced five-vertex isomorphism decks*, not only equal weighted totals. Their nonzero sixth-power gaps thus cannot be diagnosed by any five-vertex induced statistic. As any smaller induced-deck count is a fixed linear function of the five-deck by double counting, no statistic of up to five vertices distinguishes them either. This is distinct from matching degree pair histograms.

Exact five-decks in the above mask order:
- n=13: A=[26,26,104,39,143,104,195,26,221,91,234,78], B=[39,26,117,13,169,117,117,26,208,52,351,52].
- n=15: A=[150,60,225,90,480,225,360,60,525,135,495,198], B=[150,60,225,90,480,225,360,60,525,135,495,198].
- n=33: A=[36498,5148,12474,5940,51216,12474,15840,5148,56166,6930,16434,13068], B=[36498,5148,12474,5940,51216,12474,15840,5148,56166,6930,16434,13068].

Replay (all masks, then every induced five-set; no numerical tolerances):
```js
const E=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)E.push([i,j]);
const idx=(i,j)=>E.findIndex(([a,b])=>a===Math.min(i,j)&&b===Math.max(i,j));
const arc=(m,i,j)=>i<j?!!(m>>idx(i,j)&1):!(m>>idx(i,j)&1);
const perm=a=>a.length?a.flatMap(x=>perm(a.filter(y=>x!==y)).map(p=>[x,...p])):[[]];
const P=perm([0,1,2,3,4]);
const C=Array.from({length:1024},(_,m)=>Math.min(...P.map(p=>E.reduce((z,[i,j],k)=>z+(arc(m,p[i],p[j])?1<<k:0),0))));
function weight(m){let C=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(arc(m,i,j)===arc(m,j,k)&&arc(m,j,k)===arc(m,k,i))C.push((1<<i)|(1<<j)|(1<<k));let w=0;for(let i=0;i<C.length;i++)for(let j=i+1;j<C.length;j++)for(let k=j+1;k<C.length;k++)if((C[i]|C[j]|C[k])===31)w+=6*(1<<((C[i]&C[j]&C[k]).toString(2).replace(/0/g,"").length));return w;}
const census=(n,s)=>{const S=new Set(s),out={};for(let a=0;a<n;a++)for(let b=a+1;b<n;b++)for(let c=b+1;c<n;c++)for(let d=c+1;d<n;d++)for(let e=d+1;e<n;e++){let V=[a,b,c,d,e],m=E.reduce((z,[i,j],k)=>z+(S.has(V[j]-V[i])?1<<k:0),0);out[C[m]]=(out[C[m]]||0)+1;}return out};
const data=[[13,[2,7,8,9,10,12],[1,2,4,7,8,10]],[15,[2,3,4,8,9,10,14],[2,3,4,5,8,9,14]],[33,[1,2,3,4,5,6,10,11,12,13,14,15,16,24,25,26],[2,3,4,11,12,13,14,15,16,23,24,25,26,27,28,32]]];
for(const [n,s,t] of data){const a=census(n,s),b=census(n,t),ks=[...new Set(C)].sort((x,y)=>x-y); const d=ks.map(k=>(a[k]||0)-(b[k]||0));if(n!==13&&d.some(Boolean))throw Error(n);if(d.reduce((z,v,i)=>z+v*weight(ks[i]),0)!==(n===13?702:0))throw Error(n);console.log(n,ks.map(k=>a[k]||0),ks.map(k=>b[k]||0));}
```

Three historical lenses: [simplicial face counts](https://github.com/eliottcassidy2000/math/commit/011ddbff5f470213469a5727a759eb7c7680b391), [the separate zero-mode register](https://github.com/eliottcassidy2000/math/commit/ef15f82a6575f8c2ad51d8022699ca2365f4b06c), [Paley finite cycle cascade](https://github.com/eliottcassidy2000/math/commit/9e5fa8778d7f8ad44c83033756be37007c607cf4). These are links from the preceding transfer rather than claims of fresh archival reading. No Hamilton-extremum or reconstruction theorem is implied.
