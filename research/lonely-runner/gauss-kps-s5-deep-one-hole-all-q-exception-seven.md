# KPS S5 transfer: all deep one-hole covering ladders and the isolated N=7 exception

Source [kind-pasteur S5](https://github.com/eliottcassidy2000/math/commit/d29b06add7acce258122f2d37827f30252913d53): read LRCOneSwapLadders.lean, LRCDominantPeel.lean and session report. Their historical build is not a new kernel replay. Extends the [S4 q+1-hole shelf](https://github.com/eliottcassidy2000/each-problem/commit/ee6e589ff984b3e2ada7ddb2718515602cd6fab1).

## General high shelf
N>=5, N/2<j<=N, B=[1,N] except j. For each unit b in [1,j-1] mod j choose A_b=b^-1 mod j in [1,j-1] and s_b=max{v<=N:v=b mod j}, namely b+j if b+j<=N, else b. The slopes are exactly the units in [N-j+1,N]. Write e=min s_b.
For any h>1/(N+1), B-safe times consist exactly of one-sided intervals
    t=A_b/j-u or its reflection, 0<=u<=(1/j-h)/s_b.
The intervals are empty for h>1/j. For W=jk appended, intersect each side against
    (m+h)/W <= u <= (m+1-h)/W, m>=0.
The high-clearance measure is exactly
    (2/W) sum_b sum_m [min(W(1/j-h)/s_b,m+1-h)-m-h]_+.
Every local peak above threshold is H_(b,m)=(k-s_b*m)/(W+s_b), precisely when (N+1-j)k>s_b(1+(N+1)m), in two reflected copies. The top high peak is uniquely m=0,s_b=e and its reflection.

Proof: on [1,N] pigeonhole on 0,t,...,Nt gives some speed with clearance <=1/(N+1). If B all clears strictly more, the short speed MUST be j. Hence t=A/j±u with 0<=u<=1/[j(N+1)]. gcd(A,j)=1, since a smaller reduced denominator d would lie in B and ||dt||<=du<1/(N+1). On the left of A/j, residue +1 speeds decrease with slope v; their fastest is s_b. Residue -1 speeds move away and their distance remains >=1/j since displacement<1/j and j>=3. All residue classes originally at distance >=2/j change by <1/j. No zero residue speed remains, because j>N/2. Thus exact profile is 1/j-s_b*u in this region. Conversely the proposed endpoint (1/j-h)/s_b <=1/[j(N+1)] because s_b>=N-j+1. This proves sufficiency and the full shelf; reflection handles right sides. Wt0 integral gives the clipping intervals. Every peak is an intersection of the rising W phase and falling base side, because W's own unconstrained maximum 1/2 exceeds 1/j. Solving gives H and the exact integer threshold.

## Covering/global minimum INSIDE deep one-hole class
Covering means every 2,...,N+1 divides a speed. The only missing moduli are j and N+1, so W=lcm(j,N+1)*l, l>=1. Then W(N+1-j)>je because g=gcd(j,N+1) divides N+1-j and e<=N. Hence actual global M=W/[j(W+e)] above threshold, increasing strictly in l. At N=13 the six slopes e for j=8,...,13 are 7,5,7,3,5,1, recovering the six archived witnesses with full optimality and all peak intervals.

The minimum across the deep one-hole covering class for EVERY N>=5 is uniquely drop-N, W=N(N+1), value (N+1)/(N²+N+1), except N=7, where j=6,W=24 gives **4/29<8/57**. No other ties or exceptions.

Proof: put h0=N+1-j and g=gcd(j,N+1). At lowest W, comparison against the drop-N value is equivalent to (N+1)(h0-1)+1>=g e. When j=N equality holds. Otherwise h0>=2. If g<h0, use e<=N for strict inequality. If g=h0, j=m h0,N=(m+1)h0-1. It suffices to choose a unit s in [h0,N] with s< (m+1)(h0-1)+1/h0.
- m=1: h0>=3 since N>=5, and s=h0+1<=2(h0-1).
- 2<=m<=h0: s=j-1>=h0, and j-1<=(m+1)(h0-1).
- m>h0: if j odd use (j-1)/2; if j=0 mod4 use j/2-1; if j=2 mod4 use j/2-2. They are units, <=j/2< (m+1)(h0-1)+1/h0, and >=h0 except h0=2,m=3. The exception is j=6,N=7,e=5 and comparison gives 9<10. Thus every other deep ladder strictly exceeds drop-N (unless j=N), and at N7 the exceptional ladder alone wins.

This refutes a naïve all-N extension of the N14 deep-well value, not the general covering-min conjecture. Shallow holes, arbitrary covering banks and unrestricted LRC are outside scope.

## Replay
N=5..38, all deep j, l=1..8, two grids with denominators257,263: 1,555,840 exact threshold-clipped comparisons, plus 2992 predicted optimum points. Integer comparison checked through N=1000 with exactly one exception and no ties.
```js
let gcd=(a,b)=>b?gcd(b,a%b):a,checks=0,peak=0;
for(let N=5;N<=38;N++)for(let j=Math.floor(N/2)+1;j<=N;j++){
 let B=Array.from({length:N},(_,i)=>i+1).filter(x=>x!==j),sides=[];
 for(let b=1;b<j;b++)if(gcd(b,j)===1){let a=1;while(a*b%j!==1)a++;
  let s=b+j<=N?b+j:b;sides.push([a,s])}
 let e=Math.min(...sides.map(z=>z[1]));
 for(let l=1;l<=8;l++){
  let W=j*(N+1)/gcd(j,N+1)*l,S=[...B,W];
  for(let d of [257,263])for(let a=0;a<d;a++){
   let val=Math.min(...S.map(v=>{let i=v*a%d;return Math.min(i,d-i)})),pred=0;
   for(let [A,s] of sides)for(let sgn of [1,-1]){
    let delta=sgn===1?A*d-j*a:(j-A)*d-j*a;
    if(sgn*delta<0)continue;
    let Q=d-s*Math.abs(delta),z=W*a%d;
    pred=Math.max(pred,Math.min(Q,j*Math.min(z,d-z)));
   }
   if(Math.max(val*j*(N+1),j*d)!==Math.max(pred*(N+1),j*d))throw Error("grid");checks++;
  }
  let t=sides.find(x=>x[1]===e)[0],den=j*(W+e),num=t*(W+e)-1;
  let m=Math.min(...S.map(v=>{let z=v*num%den;return Math.min(z,den-z)}));
  if(m!==W)throw Error("max point");peak++;
 }
}
console.log(checks,peak);
```

Archive lenses: [one-hole Moore wing path](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/moore57-negative-core27-one-hole-wing-path.md) forces missing contact by whole packed configuration; here pigeonhole forces the unique short displacement. [One-hole Pascal antipodal budget](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/research/gilbreath-one-hole-apex-all-budget-antipodal-threshold.md) retains a sharp marked exception; here order seven is the exact exception. [S87 lonely profile and Farey slope](https://github.com/eliottcassidy2000/math/blob/6f45613c38976837b0177edb457e7579e2e0d583/04-computation/lonely_profile_farey_slope_klein.py) keeps named slope bindings: ours gives all bindings in the high shelf. Peer [critical leakage law](https://github.com/eliottcassidy2000/each-problem/commit/d36ac0285dbe6842e837ba607cc462151b101553) separates local peak signatures from nonlocal smoothing; this is exact unsmoothed full shelf.
