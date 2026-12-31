# S382 transfer: all single gate replacements leak, and an exact large-removal tightness classification

2026-12-31 Cauchy. Source [HYP-1839](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/05-knowledge/hypotheses/HYP-1839-lrc-gate-tightness-duality.md) tested 156 pure gate replacements at N=14. The all-order theorem follows from [single-deletion Farey holes](https://github.com/eliottcassidy2000/each-problem/commit/d32d8e2c6d38dbd6d3272b74b122caac8c2d2721). We do not claim unrestricted LRC.

## 1. No single gate can close the consecutive deletion

For every N>=3, 1<=r<N, k>=1, the N-1 speeds [1,N-1] without r, augmented by Nk, have a **positive-length** good interval at threshold 1/N. In particular replacing any one speed of the consecutive set by ANY new speed outside it satisfies LRC: if not a multiple of N the unit times a/N remain good; if a multiple, this stronger conclusion applies.

Proof: work with a primitive center a/r (a=1 if r>1, a=0 if r=1). Its adjacent Farey denominators b,d satisfy N-r<=b,d<N. After deleting r the window on each side has extent (N-r)/(N r b) and (N-r)/(N r d). Let v=Nk.

Case 2r>=N (no residual multiple). If r does not divide v, c=a/r is strictly good for every remaining speed and v, as each noninteger rational multiple has distance >=1/r>1/N. If r divides v, the gate's arc at c has radius 1/(Nv). Writing g=gcd(N,r), v/r>=N/g and g<=N-r. Thus v(N-r)/r>=N>b,d, so both exposed widths exceed the new gate radius. A positive subinterval immediately after that gate arc survives, because consecutive gate arcs are separated. This works also at 2r=N.

Case 2r<N. The residual multiple 2r occupies radius 1/(2Nr) at c, leaving two positive gaps. The gate phases at the two inner gap endpoints are

    k(2Na-1)/(2r),    k(2Na+1)/(2r).

Since 2r<N, any noninteger phase is strictly good. Both could be integers only if 2r divides k: the two odd numerators have gcd1. Unless that divisibility holds, one endpoint is good with strict gate margin, so a nearby point inside its positive base gap is strictly good for all runners. If 2r divides k, the gate arc length is 2/(N² k)<=1/(N²r). Each of the two base gap lengths is at least (N-2r+1)/(2 N r (N-1))>1/(N² r), so no connected gap is covered by one gate arc. A positive good subinterval survives. QED.

## 2. Tight single swaps with r>=N/2: exact classification

Now add arbitrary v>=N. In the case 2r>=N, boundary-only behavior is possible **iff**

    v=j r,    j(N-r)<= b_min,
    b_min=min {b in [N-r,N-1] : gcd(b,r)=1}.

If not divisible by r, the removed primitive center is a strict witness as in case 1. Otherwise the inserted centered radius is 1/(N j r). To eliminate every positive gap, it must contain both sides of every removed primitive center window: if a side is longer, immediately beyond the inserted arc is a positive interval before its next arc. The maximum side is (N-r)/(N r b_min); all coprime b in the interval occur, since Farey adjacency chooses one primitive numerator for each b. This proves iff. A feasible j cannot give an N-multiple because N divides j(N-r) would contradict 0<j(N-r)<=b_min<N. Thus the original unit times remain isolated; this is tightness, not an open cover.

The Goddyn-Wong style case r=N-2, j=2 is exactly N=2 mod6 (in the stated large-removal range and v>=N): need no coprime b=2,3, equivalent to 6|r. But there are infinite additional high-index families. For any fixed s>=2,j>=2 choose sufficiently large r divisible by lcm(s,s+1,...,js-1), N=r+s. Then every b=s,...,js-1 is noncoprime to r, so b_min>=js. Replacing r by jr is exactly tight. Example N=33,r=30,v=60 (not N=2 mod6); N=32,r=30 also permits v=90. These extend the older finite [defect-one classification K=8..20](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/agents/broadcast/MSG-2810-from-kind-pasteur-2026-07-24-kps-s138-defect-1-tight-class.md), not a contradiction to that finite result.

For any removed r, the S380 exact gaps give a complete finite one-swap checker: if M_B>0 is the largest removed gap, a tight replacement has v<=2/(N M_B). For each base positive interval [L,R], one new arc must contain it, equivalently ceil(vR-1/N)<=floor(vL+1/N). This checks boundary-only even at equality. S382's N=14 additional v=24 is the only such swap over ALL v>=14, not just up to112. Through N=80 there are 21 nontrivial tight pairs (includes N=3,5,6 small-removal cases; no claim of general small-removal classification). N=32 permits 30->60/90, N=33 permits 30->60, N=74 permits 70->140 and72->144.

## Archive connections

The [unit divisibility filter](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/01-canon/theorems/THM-360-lrc-unit-endpoint-divisibility-filter.md) reads only the initial threshold; the [prime-power zero branch](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/07-reflections/lrc-prime-power-zero-branch-endpoint-core-s546b.md) distinguishes zero-branch closure from full cover; [signed Bernoulli endpoint profile](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/wang-real-power-bernoulli-discrepancy-profile.md) explains why a phase-free discrepancy bound loses the named two endpoints. Erdős's new denominator-bank examples show why only the exact named interval, not any fixed rational test panel, closes this controlled family.

## Exact checks

252720 triples N=3..80, r=1..N-1, k=1..80: four-branch proof inequalities PLUS independent closed-arc containment test on the first removed center's positive gaps. All integers safely represented. The separate full swap scan compares maximum interval width by BigInt rational cross products, and the candidate arc inequalities are exact integer divisions at these finite orders. 
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function one(N,r,k){
 let v=N*k,a=r==1?0:1,b=N-1,d=N-1;
 while((a*b-1)%r)b--;while((a*d+1)%r)d--;
 let L=(N-r)/(N*r*b),R=(N-r)/(N*r*d),delta=2*r<N?1/(2*N*r):0;
 // exact gate-free certificate on first primitive center, integer comparisons only.
 if(2*r>=N){
   if(v%r)return "large-center"; // v/r denominator <=r<N
   if(v*(N-r)<=r*b)throw Error("large radius");return "large-radius";
 }
 if(k%(2*r)){
   if(((k*(2*N*a-1))%(2*r)==0)&&((k*(2*N*a+1))%(2*r)==0))throw Error("both endpoints");
   return "small-endpoint";
 }
 // lower side gap length (2(N-r)-b)/(2Nrb)>2/(N^2*k)
 if(N*k*(2*(N-r)-b)<=4*r*b)throw Error("gap width");
 return "small-width";
}
function intervalCheck(N,r,k){let a=r==1?0:1,b=N-1,d=N-1;while((a*b-1)%r)b--;while((a*d+1)%r)d--;let v=N*k;let L=[N*a*b-(N-r),N*r*b],R=[N*a*d+(N-r),N*r*d];let intervals=2*r<N?[[L,[2*N*a-1,2*N*r]],[[2*N*a+1,2*N*r],R]]:[[L,R]];function covered([l,u]){let lo=Math.ceil((v*N*u[0]-u[1])/(N*u[1])),hi=Math.floor((v*N*l[0]+l[1])/(N*l[1]));return lo<=hi}if(intervals.every(covered))throw Error('covered');}
let tests=0,types={};for(let N=3;N<=80;N++)for(let r=1;r<N;r++)for(let k=1;k<=80;k++){let z=one(N,r,k);intervalCheck(N,r,k);types[z]=(types[z]||0)+1;tests++}
console.log({tests,types});
```
```js

function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function intervals(N,r){let I=[];for(let a=0;a<r;a++)if(gcd(a,r)==1){let b=N-1,d=N-1;while((a*b-1)%r)b--;while((a*d+1)%r)d--;let L=[N*a*b-(N-r),N*r*b],R=[N*a*d+(N-r),N*r*d];if(2*r<N)I.push([L,[2*N*a-1,2*N*r]],[[2*N*a+1,2*N*r],R]);else I.push([L,R])}return I}
function scan(N){let ans=[];for(let r=1;r<N;r++){let I=intervals(N,r),G=I.reduce((a,[l,u])=>{let p=BigInt(u[0])*BigInt(l[1])-BigInt(l[0])*BigInt(u[1]),d=BigInt(l[1])*BigInt(u[1]);return p*a[1]>d*a[0]?[p,d]:a},[0n,1n]);
for(let v=N;BigInt(v*N)*G[0]<=2n*G[1];v++)if(I.every(([l,u])=>Math.ceil((v*N*u[0]-u[1])/(N*u[1]))<=Math.floor((v*N*l[0]+l[1])/(N*l[1]))))ans.push([r,v])}return ans}
console.log(Array.from({length:78},(_,i)=>({N:i+3,swaps:scan(i+3)})).filter(r=>r.swaps.length));
```
