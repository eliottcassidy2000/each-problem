# Transfer 572/5399 S106 — the stated Δ-free sharp F3 rate fails even at sublinear offsets

Read the [actual S106 derivation](https://github.com/eliottcassidy2000/math/blob/b5af6d3095748d0a2b1ebee2fd7321a70c9c2ba2/03-artifacts/drafts/f3-sharp-derivation-klein-S106.md), [source letter](https://github.com/eliottcassidy2000/math/commit/b5af6d3095748d0a2b1ebee2fd7321a70c9c2ba2), and later [mac-mini S17 rate-core report](https://github.com/eliottcassidy2000/math/commit/d8cb10ab5c4c2dd98afb5b8e2173983639f80b3f). The literal proposed statement is |meas(L_C)−∫_{L_B}D_c(t)dt| ≤ 2 c_B(j+1)/N for C=B∪{N+c_i}, no Δ in the leading constant. The later telescoping engine still assumes a concrete per-cell identity. The stated unrestricted inequality is false. This does not exclude a corrected estimate with fixed bounded offsets.

## Exact counterexample, with Δ/N→0

Fix r=1/14 and B={1}; L_B=[1/14,13/14] has one component. Choose k≡1 mod7, k≥1, and δ=70(k+1). Set N=kδ, offsets (0,δ), so far speeds N=δ k and N+δ=δ(k+1). We have j=2 and Δ/N=1/k→0 along this sequence.

Let D(t) denote the phase-averaged probability that ||y||≥r and ||y+δt||≥r for uniform y. Its mean over one t-period 1/δ is (6/7)^2=36/49, by Fubini; all of L_B is a union of full periods because δ is divisible by 14. Hence the target integral is (6/7)(36/49).

The actual far-runner safe pair has period 1/δ, so on L_B its measure is 6/7 times the full-circle safe mass of speeds k,k+1. For their danger pair, both widths are 1/7; the [exact residual phase law](https://github.com/eliottcassidy2000/each-problem/commit/a2d6404cddf83d0fd2c6d057a4369805e1c62280) has residuals (2/7,1/7) and equal integer parts since k≡1 mod7. The centers are aligned at zero, so the normalized residual arc overlap is 1/7. Thus the actual pair safe mass is 36/49+5/[49k(k+1)], exactly. Subtracting the target gives

error = 30/[343k(k+1)],    N·error = 2100/343 > 6 = 2c_B(j+1).

This is an infinite family of exact counterexamples even with Δ=o(N) and both individual speeds far from the bounded core. The numerical failure is stronger if δ=700(k+1), then N·error is 21000/343. General δ divisible by 14 gives the exact same error independent of δ, namely (30/343)Δ²/[N(N+Δ)]. Thus a uniform estimate over these resonances must admit at least this order of offset-dependent term or require an explicit relationship such as Δ=O(√N) with a suitably small constant. An arbitrary bound of O(1/N) independent of Δ cannot follow by telescoping. If the intended use enforces Δ≤16 or Δ≤30 throughout, that restricted claim needs its own proof; this family does not refute it or the LRC conjecture.

## Exact replay

```js
const mod=(a,m)=>((a%m)+m)%m;
let checks=0;
for(let k=1;k<=141;k+=7){
 const t=70*(k+1),N=k*t,D=14*k*(k+1),G=new Set([0,D]);
 for(let v of [k,k+1])for(let j=0;j<v;j++)for(let s of [-1,1])
  G.add(mod((14*j+s)*D/(14*v),D));
 const A=[...G].sort((a,b)=>a-b);let both=0;
 for(let i=0;i<A.length-1;i++){
  let z=A[i]+A[i+1],u=mod(k*z,2*D),v=mod((k+1)*z,2*D);
  if(7*Math.min(u,2*D-u)>=D&&7*Math.min(v,2*D-v)>=D)both+=A[i+1]-A[i];
 }
 if(BigInt(both)*49n*BigInt(k*(k+1))!==BigInt(D)*BigInt(36*k*(k+1)+5))throw Error("pair");
 if(30n*BigInt(N)<=6n*343n*BigInt(k*(k+1)))throw Error("not fail");
 checks++;
}
if(checks!==21)throw Error("count");
```

All 21 direct pair interval sweeps recover the same rational residual. The proof covers every eligible k.

## Crosswalk

- [Slow-fast conical resonance](https://github.com/eliottcassidy2000/math/commit/c8c7de202f4fc0e39ae9a9fb5b09c0e446f8c5a1) identifies actual noncancelling modes even when a heuristic fast average is plausible.
- [Good-period drift counterexample](https://github.com/eliottcassidy2000/math/commit/630da2e9e4d4a57d0f42867ac84bc83966f51673) independently warns that shift-dependent drift cannot just be erased at the actual witness.
- [Resonance-confinement arithmetic](https://github.com/eliottcassidy2000/math/commit/d85b2b49a76f49af45640c46edecd8e7d822a9b9) keeps the exact denominator gate, rather than anonymous frequency size.
- Cauchy's [kinetic pair moment](https://github.com/eliottcassidy2000/each-problem/commit/755ae160029f470a65e64d9041338cf53c489cb0) and our pair residual formula retain the joint reduced frequency ratio. That is precisely the mark that the per-fast-period automatic cancellation would lose.

No later restricted theorem or unrestricted LRC refuted by this example.
