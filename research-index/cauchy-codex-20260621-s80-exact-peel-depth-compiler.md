# S80: exact peel-depth compiler and all-depth finite separation

Actual source [S80 HYP-2828 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1256-from-monad-explorer-2026-06-21-codex-s80-hyp-2828-relation-d.md), [full source script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_covolume_dichotomy_bridge_codex_s80.py). S80 computes affine peel-depth by testing every removal subset through depth4, then labels larger depths together. Here depth itself has an exact smaller compiler, and we extend the finite audit through max(E)=22. No covolume proxy or correlation needed for the finite test.

## General arithmetic peel identity

For any finite distinct integer E, its depth to affine normalized span≤14 is |E|−max_{d≥1,a∈E}|E∩{a,a+d,…,a+14d}|, also allowing a singleton. If a retained subset normalizes to span≤14, take its minimum a and actual gcd d of differences; conversely, any subset in the displayed progression has actual gcd divisible by d, so normalized span≤14. For finite E, enumerate d dividing some nonzero difference (or d itself a difference), group by residue mod d, and slide an interval of length 14d in each sorted residue class. This computes every depth exactly without recursive removal tests. General identity, not a proof high depth forces low occupancy.

At E⊆[0,22], k=10,11,12, it reduces to **14 literal read masks**: nine intervals [a,a+14] for a=0,…,8; the two residue classes modulo 2; the three classes modulo 3. Proof: d≥2 gives interval length 14d≥28, so a whole residue class fits; a prime dividing d covers at least that many sites. p≥5 has at most five possible sites in [0,22], while the two disjoint banks [0,11] and [12,22] guarantee an interval retaining ≥ceil(k/2)≥5. Thus no p≥5 can improve the maximum. Every candidate interval or residue mask is itself affine-valid. This is a concrete compressed, marked observation register, not a surrogate scalar norm.

## Exact finite results

