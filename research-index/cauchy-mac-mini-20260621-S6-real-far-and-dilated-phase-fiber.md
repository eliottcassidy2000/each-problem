# Mac-mini S6: exact real far maxima and the missing dilation phase fiber

Read the [actual source log](https://github.com/eliottcassidy2000/math/commit/5aeddd40c65e2dff60746b2296ded86c558ab9df) and [THM-563](https://github.com/eliottcassidy2000/math/blob/2c26f3f557d7c87ad255a7b51a2fc8ed0537a4ba/01-canon/theorems/THM-563-signed-deltaw-periodicity-bound.md). The continuous sawtooth observation is correct for a real far speed measured on one unit interval, but the asserted dilation equality to that one interval drops a finite phase orbit. We repair it and strengthen the scoped sector cap.

As usual, P(E) is the mass in t in [0,1) where floor(7{et}) covers all seven sectors. Let B subset {0,...,14} contain 0, k=|B|+1=8,...,12. Let h0,h1,C be the zero-deficit mass, singleton-deficit mass and number of constant singleton runs from [S25](https://github.com/eliottcassidy2000/each-problem/commit/53ef27de1d4434bd6f7cb282d2218cbdfcaa4b36).

## 1. Real unshifted one-interval exact maxima

For all real s>=14, the exact maxima of P(B union {s}), measured over the one unit interval, are:

|k|maximum|B|s|
|---:|---:|---|---:|
|8|481/1470|0,2,4,6,8,10,12|14|
|9|207/490|0,2,4,6,8,10,12,14|1260/79|
|10|403/840|0,2,4,5,6,7,8,10,12|14|
|11|111/196|0,2,3,4,5,6,7,8,10,12|14|
|12|2263/3528|0,2,3,4,5,6,7,8,9,10,12|14|

At s=14 these are also limiting values for s>14. Each is below the corresponding archive cap. The k=9 maximum is genuinely nonintegral. This is not the original dilated integer family.

**Proof.** The continuous bound P<=Phi+6C/(49s), Phi=h0+h1/7, follows by the same centered primitive as the integer proof. Use the attained integer fixtures from S25 as lower thresholds L. For each base, Phi<L, so any s>=14 that ties or beats L has s<=T=6C/[49(L-Phi)]. Discard T<14, set F=ceil(T) otherwise. On the base's grid D=2522520, R=D/7, use the sector prefix P_j(x)=R floor(x/D)+clamp(x mod D-jR,0,R), now extended continuously to real x>=0. With lengths h0 in integer grid units, the exact numerator N(s)=s h0+sum_{[l,r],j}(P_j(sr)-P_j(sl)) and probability N(s)/(Ds).

N(s)=a s+b on each interval between boundary speeds s=(mD+jR)/x or (mD+(j+1)R)/x for a run endpoint x. The two coefficients a,b are integers. At an event numerator u=mD+jR (or next boundary), denominator x, the slope change is ±x and intercept change is ∓u, from continuity. Thus evaluate N(s)/(Ds) at the endpoints only: it is monotone between them. All comparisons exact, no enumeration of arbitrary rational denominators and no huge period.

The replay below examined 11980 eligible bases, 21856735 endpoint events and 16916399 distinct-time evaluations plus interval ends. Across each k the eligible counts are 2590,3384,3003,2002,1001. Independent direct BigInt breakpoints on the five maximizing one-interval fixtures gave 1924/5880,7452/17640,2821/5880,3330/5880,11315/17640 respectively. The rational fixture uses direct fractions on [0,1], *not* scaling it to a longer period.

## 2. Actual integer dilation: exact orbit average

For positive integer d and integer w, set q=d/gcd(d,w), p=w/gcd(d,w). If q>=2, changing variables x=dt gives x in [0,d], not merely [0,1]. Writing x=m+y with 0<=y<1, base phases are those of B at y, and outsider phase is {p*y/q+p*m/q}. Therefore exactly
```
P(dB union {w}) = h0 + integral over singleton runs J of
    (1/q) sum_{r=0}^{q-1} 1_{sector_j}({p*y/q+r/q}) dy .
```
The sum runs through the whole phase orbit because gcd(p,q)=1; h0 is the original probability (not grid units). Each half-open sector contains either floor(q/7) or ceil(q/7) of the q equispaced points, including all possible endpoint conventions in the half-open model. Consequently
```
P(dB union {w}) <= h0 + ceil(q/7)/q * h1.
```
For q divisible by 7 there is exact equality P=Phi. For every q>=2, ceil(q/7)/q<=1/2 (q=2 achieves it; for q>=3 check 3..7 directly and use ceil(q/7)<q/7+1 <=q/2 once q>=3). Thus the following **uniform all-height upper bounds** apply to any d,w with w not divisible by d, not just far outsiders.

|k|max_B(h0+h1/2)|cap|
|---:|---:|---:|
|8|67/210|2243/5880|
|9|1321/2940|1979/4004|
|10|467/882|55/91|
|11|127/210|66/91|
|12|7829/11760|6/7|

All are strictly less than the cap; attained envelope values are determined by the 12441 exact base screens. These are upper bounds, not claims of attained physical maxima. If q=1, scale to the actual integer w/d over [0,1], and for w/d>=15 S25 gives the exact bound. This genuinely closes the anchored dilated one-outsider subfamily with a nonmultiple outsider at every height. It does not cover a shifted base c+dB whose remaining base does not contain the anchor, or arbitrary multiple-perturbation boards. The previous genuine-wide reduction has already been [refuted](https://github.com/eliottcassidy2000/each-problem/commit/1031c7a95d95aa6242d2eedd2daf224ce98325ec).

A literal counterexample to the asserted continuous reduction: B=(0,1,2,3,4,5,6), d=2,w=29. Direct rational grids give P(B union {29/2})=269/1218, but P(2B union {29})=4841/24360. Both below the cap; their difference is not an LRC counterexample. The real interval is missing the second starting phase.

## Replay (exact event sweep and orbit envelope)

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),S=1<<14,R=D/7;
const L=[[1609,5880],[2447,5880],[233,490],[6439,11760],[4167,6664]],pop=new Uint8Array(S),U=new Uint8Array(S),J=Array.from({length:S},()=>[]),h0=new Float64Array(S),h1=new Float64Array(S),cuts=new Set([0,D]);
for(let a=1;a<S;a++)pop[a]=pop[a>>1]+(a&1);
for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));
let X=[...cuts].sort((a,b)=>a-b);
for(let i=0;i+1<X.length;i++){
 let m=X[i]+X[i+1],mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R))),w=X[i+1]-X[i];U[0]=1;
 for(let a=1;a<S;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}
 for(let a=0;a<S;a++){
  let k=pop[a]+2;if(k<8||k>12)continue;let miss=127^U[a];
  if(!miss){h0[a]+=w;continue}if(miss&(miss-1))continue;
  h1[a]+=w;let j=31-Math.clz32(miss),ar=J[a],last=ar[ar.length-1];
  if(last&&last[1]===X[i]&&last[2]===j)last[1]=X[i+1];else ar.push([X[i],X[i+1],j]);
 }
}
let stats={},events=0,steps=0,nb=0,env={};
const P=(x,j)=>Math.floor(x/D)*R+Math.max(0,Math.min(R,x%D-j*R)),BG=(a,b)=>b?BG(b,a%b):a;
for(let a=0;a<S;a++){
 let k=pop[a]+2;if(k<8||k>12)continue;
 env[k]=Math.max(env[k]||0,2*h0[a]+h1[a]);
 let [p,q]=L[k-8],num=BigInt(p)*BigInt(7*D)-BigInt(q)*BigInt(7*h0[a]+h1[a]),den=BigInt(q)*BigInt(7*D);
 if(num<=0n)throw Error("plateau");
 let Tnum=6n*BigInt(J[a].length)*den,Tden=49n*num;if(Tnum<14n*Tden)continue;
 let F=Number((Tnum+Tden-1n)/Tden);nb++;
 let s=stats[k]??={p:0n,q:1n,boards:[],count:0,events:0};s.count++;
 let N=14*h0[a],slope=h0[a],es=[];
 for(let [l,r,j] of J[a]){
  N+=P(14*r,j)-P(14*l,j);
  for(let [x,sign] of [[l,-1],[r,1]])if(x){
    if(Math.floor(((14*x)%D)/R)===j)slope+=sign*x;
    for(let [b,sgn] of [[j*R,sign],[(j+1)*R,-sign]]){
      let i=Math.floor((14*x-b)/D)+1;
      for(let num=i*D+b;num<=F*x;num+=D)es.push([num,x,sgn]);
    }
  }
 }
 let intercept=N-14*slope;
 const test=(num,den)=>{
  let p=BigInt(slope)*BigInt(num)+BigInt(intercept)*BigInt(den),q=BigInt(D)*BigInt(num),d=p*s.q-s.p*q;
  if(d>0n){let g=BG(p,q);s.p=p/g;s.q=q/g;s.boards=[[a,num/gcd(num,den),den/gcd(num,den)]]}
  else if(d===0n){let g=gcd(num,den);s.boards.push([a,num/g,den/g])}steps++;
 };
 test(14,1);es.sort((x,y)=>x[0]*y[1]-y[0]*x[1]);
 for(let i=0;i<es.length;){
  let [num,den]=es[i];test(num,den);let j=i;
  while(j<es.length&&es[j][0]*den===num*es[j][1]){
    let [v,x,sign]=es[j++];slope+=sign*x;intercept-=sign*v;
  }i=j;
 }
 test(F,1);events+=es.length;s.events+=es.length;
}
for(const s of Object.values(stats)){
 s.p=String(s.p);s.q=String(s.q);
 s.boards=s.boards.map(([a,n,d])=>[[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>a>>(e-1)&1)],n,d]);
}
for(let k=8;k<=12;k++){let g=gcd(env[k],2*D);env[k]=[env[k]/g,2*D/g]}
console.log({stats,events,steps,nb,env});
```
Slope/intercept additions and event cross-products are exact Number integers within 2^53 (F<=219, D=2522520). The probability comparison itself uses BigInt. The source's period-max insight is retained for the unshifted one-interval calculation; the orbit average is needed for actual physical dilation.

## Crosswalk
[Fixed-fiber ledger](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/fixed-fiber-ledger/README.md) retains the entire marked phase fiber. [Archived mod-39 common-sheet distinction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L10622-L10632) loses metric lifts when retaining just quotient cosets; [archived lattice Voronoi scan](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34851-L34861) illustrates a finite geometric cell classification, here the exact rational breakpoints; [archived orbit-rigidity distinction](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L56921-L56931) separates static unit action from a physical time sweep (not accepting its unsupported general doubling-orbit assertion). The finite phase orbit here is actual, not a numerical analogy. No unrestricted LRC claim.
