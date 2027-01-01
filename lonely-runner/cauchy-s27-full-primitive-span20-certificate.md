# Exact full primitive span-20 pocket beyond Freiman 3k−4 (rotation S27)

Source: [actual June 19 S27](https://github.com/eliottcassidy2000/math/commit/27e22cc9761a662249cfe5d0e0fe60cca7600db3) HYP-2638, exact k=8,9,10 sector polynomial. The source certified only small sumset excess <=k−3. This extension checks every primitive set E with min0, max<=20, k=8,9,10, without any small-doubling restriction.

## Results

k=8: count 77400, beyond Freiman 77175; maximum non-AP L_y=297/980, p0=1609/5880; beyond-pocket L_y=278503/1051050 at 0,1,3,5,7,9,11,13, p0=6821/28665 at 0,1,3,5,7,9,11,13.
k=9: count 125925, beyond Freiman 125305; maximum non-AP L_y=38681/79380, p0=99/245; beyond-pocket L_y=17981/39690 at 0,1,2,3,4,5,6,7,18, p0=437/1176 at 0,2,4,6,8,10,12,14,15.
k=10: count 167950, beyond Freiman 166306; maximum non-AP L_y=3307/5880, p0=121/245; beyond-pocket L_y=87071/158760 at 0,2,4,6,7,8,10,12,14,18, p0=233/490 at 0,2,4,6,7,8,10,12,14,18.

All 371275 primitive sets are checked, including 368786 outside the historical pocket (225+620+1644=2489 within it). AP remains strictly above every non-AP row in both objective functions; the original best non-AP values are unchanged even in the enlarged bank. This does not show that every larger-span or arbitrary-rank form is inferior.

Exact per-span maxima (count, L_y, p0):
k=8
- 7: 1, 2633/7350, 481/1470
- 8: 7, 297/980, 1609/5880
- 9: 28, 2309/8820, 697/2940
- 10: 84, 727/2940, 647/2940
- 11: 210, 38641/161700, 1691/8085
- 12: 462, 16399/58800, 188/735
- 13: 924, 278503/1051050, 6821/28665
- 14: 1715, 2519/9800, 683/2940
- 15: 3003, 799307/3153150, 23827/105105
- 16: 4998, 197191/840840, 348487/1681680
- 17: 8008, 787/3400, 1483/7140
- 18: 12348, 1793/7350, 391/1764
- 19: 18564, 73133/302575, 213159/968240
- 20: 27048, 11279/45815, 82169/366520

k=9
- 8: 1, 26083/52920, 2447/5880
- 9: 8, 38681/79380, 1181/2940
- 10: 36, 12419/26460, 8/21
- 11: 120, 31651/72765, 493/1470
- 12: 330, 691/1512, 1093/2940
- 13: 792, 10931/24570, 6833/19110
- 14: 1716, 6383/13230, 99/245
- 15: 3432, 221/490, 437/1176
- 16: 6434, 3319/7560, 4279/11760
- 17: 11440, 200773/449820, 18457/49980
- 18: 19440, 17981/39690, 181/490
- 19: 31824, 223927/502740, 139/380
- 20: 50352, 2561/5880, 521/1470

k=10
- 9: 1, 45253/79380, 8899/17640
- 10: 9, 3307/5880, 121/245
- 11: 45, 463487/873180, 722/1617
- 12: 165, 57691/105840, 683/1470
- 13: 495, 36559/68796, 362/819
- 14: 1287, 4933/8820, 403/840
- 15: 3003, 2747/5292, 2593/5880
- 16: 6435, 115247/211680, 344/735
- 17: 12870, 70745/134946, 6721/14994
- 18: 24309, 87071/158760, 233/490
- 19: 43758, 2092933/4021920, 100021/223440
- 20: 75573, 7201/13230, 23/49

## Certificate and replay

Use the universal boundary grid L=7*lcm(1,...,20)=1629547920. Sort integers jL/(7e) for e=1,...,20, j=0,...,7e, obtaining 896 open cells. Each point midpoint has its entire 20-label sector map. Include the observer at speed 0; it contributes no nonzero sector. Thus for any subset of positive labels, union of the corresponding six-bit sector masks counts N=6−popcount(hit nonzero labels). Accumulate each cell length exactly, before dividing by L and the source's polynomial denominator 40 or36. Integer arithmetic is exact even in JS double: all relevant numbers are below 40L<2^53. The two halves of the 20-label mask have 1024 states each, so every row/cell operation is only two table reads, an OR and an integer weighted sum. Primitive selection uses gcd, exactly as the source. No numerical approximation or probabilistic sampling occurs.

Runnable JavaScript (Node or ordinary JS) replay:
```js
const gcd=(a,b)=>b?gcd(b,a%b):a;
let D=20,L=7;
for(let e=1;e<=D;e++) L=L/gcd(L,7*e)*7*e;
let pts=new Set([0,L]);
for(let e=1;e<=D;e++)for(let j=1;j<7*e;j++)pts.add(j*L/(7*e));
let arr=[...pts].sort((a,b)=>a-b),cells=arr.length-1;
if(L!==1629547920||cells!==896) throw Error("grid");
let lo=new Uint8Array(cells*1024),hi=new Uint8Array(cells*1024),w=new Float64Array(cells);
for(let j=0;j<cells;j++){
 let mid=arr[j]+arr[j+1],ms=[];
 w[j]=arr[j+1]-arr[j];
 for(let e=1;e<=20;e++)ms.push(1<<(Math.floor(mid*7*e/(2*L))%7));
 let off=j*1024;
 for(let b=1;b<1024;b++){
  let low=b&-b,i=31-Math.clz32(low);
  lo[off+b]=lo[off+(b^low)]|ms[i];
  hi[off+b]=hi[off+(b^low)]|ms[i+10];
 }
}
const miss=Array.from({length:128},(_,b)=>{
 let x=b>>1,n=6;while(x){x&=x-1;n--}return n;
});
const expected={8:[77400,77175,0],9:[125925,125305],10:[167950,166306]};
for(let k of [8,9,10]){
 let gs=miss.map(t=>k===8?(t-1)*(t-2)*(t-4)*(t-5):-(t-2)*(t-3)*(t-6));
 let cnt=0,out=0,apL=0,apP=0,maxL=-1,maxP=-1,outL=-1,outP=-1;
 let ap=(1<<(k-1))-1;
 for(let b=ap;b<(1<<20);){
  let E=[0],g=0,v=b;
  while(v){let low=v&-v,e=32-Math.clz32(low);E.push(e);g=gcd(g,e);v^=low}
  if(g===1){
   cnt++;
   let ln=0,pn=0,x=b&1023,y=b>>10;
   for(let j=0,off=0;j<cells;j++,off+=1024){
    let mask=lo[off+x]|hi[off+y];
    ln+=w[j]*gs[mask];if((mask&126)===126)pn+=w[j];
   }
   if(b===ap){apL=ln;apP=pn}else{maxL=Math.max(maxL,ln);maxP=Math.max(maxP,pn)}
   let sums=new Set();for(let x of E)for(let y of E)sums.add(x+y);
   if(sums.size-(2*k-1)>k-3){out++;outL=Math.max(outL,ln);outP=Math.max(outP,pn)}
  }
  let x=b&-b,y=b+x;b=(((b^y)>>>2)/x)|y;
 }
 if(cnt!==expected[k][0]||out!==expected[k][1]||maxL>=apL||maxP>=apP)throw Error("certificate");
 const [ML,MP,OL,OP]={"8":[19754111520,445908606,17271642048,387760208],"9":[28586187344,658470384,26576781088,605537790],"10":[32993356968,804797136,32173779352,774866664]}[k];
 if(maxL!==ML||maxP!==MP||outL!==OL||outP!==OP)throw Error("maxima");
 console.log(k,cnt,out,apL,apP,maxL,maxP,outL,outP);
}
```

This extends the certified span range beyond the 3k−4 hull (12,14,16) to 20 uniformly. It neither invokes an unproved Freiman dimension penalty nor discards the genuinely high-excess sets from S26. The fact that the same best non-AP cards persist is evidence within this finite span, not a global extremal theorem.
