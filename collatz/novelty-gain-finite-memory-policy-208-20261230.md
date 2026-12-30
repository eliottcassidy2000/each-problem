# A finite-memory inverse policy improves the Collatz gain-tail lower exponent to 2.08

2026-12-30. Follow-up to the shortest-odd policy (exponent about 2.23422) and its quantitative novelty holes in https://github.com/eliottcassidy2000/each-problem/commit/a1b20cd20df6179805ced5b0d1f519ef6d497258.

Let q=3^8=6561,d=q/3. State r is the current ternary residue mod q. Stop on 3|r. Otherwise choose an even delay e in {0,2,4,6,8} if r=2 mod3, odd e in {1,3,5,7,9} otherwise, then one odd inverse. The gain is g_e=3/2^(e+1). The next state is uniform among w,w+d,w+2d, w=((2^(e+1)r-1)/3) mod d. This holds conditionally on the entire history: the step consumes one fresh ternary digit, leaving Haar-uniform higher digits. No competing branches are multiplied as independent probabilities.

There is a positive weight H_r for every unit r, zero on killed states, with a chosen policy e(r), such that at exponent s=52/25=2.08
  g_e^s * (H_w+H_(w+d)+H_(w+2d))/3 >= (10004/10000) H_r.
All 4374 unit-state inequalities were verified by integer arithmetic; minimum numerical ratio was 1.000439868. For reproducibility below, floating point only proposes a policy and weight. The final check is exact and suffices irrespective of how the proposal is obtained.

## Tail proof
Under this policy let Z_n be cumulative gain. Killed trajectories have zero weight thereafter. Stop at the first live crossing Z_n>t, t>=1. On the unhit live part expectation of Z_n^s H_(r_n) grows by factor >=1.0004 per unabsorbed step. More explicitly the stopped discounted process lambda^(-min(n,tau)) Z_(min(n,tau))^s H_(r_(min(n,tau))) is a submartingale, with lambda=10004/10000 and tau the hit time; killed weight zero. For live unhit trajectories the discounted expectation is at most lambda^-n t^s max H, tending to zero. A hit overshoots by no more than 3/2; its discounted weight is therefore at most ((3/2)t)^s max H. Consequently, averaging over the original Haar residue,
  pi(G>t) >= P(policy hits t) >= (sum H/(q max H)) ((3/2)t)^(-s).
The computed H has sum 1201930157313956, max 162397907563032; ratio >0.001. Thus pi(G>t) >= 0.001*((3/2)t)^(-2.08), uniformly for t>=1. The squared-gain upper bound t^-2 remains separate. This is a lower bound on inverse maximum gain, not on ordinary Collatz convergence.

## Exact certificate generator and verifier (plain JS)
```js
const q=3**8,d=q/3,s=52/25;
let H=Array.from({length:q},(_,i)=>i%3?1:0),P=Array(q).fill(-1);
for(let k=0;k<300;k++){
  let avg=Array.from({length:d},(_,i)=>(H[i]+H[i+d]+H[i+2*d])/3),V=Array(q).fill(0);
  for(let r=1;r<q;r++)if(r%3){
    let e0=r%3===2?0:1;
    for(let e=e0;e<=e0+8;e+=2){
      let w=((2**(e+1)*r-1)/3)%d;
      let z=(3/2**(e+1))**s*avg[w];
      if(z>V[r]){V[r]=z;P[r]=e}
    }
  }
  H=V.map(x=>x/V[2]);
}
H=H.map(x=>BigInt(Math.round(x*1e10)));
const D=10n**12n;
const K=[2324180316568n,549702140213n,130012478291n,30749824813n,7272776724n,1720116507n,406832343n,96221711n,22757820n,5382551n];
for(let e=0;e<K.length;e++)
  if(K[e]**25n*2n**BigInt(52*(e+1))>D**25n*3n**52n)throw Error("gain bound");
for(let r=0;r<q;r++){
  if(r%3===0){if(H[r]!==0n)throw Error("killed");continue}
  if(H[r]<=0n)throw Error("positive");
  let e=P[r],a=2**(e+1)*r-1;
  if(e<0||e>9||a%3)throw Error("illegal");
  let w=(a/3)%d;
  if(10000n*K[e]*(H[w]+H[w+d]+H[w+2*d])<10004n*3n*D*H[r])throw Error("weight "+r);
}
let S=H.reduce((a,b)=>a+b,0n),M=H.reduce((a,b)=>a>b?a:b,0n);
if(1000n*S<=BigInt(q)*M)throw Error("constant");
console.log("verified",String(S),String(M));
```

The finite-memory policy improves the earlier single-state exponent and shows that the discrepancy between first-moment branch counting and actual deterministic gain selection need not cost 0.234 in the exponent. It does not yet prove exact exponent 2.
