# The six-factor restriction survives 909 missed labels at width 100,000

If the scale of a sharp tent is coprime to 15, the labels exceed 29, and fewer than **910** labels are composite, then at width parameter 100,000 at least six of \(\{7,11,13,17,19,23,29\}\) divide the scale. This is a sufficient wheel certificate, not the exact minimum of the missing-pair problem and not a prime-occurrence claim.

Combine [the weighted certificates](https://github.com/eliottcassidy2000/math/blob/81b2c2d56e4070be36aace288108d1f823c1e638/research/gilbreath-seven-prime-wheel-weighted-ramp-539-defects.md) with [the longest-wheel greedy windows](https://github.com/eliottcassidy2000/math/blob/2edf11e0d65e300e841bc7475a9c2179507a1e78/research/gilbreath-seven-prime-wheel-greedy-interior-ramp-packing.md), then add targeted windows where the resulting disjoint schedule is weakest. Finally union that candidate bank with [Weil’s independent four-miss bank](https://github.com/eliottcassidy2000/math/blob/629ee5290ae9d9fb718b9ed846d10c1445a690fd/research/weil_gilbreath_four_miss_ramp_windows_791_certificate.md). The two newer banks complement each other: taken with the earlier sources but without each other their guarantees are 775 and 791 allowed misses, while the merged weighted schedule handles 909. In a gap between retained witnesses both a direct window and its reflected copy can add weight, which is especially useful on the (13,29) and (17,23) wheels. Longer tests can improve a crowded schedule: on (23,29), [0,773] forces **five** bad labels and [1250,1945] forces **four**. These improvements use the actual multi-defect frontier, not an assumption that a window can renew independently after each observed fault.

## The final limiting wheels

| Omitted pair | Wheel | Weight per full period per ramp | Remainder weight per ramp | Total distinct labels forced |
|---|---:|---:|---:|---:|
| 23,29 | 10005 | 46 | 41 | 910 |
| 19,29 | 8265 | 40 | 4 | 968 |
| 17,19 | 4845 | 24 | 14 | 988 |
| 11,29 | 4785 | 24 | 20 | 1000 |
| 17,29 | 7395 | 38 | 19 | 1026 |
| 13,29 | 5655 | 30 | 18 | 1056 |
| 13,23 | 4485 | 24 | 9 | 1074 |

The other pairs give at least 1158. Each candidate interval includes both endpoints. For each pair separately, the sorted-ending weighted interval recurrence takes the best of omitting the next interval or adjoining it to the best schedule whose ends are *strictly* before its start. Evaluate the whole period and the remainder independently; then double for the two disjoint ramps, as in the source derivation. The reflected interval of [h,h+L] is [P−h−L−2,P−h−2]. No labels are charged twice, and no charges from different candidate omitted pairs are added.

The same finite schedules also give, at every width \(q\), a common affine lower bound \(92q/10005-92\) on the number of missed labels if any pair is omitted, by checking the full-period ratios and bounding the discarded last period. For exact quantitative use of these certificates the partial-period table is stronger.

## Replay

The inherited candidate arrays are from the three pinned source certificates above; the fresh table is checked directly by the finite bitset recurrence. A zero in a fresh table is never used as a certified interval.

```js
const frontier=(ps,h0,cap,depth)=>{
const P=ps.reduce((a,b)=>a*b,1),N=BigInt(P),one=1n,mask=(one<<N)-one;let U=0n;
for(let t=P-1;t>=0;t--)U=(U<<one)|BigInt(+ps.every(p=>t%p));const non=mask^U;
const sh=Array.from({length:P},(_,v)=>BigInt(2*v%P)),rest=sh.map(x=>N-x);
let A=Array.from({length:depth+1},(_,j)=>Array(P).fill(j?mask:U)),G=Array.from({length:depth+1},()=>Array(P).fill(0n)),ends=Array(depth+1).fill(0);
for(let t=1;t<=cap;t++){
 const alive=Array(depth+1).fill(false),h=(h0+t)%P;
 for(let v=0;v<P;v++){let a=v+h,b=v-h;if(a>=P)a-=P;if(b<0)b+=P;let prev=0n;
  for(let j=0;j<=depth;j++){const z=A[j][a]|A[j][b],w=((z<<sh[v])|(z>>rest[v]))&mask;const q=(w&U)|(prev&non);G[j][v]=q;if(q)alive[j]=true;prev=w;}}
 for(let j=0;j<=depth;j++)if(!alive[j]&&!ends[j])ends[j]=t;
 if(ends[depth])break;[A,G]=[G,A];
}
return ends;
};
const base=[[7,11,37,48,46,38,35,48,50,37],[7,13,37,37,61,48,35,38,61,48],[7,17,37,38,61,48,35,37,61,48],[7,19,37,48,61,38,35,48,61,37],[7,23,37,48,61,37,35,48,61,38],[7,29,37,37,61,48,35,38,61,48],[11,13,82,62,70,60,82,70,54,70],[11,17,86,77,90,72,83,62,54,60],[11,19,97,72,54,77,83,60,90,62],[11,23,97,60,54,62,83,72,90,77],[11,29,97,62,90,60,83,77,54,72],[13,17,90,151,112,117,102,78,112,88],[13,19,127,126,112,151,102,88,138,78],[13,23,144,88,112,78,102,126,138,162],[13,29,144,78,138,88,102,162,112,126],[17,19,184,173,179,144,226,204,144,163],[17,23,178,191,212,217,237,242,226,153],[17,29,202,303,282,279,300,213,224,304],[19,23,232,259,247,264,229,249,265,242],[19,29,288,280,338,306,317,295,318,280],[23,29,349,338,420,365,377,402,333,468]];
const extra=[[23,29,0,349,428,612],[23,29,1250,338,440,557],[23,29,2501,420,527,649],[23,29,3751,365,471,663],[19,29,0,288,417,516],[19,29,1033,280,332,474],[17,29,0,202,345,427],[19,23,0,232,288,384]];
const dense=[[17,29,7395,[[0,202],[203,457],[458,681],[682,979],[980,1227],[1228,1464],[1465,1748],[1749,1992],[1993,2242],[2243,2548],[2549,2739],[2740,2952],[2953,3218],[3219,3454]]],[19,29,8265,[[0,288],[289,573],[574,840],[841,1102],[1103,1389],[1390,1687],[1688,1986],[1987,2283],[2284,2556],[2557,2850],[2851,3129],[3130,3412],[3413,3696],[3697,4016]]],[23,29,10005,[[0,349],[350,928],[929,1272],[1273,1602],[1603,1963],[1964,2368],[2369,2861],[2862,3280],[3281,3673],[3674,4017],[4018,4414],[4415,4759]]]];

function tally(q,adds=[]){
 return base.map(([a,b,...L])=>{
  const P=15*a*b,W=[];
  function add(h,l,k){W.push([h,h+l,k],[P-h-l-2,P-h-2,k]);}
  for(let i=0;i<8;i++)add(Math.floor(i*P/8),L[i],1);
  for(const [x,y,_,I] of dense)if(x===a&&y===b)for(const [l,r] of I)add(l,r-l,1);
  for(const [x,y,h,...v] of extra.concat(adds))if(x===a&&y===b)for(let j=0;j<v.length;j++)if(v[j])add(h,v[j],j+1);
  const A=W.filter(([l,r])=>0<=l&&r<P).sort((x,y)=>x[1]-y[1]);
  const d=[[0,[]]];
  for(let i=0;i<A.length;i++){const w=A[i];let k=i;while(k&&A[k-1][1]>=w[0])k--;const t=d[k][0]+w[2];d.push(t>d[i][0]?[t,[...d[k][1],w]]:d[i]);}
  const [v,Wfull]=d.at(-1),rn=A.filter(w=>w[1]<q%P).length;
  return {a,b,P,v,rem:d[rn][0],force:2*(v*Math.floor(q/P)+d[rn][0]),Wfull};
 }).sort((x,y)=>x.force-y.force)
}

const fresh=[[17,23,179,174],[17,23,925,221],[17,23,1679,233],[13,29,145,113],[13,29,785,139],[19,23,1079,282],[23,29,1964,404,518],[23,29,4415,344,584],[23,29,781,389],[17,19,185,203],[17,19,779,203],[11,29,98,67],[19,23,1886,252],[19,23,2723,243],[23,29,3281,392],[23,29,5002,377,482],[13,29,925,113],[13,23,145,113],[13,23,649,123],[23,29,1250,338,440,557,695],[23,29,2501,420,527,649],[19,29,1688,298,389,448],[19,29,2284,272,360,487],[23,29,0,349,428,612,717,773],[17,23,354,210],[11,29,166,96],[11,29,662,95]];
for(const [a,b,h,...L] of fresh){
 const x=frontier([3,5,a,b],h,L.at(-1),L.length-1);
 if(String(x)!==String(L))throw Error(JSON.stringify([a,b,h,x,L]));
}
const independentlyCertified=[[7,11,0,0,0,0,98],[7,13,0,0,0,0,102],[7,17,0,0,0,0,112],[7,19,0,0,0,0,117],[7,23,0,0,0,0,117],[7,29,0,0,0,0,117],[11,13,0,0,0,0,163],[11,17,0,0,0,0,172],[11,19,0,0,0,0,187],[11,23,0,0,0,0,204],[11,29,0,0,0,0,233],[13,17,0,0,0,0,202],[13,19,0,0,0,0,232],[13,23,0,0,0,0,251],[13,29,0,0,0,0,268],[17,19,0,0,0,0,319],[17,23,0,0,0,0,374],[17,29,0,0,0,0,447],[19,23,0,0,0,0,454],[19,29,0,0,0,0,595],[23,29,0,0,0,0,717],[23,29,1000,0,0,0,804],[23,29,2001,0,0,0,740],[23,29,3001,0,0,0,659],[23,29,4002,0,0,0,716],[19,29,826,0,0,0,539],[19,29,1653,0,0,0,564],[19,29,2479,0,0,0,647],[19,29,3306,0,0,0,575],[17,29,800,0,0,0,514],[17,29,1600,0,0,0,462],[17,29,2400,0,0,0,503],[19,23,655,0,0,0,480],[19,23,1311,0,0,0,469],[19,23,1966,0,0,0,489],[19,23,2622,0,0,0,430],[17,23,750,0,0,0,368],[17,23,1500,0,0,0,412],[13,29,700,0,0,0,266],[13,29,1400,0,0,0,304]];
const Q=tally(100000,fresh.concat(independentlyCertified));
if(String(Q.slice(0,7).map(x=>x.force))!=="910,968,988,1000,1026,1056,1074"||
   Q.some(x=>2*x.v*10005<92*x.P||2*x.v>92))throw Error("quota totals");
console.log(Q.map(({a,b,P,v,rem,force})=>[a,b,P,v,rem,force]));
```
