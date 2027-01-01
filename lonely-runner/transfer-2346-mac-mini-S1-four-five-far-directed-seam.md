# Mac-mini S1 transfer 2346: directed seam tariff and recursive four-/five-far caps

Actual source [mac-mini June20 S1](https://github.com/eliottcassidy2000/math/commit/35e4af272935ac26bd60c014a1b2799eb02539a6), [THM-546](https://github.com/eliottcassidy2000/math/blob/35e4af272935ac26bd60c014a1b2799eb02539a6/01-canon/theorems/THM-546-lrc-far-element-decorrelation-bound.md), with the prior [two-far](https://github.com/eliottcassidy2000/each-problem/commit/e52c2fc8e4037bf9550a240cf8fea8b9e90b7fee) and [three-far](https://github.com/eliottcassidy2000/each-problem/commit/bceb271a37e83c8d56fc2b363f633e284d6f561d) proofs. The source's Fourier/BV bound is valid, but the ungapped all-wide claim requires more than the Fourier estimate. The exact signed tariff gives a direct recursive certificate.

## 1. One-far clockwise seam tariff

At a core point let the active singleton missed label be s∈{1,...,6}, and let the state be inactive if the missing set has any other size. Write R for the number of connected maximal active stretches, ignoring intervening label switches; let the consecutive active-label switches be s→t. Denote by V the total number of arcs of individual active labels, so V=R+number of switches. For an actual anchored core the first and last states are inactive.

Let G(y)=∫_0^y(1_[0,1/7)(z)−1/7) dz, extended periodically. It is a nonnegative tent of range 6/49. The active label primitive is G_s(y)=G(y−s/7); additive constants of the primitive cancel in the telescoped endpoint sum. Then the upper and lower normalized seam tariffs are
J+ = 6R+Σ_{switches s→t} ((s−t) mod7),
J− = 6R+Σ_{switches s→t} ((t−s) mod7)
where residues lie in {1,...,6}. Indeed the ingress and egress contribute 0 and 6 to the upper sum, vice versa to the lower. At an internal switch max_y 49(G_s−G_t)=(s−t) mod7 and the negative minimum gives the other directed distance, by checking the seven linearity endpoints. Thus J++J−=12R+7·#switches. For the one-far deviation Δ_u from the plateau, −J−/(49u)≤Δ_u≤J+/(49u). In particular |Δ_u|≤6V/(49u), sharper than the source κV/(π²u) with κ≈1.857. The constant 6/49 is sharp for a single arbitrary active arc (choose endpoint phases at valley and peak), not asserted sharp over physically realizable core families.

At a simple wall (exactly one core speed changes color), a switch between two singleton inner misses must be s→s−1: the only new occupied label is j+1 and only lost label j from the runner's j→j+1 transition. Therefore a simple switch costs one unit above and six below. Multiple simultaneous walls require the actual directed distance. Exact census on **all 16,384 subsets containing 0 of {0,...,14}**: 145,822 singleton label switches, 73,495 simple and 72,327 multiple; the upper tariff strictly improves 6V on 14,415 cores, lower on 11,649. Every closed form agrees with the ordinary seven-point seam calculation.

## 2. A general r-far compiler

For primitive E of k distinct nonnegative offsets including 0, let precisely r offsets exceed 14; the other offsets form B. For a core atom with t missing inner colors and individual far hits I_i, cover requires at least t hits if t≤r, and is impossible for t>r. Put q=lcm(1,...,r), f=q/r (integer), W_t=q/t for 1≤t≤min(r,6), W_t=0 otherwise. Pointwise
F ≤ 1[t=0]+ (1/q) W_t Σ_{i=1..r} I_i.
The uniform marginal center is L_t/7 with L_0=7, L_t=r for 1≤t≤r, 0 otherwise. No joint independence is assumed. This upper bound is applied only for r≤6.

For target N/Q and actual core wall denominator d=7lcm(B positive), n_t exact integer depth masses, let G=7dN−Q(L dot n). The analytic upper signed seam tariff J from the W-weighted primitives gives error ≤J/(49qu) per unmarked far clock. If G>0, allocate one r-th of the gap G/(7dQ) to each clock. The strict cutoff is
C_r=floor(J d Q/(7 f G))+1.
For u∈[15,C_r−1] calculate E_u as the signed centered primitive sum (scaled by 7d), contribution E_u/(7d q u). A failing full configuration must contain at least one clock satisfying Q E_u≥f uG. Promote one such marked clock to the core, recompute G with r−1, and deduplicate the promoted core (including all far offsets already added). If any G≤0, this compiler alone is no certificate for that branch. At r=1 use the exact one-far plateau, tariff and cutoff, and directly integrate the finite full residual sets with gcd=1, never imposing gcd 1 on the intermediate cores. Equality is retained in every flag.

Proof follows from the pointwise upper estimate and per-clock share; if all clocks lie strictly within their allowed share, the cover is strictly below N/Q. Promotion preserves the full configuration and reduces the number of unbounded clocks. If all promoted gaps are positive and final residuals strictly safe, the proof is global for the specified initial branch, even at arbitrary correlations. This is the precise scope of an iterated peel, rather than an assumption that all wide bases are conformal dilates.

## 3. Completed certificates for new branches

Use the archived caps k=8..12: 2243/5880,1979/4004,55/91,66/91,6/7. **Every primitive set at k=10,11,12 with exactly four far offsets, and every primitive k=12 set with exactly five far offsets, has p0 strictly below its corresponding cap at all heights.** Combined with the previous transfers, the cap is now proved with at most four far offsets for k10,11,12, at most five for k12, and at most three for all k8..12. No unrestricted LRC14 claim.

|initial k,r|remaining r|cores|min G|max cutoff|marginal tests|ordered flags|unique promoted|
|---|---:|---:|---:|---:|---:|---:|---:|
|10,4|4|2002|86126040|480|518367|10929|10929|
||3|10929|16499|317|1003657|3297|2640|
||2|2640|43603|150|120197|63|31|
||1|31|916923|53|678|—|676 full residuals|
|11,4|4|3003|224252028|232|327178|3029|3029|
||3|3029|27111|144|200683|484|310|
||2|310|217175|80|12929|0|0|
|12,4|4|3432|23027004|185|259303|1170|1170|
||3|1170|8512|107|63411|30|22|
||2|22|22218|57|700|0|0|
|12,5|5|3003|14546532|336|496491|6538|6538|
||4|6538|1876|295|654797|2837|1921|
||3|1921|4060|143|128366|93|52|
||2|52|31192|72|2065|0|0|

Every reported core gap positive. Only k10,r4 has a final residual: 676 full rows, of which 612 primitive, no violations or ties. Largest residual p0 is 12114/26460=673/1470 on {0,2,3,6,9,12,15,18,21,27}, independently directly integrated. This is a residual maximum, not asserted global r4 maximum. At k11,r5 the initial positive-gap scan yields 69,799 marks, maximum cutoff1874, 2,067,596 marginal tests; its second-stage computation was stopped before completion, so no k11 five-far theorem is claimed.

## 4. Exact first obstruction of this marginal-only proof

For every bounded core with k8 or9,r4 the initial gap is nonpositive (364 and 1001 cores); for k10,11,12 none fail. For r5 k8,9,10 every initial core fails (91,364,1001), k11,12 none. For r6 all cores at each k fail strictly except k12, where all 2002 tie the cap. This obstruction is to the majorant center, not a counterexample to p0 cap. It identifies the need for an overlap/contact correction rather than larger single-clock cutoffs. The r4 failure/positive counts and min G at k10..12 were independently checked; the other baseline results were computed in the primary exact scan.

## Reproducible controls

The exact algorithm and signed run census below were executed in stages. The first proof uses only the completed branches. To reproduce an initial level and then resume manually, call phase for decreasing r with bank equal to the prior result's next; the function reports failures of a promoted gap instead of suppressing them. All numeric mesh reads are integral with division guards, and BigInt is used for cutoff arithmetic and large products. Independent analytical audit checked the general compiler and seam formula.

```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));


function tbl(W){const a=new Int16Array(128*128*7),b=new Int16Array(a.length);
for(let R=0;R<128;R++)for(let S=0;S<128;S++)for(let j=0;j<7;j++){
 const k=(R*128+S)*7+j,hr=R>>j&1,hs=S>>j&1,tr=pc(R),ts=pc(S);
 a[k]=W[tr]*(pc(R&((1<<j)-1))-j*hr)-W[ts]*(pc(S&((1<<j)-1))-j*hs);
 b[k]=W[tr]*(7*hr-tr)-W[ts]*(7*hs-ts);
}return [a,b]}
function phase(k,r,initial,bank){
 const q=[0,1,2,6,12,60][r],f=q/r,W=Array.from({length:7},(_,t)=>t>0&&t<=r?q/t:0),
 L=Array.from({length:7},(_,t)=>t===0?7:t<=r?r:0),Jtab=jtable(W),[aa,bb]=tbl(W),[N,Q]=targets[k-8];
 const next=[],bad=[],seen=new Set(),row={k,r,cores:0,minG:null,maxCut:0,tests:0,flags:0,unique:0,last:0,bad:0};
 if(initial){bank=[];for(let mask=0;mask<2**14;mask++){if(pc(mask)+1+r!==k)continue;let B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);bank.push(B)}}
 for(const B of bank){
  let d,x,R;if(initial){d=D;x=xx;R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z})}else{[d,x]=wall(B);R=masks(B,d,x)}
  row.cores++;
  assert(Number.isSafeInteger(d)&&Number.isSafeInteger(dot(L,hist(R,x))));
  const G=7n*BigInt(d)*BigInt(N)-BigInt(Q)*BigInt(dot(L,hist(R,x)));
  if(row.minG===null||G<BigInt(row.minG))row.minG=G.toString();
  if(G<=0n){row.bad++;bad.push({B,G:G.toString()});continue}
  const J=seam(R,Jtab),cut=Number(BigInt(J)*BigInt(d)*BigInt(Q)/(7n*BigInt(f)*G))+1;
  row.maxCut=Math.max(row.maxCut,cut);
  if(r===1){
   for(let u=15;u<cut;u++){if(B.includes(u))continue;row.tests++;let F=[...B,u].sort((a,b)=>a-b),key=F.join(",");if(seen.has(key))continue;seen.add(key);next.push(F);row.unique++;}
   continue;
  }
  const edgeX=[],edgeI=[];
  for(let i=1;i<R.length;i++){if(R[i-1]===R[i])continue;const idx=(R[i-1]*128+R[i])*7;if(W[pc(R[i-1])]===0&&W[pc(R[i])]===0)continue;edgeX.push(x[i]);edgeI.push(idx)}
  const Gn=Number(G);
  for(let u=15;u<cut;u++){if(B.includes(u))continue;row.tests++;
   let E=0;
   for(let i=0;i<edgeX.length;i++){let m=u*edgeX[i];m=Number.isSafeInteger(m)?m%d:Number(BigInt(u)*BigInt(edgeX[i])%BigInt(d));let j=Math.floor(7*m/d),idx=edgeI[i]+j;E+=aa[idx]*d+bb[idx]*m}
   assert(Number.isSafeInteger(E));
   const lhs=f*u*Gn,rhs=Q*E;
   if(Number.isSafeInteger(lhs)&&Number.isSafeInteger(rhs)?lhs>rhs:BigInt(f)*BigInt(u)*G>BigInt(Q)*BigInt(E))continue;
   row.flags++;row.last=Math.max(row.last,u);const F=[...B,u].sort((a,b)=>a-b),key=F.join(",");if(seen.has(key))continue;seen.add(key);next.push(F);row.unique++;
  }
 }
 return {row,next,bad};
}

const results=[];
for(const [k,r0] of [[10,4],[11,4],[12,4],[12,5]]){
 let bank=[],rows=[],r=r0;
 for(;r>=1;r--){const a=phase(k,r,r===r0,bank);rows.push(a.row);if(a.bad.length)throw Error('nonpositive gap');bank=a.next;if(!bank.length)break;}
 let n=0,viol=0;const [N,Q]=targets[k-8];
 for(const E of bank){if(E.reduce(gcd)!==1)continue;n++;const [d,x]=wall(E);const p=dot(C,hist(masks(E,d,x),x));if(BigInt(Q)*BigInt(p)>=BigInt(N)*BigInt(d))viol++;}
 if(viol)throw Error('residual');
 results.push({k,r0,rows,primitive:n,viol});
}
return results;
})());
```
```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[2243,5880],[2447,5880],[8899,17640],[3419,5880],[11381,17640]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));


const JP=jtable(V), JM=JP.map((r,i)=>r.map((v,j)=>JP[j][i]));let cores=0,switches=0,simple=0,simul=0,strictP=0,strictM=0;
for(let mask=0;mask<2**14;mask++){
 const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z});
 let A=R.map(r=>pc(r)===1?r:0),runs=0,changes=0,plus=0,minus=0;
 assert(A[0]===0&&A[A.length-1]===0);
 for(let i=1;i<A.length;i++){
  const a=A[i-1],b=A[i];if(!a&&b)runs++;
  if(a&&b&&a!==b){switches++;changes++;let s=Math.log2(a),t=Math.log2(b);
   plus+=(s-t+7)%7;minus+=(t-s+7)%7;
   let w=B.filter(v=>v>0&&7*v*xx[i]%D===0).length;if(w===1){simple++;assert(t===s-1,'simple switch direction')}else simul++;
  }
 }
 const jp=seam(A,JP),jm=seam(A,JM);assert(jp===6*runs+plus&&jm===6*runs+minus,'tariff');assert(jp<=6*(runs+changes)&&jm<=6*(runs+changes),'BV comparison');if(jp<6*(runs+changes))strictP++;if(jm<6*(runs+changes))strictM++;
 cores++;
}
return {cores,switches,simple,simul,strictP,strictM};
})());
```
```js
console.log((()=>{
const assert=(x,m)=>{if(!x)throw Error(m??"certificate failed")};
const C=[1,0,0,0,0,0,0], W=[0,6,3,2,0,0,0], L=[7,3,3,3,0,0,0], W2=[0,2,1,0,0,0,0], L2=[7,2,2,0,0,0,0], K=[7,1,0,0,0,0,0], V=[0,1,0,0,0,0,0];
const targets=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]];
const pc=n=>{let k=0;while(n){n&=n-1;k++}return k};
const gcd=(a,b)=>{while(b)[a,b]=[b,a%b];return a};
const lcm=(a,b)=>a/gcd(a,b)*b;
const div=(a,b)=>{assert(Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&b>0);
 const q=Math.floor(a/b);assert(q*b<=a && a<(q+1)*b);return q};
const cut=(a,b)=>Number(BigInt(a)/BigInt(b))+1;
function wall(B){
 const d=7*B.filter(Boolean).reduce(lcm,1);
 const x=[...new Set([0,d,...B.filter(Boolean).flatMap(b=>Array.from({length:7*b+1},(_,j)=>d/(7*b)*j))])].sort((a,b)=>a-b);
 return [d,x];
}
function masks(B,d,x){
 return x.slice(1).map((b,i)=>{let z=1;for(let s of B)z|=1<<(div(7*s*(x[i]+b),2*d)%7);return 126&~z});
}
const P=(w,R,j)=>w[pc(R)]*(7*pc(R&((1<<j)-1))-j*pc(R));
function jtable(w){return Array.from({length:128},(_,R)=>Array.from({length:128},(_,S)=>
 Math.max(...Array.from({length:8},(_,j)=>P(w,R,j)-P(w,S,j)))));
}
const J3=jtable(W),J2=jtable(W2),J1=jtable(V);
function hist(R,x){let p=Array(7).fill(0);for(let i=0;i<R.length;i++)p[pc(R[i])]+=x[i+1]-x[i];return p}
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
function seam(R,J){let s=0;for(let i=1;i<R.length;i++)s+=J[R[i-1]][R[i]];return s}
const [D,xx]=wall(Array.from({length:15},(_,i)=>i));
assert(D===2522520&&xx.length===449);
const labels=xx.slice(1).map((b,i)=>Array.from({length:15},(_,s)=>1<<(div(7*s*(xx[i]+b),2*D)%7)));


const rows={};
for(let r=4;r<=6;r++)for(let mask=0;mask<2**14;mask++){
 const k=pc(mask)+1+r;if(k<8||k>12)continue;
 const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z});
 const p=hist(R,xx),[N,Q]=targets[k-8],a=rows[r+":"+k]??={n:0,bad:0,eq:0,maxBase:0,wit:null},num=7*p[0]+r*p.slice(1,r+1).reduce((a,b)=>a+b,0);
 a.n++;if(num*Q>=N*7*D){a.bad++;if(num*Q===N*7*D)a.eq++}if(num>a.maxBase){a.maxBase=num;a.wit=B}
}
return rows;
})());
```
