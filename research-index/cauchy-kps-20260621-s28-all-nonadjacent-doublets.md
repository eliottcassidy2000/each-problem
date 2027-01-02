# S28: all bounded-base two-outsider sector caps, with exact finite complement

## Source and conclusion

Read the actual [KPS S28 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-1250-from-kind-pasteur-2026-06-21-kps-2026-06-21-s28-general-bo.md) and its [exhaustive window script](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/04-computation/lrc14_doublet_window_exhaustive_kps.py). S28 honestly flags a finite-M Fourier estimate gap. Its script enumerates detuning only 1,2, only k=9..12, and omits nonprimitive bases. The following stronger restricted theorem avoids all those restrictions and the Mordell–Tornheim tail.

**Theorem.** For every anchored B⊆{0,…,14}, 0∈B, and any distinct integer outsiders 15≤f<g, if k=|B|+2∈{8,…,12}, the seven-sector full-cover mass P(B∪{f,g}) is strictly less than cap_k, where the caps in order are 2243/5880, 1979/4004, 55/91, 66/91, 6/7. No gcd, detuning, or phase-independence condition. Here speed e occupies sector floor(7{et}), t∈[0,1). This is the actual sector-cap assertion, not a proof of the separate sector-to-loneliness implication (THM-527), nor unrestricted LRC.

## 1. Condition on the smaller outsider

