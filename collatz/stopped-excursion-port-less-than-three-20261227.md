# Full proper excursion port product <3: double-use 3-unit sieve

Strengthen the [zero-surplus proof](https://github.com/eliottcassidy2000/each-problem/commit/86d14f70e1c012689d1bc505e6b47a45abe72f40) by retaining the 3-unit condition in the valuation-word residue counts, as in the independent [odd-index proof](https://github.com/eliottcassidy2000/each-problem/commit/d9ecb147822914a2e7ce4a028a9b6c99b543ae90), AND in the harmonic shell ordering.

For E<n, each residue modulo 2^(E+1) has exactly R=2^(n-E-1) representatives in [1,2^n], in arithmetic progression of step coprime to 3. At most ceil(2R/3) are 3-units because any consecutive triple has exactly one divisible by 3. For E>=n, take R=1. All but the possible first odd in the actual orbit are 3-units. Therefore the earlier v(n,r) decreases to
v_3(n,r)=r+1+sum_{E=r..K} binom(E-1,r-1) ceil(2 max(1,2^(n-E-1))/3).
Here +1 pays for the possible initial nonunit, r pays stopped shift, K is computed as before. This bounds all odd shell visits, so the 3-unit harmonic majorant of the earlier proof remains valid with another harmless 1/L exceptional charge:
1/L+(1/3)log(1+3v_3/(L-3)), L=2^(n-1).

Apply the same fifth-degree majorant, round z upward to 2^-50, choose r in [floor(n log_3 2)-10, floor(n log_3 2)+10], and sum n=25..600. Exact replay gives <2.596800. The prior tail <.002843 applies unchanged because it uses the unsieved residue count, as does the prior first-entry suffix <.689864 from 2^24. Hence the full proper excursion odd charge <3.289507<3 ln3. Consequently its port product is **<3**, rather than merely <4. The zero-surplus value-floor window E<=2l persists.

More sharply, on the E=2l diagonal, the deep end necessarily exceeds (4/3)^l/3. Thus any *actual* proper excursion deep end u_l <= (4/3)^l/3 must undercut E=2l (i.e. E<=2l-1), by 2^E=3^l u_l P and P<3. Relative to L297's sufficient value-floor threshold t(l)=(4/3)^l/2, the unresolved diagonal alias can only lie in (2t(l)/3,t(l)). This is a typed interval separation, not exclusion of actual deep ends or repair of the known length-22 undercut.

Reproduce by changing the inner sum of the [full exact replay](https://github.com/eliottcassidy2000/each-problem/commit/86d14f70e1c012689d1bc505e6b47a45abe72f40) to:
```js
let comb=1n,sum=BigInt(r)+1n;
for(let e=r;e<=K;e++){
 if(e>r)comb=comb*BigInt(e-1)/BigInt(e-r);
 let reps=n-e-1>=0?2n**BigInt(n-e-1):1n;
 sum+=comb*((2n*reps+2n)/3n); tests++;
}
// all subsequent harmonic majorant code unchanged.
if(num*1000000n>=2596800n*den)throw Error("finite");
```
Exact output upper 2.596799454..., 1,409,676 term checks. Full tail and suffix proofs are inherited unchanged.

Archive lenses: the [shared-summand marking](https://github.com/eliottcassidy2000/math/commit/4950589d056a64f8807774cf7da893dcafcd63a0) distinguishes the missing terminal from ordinary representatives; [composition-balanced dyadic blocks](https://github.com/eliottcassidy2000/math/commit/0b54bf74cb4535a8e4a6b40c5cdfec16fcfe60a6) controls valuation words; [reciprocal odd log cumulants](https://github.com/eliottcassidy2000/math/commit/5ce9e76d23b04a4260bf07f2a97cd9074ba7d144) link shell sums to port product. The sieve has two distinct valid uses here: count possible starts within a word's arithmetic progression, then order distinct physical states within a shell.
