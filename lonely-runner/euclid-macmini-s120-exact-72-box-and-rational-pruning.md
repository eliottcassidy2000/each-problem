# S120: exact enlarged conspiracy sweep, and rational filter for the remaining tube

Pass 184, final index 3895. [S120 broadcast](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/agents/broadcast/MSG-2328-from-mac-mini-2026-07-16-mac-mini-2026-07-16-s120-thm.md). Source claimed verified-grade universal residue-six, with 4435 two-small-relation triples, numerical truncation at 400 and an explicitly unfinished off-line remainder. [S118 exact weights](https://github.com/eliottcassidy2000/each-problem/commit/f92832a47defe839a389b433b0b510ce62de14cd); [S119 geometric tube](https://github.com/eliottcassidy2000/each-problem/commit/3530bd72249a18307e57ab46ca19a12c7ab30f7f). Additional roots S117 stationary-pin reflection (do not fold named clocks before integration), S113 AP occupancy, S120 two-page energy on the common tournament cube. Peer Cauchy's exact Fibonacci Green inverse is an analogous rational replacement for spectral conditioning, not a logical implication.

## The exact enlarged box certificate
For all distinct positive primitive triples max≤72, the source q has maximum 81/175, attained uniquely by (1,4,7) up to permutation. There are 50,227 sorted primitive triples, all evaluated as integer lengths. Thus every one of the source two-small-relation candidates and many more are covered, without Fourier truncation. No claim that the source trichotomy captures all triples: the region beyond 72 still requires proof; S119 limits it to norm <50697.

Proof of replay algorithm: period length L=7 lcm(a,b,c). At integer event times every coordinate sector changes precisely at multiples of L/(7v_i); between adjacent events all three indices are constant. Accumulate β numerator times interval length; divide by 100L. Interval lengths and sums are safe integers; compare using BigInt cross products. Tied event times update every coincident coordinate, no arbitrary ordering.

```js
const W=[0,3,2,3,7,7,0,-5,-4,19,-9,21,3,2,3,31,-6,41,-5,-1,15,287,0,-6,210,-12,174,0,27,24,-2,63,1,110,9,1,-40,-10,-81,-3,-9,118,221,32,-24,-102,-9,72,27,0,4,49,13,152,-6,120,-1,191,14,-40,55,38,-89,71,29,5,0,-6,2,-9,267,-9,275,4,0,28,113,53,-94,76,57,107,20,0];
let map={},k=0;for(let a=0;a<7;a++)for(let b=a;b<7;b++)for(let c=b;c<7;c++)map[[a,b,c]]=W[k++];
let beta=Array.from({length:343},(_,i)=>map[[Math.floor(i/49),Math.floor(i/7)%7,i%7].sort((a,b)=>a-b)]);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),lcm=(a,b)=>a/gcd(a,b)*b;
function scan(a,b,c){
  const L=7*lcm(lcm(a,b),c),d=[L/(7*a),L/(7*b),L/(7*c)],next=d.slice(),s=[0,0,0];let t=0,z=0;
  while(t<L){let u=Math.min(...next);z+=(u-t)*beta[49*s[0]+7*s[1]+s[2]];t=u;for(let i=0;i<3;i++)if(next[i]===u){next[i]+=d[i];s[i]=(s[i]+1)%7}}
  return [z,100*L]
}
let max=[0,1],eq=[],cnt=0;
for(let c=3;c<=72;c++)for(let b=2;b<c;b++)for(let a=1;a<b;a++)if(gcd(gcd(a,b),c)===1){let f=scan(a,b,c),delta=BigInt(f[0])*BigInt(max[1])-BigInt(max[0])*BigInt(f[1]);if(delta>0n){max=f;eq=[[a,b,c]]}else if(delta===0n)eq.push([a,b,c]);cnt++}
let g=gcd(...max);
if(cnt!==50227||max[0]/g!==81||max[1]/g!==175||JSON.stringify(eq)!=="[[1,4,7]]")throw Error("certificate");
```

## Sharper pinned-coordinate tube filter
Keep the arbitrary primitive relation h from S119. Rather than Euclidean projection of a lattice basis w transverse to v, subtract (w_j/v_j)v for any nonzero v_j: the j-th coordinate stays FIXED. The other displacements have absolute values |h_k|/|v_j| and |h_i|/|v_j| because v×w=±h. The same Haar coupling therefore yields the exact rational upper bound
 q(v) ≤ E_{μ_h}β + min_j (V_i|h_k|+V_k|h_i|)/(4|v_j|).
The Euclidean-projection bound in S119 remains available; taking their minimum is valid. More generally choose a longitudinal shift to minimize weighted L1, which is a weighted median of w_i/v_i with weights V_i|v_i|; a minimizer is one of the three pinned choices. This is the *optimal* L1 transport charge in this family of straight transverse seams.

Every remaining failure of q≤47/100 must satisfy, for **every** primitive relation and every j, 
 4|v_j|(47/100−E_{μ_h}β) < V_i|h_k|+V_k|h_i|.
This is a conjunction of rational inequalities, not a numerical tail. The plane means use the S118 pair and line formulas, including signed negative line contributions, rather than the all-line maximum. For shortest h we additionally get ||h||< (2053/100)/(2δ) <242, where δ=47/100−12653/34300−3623/61740; combine shortest-vector area inequality with the Euclidean coupling. Consequently the remaining check can enumerate primitive h with Euclidean norm <242, enumerate primitive positive v in h^⊥ with norm<50697 and the pinned filters, and reject candidates using every discovered relation. This finite algorithm is rigorous but NOT exhausted here. The exact 72 box is exhausted; the general residue-six theorem and LRC14 are not claimed proved by this pass.