Using the [S78 bitset six-sector integral](https://github.com/eliottcassidy2000/each-problem/commit/b125c32930d392dde32cba22ca5a37eed497ed1a), I audited all 1,756,850 source-literal genuine-wide anchored rows through span22; the 18 and 20 windows are subbanks. Literal vs reanchored deletion is exactly depth1 vs ≥2 (verified on all rows). At span22, 55+11+1 rows unexpectedly have depth1 under proper affine normalization despite passing the literal source genuine test. The source's distinction between far count and actual normalized peel depth matters, as do its separate p0 and Q thresholds.

| k | exact depth | count | max p0 | number strictly over Q(k−1) |
|--:|--:|--:|--:|--:|
|10|1|55|52685/119119|0|
|10|2|195063|1301/2940|0|
|10|3|214274|1719/4760|0|
|10|4|40827|21823/64680|0|
|10|5|336|4132/12495|0|
|11|1|11|80027/153153|0|
|11|2|179390|463/882|0|
|11|3|309872|1871549/3686760|0|
|11|4|121496|628087/1424430|0|
|11|5|5231|167647/406980|0|
|12|1|1|4016492/6789783|0|
|12|2|123706|238949/388080|7|
|12|3|318201|1021/1764|0|
|12|4|222195|456079/824670|0|
|12|5|26058|29798/58905|0|
|12|6|134|3721807/7834365|0|

All 1,258,624 rows at depth≥3 are below Q: sharp margins for the three k rows are 10117/116620, 50779/2150610, 193/8232. All seven literal over-Q rows (only k12, unchanged from span20) have exact depth2. The depth≥3 envelope decreases with depth in each of these finite rows. This is stronger than the S80 sample correlation and depth≤4 truncation; it remains a **finite** separator, not a general relation-lattice or Freiman theorem. A brute retained-subset gcd calculation on all 59 saved max/over-Q witness instances matches the compiled depth independently (with repeats).

## Complete replay

The same integer grid and six-color half-bank compiler, with the exact additional 14-mask depth register:

```js
function gcd(a,b){while(b){let t=a%b;a=b;b=t}return a}
function lcm(a,b){return a/gcd(a,b)*b}
const W=22,D=7*Array.from({length:W},(_,i)=>i+1).reduce(lcm,1);
let P=new Set([0,D]);for(let e=1;e<=W;e++)for(let j=0;j<=7*e;j++)P.add(j*D/(7*e));
let pts=[...P].sort((a,b)=>a-b),I=pts.length-1,words=Math.ceil(I/32),stride=words*6;
let weights=new Float64Array(words*4*256);
for(let j=0;j<words*4;j++)for(let m=1;m<256;m++){
 let b=(m&-m)>>>0,k=31-Math.clz32(b),i=8*j+k;
 weights[j*256+m]=weights[j*256+(m^b)]+(i<I?pts[i+1]-pts[i]:0)
}
let singles=Array.from({length:W},()=>new Uint32Array(stride));
for(let e=1;e<=W;e++)for(let i=0;i<I;i++){
 let s=Math.floor(7*e*(pts[i]+pts[i+1])/(2*D))%7;
 if(s)singles[e-1][(i>>5)*6+s-1]|=1<<(i&31)
}
function build(e0,n){
 let A=new Uint32Array((1<<n)*stride);
 for(let m=1;m<1<<n;m++){
  let b=m&-m,src=(m^b)*stride,dest=m*stride,one=singles[e0+(31-Math.clz32(b))];
  for(let i=0;i<stride;i++)A[dest+i]=A[src+i]|one[i]
 }return A
}
let A=build(0,11),B=build(11,11),pops=new Uint8Array(1<<11);
for(let m=1;m<1<<11;m++)pops[m]=pops[m>>1]+(m&1);
function value(l,r){
 let i=l*stride,j=r*stride,ans=0;
 for(let k=0;k<words;k++,i+=6,j+=6){
  let x=(A[i]|B[j])&(A[i+1]|B[j+1])&(A[i+2]|B[j+2])&
  (A[i+3]|B[j+3])&(A[i+4]|B[j+4])&(A[i+5]|B[j+5]);
  if(x){let h=k*1024;ans+=weights[h+(x&255)]+weights[h+256+((x>>>8)&255)]
   +weights[h+512+((x>>>16)&255)]+weights[h+768+(x>>>24)]}
 }return ans
}
function Eof(m){let E=[];while(m){let q=m&-m;E.push(31-Math.clz32(q));m^=q}return E}
function genuine(E,translate){if(E[E.length-1]<=14||E.reduce(gcd,0)!==1)return false;for(let j=0;j<E.length;j++){let a=E[j===0?1:0],b=E[j===E.length-1?E.length-2:E.length-1],g=0;for(let h=0;h<E.length;h++)if(h!==j)g=gcd(g,E[h]-(translate?a:0));if(b-a<=14*g)return false}return true}
function pop(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0F0F0F0F)*0x01010101)>>>24}
let bank=[];for(let a=0;a<=8;a++)bank.push(((1<<15)-1)<<a);for(let p of [2,3])for(let r=0;r<p;r++){let m=0;for(let e=r;e<=22;e+=p)m|=1<<e;bank.push(m)}
let qs={10:[1229,2744],11:[65599,123480],12:[14873,24696]},caps={10:[55,91],11:[66,91],12:[6,7]};
let stat={};for(let s of [18,20,22]){stat[s]={};for(let k=10;k<=12;k++)stat[s][k]={gw:0,tgw:0,depth:{},tdepth:{},maxByDepth:{},tmaxByDepth:{},oq:{},over:[],capFail:0}}
let c=0;
for(let l=0;l<2048;l++)for(let r=0;r<2048;r++){
 let k=pops[l]+pops[r]+1;if(k<10||k>12)continue;
 let m=1|((l|(r<<11))<<1),mx=31-Math.clz32(m);if(mx<=14)continue;
 let E=Eof(m),gw=genuine(E,false);if(!gw)continue;
 let tgw=genuine(E,true),max=0;for(let b of bank)max=Math.max(max,pop(m&b));
 let depth=k-max,n=value(l,r),oq=n*qs[k][1]>D*qs[k][0],capfail=n*caps[k][1]>=D*caps[k][0];
 if((depth>=2)!==tgw)throw Error("depth/tgw mismatch "+E);
 for(let s of [18,20,22]){
  if(mx>s)continue;let q=stat[s][k];q.gw++;q.depth[depth]=(q.depth[depth]||0)+1;
  if(!q.maxByDepth[depth]||n>q.maxByDepth[depth][0])q.maxByDepth[depth]=[n,m];
  if(oq){q.oq[depth]=(q.oq[depth]||0)+1;q.over.push([n,m,depth])}if(capfail)q.capFail++;
  if(tgw){q.tgw++;q.tdepth[depth]=(q.tdepth[depth]||0)+1;if(!q.tmaxByDepth[depth]||n>q.tmaxByDepth[depth][0])q.tmaxByDepth[depth]=[n,m]}
 }c++;
}
function conv([n,m,d]){let g=gcd(n,D);return {p:`${n/g}/${D/g}`,E:Eof(m),depth:d}}
for(let s in stat)for(let k in stat[s]){let q=stat[s][k];for(let t of ["maxByDepth","tmaxByDepth"])for(let d in q[t])q[t][d]=conv(q[t][d]);q.over=q.over.map(conv)}
console.log({D,I,bank,c,stat})
```

All integer grid safety checks are as in S78. The prime-class count and interval masks are exact, no floating correlation used. Source primitive norm²/covolume regression is not claimed improved by these checks: the new result is actual depth and p0 by depth.

Archive lenses: [signed-packet spanning-tree tariff](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L9139-L9149), [all-loose deletion gap](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L27549-L27559), [degree-graded moment ladder](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L16994-L17004). The [residue-tree precision atlas](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/residue-tree-precision/README.md) motivates the actual marked residue bank, not a scalar proxy. Recent HN finite sign/phase quotient and majority probes likewise distinguish a sufficient register from a suggestive observed dimension. No claim that this finite arithmetic bank resolves HN, LRC or the original Gilbreath conjecture.
