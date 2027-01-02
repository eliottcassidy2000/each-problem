# S168 — all-height LRC14 for exactly three AP13 replacements

[Actual S168 residual-section audit](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L46909-L46937) and [source program](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_residual_section_packet_grid_codex_s168.py) classify a bounded bank of 21913 rows without a global F7 claim. We close a specific infinite residual family beyond that bank, extending the [two-replacement all-height theorem](https://github.com/eliottcassidy2000/each-problem/commit/bbf5d0740d54db4b51f47d8aa7b4d6ef38bb25fd).

**Theorem.** Remove any three distinct clocks from (1,...,13) and insert three distinct integers 14≤v<w<z. Every such row has a strict lonely time at threshold 1/14. No upper height restriction and no spacing, independence or nonresonance condition on the three inserted clocks.

## 1. Common lower chord for arbitrary correlations

The two fixed degree-nine stencils from S158 are

    A=(1,2,3,5,6,9,10,12,13), B=(1,2,3,5,6,10,11,12,13)
    Q_R(k)=product_{j∈R}(j−k).

Each Q_R(0)>0 and Q_R(k)≤0 for every integer 1≤k≤13. Thus positive integrated Q_R of the danger count implies a strict safe interval. For s=1,2,3 unexamined clocks and an already marked core with count k, let a=lcm(1,...,s) and H_s(k)=min_{1≤j≤s} a(Q_R(k+j)−Q_R(k))/j. Pointwise, for Z the number of dangerous unexamined clocks,

    aQ_R(k+Z) ≥ aQ_R(k)+Z H_s(k).

This allows worst-case correlation between all clocks, even conditional on every core phase. For a clock u, the centered danger indicator has periodic primitive bounded by 3/(49u) (integrate the three pieces on one basic period, then rescale). Therefore on a circle with piecewise constant core count k(t), integration by parts gives

    int aQ_R(N) ≥ int (aQ_R(k)+sH_s(k)/7)
                       − (3/49) TV(H_s(k)) Σ 1/u.

If the common exact core circle has integer scale L and count cells of lengths m_j, define E=Σ m_j[7aQ_R(k_j)+sH_s(k_j)], and T=TV(H_s(k)). For E>0, all unexamined clocks at least

    floor(3s L T/(7E))+1

are certified. This is valid even when the unexamined clocks are mutually correlated; no averaging hypothesis about them is used.

## 2. Exact adaptive cutoff bank

Use L0=14 lcm(1,...,13)=5045040. When small inserted clocks are explicitly included, use the corresponding least common multiple with their 14u denominators. Every event coordinate is an integer on its chosen scale, so count histograms and total variations are exact. For the two stencils separately:

| Stage | number of marked cores examined | largest cutoff A | largest cutoff B | nonpositive leading numerators |
|---|---:|---:|---:|---:|
| 3 missing clocks | 286 | 160 | 161 | 0 |
| 2 missing, v is explicit | 16734 | 210 | 211 | 0 |
| 1 missing, v,w explicit | 287088 | 155 | 156 | 0 |

At each stage continue only below the larger of the two calculated cutoffs (a conservative common completion). First fix v, then w, then z, without replacing a physical small tail by an average. Exact census gives 30673 two-explicit-clocks records with nonempty final residual, containing 256252 three-replacement rows in total. The former stage counts include cores even if their remaining continuation range is empty. Both count-dual inequalities certify the discarded ranges.

## 3. Literal final residual witness

For each of the 256252 remaining rows test rational phases p/q, 2≤q≤128, 1≤p≤q/2, gcd(p,q)=1. Keep strict safety iff 14 min(vp mod q,q−vp mod q)>q for each named clock. Bitsets of these phases are a finite precomputed intersection bank. Exact output: 256252 residual rows, ZERO without a strict witness, largest first-witness denominator 41. The full grid has 2511 candidates; every residual actually succeeds by q≤41.

Together the cutoff inequalities and the literal finite grid cover all ordered distinct additions. The theorem does not require that either fixed polynomial be positive on every finite residual (the direct rational witness is sufficient there). It also does not settle arbitrary primitive 13-clock rows or four or more AP replacements.

## 4. Replay (standalone JavaScript)

The first section uses a linear merge of the fixed-core and explicitly inserted wall ledgers. Integer scale, histogram lengths and variation are checked to be exactly representable; all potentially large products determining sign/cutoff use BigInt. The second section checks exact finite witnesses. Number conversion of cutoffs is within the small verified ranges.

```js
const RESULT=(()=>{
const AP=Array.from({length:13},(_,i)=>i+1),L=5045040,gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,roots=[[1,2,3,5,6,9,10,12,13],[1,2,3,5,6,10,11,12,13]];
const Q=roots.map(R=>Array.from({length:14},(_,k)=>R.reduce((a,j)=>a*(j-k),1)));
let H=[null,...[1,2,3].map(s=>{let a=s===3?6:s===2?2:1;return Q.map(q=>Array.from({length:14-s},(_,k)=>Math.min(...Array.from({length:s},(_,i)=>a*(q[k+i+1]-q[k])/(i+1)))));})];
function coreEv(V){let M=new Map();for(let v of V){let q=L/(14*v);for(let j=0;j<v;j++){let a=(14*j+1)*q,b=(14*j+13)*q;M.set(a,(M.get(a)||0)-1);M.set(b,(M.get(b)||0)+1)}}return [...M].sort((a,b)=>a[0]-b[0])}
function moments(C,V,s){let l=V.reduce((a,v)=>lcm(a,14*v),L);let J=Array(14).fill(0),T=[0,0],k=13-s,prev=0,i=0,b=0,c=0,di=l/L,ds=V.map(v=>l/(14*v));
function ev(j,v,d){return j<2*v?(14*Math.floor(j/2)+(j%2?13:1))*d:l}
while(prev<l){let x=i<C.length?C[i][0]*di:l,y=V.length?ev(b,V[0],ds[0]):l,z=V.length>1?ev(c,V[1],ds[1]):l,t=Math.min(x,y,z);J[k]+=t-prev;prev=t;if(t===l)break;let delta=0;if(x===t){delta+=C[i][1];i++}if(y===t){delta+=b%2?1:-1;b++}if(z===t){delta+=c%2?1:-1;c++}for(let h=0;h<2;h++)T[h]+=Math.abs(H[s][h][k+delta]-H[s][h][k]);k+=delta}
if(J.reduce((a,b)=>a+b,0)!==l||k!==13-s||!Number.isSafeInteger(l)||T.some(t=>!Number.isSafeInteger(t)))throw Error("arithmetic");
let a=s===3?6:s===2?2:1;return Q.map((q,h)=>{let E=J.reduce((a,m,k)=>a+(m?BigInt(m)*BigInt(7*(s===3?6:s===2?2:1)*q[k]+s*H[s][h][k]):0n),0n);if(E<=0n)return [E,null];return [E,Number(3n*BigInt(s)*BigInt(l)*BigInt(T[h])/(7n*E)+1n)]})}
let out={core:0,first:0,second:0,bad:[],largest:[0,0],finite:0,cases:[]};
for(let i=1;i<=13;i++)for(let j=i+1;j<=13;j++)for(let k=j+1;k<=13;k++){let C=coreEv(AP.filter(v=>![i,j,k].includes(v))),r=moments(C,[],3).map(x=>x[1]);out.core++;for(let v=14;v<Math.max(...r);v++){let s=moments(C,[v],2).map(x=>x[1]);out.first++;if(s.some(x=>x===null))throw Error("stage2");for(let w=v+1;w<Math.max(...s);w++){let p=moments(C,[v,w],1);out.second++;if(p.some(x=>x[1]===null)){out.bad.push([i,j,k,v,w,p.map(x=>x.map(String))]);continue}for(let h=0;h<2;h++)out.largest[h]=Math.max(out.largest[h],p[h][1]);let cap=Math.max(...p.map(x=>x[1]));if(cap>w+1){out.finite+=cap-w-1;out.cases.push([i,j,k,v,w,cap])}}}}
return out;
})();
const WITNESSES=(()=>{const cases=RESULT.cases;
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
const P=[];for(let q=2;q<=128;q++)for(let p=1;2*p<=q;p++)if(gcd(p,q)===1)P.push([p,q]);
const A=Array.from({length:13},(_,i)=>i+1),maxV=Math.max(...cases.map(x=>x[5]-1));
let M=Array.from({length:maxV+1},()=>0n),all=(1n<<BigInt(P.length))-1n;for(let v=1;v<=maxV;v++){for(let i=0;i<P.length;i++){let [p,q]=P[i],z=p*v%q;if(14*Math.min(z,q-z)>q)M[v]|=1n<<BigInt(i)}}
let n=0,fail=[],maxq=0,hist={};for(let [a,b,c,v,w,cap] of cases){let core=A.filter(x=>![a,b,c].includes(x)).reduce((m,x)=>m&M[x],all),B=core&M[v]&M[w];for(let z=w+1;z<cap;z++){n++;let x=B&M[z];if(!x){fail.push([a,b,c,v,w,z]);continue}let i=(x&-x).toString(2).length-1,q=P[i][1];maxq=Math.max(maxq,q);hist[q]=(hist[q]||0)+1}}
return{n,fail,maxq,hist,grid:P.length};
})();
if(RESULT.core!==286||RESULT.first!==16734||RESULT.second!==287088||RESULT.bad.length||RESULT.largest.join(",")!=="155,156"||RESULT.finite!==256252||WITNESSES.n!==256252||WITNESSES.fail.length||WITNESSES.maxq!==41)throw Error("replay failed");
console.log({core:RESULT.core,oneExplicit:RESULT.first,twoExplicit:RESULT.second,lastCutoffs:RESULT.largest,residual:RESULT.finite,grid:WITNESSES});
```

This realizes one concrete infinite escape arrow for S168's bounded residual classification. It is an all-height restricted theorem, not a global LRC14 or F7 classification.
