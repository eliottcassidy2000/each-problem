# S6029 — sharp arbitrary balanced eight-phase perturbation of the 30-wheel

Source [Pisano phase left out of the prime wheel](https://github.com/eliottcassidy2000/math/blob/7aa86d85a019c1b5744e217af7c38e608234b470/05-knowledge/results/pisano_wheel_phase_gap_and_balance_20261209/README.md). It constructs a mirror-symmetric two-rate perturbation that flips 3↔7 at relative size O(t²), with first threshold terms t³/4+t⁴/8. We prove this mask is the **unique minimum sup-norm adversary even among all marginal-balanced, not necessarily mirror-symmetric eight-phase rates**, for every 0<t<=1/5. This is an independent-thinning theorem, not a predictive result for consecutive primes.

## Full marginal-balanced chart

In candidate order 1,7,11,13,17,19,23,29 modulo 30 the endings are (1,7,1,3,7,9,3,9). Arbitrary equal-ending marginal mass 2t means the eight rates are exactly

    t+z0, t+z1, t-z0, t+z2, t-z1, t+z3, t-z2, t-z3.

No reflection assumption. For any ordered ending pair a<b, its current numerator N_ab after summing missed laps equals the sum over all directed cyclic start/target positions of the endpoint rate product times the intermediate omission probabilities with sign + for a→b and − for b→a. The denominator 1−prod(1−r_i) is positive and common. Thus signs are decided by these exact degree<=8 polynomials.

On the cube |z_i|<=t³, 0<t<=1/5, the four derivatives of N_37 have strict signs (−,−,+,+). More explicitly each derivative divided by t² has leading coefficient (−4,−4,+4,+4) and all the remainder has absolute value <3, uniformly. In this same cube the signs of the five other currents do not change: for 13,17,39,79 their leading coefficient after dividing by t³ is +4 and remainder norm <4; for 19 it is −8 and remainder norm <7.

The finite polynomial certificate of these inequalities is supplied below. It is an exact interval-free rational coefficient bound; it makes no asymptotic assumption about t in the stated range.

## Optimality

For a sup-radius epsilon<=t³ the unique minimizer of N_37 is therefore z=(epsilon,epsilon,−epsilon,−epsilon), regardless of whether a mirror restriction was imposed. Those eight rates exactly recover the source's two Pisano phase groups p=t+epsilon and q=t−epsilon. Let X(t,epsilon) be the resulting N_37. At epsilon=0 its value is t^4(1−(1−t)^4)>0. At epsilon=t³ its leading term is −12t⁵ with absolute remainder <11t⁵ (same certificate). Hence exactly one root epsilon*(t) lies in (0,t³), and strict monotonicity proves:

- every marginal-balanced rate choice with sup deviation <epsilon* retains the entire orientation;
- at epsilon* there is exactly one point where an edge can tie, the mirror-symmetric source mask;
- at every radius between epsilon* and t³ that mask reverses 3↔7, while all five other edges retain their signs.

Thus epsilon*(t) is both the exact distance to the nearest orientation boundary and the infimum needed to reverse any edge. The minimizing mirror symmetry is *forced*, not assumed. The full current is still normalized by its positive denominator.

The analytic expansion can be continued: substituting in the source polynomial with p=t+epsilon,q=t−epsilon gives

    epsilon* = t³/4 + t⁴/8 − t⁵/16 − 5t⁶/32
               − 5t⁷/64 + 7t⁸/64 + 59t⁹/256 + 75t¹⁰/512
               − 7t¹¹/64 + O(t¹²).

To reproduce coefficients, the derivative in epsilon starts at −16t², so solve each successive coefficient of t^(j+2) by adding its current residual divided by 16 as the coefficient of t^j. The residue coefficients vanish through degree 13. This series calculation is separate from the uniform certificate on 0<t<=1/5.

## Exact coefficient bounds

Encode monomials in (t,z0,z1,z2,z3) by their base-16 exponent digits; degrees <=8 ensure no collisions. After substituting z_i=t³ v_i, |v_i|<=1, group the absolute monomial coefficients by total t-exponent. For derivatives subtract the known degree-two term, for strong currents the degree-three term, and for the critical corner substitute z=(t³,t³,−t³,−t³) and remove degree five. Evaluate absolute coefficient sums at t=1/5 using a common power of five. They increase with t, so strict bounds certify the whole cube. Values rounded *upward* are:

    derivative remainders after /t²   2.234,2.660,2.660,2.234
    other current remainders /t³     13:3.639 17:3.420 19:6.067 39:3.420 79:3.639
    corner remainder after /t⁵       10.261

The following replay checks with integer arithmetic, including the leading signs:

```js
const P=(v=0)=>new Map(v?[[0,v]]:[]),base=[1,16,256,4096,65536];
const add=(a,b)=>{let c=new Map(a);for(let [k,v] of b){let w=(c.get(k)||0)+v;if(w)c.set(k,w);else c.delete(k)}return c};
const scale=(a,v)=>new Map([...a].map(([k,x])=>[k,x*v]));
const mul=(a,b)=>{let c=P();for(let [k,v] of a)for(let [l,w] of b)c.set(k+l,(c.get(k+l)||0)+v*w);for(let [k,v] of [...c])if(!v)c.delete(k);return c};
const t=new Map([[1,1]]),z=base.slice(1).map(k=>new Map([[k,1]]));
const R=[add(t,z[0]),add(t,z[1]),add(t,scale(z[0],-1)),add(t,z[2]),add(t,scale(z[1],-1)),add(t,z[3]),add(t,scale(z[2],-1)),add(t,scale(z[3],-1))];
const E=[1,7,1,3,7,9,3,9];
function check(c,k,L){let e=Math.max(...Object.keys(c).map(Number));let v=0n;for(let [j,n] of Object.entries(c))if(+j>k)v+=BigInt(n)*5n**BigInt(e-(+j));if(!(v<BigInt(L)*5n**BigInt(e-k)))throw "bound"}
function accum(c,e,v){c[e]=(c[e]||0)+v}
for(let a of [1,3,7,9])for(let b of [1,3,7,9])if(a<b){
 let x=P();
 for(let i=0;i<8;i++)for(let h=1;h<8;h++){let j=(i+h)%8,sgn=E[i]===a&&E[j]===b?1:E[i]===b&&E[j]===a?-1:0;if(!sgn)continue;
  let f=scale(mul(R[i],R[j]),sgn);for(let k=1;k<h;k++)f=mul(f,add(P(1),scale(R[(i+k)%8],-1)));x=add(x,f)
 }
 let c={},corner={},gd=Array.from({length:4},()=>({})),lead=Array(4).fill(0),L=0;
 for(let [k,v] of x){let alpha=k%16,beta=base.slice(1).map(c=>Math.floor(k/c)%16),j=alpha+3*beta.reduce((s,x)=>s+x,0);
  accum(c,j,Math.abs(v));accum(corner,j,v*(-1)**(beta[2]+beta[3]));
  if(j===3)L+=v;
  for(let i=0;i<4;i++)if(beta[i]){accum(gd[i],j-3,Math.abs(v*beta[i]));if(j===5)lead[i]+=v*beta[i]}
 }
 if(a===3&&b===7){if(lead.join()!=="-4,-4,4,4"||corner[5]!==-12)throw "lead";
  for(let g of gd)check(g,2,3);
  check(c,5,11)
 }else {if(L!==(a===1&&b===9?-8:4))throw "lead";check(c,3,a===1&&b===9?7:4)}
}
```

No statistical claim is made about actual primes, or nonperiodic thinnings. The argument determines optimal local eight-phase perturbations, not arbitrary controls varying with lap.

## Dictionary

S6026's real positive repair metric is optimal among all positive metrics, not merely the chosen symmetric one. Here reflection symmetry is similarly an extremizer forced by the named gradient signs, not an input. S6024's positive coefficient margin likewise uses equality to force an exact support closure. S6025's fixed-slope clocks retain hidden translations after coarse quotient; here the weak edge is the named phase-sensitive output left invisible by the equal ending marginals. The recent nonconsecutive-center omission result uses disjoint-rail bookkeeping; the current polynomial counts actual cyclic gaps and avoids double-counting by assigning each missed lap its physical omission factor. The next arithmetic obstacle is to bound actual prime-phase variation at the O(t³) scale, not to fit a uniform marginal.
