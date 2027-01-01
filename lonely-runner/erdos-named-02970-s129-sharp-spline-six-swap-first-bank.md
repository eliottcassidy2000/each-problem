# Sharp physical spline discrepancy and the six-swap first promotion bank
2027-01-01; named transfer 688/5399, Klein S129 index 2970. Actual [source script and reflection](https://github.com/eliottcassidy2000/math/commit/66a9534d9f2505e155249a141e452cac1965be6f) discuss equioscillation, nonsharp margins and base-length failure. Its all-family margin premise does not hold (the exact one-swap ladder includes 28/365 below 7/89); the previous [two-swap proof](https://github.com/eliottcassidy2000/each-problem/commit/8861f31db64e3a5fb76e8cf7ea40e944265e425e) identifies the true restricted margin. Here we improve the actual next physical promotion step of [Lagrange's all-height four/five-swap proof](https://github.com/eliottcassidy2000/each-problem/commit/88f93be67ad4497d82bb0e67f07393b3ddbfc046), complementing the peer's recent Fourier B-spline estimate. Six-swap remains open.

## Exact sharp constants by periodic primitives
Let f_theta(x)=1[||x||<theta], 0<theta<1/2. Average in a closed interval I centered at c with length L, using the probability density of c+sum of m independent uniform variables on [-L/(2m),L/(2m)]. The density is nonnegative and supported on I; independence is only between the artificial weight variables, never between runner phases. Set x=||t|| for real t. For the centered strip f_theta−2theta, a second periodic primitive is
P2(t)=((1−2theta)x²−(x−theta)_+²)/2.
It is even, continuously differentiable, and second derivative f_theta−2theta away from finitely many walls. Its mean is mu=theta(1−theta)(1−2theta)/6. Its range oscillation is theta(1−2theta)/4 (increasing on x∈[0,1/2]).
A fourth periodic primitive is
P4(t)=((1−2theta)x⁴−(x−theta)_+⁴)/24−mu x²/2.
Its second derivative is P2−mu; its derivative vanishes at x=0 and x=1/2, making the periodic extension valid. Since P2 is increasing and has mean mu on the half period, the derivative of P4 from 0 to x is nonpositive. Its exact range is P4(0)−P4(1/2)=theta(1−8theta²+8theta³)/192.

For m even and h=L/m, repeated integration of the centered strip over m box windows yields the centered m-th difference of P_m at vc, step vh, divided by (vh)^m, for runner v. The exact formulas for m=2,4 therefore give:
```
weighted_bad_2 <= 2theta + 2theta(1−2theta)/(vL)^2;
weighted_bad_4 <= 2theta + (32/3)theta(1−8theta²+8theta³)/(vL)^4.
```
Reason: the second difference has positive/negative coefficient mass 2 each, the fourth difference 8 each, so multiply the primitive oscillations by 2 or 8 and then by m^m. These constants are SHARP as uniform phase bounds: for the second use vc an integer, vh a half-integer mod1; for the fourth vc an integer, vh a half-integer mod1. Then the positive slots all take the primitive maximum and negative slots minimum. For fixed vL the finite-difference value has stronger phase information. The source's nonsharp margin can therefore be used without the absolute Fourier tail loss.

## Concrete six-swap first promotion
At theta=2/25 and r=6, each cover needs one of its six outsider speeds with weighted bad mass >=1/6 in ANY chosen core-safe interval I. The exact fourth-order bound gives a sufficient height cutoff vL> (150 C4)^(1/4), where C4=(32/3)theta(1−8theta²+8theta³)=952896/1171875. Since 150 C4<(10/3)^4, every unresolved cover has a first promotable speed v<=floor(10/(3L)). This improves the previous fourth-spline Fourier cutoff (2048/15)^(1/4)>10/3. The second bound similarly gives vL<=sqrt(20.16)<9/2 for a heavy runner. Actual phase loss is computed with only FIVE evaluations of P4, not a large wall enumeration.

Exact comparison on all C(13,7)=1716 seven-speed cores, choosing the longest closed safe interval in the first half-period (ties choose first in increasing t order):
- Whole-bank unweighted discrepancy cap: maximum 2746, 2,338,182 total positive outsider candidates >=14.
- Quartic longest-window cap: maximum **229**, 130,657 total candidates >=14.
- Test actual rational fourth differences at each candidate: just **43,563** eligible first outsiders, maximum 63 per row. No core eliminated at this first stage, so it is not a completed six-swap classification. Choosing a smaller interval adaptively can trade cap for actual phase; this note makes no optimality claim for the longest interval.

A separate exact check of 1,064 weighted probabilities used the truncated-power CDF formula for the sum of four uniform variables and summed all bad intervals directly; it agreed entrywise with the five evaluations. The exact first-bank replay follows. Core intervals are integer endpoints on D0=25·lcm(1,..,13)=9,009,000, so the core computation and interval selection are exact. The weighted part uses BigInt to avoid loss from fourth powers.
```js
const P=2,Q=25,D0=9009000,Q2=25n;
const choose=(arr,k,i=0,L=[],out=[])=>{if(L.length===k){out.push(L.slice());return out}
 for(let j=i;j<=arr.length-k+L.length;j++){L.push(arr[j]);choose(arr,k,j+1,L,out);L.pop()}return out};
function clip(I,v){let J=[];for(let [l,u] of I)for(let k=Math.floor(v*l/D0);k<=Math.floor(v*u/D0);k++){
 let a=Math.max(l,(25*k+2)*D0/(25*v)),b=Math.min(u,(25*k+23)*D0/(25*v));if(a<b)J.push([a,b])}return J}
let cores=choose(Array.from({length:13},(_,i)=>i+1),7),nOld=0,nCap=0,nActual=0,maxOld=0,maxCap=0,maxAct=0;
for(let U of cores){
 let I=U.reduce((J,v)=>clip(J,v),[[0,D0/2]]),W=I.reduce((s,[a,b])=>s+b-a,0),[l,u]=I.reduce((best,next)=>next[1]-next[0]>best[1]-best[0]?next:best),width=u-l;
 let old=Math.floor(504*I.length*D0/(25*W)),cap=Math.floor(10*D0/(3*width));
 nOld+=Math.max(0,old-13);nCap+=Math.max(0,cap-13);maxOld=Math.max(maxOld,old);maxCap=Math.max(maxCap,cap);
 let D=4n*BigInt(D0),lo=4n*BigInt(l),hi=4n*BigInt(u),c=(lo+hi)/2n,h=(hi-lo)/4n,H=25n*D,scale=24n*25n**7n;
 const G=t=>{let r=t%D;if(r<0n)r+=D;if(2n*r>D)r=D-r;r*=25n;let z=r>2n*D?r-2n*D:0n;
 return 21n*625n*r**4n-15625n*z**4n-12n*161n*r*r*H*H;};
 let count=0;
 for(let v=14;v<=cap;v++){let V=BigInt(v),S=G(V*(c-2n*h))-4n*G(V*(c-h))+6n*G(V*c)-4n*G(V*(c+h))+G(V*(c+2n*h));
 if(150n*S>=scale*(V*h)**4n)count++}
 nActual+=count;maxAct=Math.max(maxAct,count);
}
if(cores.length!==1716||nOld!==2338182||maxOld!==2746||nCap!==130657||maxCap!==229||nActual!==43563||maxAct!==63)throw Error("census");
```

Cross-lenses from actual archive: [partial end strips versus full strips](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L12150-L12162) shows why retaining distance to a wall beats an aggregate bound; [the 25/4 pole](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L26450-L26462) predicts the near-critical six-outsider mean; [origin-typed perspective counts](https://github.com/eliottcassidy2000/math/blob/6cb892f2cb39cf37057a0d2aaa992a4e45574c3f/00-navigation/SESSION-LOG.md#L45750-L45762) warns not to merge the candidate bank with a census of completed covers. This is an exact first promotion certificate and sharp universal primitive bound, not a six-swap or unrestricted LRC proof.
