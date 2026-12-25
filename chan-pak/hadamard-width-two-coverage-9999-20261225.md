# Backward-frontier width two realizes every odd count through 9999 except 7 and 21

The [exact all-order width-one inverse](https://github.com/eliottcassidy2000/each-problem/commit/e0521a214614582f1db2aad680aba81168cb55c0) left 26 gaps among the 5000 positive odd targets through 9999. All 24 nonexception gaps now have exact **width-two** witnesses, on at most twelve vertices. Thus every target in [1,9999] odd other than 7,21 is realized by an ordered tournament of backward-parent frontier width at most two. This is a *structural finite coverage* statement, not an order cutoff or a proof of cofinite Chan–Pak.

## Full witness bank

Each row below is a literal out-neighbor bitmask vector, labels 0,...,n−1. Every vector is a tournament, has the stated exact H, and has maximum backward-parent frontier width exactly two in that labeled order.

|H|n|rows|
|---:|---:|---|
|13|5|6,20,24,19,1|
|41|7|118,108,120,113,34,64,16|
|43|7|38,116,120,115,97,64,1|
|67|7|46,124,56,112,97,64,5|
|77|7|118,60,120,81,96,72,2|
|83|7|46,60,120,112,97,64,3|
|163|8|110,124,248,240,225,192,128,3|
|173|8|94,220,248,240,224,195,128,1|
|231|10|1014,988,1016,1009,864,962,896,272,512,128|
|233|8|166,124,248,241,225,192,129,2|
|247|9|462,508,440,496,481,449,132,256,64|
|251|8|110,188,248,240,225,192,130,1|
|277|9|366,508,504,496,225,448,384,257,16|
|299|10|1014,1020,1016,497,416,960,912,768,512,24|
|421|11|2030,2044,2040,2000,1985,1880,1920,1568,640,1024,256|
|449|10|870,1020,1016,1009,801,960,912,273,512,128|
|503|11|1982,2044,2040,2032,2016,1728,897,1792,1568,1024,64|
|533|11|1998,2044,2024,2032,2021,833,1920,1824,1536,1024,32|
|569|11|1974,2044,2040,2033,2016,1984,385,1280,1536,1216,64|
|637|11|1998,2044,2040,2032,2017,1729,384,1792,1568,1088,64|
|821|10|518,940,1016,1009,995,961,771,833,1,256|
|1339|11|1486,2044,2040,2032,2017,1921,1824,1600,640,1025,256|
|1861|11|2034,2044,1937,2021,1992,788,1828,1632,1664,1024,32|
|2647|12|3918,4092,4088,4080,3553,4033,3968,3585,3200,1296,2048,512|

Most witnesses were found by adding one physical arc reversal to a width-one founder and computing its named endpoint gradient; the last two targets 821,1861 were solved by a two-active-anchor sampler. The discovery mechanism is irrelevant to the certificate. The verification below uses independent BigInt endpoint-subset DP on each literal row vector and checks the frontier width directly.

```js
const witnesses=[[13,[6,20,24,19,1]],[41,[118,108,120,113,34,64,16]],[43,[38,116,120,115,97,64,1]],[67,[46,124,56,112,97,64,5]],[77,[118,60,120,81,96,72,2]],[83,[46,60,120,112,97,64,3]],[163,[110,124,248,240,225,192,128,3]],[173,[94,220,248,240,224,195,128,1]],[231,[1014,988,1016,1009,864,962,896,272,512,128]],[233,[166,124,248,241,225,192,129,2]],[247,[462,508,440,496,481,449,132,256,64]],[251,[110,188,248,240,225,192,130,1]],[277,[366,508,504,496,225,448,384,257,16]],[299,[1014,1020,1016,497,416,960,912,768,512,24]],[421,[2030,2044,2040,2000,1985,1880,1920,1568,640,1024,256]],[449,[870,1020,1016,1009,801,960,912,273,512,128]],[503,[1982,2044,2040,2032,2016,1728,897,1792,1568,1024,64]],[533,[1998,2044,2024,2032,2021,833,1920,1824,1536,1024,32]],[569,[1974,2044,2040,2033,2016,1984,385,1280,1536,1216,64]],[637,[1998,2044,2040,2032,2017,1729,384,1792,1568,1088,64]],[821,[518,940,1016,1009,995,961,771,833,1,256]],[1339,[1486,2044,2040,2032,2017,1921,1824,1600,640,1025,256]],[1861,[2034,2044,1937,2021,1992,788,1828,1632,1664,1024,32]],[2647,[3918,4092,4088,4080,3553,4033,3968,3585,3200,1296,2048,512]]];
for(let [target,r] of witnesses){
 let n=r.length,M=1<<n;
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)
  if(((r[i]>>j&1)+(r[j]>>i&1))!==1)throw Error("tournament");
 let w=0;for(let s=0;s<n;s++){let t=0;for(let i=0;i<=s;i++)if(r.slice(s+1).some(x=>x>>i&1))t++;w=Math.max(w,t)}
 if(w>2)throw Error("frontier");
 let D=Array.from({length:M},()=>Array(n).fill(0n));for(let i=0;i<n;i++)D[1<<i][i]=1n;
 for(let s=1;s<M;s++)for(let i=0;i<n;i++)if(D[s][i])
  for(let j=0;j<n;j++)if(!(s>>j&1)&&(r[i]>>j&1))D[s|1<<j][j]+=D[s][i];
 let h=D[M-1].reduce((a,b)=>a+b,0n);
 if(h!==BigInt(target))throw Error("count");
 console.log(target,n,w)
}
```

All 24 checks passed. Combined with the saturation-closed six-state inverse for 4974 width-one counts, this gives 4998 distinct attainable odd counts below 10000 at frontier width≤2.

This addresses a useful structural intermediate goal: rather than seeking unrestricted tournaments or prime occurrence at every size, the problem becomes an absolute reachability question in a bounded frontier path-state system. Extending coverage beyond this finite target range, and proving an infinite induction or identifying a genuine further exception, remain open. The two exceptional values are not newly excluded by the width-two search itself.
