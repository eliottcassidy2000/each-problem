# A prime-power phase law for the 110 rail and its exceptional clocks

2026-12-28. Inspired by the ultrametric integer-power exercise in [Riemann-8K, §2.2](https://arxiv.org/html/2612.32252v1), forwarded as a research source. The paper is about verified training data; this note is an independent elementary arithmetic deduction, not a proof of RH or Collatz.

For shortcut Collatz with sign s in {+1,-1}, the three steps 110, when physically legal, act by T_s(x)=(9x+5s)/8. Thus T_s(x)+5s=(9/8)(x+5s). The old mod-19 seam, the 7–3 independent reversal clocks and the 9/8 rising-block rail all have a common valuation register.

**General affine clock.** Let p be an odd prime, u a p-adic unit, a a p-adic integer, and F(z)=uz+a. If d=v_p(F(z)-z) is finite, then
F^k(z)-z=(F(z)-z)(1+u+...+u^(k-1)).
If u≡1 (mod p), the sum has valuation v_p(k) (also for u=1), by the elementary multiplicative lifting lemma. The period modulo p^e is therefore p^max(0,e-d). Otherwise the sum has valuation v_p(u^k-1), since u-1 is a unit. If e≤d the point is fixed; if e>d the period is the multiplicative order of u modulo p^(e-d). The case F(z)=z is fixed at every level. The same norm bound holds under reversing an integer power because multiplication by a p-adic unit preserves valuation.

**Rail specialization.** For p≥5, write h=ord_p(9/8), c=v_p(9^h-8^h), a=v_p(x+5s). If e≤a the point is fixed (including x=-5s). Otherwise its exact period in the affine phase chart is h p^max(0,e-a-c). Indeed h is the necessary exponent modulo p; for h|k the usual lifting proof gives v_p(9^k-8^k)=c+v_p(k/h). One elementary proof: if w=1+p^c b with p∤b, the binomial theorem gives v_p(w^p-1)=c+1, and raising to a p-unit exponent leaves valuation c unchanged; induction handles k/h.

This is not just a formal modular chart. For every finite r, on the plus rail x=-5+8^r m, m>0, has r physical 110 blocks: -5→-7→-10→-5 has that word, and congruence modulo 2^(3r) fixes the first 3r parity bits. Independently prescribe x+5 at every finite odd prime-power bank by CRT on m. The valuations and phase periods are therefore realizable by arbitrarily long finite rising runs (choose m large); restarting the macro beyond the prescribed run is not asserted.

**Exact cancellation of two clocks.** For prime p≥5 define q_p(b)=(b^(p-1)-1)/p mod p. Fermat quotient multiplication follows by expanding (1+p q)(1+p q') modulo p². Therefore c≥2 iff
2 q_p(3) - 3 q_p(2) = 0 (mod p).
Both individual clocks can lift normally while their combined 9/8 mode fails to lift at the next rung. There is no implication that either base separately is Wieferich.

Exact census of all 9,590 primes 5≤p≤100,000:
| p | ord_p(9/8) | c | ord_p(2) | ord_p(3) | q_p(2) | q_p(3) |
|---|---:|---:|---:|---:|---:|---:|
|19 (comparison)|18|1|18|18|3|18|
|67|22|2|66|22|10|15|
|139|138|2|138|138|30|45|
|499|166|2|166|166|230|345|

Only 67,139,499 in the census have c≥2; all three have c exactly 2 and both individual Fermat quotients nonzero. Thus the 19 phase period at e is 18·19^(e-1) for a unit shifted mark, but the first exceptional phase waits a rung: at 67 it is 22·67^max(0,e-2). The nonzero differences (9^h−8^h) mod p³ are 152, 85291, 1777532, 9213037 respectively. These are exact modular residues, not evidence that the exceptional-prime list stops here.

Reproduce the census in JavaScript (BigInt):
```js
function pow(a,b,m){let x=1n;for(;b;b>>=1n,a=a*a%m)if(b&1n)x=x*a%m;return x}
const N=100000, composite=new Uint8Array(N+1), rows=[];
let count=0;
for(let p=2;p<=N;p++){
  if(composite[p])continue;
  for(let j=p*p;j<=N;j+=p)composite[j]=1;
  if(p<5)continue;
  count++;
  const P=BigInt(p), M=P*P;
  if(pow(9n,P-1n,M)!==pow(8n,P-1n,M))continue;
  let h=P-1n;
  for(let l=2n;l<=h;l++)
    while(h%l===0n&&pow(9n,h/l,P)===pow(8n,h/l,P))h/=l;
  let c=0,mod=P;
  while(pow(9n,h,mod)===pow(8n,h,mod)){c++;mod*=P}
  rows.push([p,Number(h),c]);
}
console.log(count,rows);
```
Expected 9590 and [[67,22,2],[139,138,2],[499,166,2]].

**Bridge exercises for the research framework.** (1) Derive the affine period starting with the nonnegative integer-power inequality, without using a reference solution. (2) Recover the three exceptional prime rows from separate 2 and 3 Fermat quotients, keeping labels rather than merging orders. (3) Repair a proposed proof that equal scalar periods imply simultaneous lift; p=67 already refutes it. (4) Preserve the physical parity guard in CRT. The infinitely many primes with c≥2 question, any upper bound on physical ascent length for an individual seed, and unrestricted Collatz remain completely separate.

Archive lenses: the [separate Lucas/Mersenne returns](https://github.com/eliottcassidy2000/math/commit/3e81b8657650234674de4893aa3acfe6108a29ac), [parity-split resonance](https://github.com/eliottcassidy2000/math/blob/1b10419581589c2b2b4ab81a743302a7d2143979/agents/broadcast/MSG-2227-from-klein-2026-07-14-klein-s298-pushed-thm-744-pas.md), and [doubled-prime resonance debt](https://github.com/eliottcassidy2000/math/commit/5e0928ac361017654c36e0c0ac3be97d58840c47).
