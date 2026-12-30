# Exact annealed ceiling on worst-case ancestor potentials with adjusted virtual gaps
2026-12-30. The certified 18-gap exponent 0.67 is close to the intrinsic ceiling of the present one-step potential method. For every bounded positive unit-state function H on Z_3^× (in particular any finite modulus potential), suppose for all unit roots u
  sum_(1<=a<=A, legal child unit) (3/2^max(a,2))^s H((2^a u-1)/3) >= H(u).
Integrate over normalized Haar on the units. For a fixed a, the legal-unit-child condition restricts u to one of the two unit shores mod3 and, under that parametrization, the child ranges uniformly over all Z_3. Retaining unit children therefore costs exactly (1/2)*(2/3)=1/3 relative to the original unit Haar measure, with child distributed uniformly on units. Thus
  ∫ H <= (1/3) Σ_(a=1)^A (3/2^max(a,2))^s ∫H.
Cancelling gives the exact necessary bound F_A(s)>=1. This works for all bounded measurable positive weights and arbitrary memory in a residue coordinate, not just a particular finite optimizer. Similarly if the transfer includes fewer than all legal unit children, it only reduces this upper bound.

As A increases to infinity,
  F_inf(s)= [2(3/4)^s+(3/8)^s/(1−2^-s)]/3.
Both F_A and F_inf strictly decrease for s>0. At A=18 the root is approximately 0.6828505231 and the all-gap upper ceiling approximately 0.6830583727. These are numerical illustrations of the exact implicit root bounds, not certified decimals. An exact rational exclusion at s=.683 for A=18 follows, for example, by rounding each factor upward with scale 10^12 using integer powers; see replay below. Consequently the latest 0.67 certificate is already within ~0.013 of the one-step method's optimal possible exponent.

The same necessary bound applies to any fixed number of adjusted steps with a single endpoint potential: integrating the full positive linear transfer iterated k times multiplies the Haar integral by F_A(s)^k. Grouping fixed depths without changing the adjusted growth tariff cannot surpass this ceiling. This is not an upper bound on actual physical ancestor counts, because the uniform virtual adjustment at a=1 and insistence on odd-unit steps are features of the proof, not actual orbit growth. The exact physical two-step regrouping or a height-dependent adjustment could evade it. In particular the unadjusted all-gap mean factor is (1/3) sum_(a>=1) (3/2^a)^s, which has root 1; this method's loss is concentrated in making a=1 noncontracting at each individual step.

```js
const D=10n**12n;let total=0n;
for(let a=1;a<=18;a++){
 let num=D**1000n*3n**683n,den=2n**BigInt(683*Math.max(a,2)),lo=0n,hi=2n*D;
 while(lo+1n<hi){let z=(lo+hi)>>1n;if(z**1000n*den>=num)hi=z;else lo=z}
 total+=hi;
}
if(total>=3n*D)throw Error("exclusion failed");
console.log(String(total));
```