Apply the [S26/S27 common-missing-sector bound](https://github.com/eliottcassidy2000/each-problem/commit/aed439e83b254a892a3a2ee98bc022c0c24122b7) first. For two outsiders the uniform minimum-f cutoffs by k are F=(94,99,109,88,67); beyond F the cap is strict. Below F, add f to the bounded base explicitly.

Let R_f(t) be the named missing-sector set of B∪{f}. Write h0,h1 for the masses |R_f|=0,1; let C count maximal intervals with a constant singleton R_f. Exact finite clock boundaries suffice because the set is a step function. Cover is equivalent to R_f=∅ or (R_f={j} and g is in sector j), up to null endpoints. The centered primitive of a sector indicator of width 1/7 has range 6/49, so on every singleton run J its integral is at most |J|/7+6/(49g). Therefore

P(B∪{f,g}) ≤ h0+h1/7+6C/(49g).

This is independent of detuning. Define T=6C/[49(cap_k−h0−h1/7)]. On each of the 1,056,341 necessary (B,f) pairs (all 13,442 bases, 15≤f<F_k), the denominator is strictly positive, and exact cross multiplication establishes T<71. The largest sampled exact-rational threshold is approximately 70.91306051615072. Consequently g≥71 always clears whenever the first bound does not already apply. More precisely one need only test f<g≤floor T separately for each pair, including any equality endpoint. There are exactly 253,971 such triples; their actual maximum g is 54 (and f is at most 52). We used no floating-point threshold decisions: the quotient is integer division of the two positive integers below.

## 2. Exact finite complement

On a singleton run [l/Q,r/Q] of label j, Q divisible by 7, define L=Q/7 and F_j(x)=L floor(x/Q)+min(L,max(0,x mod Q−jL)). Its integral of the g-sector indicator is [F_j(gr)−F_j(gl)]/(gQ), literally the occupied lengths of all complete periods plus terminal fragments. Sum these with g times the integer zero-mask length and divide by gQ. Thus one can compare with the rational cap without discretization or Fourier estimates.

All 253,971 candidates pass strictly, zero violations. The exact maxima over this finite complement (not a claim about the global maxima including analytically excluded boards) are:

|k|tested|max p0|f,g|one maximizing base|
|--:|--:|--:|--|--|
|8|4847|82169/366520|17,20|0,2,5,8,11,14|
|9|45184|1271/3528|16,18|0,4,6,8,10,12,14|
|10|99203|8899/17640|16,18|0,2,4,6,8,10,12,14|
|11|79472|1943/3528|16,18|0,2,4,6,8,9,10,12,14|
|12|25265|238949/388080|16,18|0,2,4,6,8,9,10,11,12,14|

Independent whole-board BigInt breakpoint integration agreed in 62 sampled rows (every 4096th enumerated row); a separate exact interval-count replay matched the entire finite candidate bank derived by explicit phase subdivision. This completes all heights for the two-outsider bounded-base sector cap. In particular the worst finite detuning is not automatically 1. No assertion that finite checking of just the detunings 1,2 certifies the other ones.

## 3. Reproducible exact replay

The following plain JS implementation combines the exact tail and finite complement. For tail screening, use the same integer scaled grid Q=fD, D=7lcm(1,…,14)=2522520. A named phase sector of f has boundaries at multiples of D/7 in this scaled grid. Within each base cell, the number of open boundary hits of phase j is floor((r−1−jD/7)/D)−floor((l−jD/7)/D), and singleton runs merge precisely when the previous terminal label equals the next initial label. All intermediate integer lengths and products in Number are below 2^53; final comparisons are BigInt. The direct full-period control uses BigInt throughout.

```js
const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b,D=7*Array.from({length:14},(_,i)=>i+1).reduce(lcm,1),S=1<<14,R=D/7;
const caps=[[2243,5880],[1979,4004],[55,91],[66,91],[6,7]],F=[94,99,109,88,67],pop=new Uint8Array(S);for(let a=1;a<S;a++)pop[a]=pop[a>>1]+(a&1);
let cuts=new Set([0,D]);for(let e=1;e<=14;e++)for(let j=1;j<7*e;j++)cuts.add(j*D/(7*e));
let X=[...cuts].sort((a,b)=>a-b),U=new Uint8Array(S),banks=[],base=[];
for(let i=0;i+1<X.length;i++){let m=X[i]+X[i+1],mask=Array.from({length:15},(_,e)=>1<<Math.floor(((e*m)%(2*D))/(2*R)));U[0]=1;for(let a=1;a<S;a++){let b=a&-a;U[a]=U[a^b]|mask[1+Math.log2(b)]}let bank=[];for(let a=0;a<S;a++){let k=pop[a]+3;if(k<8||k>12)continue;let m=127^U[a];if(pop[m]<=2)bank.push(a,m)}banks.push(bank);base.push(U.slice())}
let h0=new Float64Array(S),h1=new Float64Array(S),C=new Uint16Array(S),end=new Uint8Array(S),prevI=new Int16Array(S);
const prefix=(x,j)=>Math.floor(x/D)*R+Math.max(0,Math.min(R,x%D-j*R));
const open=(l,r,b)=>Math.floor((r-1-b)/D)-Math.floor((l-b)/D);
let checks=0,total=0,maxG=0,finite=[];
for(let f=15;f<=108;f++){h0.fill(0);h1.fill(0);C.fill(0);end.fill(0);prevI.fill(-2);for(let i=0;i<banks.length;i++){let l=f*X[i],r=f*X[i+1],w=r-l,jL=Math.floor((l%D)/R),jR=Math.floor(((r-1)%D)/R);let hits=Array.from({length:7},(_,j)=>prefix(r,j)-prefix(l,j));let starts=Array.from({length:7},(_,j)=>open(l,r,j*R));let B=banks[i];for(let k=0;k<B.length;k+=2){let a=B[k],m=B[k+1],size=pop[a]+3;if(f>=F[size-8])continue;let bL=1<<jL,bR=1<<jR,L=0,E=0,count=0;if(!m){h0[a]+=w;}else if((m&(m-1))===0){let j=31-Math.clz32(m);h0[a]+=hits[j];h1[a]+=w-hits[j];L=(m&bL)?0:m;E=(m&bR)?0:m;count=(L?1:0)+starts[(j+1)%7];}else{let p=m&-m,q=m^p,j=31-Math.clz32(p),k=31-Math.clz32(q);h1[a]+=hits[j]+hits[k];L=(m&bL)?m^bL:0;E=(m&bR)?m^bR:0;count=(L?1:0)+starts[j]+starts[k];}if(L&&prevI[a]===i-1&&end[a]===L)count--;C[a]+=count;end[a]=E;prevI[a]=i;}}
let rows=[];for(let a=0;a<S;a++){let k=pop[a]+3;if(k<8||k>12||f>=F[k-8])continue;let [p,q]=caps[k-8].map(BigInt),den=q*BigInt(7*f*D),num=p*BigInt(7*f*D)-q*BigInt(7*h0[a]+h1[a]);if(num<=0n)throw Error("margin");let Tnum=6n*BigInt(C[a])*den,Tden=49n*num,G=Number(Tnum/Tden);if(Tnum>=71n*Tden)throw Error("tail71");checks++;if(G>f){rows.push([a,G]);total+=G-f;maxG=Math.max(maxG,G)}}finite.push(rows)}
if(checks!==1056341||total!==253971||maxG!==54)throw Error("bank");
function direct(E){let Q=7n,gcd=(a,b)=>b?gcd(b,a%b):a;for(let v of E)if(v)Q=Q*7n*BigInt(v)/gcd(Q,7n*BigInt(v));let P=new Set([0n,Q]);for(let e of E)if(e)for(let j=1;j<7*e;j++)P.add(BigInt(j)*Q/BigInt(7*e));let X=[...P].sort((a,b)=>a<b?-1:a>b?1:0),V=0n;for(let i=0;i+1<X.length;i++){let m=X[i]+X[i+1],M=0;for(let e of E)M|=1<<Number(7n*(BigInt(e)*m%(2n*Q))/(2n*Q));if(M===127)V+=X[i+1]-X[i]}return [V,Q]}
let tested=0,controls=0,stats={};for(let f=15;f<=108;f++){const Q=f*D,W=Q/7;for(let [a,G] of finite[f-15]){let E=[0,...Array.from({length:14},(_,i)=>i+1).filter(e=>a>>(e-1)&1)],k=E.length+2,[p,q]=caps[k-8],h0=0,J=[];for(let i=0;i<base.length;i++){let m=127^base[i][a];if(pop[m]>2)continue;let l=f*X[i],r=f*X[i+1];while(l<r){let e=Math.floor(l/R),u=Math.min(r,(e+1)*R),miss=m&~(1<<(e%7));if(!miss)h0+=u-l;else if(!(miss&(miss-1))){let j=31-Math.clz32(miss),last=J[J.length-1];if(last&&last[1]===l&&last[2]===j)last[1]=u;else J.push([l,u,j]);}l=u}}
for(let g=f+1;g<=G;g++){let V=h0*g;const B=(x,j)=>Math.floor(x/Q)*W+Math.max(0,Math.min(W,x%Q-j*W));for(let [l,r,j] of J)V+=B(g*r,j)-B(g*l,j);tested++;let den=g*Q;if(BigInt(V)*BigInt(q)>=BigInt(den)*BigInt(p))throw Error("cap");let s=stats[k]??={V:0,den:1,count:0};s.count++;if(BigInt(V)*BigInt(s.den)>BigInt(s.V)*BigInt(den)){let d=gcd(V,den);s.V=V/d;s.den=den/d;s.E=E;s.f=f;s.g=g;}if((tested%4096)===0){let [v,d]=direct([...E,f,g]);if(v*BigInt(den)!==d*BigInt(V))throw Error("direct");controls++}}}}
console.log({checks,total,maxG,tested,controls,stats});
```

## Crosswalk and honest boundary

The [actual adaptive pivot charging card](https://github.com/eliottcassidy2000/abstract-structures/blob/main/concepts/adaptive-pivot-charging/README.md) concerns rank pivots rather than raw touched cells. Analogously, conditioning on f leaves a literal singleton constraint and permits charging its runs rather than all cells or independent phase suprema. Three actual randomly drawn [L32429–32439](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L32429-L32439) distinguishes cube from quotient invariants; [L19133–19143](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L19133-L19143) closes a finite middle rung of a Freiman ladder but records a sharp failure at the next diameter; [L34381–34391](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L34381-L34391) separates observer-invariant geometry from anchored arithmetic. The named exact phase tariff in [Erdős S80](https://github.com/eliottcassidy2000/each-problem/commit/6c86172f47a953d95d11f6bd4d4a0c374044417b) is complementary: seven independent worst-phase fees do not close its physical witness bank, whereas here retaining the smaller outsider eliminates the need for a joint two-phase supremum. Different event, not a transfer of the physical high-lift theorem. The next question is whether two conditioning stages reduce the entire three-outsider cap to a comparably small finite bank.
