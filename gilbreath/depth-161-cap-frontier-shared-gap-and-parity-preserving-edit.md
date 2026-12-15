# A shared hot gap and a parity-preserving edit of the first cap-breaking cones

Independent local replay of [the first eight-million cap frontier](https://github.com/eliottcassidy2000/math/blob/aa0658523d0cab5ccf483a7c4583e9875e23c787/research/gilbreath-eight-million-prime-cap-handoff-and-first-failure.md), [its two exact terminal faces](https://github.com/eliottcassidy2000/math/blob/c2469e9a70b25afb95d94de63ce0f9b876867a61/research/gilbreath-first-eight-million-frontier-overlapping-cones.md), and [Hardy's shared ancestry](https://github.com/eliottcassidy2000/math/blob/7cf6edc130f22916372da286f76cdc5c93357744/research/gilbreath_depth161_first_cap_breaks_share_one_gap_20261215.md). Depth counts from the prime row; displayed heights are undivided.

| Prefix where cap first breaks | Depth and cap | Cone's last prime | Actual height |
|---:|---|---:|---:|
| 5,418,139 | 159, cap 8 | 93,688,193 | 10 |
| 5,418,139 | 161, cap 4 | 93,688,193 | 6 |
| 5,418,143 | 161, cap 6 | 93,688,303 | 8 |

Following the larger parent back traces all three heights to the 180 gap from 93,685,439 to 93,685,619, with summed tolls 170, 174, and 172 respectively. The first cap-six failures at depths 165 through 170 all end at 93,688,447, and likewise trace to the same original 180 gap. They have heights 14,14,14,14,8,8, with total tolls respectively 166 or 172. This is a record of actual consecutive-prime cones, not multiple independent hot sources.

## A nearby edit leaves the maximum and centered masks unchanged

On the joint local tape, replace **93,685,667 by 93,685,671**. The replacement is composite (a multiple of three); this is a synthetic foil, not another prime cone. It changes two adjacent gaps by +4 and −4, leaving the tape endpoints, order, and every prime-label residue mod 4 unchanged. The maximum raw gap is still the same 180 at the same address. The three displayed heights become **6, 2, 0**. For all three cones, all centered signatures (gcd, span and centered parity) from *half-gap depth six onward* remain identical. Thus late centered masks together with the complete ordinary half-gap parity and the maximum or location of the raw gap cannot distinguish those two outcomes. The later six failures become 2,2,2,2,0,0 under the same edit; no claim is made here about all their centered masks.

This separates a hot ancestor's starting magnitude from the comparisons along its path. The computation is finite. Independently replaying the first eight million prime differences gave cap eight at depth 169 and cap six at 171, with one initial zero check and separator indices 1,3,33. No extrapolation is made.

## Local replay

The blocks are short enough to sieve by trial division directly on their displayed interval. The code searches small mod-4-preserving replacements, then identifies the explicit example above; only the reported edit is needed as a countermodel.
```js

function local(){
const lo=93685321,hi=93688303;
function prime(n){for(let p=2;p*p<=n;p++)if(n%p===0)return false;return true;}
const P=[];for(let p=lo;p<=hi;p+=2)if(prime(p))P.push(p);
function fold(v,d){const z=v.slice();for(let t=0;t<d;t++)for(let j=0;j<z.length-1-t;j++)z[j]=Math.abs(z[j+1]-z[j]);return z[0];}
function hull(p,t,start,end){if(end-start!==t)throw Error("hull");return Array.from({length:t},(_,j)=>(p[start+j+1]-p[start+j])/2);}
const r=[[159,P.indexOf(93685331),P.indexOf(93688193)],[161,0,P.indexOf(93688193)],[161,P.indexOf(93685357),P.length-1]];
function masks(v){
 const out=Array.from({length:v.length},()=>[]);
 function gcd(a,b){b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
 for(let i=0;i<v.length;i++){
 let g=0,L=v[i],H=L;let x=0;
 for(let j=0;i+j<v.length;j++){
 const a=v[i+j];g=gcd(g,a-v[i]);L=Math.min(L,a);H=Math.max(H,a);
 if(j){let k=0;for(let u=j;;u=(u-1)&j){k^=v[i+u];if(u===0)break;}out[j].push(g?g+","+(H-L)+","+(+(!!(k&(g&-g)))):"0");}
 }
 }return out.map(q=>q.join(";"));
}
const a=r.map(([t,s,e])=>hull(P,t,s,e)), orig=a.map((v,i)=>fold(v,r[i][0]-1)), masks0=a.map(masks);
let out=[];
for(let i=1;i<P.length-1;i++)for(let delta of [-8,-4,4,8]){
 let x=P[i]+delta;if(x<=P[i-1]||x>=P[i+1])continue;const Q=P.slice();Q[i]=x;
 const b=r.map(([t,s,e])=>hull(Q,t,s,e)), u=b.map((v,i)=>fold(v,r[i][0]-1));
 if(u[0]>4||u[1]>2||u[2]>3)continue;
 if(b.some((v,i)=>Math.max(...v)!==Math.max(...a[i])||Math.min(...v)!==Math.min(...a[i])))continue;
 const sameFrom=b.map((v,i)=>{const m=masks(v);let d=1;for(let j=1;j<m.length;j++)if(m[j]!==masks0[i][j])d=j+1;return d;});
 out.push({i,from:P[i],to:x,delta,prime:prime(x),u,sameFrom});
}
out.sort((a,b)=>Math.max(...a.sameFrom)-Math.max(...b.sameFrom)||Math.abs(a.delta)-Math.abs(b.delta));
return {primeCount:P.length,orig,all:out.length,first:out.slice(0,10)}}

const q=local();
if(q.orig.join()!=="5,3,4" || q.first[0].from!==93685667 || q.first[0].sameFrom.join()!=="6,6,6")throw Error("local fixture");
console.log(q);
```
Trace the six later records:
```js

function go(){
const P=[];for(let x=93685321;x<=93688447;x+=2){let p=true;for(let j=3;j*j<=x;j+=2)if(x%j===0){p=false;break;}if(p)P.push(x);}
const z=P.slice(1).map((v,i)=>(v-P[i])/2),i0=P.indexOf(93685667);
const edits=z.slice();edits[i0-1]+=2;edits[i0]-=2;
function evalv(z,d){
 const T=[z];while(z.length>1)T.push(z=z.slice(1).map((x,i)=>Math.abs(x-z[i])));
 const h=z[0];let i=0,toll=0;
 for(let k=d;k>0;k--){let x=T[k-1][i],y=T[k-1][i+1];toll+=Math.min(x,y);i+=+(y>x);}
 return {h:2*h,raw:2*T[0][i],toll:2*toll,i};}
return Array.from({length:6},(_,j)=>165+j).map(t=>{
 const i=P.length-1-t,d=evalv(z.slice(i),t-1),e=evalv(edits.slice(i),t-1);
 return {t,start:P[i],from:P[i+d.i],old:d.h,raw:d.raw,toll:d.toll,edit:e.h};
});}
console.log(go());
```
