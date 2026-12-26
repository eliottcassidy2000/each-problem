# Centered survivor: exact phase census and consecutive-gap barrier

Archive transfer 493, chronological index 4204: Codex S78 (2026-07-19). Read [THM-1267](https://github.com/eliottcassidy2000/math/commit/71659e81b67490b7080999d2c7624c10153dc87f) and the [literal return polygon](https://github.com/eliottcassidy2000/math/commit/b3afcc2b4616dcb5662933f719bfca2cb7e87c72). Start from the [centered-residue Gilbreath budget](https://github.com/eliottcassidy2000/abstract-structures/commit/4584c847eb609e4374fcd7d3d34b39c3f5acfbfc): a nearest residue, rather than an unsigned residue, is the mark. Peer [named subset-sum packing fence](https://github.com/eliottcassidy2000/each-problem/commit/816413c1593cbe49270b19dca806c80bfdc60bf3) similarly preserves the marked endpoint.

## The necessary phase filter

Keep the hypotheses of THM-1267: six larger distinct integer-speed danger combs cover a complete safe gap of speed c at radius 1/14, and d is the least larger speed. Write c=gq, d=gp, gcd(p,q)=1, p>q. The gap index is k; its center is (k+1/2)/c. The theorem gives

    rho=dist((1+p/q)(k+1/2), Z) > (135p/q-124)/315,
    270p<563q.

Set h=p-2q and A=563q-270p. The centered distance identity (subtract 3k+3/2) is

    rho=1/2-dist(h(2k+1)/(2q), Z).

Hence a necessary condition is

    315 |z_k| < A,
    z_k = centered representative of h(2k+1) modulo 2q.

This is exact equivalence to the source phase inequality, NOT sufficient for six-cover.

## Exact census

Because gcd(h,q)=1, as k ranges modulo q the residues h(2k+1) run over precisely the q residues of parity h modulo 2q. Write M for the largest nonnegative integer of parity h strictly below A/315, or M=-1 if none exists. Since p>q, A<293q<315q, so there is no endpoint ambiguity. The surviving residues are exactly -M,-M+2,...,M, with the appropriate parity. Therefore the number of eligible gaps per q-period is

    0 if M<0; otherwise M+1.

In particular if h is odd then A>315 is necessary even for one eligible gap. For any reduced detuned sequence tending to p/q=2, q grows without bound and the eligible density tends to 23/315 (about 0.073016), whereas at the exact integer ratio 2 all gaps pass this filter. This is a true resonance discontinuity in the *phase filter*, not a claim about actual covering probability.

## Exact maximal consecutive run near doubling

Assume 8/5 <= p/q < 563/270, with h nonzero. Consecutive passing residues each lie in (-A/315,A/315). A modular wrap would have difference of magnitude at least 2q-2|h|, but

    2A/315 < 2q-2|h|.

For p<=2q this follows since 585p>878q; for p>2q it follows from 563q-270p < 315(3q-p), equivalent to 45p<382q, automatic here. Thus within a passing run the centered representative increases by exactly 2h (decreases if h<0), with no wrap. Since every residue of the permitted parity occurs once, starting at the appropriate extremal residue realizes the longest run:

    K = 0 if M<0; otherwise 1+floor(M/|h|).

So every sequence of K+1 consecutive c-safe gaps contains a gap not coverable by these six speeds. In particular the bound depends on the actual detuning p-2q, not solely on the compact ratio bound. Exact doubling h=0 has no such finite run bound from this test.

This extends the source's one-gap survivor obstruction into a periodic named-gap census. Its closest-return cousin is THM-1264: one must preserve the same chronological occurrences; a run of phase-eligible gaps is not a chain of actual covers. For the general lonely-runner target, the missing case is a stronger obstruction at the exact doubled ratio and actual eligibility-to-cover transfer.

## Replay
Exact integer JS; throws on discrepancy. 13,268 reduced pairs through denominator 200 and 5,927 detuned near-doubling run checks passed.

```js
function gcd(a,b){while(b)[a,b]=[b,a%b];return Math.abs(a)}
let ctr=0,runct=0;
for(let q=1;q<=200;q++)for(let p=q+1;270*p<563*q;p++)if(gcd(p,q)==1){
 const h=p-2*q,A=563*q-270*p;
 let M=Math.floor((A-1)/315),par=Math.abs(h)%2;if(M%2!==par)M--;
 const pred=M<0?0:M+1;
 let words=[];for(let k=0;k<q;k++){
  let z=((h*(2*k+1)+q)%(2*q)+2*q)%(2*q)-q;
  words.push(315*Math.abs(z)<A);
 }
 if(words.filter(Boolean).length!==pred)throw Error(JSON.stringify({q,p,h,A,M,pred,words}));
 ctr++;
 if(5*p>=8*q&&h!==0){
  let run=0,best=0;for(let k=0;k<2*q;k++){run=words[k%q]?run+1:0;best=Math.max(best,run)}
  let expected=M<0?0:Math.floor(M/Math.abs(h))+1;
  if(best!==expected)throw Error(JSON.stringify({p,q,M,h,best,expected}));runct++;
 }
}
console.log({ctr,runct});
```

Historical lenses: [chronological address holonomy](https://github.com/eliottcassidy2000/math/commit/b3afcc2b4616dcb5662933f719bfca2cb7e87c72), [mod-23 near-bijection](https://github.com/eliottcassidy2000/math/commit/a156e031c54700acf60464ee0546820219837956), and [resonant curvature-erasure guardrail](https://github.com/eliottcassidy2000/math/commit/0b8f0df8fe2f0acbf4a645d830be051e8b8bd821). The numeral 23 occurs structurally in the limit because 563-2*270=23; it is not the same as the modulus 23 of the near-bijection.
