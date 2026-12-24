# PG(3,7) half-set: 440 unbalanced lines, mod-four parity, and a local-to-global physical plane tariff

Extend Fermat S6143 [196 odd /436 unbalanced line bound](https://github.com/eliottcassidy2000/each-problem/commit/944ebc4d602e3170432588027edb844ee317d25a) for any 200 points U of PG(3,7). This is unconditional for PG geometry; applying to degree-57 Moore requires the hypothetical 400-point Steiner design actually be PG(3,7). We prove M>=440 unbalanced lines. If O=196 odd lines then M>=494; if O=200 or204 then M>=440. This is a finite moment+local geometry certificate, not an unrestricted existence exclusion.

## Extra exact congruence and plane variables

The parity of each line intersection a satisfies 1[a odd]≡a−2 C(a,2) mod4. Since each point lies on 57 lines, each pair on one line, we have

    O ≡ 200*57−2 C(200,2) ≡0 mod4.

Thus the previous O>=196 only permits 196,200,204,..., not 198 or202. For each plane take t=min(|U∩P|,57−|U∩P|) and u=(28−t)(29−t)/2. Complementation leaves unbalanced and odd line counts invariant. Write w=#odd lines in P, m=#unbalanced lines therein. Put d=(w−4)/2 and c=m_min−8, where m_min is a certified local lower bound described below. From point-plane variance 4900 and 400 planes,

    Σ u=2400, Σ d=4O−800, Σ m=8M.

Also local line-design moments give ∑(a−4)=8t−228, ∑(a−4)^2=100+2u; w is even. Let b_j count |a−4|=j for j=1..4. Then
    b1+b3=w, b1+4b2+9b3+16b4=100+2u, Σ b_j=m.
For a prospective b_j, the sum of positive deviations must be (b1+2b2+3b3+4b4+8t−228)/2. Test it by a bounded subset-sum with b_j copies of j, except positive j is forbidden if j>t−4. For t<4 reject zero deviations and negative magnitudes <4−t as well. This computes the sharp moment-only minimum for each pair t,w, as a necessary condition; it need not be realized geometrically.

## Stronger actual geometry for at most 8 odd lines

Within PG(2,7), N N^T=I+J over F2, so the point vector or its complement is exactly xor of the w named odd lines. Conversely any even line set yields that line-parity vector on applying incidence again. For w=0 (t=0) or w=2 (t=14), necessarily m=57. For w=4, types (t,m)=(20,37),(24,27),(28,8) are exact. For w=6 the certified minimum table t:m is 15:57,18:39,22:28,23:25,26:22,27:21. For w=8 it is 1:57,8:57,13:57,16:44,17:40,20:33,21:27,24:24,25:21,28:21.

How to exhaust these small w banks without assuming independent incidence. In the dual plane, a noncollinear triple is projectively equivalent to the 3 coordinate points; for w=4,6 enumerate extra 1,3 points among the other 54. All concurrent line sets are evaluated separately (one pencil). For w=8 a projective frame of four points is equivalent to the 3 coordinate points and (1,1,1); enumerate extra four among the other 53, exactly 292825 choices, plus 393 no-frame controls. To justify completeness: if a dual point set has noncollinear A,B,C but no frame, every further point lies on a triangle side; two interior points on different sides would form a frame with the two other endpoints. Thus all but at most one point lie on a line. No-frame sets of size8 are therefore a full pencil, or seven lines of a pencil plus one other line. Normalize the pencil center and enumerate all eight omitted lines and 49 exterior lines. This gives actual projective types, not independent formal line moments.

## Exact capped dynamic programming

For all local types use moment minima, overwritten by the actual w<=8 minima (discard impossible t). There are 301 feasible types before final summation. Every type satisfies c>=0, 58c>=7u and 8c>=7d (checked exact; the latter also follows from line variance upper bound 16m−7w). Baseline type u=d=c=0 is (t,w,m)=(28,4,8). Sum of minimal plane costs C=Σ c <=8M−3200. For any C<=750 every partial cost stays within cap, can prune on 58 C_partial+7(2400−u_partial)<=58*750, and d_partial<=8 cap/7<860. Negative d occurs only for t=0,w=0 (u406,d−2), or t=14,w=2 (u105,d−1), so d_partial>=−floor(2400/105)>−24. DP with coordinates summed u=0..2400 and d=−24..860 stores minimum summed cost, ignores total number of planes (a relaxation). Sort positive u and then include remaining u=0,d>0 types. The baseline can pad. Require final d>=−16 (old O lower bound) and d≡0 mod16 (new O mod4). Minimum over admitted endpoints is at least 316, attained in this relaxation at d=16, O=204. At d=0 (O=200), minimum 318; at d=−16 (O=196) no value<=750 exists. Indeed intermediate excluded d=8 (O=202) would otherwise allow 309. Thus M>=ceil((3200+316)/8)=440, O=196 implies M>=ceil(3951/8)=494. No assertion the relaxed minimum is physically attained.

### Replay (the exact independent small-plane and moment computation)

```js
let P=[];for(let i=0;i<7;i++)for(let j=0;j<7;j++)P.push([1,i,j]);for(let j=0;j<7;j++)P.push([0,1,j]);P.push([0,0,1]);
let B=P.map(a=>P.reduce((z,b,i)=>((a[0]*b[0]+a[1]*b[1]+a[2]*b[2])%7===0)?z|1n<<BigInt(i):z,0n));
let lo=B.map(x=>Number(x&0xffffffffn)|0),hi=B.map(x=>Number(x>>32n)|0);
function pc(x){x=x-((x>>>1)&0x55555555);x=(x&0x33333333)+((x>>>2)&0x33333333);return (((x+(x>>>4))&0x0f0f0f0f)*0x01010101)>>>24}
function table(w){
 let frame=w===8?[0,49,56,8]:[0,49,56],ids=Array.from({length:57},(_,i)=>i).filter(i=>!frame.includes(i)),mins={};
 function go(a,b){let t=pc(a)+pc(b);t=Math.min(t,57-t);let m=0;for(let i=0;i<57;i++)if(pc(a&lo[i])+pc(b&hi[i])!==4)m++;mins[t]=Math.min(mins[t]??57,m)}
 let a=0,b=0;for(let i of frame){a^=lo[i];b^=hi[i]}
 function choose(start,k,x,y){if(k===0){go(x,y);return}for(let i=start;i<=ids.length-k;i++)choose(i+1,k-1,x^lo[ids[i]],y^hi[ids[i]])}
 choose(0,w-frame.length,a,b);
 let pen=P.map((p,i)=>p[2]===0?i:-1).filter(i=>i>=0);
 if(w<8){a=0;b=0;for(let i=0;i<w;i++){a^=lo[pen[i]];b^=hi[pen[i]]}go(a,b)}
 else{a=0;b=0;for(let i of pen){a^=lo[i];b^=hi[i]}go(a,b);for(let i of pen)for(let j=0;j<57;j++)if(!pen.includes(j))go(a^lo[i]^lo[j],b^hi[i]^hi[j])}
 return mins;
}
let G={0:{0:57},2:{14:57},4:table(4),6:table(6),8:table(8)};
function canPlus(bs,p,t){if(p<0)return false;let bits=1n;for(let j=1;j<=4;j++){let count=j<=t-4?bs[j-1]:0,step=1;while(count){let e=Math.min(step,count);bits|=bits<<BigInt(e*j);count-=e;step*=2}}return ((bits>>BigInt(p))&1n)===1n}
let types=[];
for(let t=0;t<=28;t++){let u=(28-t)*(29-t)/2,V=100+2*u,S=8*t-228;
 for(let w=0;w<=56;w+=2){
  let best=100;
  if(w<=8){if(G[w][t]===undefined)continue;best=G[w][t]}
  else for(let b3=0;b3<=w;b3++){let b1=w-b3;
   for(let b4=0;b4<=57-w;b4++){let val=V-b1-9*b3-16*b4;if(val<0||val%4)continue;
    let b2=val/4,m=w+b2+b4;if(m>57||m>=best)continue;let bs=[b1,b2,b3,b4],p=(b1+2*b2+3*b3+4*b4+S)/2;
    if(!Number.isInteger(p))continue;if(t<4&&(m!==57||bs.some((x,j)=>j+1<4-t&&x>0)))continue;
    if(canPlus(bs,p,t))best=m
   }
  }
  if(best<100)types.push({u,c:best-8,d:(w-4)/2})
 }}
const U=2400,loD=-24,hiD=860,W=hiD-loD+1,cap=750,INF=32767;
for(let v of types)if(v.c<0||58*v.c<7*v.u||7*v.d>8*v.c)throw Error("bound");
let dp=new Int16Array((U+1)*W);dp.fill(INF);dp[-loD]=0;
let pos=types.filter(v=>v.u>0),zero=types.filter(v=>v.u===0&&v.c>0&&v.d>0);
for(let u=0;u<=U;u++)for(let d=loD;d<=hiD;d++){let c=dp[u*W+d-loD];if(58*c+7*(U-u)>58*cap)continue;for(let v of pos){
 let a=u+v.u,b=d+v.d,k=c+v.c;if(a<=U&&b>=loD&&b<=hiD&&58*k+7*(U-a)<=58*cap&&dp[a*W+b-loD]>k)dp[a*W+b-loD]=k
}}
let row=dp.slice(U*W,(U+1)*W);
for(let d=loD;d<=hiD;d++){let c=row[d-loD];if(c>cap)continue;for(let v of zero){let b=d+v.d,k=c+v.c;if(b<=hiD&&row[b-loD]>k)row[b-loD]=k}}
let r=[];for(let d=-16;d<=hiD;d+=16)if(row[d-loD]<=cap)r.push([d,row[d-loD]]);
console.log(G,types.length,r,Math.min(...r.map(x=>x[1])));
```

Roots: S6143 actual PG plane parity, S20bk local Smith components, [triangle-component Hall root capacity](https://github.com/eliottcassidy2000/each-problem/commit/2af67c9fb5ba0789d12c0114d576b0f0d72c12c9), and Fermat's actual named triangle code rather than formal five-site views. Arithmetic echo 436 was the previous bound; the new constraint is an actual local-to-global resource inequality. 
