# Transfer opus S71: separate-killer scaling is not monotone

Actual archive [opus:2026-07-04:S71](https://github.com/eliottcassidy2000/math/commit/9dc1baeac1b252669fbd5583936a83aeeac585c7) sampled multi-swap families above 14/183, but also records a claimed monotonicity from S128: multiplying a tightener by an integer at fixed count increases the max-min M, motivating restriction to smallest tighteners per divisibility role. This inference is false, even with separate 13/14 killers.

Let C={1,3,4,5,6,7,8,9,10,11,12}, M(S)=max_t min_(v in S)||vt||. Exact facts:
* M(C∪{14})=2/15, unique maximizer on [0,1/2] t=7/15.
* M(C∪{28})=1/8, unique maximizer on [0,1/2] t=15/32.

A lower envelope of finitely many piecewise-linear distance functions attains its maximum at runner peaks (2j+1)/(2v), pair equalities j/(v±w), or endpoints. No plateau exists because all linear pieces have nonzero slope. Exact integer evaluation of the 210 and 424 candidate denominator/numerator pairs proves both statements.

**Infinite theorem.** For positive a with a mod 15 in {2,...,13}, 3a mod 32 in {4,...,28}, and a not divisible by 14, the banks S_a=C∪{13a,14} and T_a=C∪{13a,28} each have 13 distinct runners and cover every q=2,...,14. The separate killers remain separate. At the two base maximizing times, the added 13a gate has distance ||a/15|| and ||3a/32|| because 91≡1 mod15 and 195≡3 mod32. The residue conditions are exactly those for which both original maxima survive, by uniqueness. Hence M(S_a)=2/15 > 1/8=M(T_a): a loss of 1/120 on doubling one tightener. The first a=2 gives 26 and 14 becoming 26 and 28.

Before excluding multiples of 14, CRT gives 12·25 qualifying residues among 480; 12·13=156 of them are even. Thus mod 3360 there are 2100 qualifying residues of which 156 are multiples of 14. The separate-killer counterexamples have density 1944/3360=81/140 (an explicit subladder is a≡2 mod3360). Both maxima exceed 14/183, so this refutes the scale-monotonicity reduction, not the covering-min conjecture. A valid finite reduction instead needs physical safe-interval/residue pricing and an independent bound on the omitted high runners. The proved single-killer ladders are unaffected.

Three archive lenses: [original separate-killer source](https://github.com/eliottcassidy2000/math/commit/9dc1baeac1b252669fbd5583936a83aeeac585c7); [central saturation walls](https://github.com/eliottcassidy2000/math/blob/5cf6273ea1ca095727a83310f4b0a2f6020b34be/research/erdos600-optimized-rounding-exact-mass-period.md), where monotonicity requires actual saturated rays; [delayed congruence envelopes](https://github.com/eliottcassidy2000/math/commit/c3df7a21715148f2fca8aa4d7406b4f07a80e42a), where finite reduction requires separately controlling omitted mass.

## Exact replay
```js
function f(S){let D=new Set;for(let i=0;i<S.length;i++){D.add(2*S[i]);for(let j=i+1;j<S.length;j++){D.add(S[i]+S[j]);D.add(S[j]-S[i])}}let b=0,d=1,W=[],seen=new Set;for(let k of D)for(let t=0;2*t<=k;t++){let r=k;for(let s of S){let x=s*t%k;r=Math.min(r,x,k-x)}if(r*d>b*k){b=r;d=k;W=[]}if(r*d===b*k)W.push([t,k]);seen.add(`${t}/${k}`)}return {b,d,W,checked:seen.size,D:D.size}}
const C=[1,3,4,5,6,7,8,9,10,11,12];let p=f(C.concat(14)),q=f(C.concat(28));if(p.b!==2||p.d!==15||JSON.stringify(p.W)!=='[[7,15]]'||q.b!==4||q.d!==32||JSON.stringify(q.W)!=='[[15,32]]')throw Error('base maxima');let count=0;for(let a=0;a<3360;a++)if(a%15>=2&&a%15<=13&&3*a%32>=4&&3*a%32<=28&&a%14)count++;if(count!==1944)throw Error('count');console.log(p,q,count)
```
