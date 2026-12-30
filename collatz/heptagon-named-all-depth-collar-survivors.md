# Two ordinary integer addresses survive all virtual depths of the 17 collar

The 17 heptagon has *named* all-depth virtual survivors x=7 and x=9. These are ordinary positive integers as ternary addresses, not claims that either integer is the start of a positive 17 lift. For an actual start x=2q·2048^k−17 with k≥1 and x≡7 or 9 mod 3^r, if x≥4(9/2)^r, then every endpoint y_j of the 7k-step corridor has no smaller odd positive ancestor within j+r steps. In particular r=5k−1 always meets the height condition. More generally, any positive r can be enforced for fixed k by choosing q sufficiently large in one of two explicit CRT classes.

## Virtual survivor proof

Use the [seven-cycle suffix split](https://app.slack.com/archives/C0CR5PHT4LR/p1798662084228839). A founder with negative magnitude u and excess Δ has positive affine chart Z=(x+17)2^Δ−u, with u≤(102/5)2^Δ and Δ≥0. For clarity, any actual ancestor at exactly j=7k steps lifts to a negative magnitude u by the endpoint congruence mod 3^j, as in the [delayed record proof](https://github.com/eliottcassidy2000/each-problem/commit/4c8e81331e3203dd6cf79b2a7d9db8cbeddf46bb). Its slope is 2^Δ, and the negative pre-entry product bound in that proof gives 2^Δ≥5u/102 off the cycle. Since u≥21, this forces Δ≥1 there; the cycle founder at this exact depth is (17,0). The virtual grammar allows all compatible negative pre-entry paths, regardless of available k.

Evaluate at a=7 or 9. Every founder gives integral odd Z≥(a−17/5)2^Δ>0. If an extra inverse word of length t and total exponent K marks a (meaning divisibility by 3^t), then at a the reversed word consists of actual integral odd steps. Final divisibility entails all intermediate divisions because powers of two are units mod powers of three. Positivity holds at every inverse step on a positive odd integer whenever the step is integral. If its multiplier 2^(Δ+K)/3^t<1, its starting point w satisfies 1≤w<a+17. All positive accelerated paths from odd w<a+17 hit 1, and their largest odd site is 53. One checks only first arrivals at 1, since the further 1→1 step multiplies the slope by 4/3. As Z≤53 and a−17/5≥18/5, this forces Δ≤3. The complete possible founders through Δ=3 are (u,Δ,s)=(17,0,0),(33,1,5),(67,2,1),(131,3,5), where s counts negative steps to first entry. The targets Z at a=7 are 7,15,29,61; the smallest available multipliers from the bounded starts are 1,2,8/3,∞. At a=9 targets are 9,19,37,77; minima are 1,2,∞,∞. No mark. This is an all-depth proof using a finite deterministic forward test, not a long inverse-tree truncation.

## Physical height

For t≤r extra steps of an actual smaller ancestor, its multiplier s=2^(Δ+K)/3^t is either <1 or ≥1+3^(−t) (the two powers cannot agree for t>0). The normalized carry after the extra block is at most (3/2)^t−1 by summing the geometric series with all inverse exponents at least one. The ancestor is at least s(x−12/5−(3/2)^t). If s≥1+3^(−t), it exceeds x when x>(3^t+1)(12/5+(3/2)^t), which is less than 4(9/2)^r for 1≤t≤r. Thus a smaller ancestor would mark the root with a pure-slope word; congruence mod 3^r transfers that mark to a=7 or 9. Those addresses survive, a contradiction. Owners at depths ≤7k are handled by the fixed-depth heptagon comparison. Append the actual suffix to reduce any intermediate endpoint to the terminal. For r=5k−1 use (9/2)^5=59049/32<2048; the map q↦x mod3^r is bijective on a residue period.

## Replay

```js
const C=[17n,25n,37n,55n,41n,61n,91n], K=[0,1,2,3,5,6,7], F=[];
function T(x,sgn){x=3n*x+BigInt(sgn);let k=0;while((x&1n)===0n){x>>=1n;k++;}return [x,k];}
for(let u=17n;u<=163n;u+=2n){
 let h=u,b=0,s=0,visited=new Set();
 while(!C.includes(h)&&!visited.has(h)){
   if(s===2100)throw Error("unresolved endpoint");
   visited.add(h);const [v,k]=T(h,-1);h=v;b+=k;s++;
 }
 if(h!==C[s%7])continue;
 const d=b-11*Math.floor(s/7)-K[s%7];
 if(d>=0&&d<=3)F.push([u,d]);
}
if(F.map(([u,d])=>u+":"+d).join()!=="17:0,33:1,67:2,131:3")throw Error("founders");
for(const a of [7n,9n]){
 let max=0n;
 for(let w=1n;w<a+17n;w+=2n){
  let y=w,b=0,t=0;
  while(true){
   if(y>max)max=y;
   for(const [u,d] of F)if(y===((a+17n)<<BigInt(d))-u && 2n**BigInt(b+d)<3n**BigInt(t))throw Error("cheap hit");
   if(y===1n)break;
   if(t===1000)throw Error("unresolved positive orbit");
   const [v,k]=T(y,1);y=v;b+=k;t++;
  }
 }
 if(max!==53n)throw Error("height");
}
```

The [5–7 address 1 proof](https://github.com/eliottcassidy2000/each-problem/commit/ccbcc61da0353d66f3579c4f30ac2c248d732c02) motivated this finite-forward reduction. The [heptagon Haar obstruction](https://app.slack.com/archives/C0CR5PHT4LR/p1798662285142869) gives positive measure instead of named small addresses. Three archive mechanisms: [ternary tile inflation](https://github.com/eliottcassidy2000/math/commit/6c003c81d3a90bf2a7abc602970dbb3c68a59a9c) retains one fixed local blocker across depths; [named basis covers](https://github.com/eliottcassidy2000/math/commit/4911b554d3c21f7fc53873d766c2bec015fecdd4) separate a concrete witness from averaged mass; [reverse-Markov max gaps](https://github.com/eliottcassidy2000/math/commit/0be63cfa6bd5b8628b9d816a9e2390bce6a2f2b0) isolate the maximum rather than use a mean. No infinite bad positive Collatz orbit follows.
