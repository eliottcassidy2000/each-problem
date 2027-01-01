# S23 transfer 2345: exact all-height three-far cover gate and two new monotonicity counterexamples

Sources read: [KPS S23](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1186-from-kind-pasteur-2026-06-20-kps-s23-lrc14-single-far-b.md), [single-far closure](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_singlefar_closed_kps.md), [binding localization](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/lrc_q108_binding_localization_kps.md). The proposed single-far domination at every number of wide offsets was verified only on a finite sample, not proved. This theorem closes the full three-far branch directly and finds two new counterexamples to that proposed domination.

Let E be primitive, k=|E| in 8,...,12, 0 in E. Exactly three offsets exceed 14; every other offset belongs to a bounded core B⊆{0,...,14}. As usual p0(E) is the measure of x∈[0,1) where floor(7ex) mod7 over E hits all six inner sectors.

**Theorem.** At all heights, the strict upper bounds for the exactly-three-far branch are
|k|p0(E)<|
|---|---:|
|8|2243/5880 (sector cap)|
|9|2447/5880 (bounded-core optimum)|
|10|8899/17640 (bounded-core optimum)|
|11|3419/5880 (bounded-core optimum)|
|12|11381/17640 (bounded-core optimum)|

Together with [S19](https://github.com/eliottcassidy2000/each-problem/commit/f30e6cf413b7ea1c7380ebd6461cce27880d936e) and [S21](https://github.com/eliottcassidy2000/each-problem/commit/e52c2fc8e4037bf9550a240cf8fea8b9e90b7fee), this closes the direct sector cap for all primitive sets with at most three wide offsets. For k=9..12 the known unique bounded champions still win globally on that restricted branch. At k=8 we claim a cap bound, not the bounded champion's dominance.

The source's proposed single-far dominance fails in two new orders, even with exactly three far offsets:
- k=9, E={0,2,3,6,9,12,15,18,21}, p0=157/420, exceeding the sharp one-far 1331/3570 by 1/1020.
- k=12, E={0,2,4,6,8,10,11,12,14,16,18,20}, p0=4973/7920, exceeding the sharp one-far 4167/6664 by 17179/6597360.

These are actual exact arithmetic configurations, not decorrelated quotient values. They do not assert the exact global three-far maxima. The k=11 two-far overshoot in S21 remains separate. The finite bound premise of the source is not an all-wide proof.

## 1. A correlation-independent three-marginal majorant

On an open core atom let R be the set of missed colors, t=|R|, and I_i indicate whether the i-th far color belongs to R. A successful cover requires at least t hits (and they must hit distinct missing colors). Thus pointwise, regardless of correlation,
F <= 1[t=0]+W_t/6·(I_u+I_v+I_w),
W=(0,6,3,2,0,0,0), since for t=1,2,3 one has W_t/6=1/t; for t≥4 success is impossible. Uniform one-color marginal substitution produces L_t/7 with L=(7,3,3,3,0,0,0). This is only a marginal upper majorant; we never posit independent carriers.

For a generic weight W, define the periodic primitive H_R(y)=W_t integral_0^y(1[floor(7s)∈R]−t/7) ds. At j/7 its value multiplied by 49 is P_W(R,j)=W_t(7|R∩{0,...,j−1}|−jt). The upper signed seam tariff from R to S is max_j(P_W(R,j)−P_W(S,j)); the sum J over core walls satisfies the upper deviation bound J/(49u) for a single W-weighted hit. The 1/6 factor of the three-far majorant gives J/(294u) per far.

All bounded core walls lie on D=7 lcm(1,...,14)=2522520 with 448 atoms. Write n_t for their exact depth lengths in integer mesh units. For target N/Q, baseline slack is G/(7DQ), G=7DN−Q(L dot n). The 12,441 cores all have G>0. Allocate one third of this slack to each far clock. A sufficient high cutoff is C3=floor(J D Q/(14G))+1.

For u=15,...,C3−1 evaluate its actual signed seam integer E_u. At wall x/D put m=ux mod D, j=floor(7m/D), rem=m−jD/7,
A_W(R,m)=W_t[D|R∩{0,...,j−1}|+7 rem·1[j∈R]−tm].
Sum E_u over internal walls A_W(R,m)−A_W(S,m); contribution E_u/(42Du). Retain precisely the u with 2uG<=QE_u. If no clock is retained, the pointwise bound is strictly below target. Otherwise any potential counterexample contains a member of this finite bank.

## 2. Recursive promotion, not a joint decorrelation assumption

Promote that member u to the core. The remaining two far clocks satisfy the proven S21 majorant with weights W2=(0,2,1,0,0,0,0), center L2=(7,2,2,0,0,0,0)/7. Use the enlarged core mesh d, gap G1=7dN−Q(L2 dot n'), seam J2. Every one of the 18,895 promoted core gaps is positive. The two-far cutoff is C2=floor(J2 dQ/(7G1))+1, and an exact half-fail condition is vG1<=QE_v. Only these v need be retained, excluding v=u.

Promote v as well, keeping distinct unordered promoted sets. This time the single far hit updates the score exactly with weight V=(0,1,0,0,0,0,0) and center K=(7,1,0,0,0,0,0)/7. All 723 unique cores have gap G2=7d'N−Q(K dot n'')>0. Consequently the last clock w≥C1=floor(J1 7d'Q/(49G2))+1 is strictly safe. Scan only 15<=w<C1, distinct from the other two far offsets, deduplicate each full E and apply gcd=1 ONLY now. Lower w and v are allowed; neither promoted clock is assumed to be the largest. All equality cases at every seam are included in the residual bank.

## 3. Census, proof completion
|k|bounded cores|min G|max C3|first tests|first flags|last first flagged u|max C2|second tests|ordered second flags|unique promoted pairs|max C1|distinct residual triples|primitive residuals|
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|8|1001|4189905720|239|96456|946|52|81|26238|9|6|38|75|48|
|9|2002|2706663960|511|429517|7822|114|213|411713|258|206|63|4179|3914|
|10|3003|21206825640|265|377176|4326|90|185|233039|308|214|78|5871|5723|
|11|3432|3241438200|566|369770|3158|136|366|191214|237|169|169|6359|5607|
|12|3003|8896928040|606|335793|2643|136|379|184085|168|128|101|5535|5535|

There are 12,441 cores, 1,608,712 first marginal tests, 18,895 first flags, 1,046,289 second tests, 980 ordered second flags (723 unique promoted pairs), 22,019 distinct residual triples (20,827 primitive). Every promoted gap was positive, every primitive residual strictly below target, no ties. Maximum p0 INSIDE these residual banks respectively: 1807/8820,157/420,137/315,1909/3528,4973/7920. All lie below the prescribed targets; the all-height conclusion follows because outside the enumerated bank the successive seam inequalities are strict. This is not a height extrapolation.

Analytical proof and scaling independently audited. Primary exact finite replay executed stepwise. The optimized second-stage seam formula uses A_R−A_S=d·alpha_j+m·beta_j, with alpha_j=W_R(prefix_R−j·hit_R)−W_S(prefix_S−j·hit_S) and beta_j=W_R(7hit_R−t_R)−W_S(7hit_S−t_S). Its integer arithmetic is identical to direct evaluation and avoids repeating mask populations. The following self-contained replay packages the three executed stages, including all first/second cuts and final census checks.

```js
const first=(()=>{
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


const H=Array.from({length:607},(_,u)=>{
 if(u<15)return null;const h=new Int32Array(xx.length*64);
 for(let i=0;i<xx.length;i++){const n=u*xx[i]%D,j=div(7*n,D),rem=n-j*(D/7);
  for(let r=0;r<64;r++){const R=r<<1,t=pc(R);h[64*i+r]=W[t]*(D*pc(R&((1<<j)-1))+((R>>j)&1)*7*rem-t*n)}}
 return h;
});
const rows={}, flags=[],bad=[];
for(let mask=0;mask<2**14;mask++){
 const k=pc(mask)+4;if(k<8||k>12)continue;
 const B=[0];for(let s=1;s<=14;s++)if(mask>>(s-1)&1)B.push(s);
 const R=labels.map(col=>{let z=1;for(let s of B)z|=col[s];return 126&~z});
 const [N,Q]=targets[k-8],p=hist(R,xx),G=7*D*N-Q*dot(L,p),J=seam(R,J3);assert(G>0);
 const c3=Number(BigInt(J*D)*BigInt(Q)/(14n*BigInt(G)))+1;assert(c3<=606);
 const a=rows[k]??={cores:0,halfTests:0,flags:0,last:0,maxCut2:0,bad1:0,minG1:Infinity};
 a.cores++;
 const edges=[];for(let i=1;i<R.length;i++)if(R[i-1]!==R[i])edges.push([64*i+(R[i-1]>>1),64*i+(R[i]>>1)]);
 for(let u=15;u<c3;u++){
  const h=H[u];let E=0;for(let [i,j] of edges)E+=h[i]-h[j];a.halfTests++;
  if(2*u*G>Q*E)continue;
  a.flags++;a.last=Math.max(a.last,u);
  const B1=[...B,u],[d,x]=wall(B1),RR=masks(B1,d,x);
  const G1=7*d*N-Q*dot(L2,hist(RR,x)),j1=seam(RR,J2);a.minG1=Math.min(a.minG1,G1);
  if(G1<=0){a.bad1++;bad.push({k,B,u,d,G1});continue}
  const c2=Number(BigInt(j1*d)*BigInt(Q)/(7n*BigInt(G1)))+1;
  a.maxCut2=Math.max(a.maxCut2,c2);flags.push({k,B,u,c2});
 }
}
return {rows,flags,bad};
})();
const second=((arg)=>{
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


const data=arg;
function tbl(W){const a=new Int8Array(128*128*7),b=new Int8Array(a.length);
for(let R=0;R<128;R++)for(let S=0;S<128;S++)for(let j=0;j<7;j++){
 const k=(R*128+S)*7+j,hr=R>>j&1,hs=S>>j&1,tr=pc(R),ts=pc(S);
 a[k]=W[tr]*(pc(R&((1<<j)-1))-j*hr)-W[ts]*(pc(S&((1<<j)-1))-j*hs);
 b[k]=W[tr]*(7*hr-tr)-W[ts]*(7*hs-ts);
}return [a,b]}
const [aa,bb]=tbl(W2),seen=new Set(),flags2=[],bad=[];
for(const {k,B,u,c2} of data.flags){
 const row=data.rows[k], [N,Q]=targets[k-8],B1=[...B,u],[d,x]=wall(B1),R=masks(B1,d,x),G1=7*d*N-Q*dot(L2,hist(R,x));assert(G1>0&&Number.isSafeInteger(G1));
 row.tests2??=0;row.flags2??=0;row.distinct2??=0;row.last2??=0;row.maxCut1??=0;row.bad2??=0;
 const edgeX=[],edgeI=[];
 for(let i=1;i<R.length;i++){if(R[i-1]===R[i])continue; const idx=(R[i-1]*128+R[i])*7;if(W2[pc(R[i-1])]===0&&W2[pc(R[i])]===0)continue;edgeX.push(x[i]);edgeI.push(idx)}
 for(let v=15;v<c2;v++){
  if(v===u)continue;row.tests2++;
  let E=0;
  for(let i=0;i<edgeX.length;i++){const m=v*edgeX[i]%d,j=Math.floor(7*m/d),idx=edgeI[i]+j;E+=aa[idx]*d+bb[idx]*m}
  const lhs=v*G1,rhs=Q*E;
  if(Number.isSafeInteger(lhs)&&Number.isSafeInteger(rhs)?lhs>rhs:BigInt(v)*BigInt(G1)>BigInt(Q)*BigInt(E))continue;
  row.flags2++;row.last2=Math.max(row.last2,v);
  const F=[...B,Math.min(u,v),Math.max(u,v)],key=F.join(",");
  if(seen.has(key))continue;seen.add(key);row.distinct2++;
  const [dd,y]=wall(F),RR=masks(F,dd,y),G2=7n*BigInt(dd)*BigInt(N)-BigInt(Q)*BigInt(dot(K,hist(RR,y))),j1=seam(RR,J1);
  if(G2<=0n){row.bad2++;bad.push({k,F,G2:G2.toString(),dd});continue}
  const c1=Number(BigInt(j1)*7n*BigInt(dd)*BigInt(Q)/(49n*G2))+1;
  row.maxCut1=Math.max(row.maxCut1,c1);
  flags2.push({k,F,c1});
 }
}
return {rows:data.rows,flags2,bad};
})(first);
const third=((arg)=>{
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


const data=arg,seen=new Set();
for(const {k,F,c1} of data.flags2){
 const a=data.rows[k],[N,Q]=targets[k-8];a.pairs??=0;a.primitive??=0;a.failures??=[];a.ties??=0;a.max??=null;
 for(let w=15;w<c1;w++){
  if(F.includes(w))continue;
  const E=[...F,w].sort((a,b)=>a-b),key=E.join(",");
  if(seen.has(key))continue;seen.add(key);a.pairs++;
  if(E.reduce(gcd)!==1)continue;a.primitive++;
  const [dd,y]=wall(E),num=dot(C,hist(masks(E,dd,y),y)),g=BigInt(N)*BigInt(dd)-BigInt(Q)*BigInt(num);
  if(a.max===null||BigInt(num)*BigInt(a.max[1])>BigInt(a.max[0])*BigInt(dd))a.max=[num,dd,E];
  if(g<0n)a.failures.push({E,num,den:dd});if(g===0n)a.ties++;
 }
}
return data.rows;
})(second);
const want=[[1001,96456,946,52,81,26238,9,6,38,75,48],[2002,429517,7822,114,213,411713,258,206,63,4179,3914],[3003,377176,4326,90,185,233039,308,214,78,5871,5723],[3432,369770,3158,136,366,191214,237,169,169,6359,5607],[3003,335793,2643,136,379,184085,168,128,101,5535,5535]];
for(let k=8;k<=12;k++){const r=third[k],z=[r.cores,r.halfTests,r.flags,r.last,r.maxCut2,r.tests2,r.flags2,r.distinct2,r.maxCut1,r.pairs,r.primitive];if(z.join()!=want[k-8].join()||r.bad1||r.bad2||r.ties||r.failures.length)throw Error('census '+k)}
console.log(third);
```

Scope: this closes the bounded-core at-most-three-far cap branch, not the ≥4-far banks or unrestricted LRC14. It provides a recursively certified path requiring no joint equidistribution error estimate on these three clocks.
