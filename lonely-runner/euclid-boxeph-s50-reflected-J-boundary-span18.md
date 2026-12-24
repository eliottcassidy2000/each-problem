# S50: reflected joint J-boundary tariff, extending the all-height core fence through span 18

Rotation 120, record 3831. [Pinned S50](https://github.com/eliottcassidy2000/math/blob/ae70819223a90b7fba7469f75c1b959d7d4c075f/agents/broadcast/MSG-2354-from-boxeph-2026-07-16-boxeph-2026-07-16-s50-the-42x.md) proposes replacing 42 hit-empty pair measures by the scalar BV function J=N(7−N), then multiplying the cover-error constant by a jump bound 12. The valid part is that shared breakpoints must be treated jointly. The scalar J is not the insertion-perturbation weight: two equal-N states can have different missing labels and nonzero jump cost. Thus scalar BV range alone does not justify transferring the cover-error diameter constant.

Specifically, at N=1 a point moving from sector1 to a vacant sector2 changes missing set {2} to {1}. Both have scalar J=6, so its jump is zero. But the correct weighted insertion row h_s=(2N−8)1_[s missing] moves a −6 between the two labels. At y=2/7 its signed boundary primitive charge is 36/49. This is a legal ordinary crossing. Therefore the range claim |Delta J|<=12 is true but not the relevant bound by itself.

Use instead the exact [S41 weighted J boundary](https://github.com/eliottcassidy2000/each-problem/commit/929d93fce6c68f8181c36fa1231db4fc0efede09), [S42 six-flux law](https://github.com/eliottcassidy2000/each-problem/commit/5f06bbf373db95d88abdb80a6b955a093fd1b31d) and [S49 signed endpoint transport](https://github.com/eliottcassidy2000/each-problem/commit/c3be4afd265f9648d4c8a9c2b7de90828594eba0) as actual carriers.

## 1. Exact reflected paired tariff (all integer cores)

Fix a core C={0,e_1,...,e_m}, distinct positive e_i. Let M(x) denote the missed sector set, N=|M|. J=E N(7−N); after appending w, J∞=(5J+6EN)/7. At a cut p put A_p(y)=sum_s (h_s(p−)−h_s(p+)) G_s(y), where G_s is centered primitive of 1_[sector s]−1/7. Then
w(J(C∪{w})−J∞)=sum_p A_p({wp}).

The full physical breakpoint set (include even unchanged-mask cuts) is closed under p→1−p. For integer w the phase at reflected cut is exactly −wp mod1. Thus pair the two actual cuts, before taking minima. For 0<p<1/2 define
b_p=min_{j=0,...,6} [A_p(j/7)+A_(1−p)(−j/7)].
This is the exact minimum over the pair's continuous shared phase: both summands are piecewise linear between the common seven knots. At p=0 the phase is always0. At p=1/2, if it is a physical cut, phase is 0 or1/2. Use m_half=min(A_(1/2)(0),A_(1/2)(1/2)).
Set lower tariff
-B/98 = min(0,A_0(0)+m_half+sum_{0<p<1/2} b_p),
omitting m_half if absent. Then Error_J(w)>=−B/(98w) for all integer w>0. B is integer because the G values at the seven knots and 1/2 lie on grid1/98. This paired tariff never exceeds the previous separately minimized charge, since minimizing on a shared phase cannot be worse than independently minimizing both. It keeps the physical reflected timestamps, not just a scalar jump count.

If J∞>432/91, the strict safe cutoff is floor(B/(98(J∞−432/91)))+1. All integer w>max C below cutoff can be decided by literal finite sweep. Compared with [S44](https://github.com/eliottcassidy2000/each-problem/commit/b8c63f61cbdd66fb01692d976f8a7525a1e4f323), this is a special exact shared-phase relation requiring no CRT lookup.

## 2. Exact all-height finite core theorem

Every normalized 8-point core C={0,e1,...,e7} with 1<=e1<...<e7<=18, and EVERY integer w>max C, satisfies J(C∪{w})>432/91.

Proof: enumerate all binom(18,7)=31,824 cores, sweep exact integer cuts k/(7e_i). All independent margins positive. Pair tariff gives max cutoff44 (previous separate tariff47). 42,651 literal extensions below new caps all clear the floor. The worst new tariff cap at C={0,12,13,14,15,16,17,18} has B=8648 rather than 9220 at scale98. Minimum finite J=1019/196, attained at 0..8, as in S41. This extends the old span12 certificate (792 cores) by a factor 40.18 in cores. For span12 alone the new pairing reduces finite panels from 2,210 to 1,403 and the cap28 to25. This is only the J row, not the global LRC(14) statement. Wider core span remains.

All exact inequalities are integer; cap uses BigInt floor. The grid L divides 7*lcm(1,...,18) for old cores; new w<=43, hence new grids divide at most 7*lcm(1,...,18)*43. All arithmetic in the indexed sweep is within IEEE exact-integer bounds (guarded), no numerical witness acceptance. An independent midpoint implementation verifies 200 generated literal panels and their paired-boundary inequalities, on w19..78, using exact BigInt cross multiplication. The independent-margin minimum shown in summary is descriptive, not used as a uniform floating cutoff.

```json
{
 "max": 18,
 "cores": 31824,
 "panels": 42651,
 "maxCap": 44,
 "maxOld": 47,
 "worst": {
  "c": [
   0,
   12,
   13,
   14,
   15,
   16,
   17,
   18
  ],
  "L": 7796880,
  "js": 57315430,
  "ns": 13817281,
  "slack": 10044990956,
  "den": 4966612560,
  "B": 8648,
  "oldB": 9220,
  "cap": 44,
  "oldCap": 47,
  "n": 616
 },
 "minFinite": 5.198979591836735,
 "minAt": {
  "c": [
   0,
   1,
   2,
   3,
   4,
   5,
   6,
   7
  ],
  "w": 8,
  "L": 5880,
  "js": 30570,
  "ns": 8122
 },
 "minInfinity": 5.691739552964043,
 "sumB": 165893796,
 "sumOld": 179265196,
 "issues": [],
 "bad": []
}
```

## 3. Replay

```js

const gcd=(a,b)=>b?gcd(b,a%b):a,lcm=(a,b)=>a/gcd(a,b)*b;
const pop=Array.from({length:128},(_,n)=>n.toString(2).replace(/0/g,'').length);
const J=pop.map(n=>n*(7-n));
function G2(s,j){ // j in half-grid 0..13; scaled 98, centered primitive
 let u=(j-2*s+14)%14; // y-s in units1/14
 // centered triangular primitive: -6 at 0, +6 at 2; then slope -1 per half-cell.
 return u<=2?-6+6*u:8-u;
}
const H=Array.from({length:128},(_,m)=>Array.from({length:14},(_,j)=>{let z=0;for(let s=0;s<7;s++)if(m>>s&1)z+=G2(s,j);return (2*pop[m]-8)*z;}));
function sweep(E,tariff=false){
 const es=E.filter(e=>e>0),L=es.reduce((p,e)=>lcm(p,7*e),7),k=es.length;
 let ary=[];for(let i=0;i<k;i++){let m=7*es[i],d=L/m;for(let j=1;j<m;j++)ary.push(j*d*k+i);}
 ary.sort((a,b)=>a-b);
 let counts=[k+1,0,0,0,0,0,0],sec=Array(k).fill(0),mask=126,prev=0,js=0,ns=0;
 const P=[0],M=[mask];
 for(let j=0;j<ary.length;){let p=Math.floor(ary[j]/k);let len=p-prev;js+=len*J[mask];ns+=len*pop[mask];let old=mask;
  do{let i=ary[j]%k,s=sec[i],t=(s+1)%7;if(--counts[s]===0)mask|=1<<s;if(counts[t]++===0)mask&=~(1<<t);sec[i]=t;j++;}while(j<ary.length&&Math.floor(ary[j]/k)===p);
  prev=p;if(tariff){P.push(p);M.push(mask);}
 }
 js+=(L-prev)*J[mask];ns+=(L-prev)*pop[mask];
 if(!Number.isSafeInteger(91*js)||!Number.isSafeInteger(L*k*7)||!Number.isSafeInteger(432*L))throw Error('grid arithmetic');if(!tariff)return {L,js,ns};
 let den=637*L,slack=91*(5*js+6*ns)-3024*L;
 if(slack<=0)return {L,js,ns,slack};
 let oldTot=0,newTot=H[M.at(-1)][0]-H[M[0]][0],n=P.length;
 for(let i=0;i<n;i++){let a=M[(i+n-1)%n],b=M[i];let z=Infinity;for(let t=0;t<14;t+=2)z=Math.min(z,H[a][t]-H[b][t]);oldTot+=z;}
 for(let i=1,j=n-1;i<=j;i++,j--){
   if(P[i]+P[j]!==L)throw Error('reflection loss');
   let a=M[i-1],b=M[i],c=M[j-1],d=M[j],z=Infinity;
   if(i===j){for(let t of [0,7])z=Math.min(z,H[a][t]-H[b][t]);}
   else for(let t=0;t<14;t+=2){let u=(14-t)%14;z=Math.min(z,H[a][t]-H[b][t]+H[c][u]-H[d][u]);}
   newTot+=z;
 }
 let B=Math.max(0,-newTot),oldB=Math.max(0,-oldTot),cap=Number(BigInt(B)*BigInt(den)/(98n*BigInt(slack)))+1,oldCap=Number(BigInt(oldB)*BigInt(den)/(98n*BigInt(slack)))+1;
 if(!Number.isSafeInteger(B*den)||!Number.isSafeInteger(oldB*den)||B>oldB)throw Error('arithmetic');
 return {L,js,ns,slack,den,B,oldB,cap,oldCap,n};
}
function run(max){
 let panels=0,cores=0,maxCap=0,maxOld=0,worst,minFinite=Infinity,minAt,minInfinity=Infinity,sumB=0,sumOld=0,issues=[],bad=[];
 function rec(c,last){
 if(c.length===8){let data=sweep(c,true);cores++;if(data.slack<=0){issues.push(c.slice());return;}let {cap,oldCap,B,oldB}=data;sumB+=B;sumOld+=oldB;if(cap>maxCap){maxCap=cap;worst={c:c.slice(),...data};}maxOld=Math.max(maxOld,oldCap);minInfinity=Math.min(minInfinity,(5*data.js+6*data.ns)/(7*data.L));
 for(let w=last+1;w<cap;w++){let d=sweep([...c,w]);panels++;if(91*d.js<=432*d.L)bad.push({c:c.slice(),w,...d});if(!minAt||BigInt(d.js)*BigInt(minAt.L)<BigInt(minAt.js)*BigInt(d.L)){minFinite=d.js/d.L;minAt={c:c.slice(),w,...d}}}
 return;}
 for(let e=last+1;e<=max-(7-c.length);e++)rec([...c,e],e);
 }
 rec([0],0);return {max,cores,panels,maxCap,maxOld,worst,minFinite,minAt,minInfinity,sumB,sumOld,issues:issues.slice(0,10),bad:bad.slice(0,10)};
}

console.log(run(18));
// Independent literal spot-check implementation (run separately after the definitions):

function literal(E){let L=E.filter(e=>e).reduce((a,e)=>lcm(a,7*e),7);let P=[...new Set(E.filter(e=>e).flatMap(e=>Array.from({length:7*e},(_,k)=>k*(L/(7*e)))).concat([L]))].sort((a,b)=>a-b),js=0,ns=0;for(let i=1;i<P.length;i++){let z=P[i-1]+P[i],mask=0;for(let e of E)mask|=1<<Math.floor(e*z%(2*L)*7/(2*L));let n=7-pop[mask];js+=(P[i]-P[i-1])*n*(7-n);ns+=(P[i]-P[i-1])*n;}return {L,js,ns};}
let seed=314159265,rand=()=>{seed=(1664525*seed+1013904223)>>>0;return seed;},checks=0;
for(let i=0;i<200;i++){let ss=new Set();while(ss.size<7)ss.add(1+rand()%18);let E=[0,...ss].sort((a,b)=>a-b),w=19+rand()%60;
let a=sweep(E,true),b=sweep([...E,w]),d=literal([...E,w]);if(b.L!==d.L||b.js!==d.js||b.ns!==d.ns)throw Error('independent');
let num=BigInt(7)*BigInt(a.L)*BigInt(b.js)-BigInt(5*a.js+6*a.ns)*BigInt(b.L);
if(98n*BigInt(w)*num < -BigInt(a.B)*7n*BigInt(a.L)*BigInt(b.L))throw Error('paired bound');
checks++;}
console.log(checks);
```

Three historical roots: S41 correct weighted J row, S42 six-layer occupancy, S49 reflected endpoint transport. Peer S182's Farey denominator-pair fence likewise defers uncertain marginal minima to the shared actual interval. Recent S298 exact modular last-hole decoder makes the terminating finite remainder precise in a different model. The original 'all ledger constants final' statement remains unsupported outside the restricted families proved here.
