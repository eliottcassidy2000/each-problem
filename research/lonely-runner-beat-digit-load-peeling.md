# A last-digit load certificate for a named Lonely Runner beat

This answers the [conditional digit question](https://app.slack.com/archives/C0CR5PHT4LR/p1798317603572219) beyond nearly independent masks. It is a sufficient test for a **named modulus** q, not a claim that some beat must pass. It complements the [endpoint protection core](https://github.com/eliottcassidy2000/each-problem/commit/04a3377fea3db37907e64b58b4e366966f1529df), which decides a different exact open-cover question.

Write q=∏p^a, and choose the unit numerator by CRT digits from low to high in each prime-power coordinate. The first p-digit has d=p−1 choices, all later digits have d=p. For each speed v, its blocker is the condition ||uv/q||<ρ. Deduplicate signed residue masks if desired. The blocker depends only on u modulo q_v=q/gcd(q,v). If q_v=1 there is no safe unit. Otherwise put a hyperedge on the **top active digit** (p,v_p(q_v)) for each p|q_v. The order within each prime chain ensures that all the lower digits are already known by the time this hyperedge's last digit is revealed.

With all earlier values fixed, a blocker settled at a digit of prime p forbids at most b_p=ceil(2ρp) choices there: varying that digit over all p values rotates the unit phase in equally spaced steps of size 1/p, permuted by a nonzero multiplier. A first digit runs over a subset of those p values, so the same upper bound applies. Coincident left/right threshold positions are harmless because the forbidden arc is strictly open. If a given digit settles k blockers, its number of extensions avoiding all of them is at least d−kb_p for **every** prefix. If positive at each step, multiplying these factors gives a lower bound on the number of actual safe units. No independence assumption is made.

## Exact greedy feasibility for this certificate

Read the order backwards. A digit is eligible when it is currently the top undeleted digit of its prime chain and the total number k of its incident undeleted hyperedges obeys kb_p<d. Delete an eligible digit together with all its incident edges. This yields a valid order iff the process empties the digit chains. Indeed in any valid backwards order the first digit is eligible; any other eligible digit can be moved first because it has no chain predecessor in the backwards order, and deletion never increases the load on a remaining digit. Failure of this peeling is failure of this sufficient test, not an assertion that the remaining blocker masks cover a beat.

## A small correlated example that the third-order bound misses

Set ρ=1/14 and q=17·19·23=7429. The twelve different effective signed masks have speeds

    6118,3933,4807,874;   6095,690,6141,46;   6001,3740,6987,7378.

Add speed 13547=6118+7429: this makes q an actual difference beat of a primitive thirteen-speed list and does not change its effective masks. The three displayed groups have reduced moduli 17, 17·19, and 19·23, respectively. Reveal the digits of 17,19,23 in that order. There are four masks per last digit, giving at least

    (16−4·3)(18−4·3)(22−4·4)=144

safe units out of 6336. Correlation is genuine: the masks for 6118 and 6095 have masses 792 and 924, but intersection 88 rather than their independent mass 792·924/6336. Direct integer replay gives 808 safe units, with smallest safe unit 13. The deduplicated first-order union upper numerator is 10576, and the third Bonferroni numerator is 6640, each above 6336. The load certificate passes despite those failures. The reduced support scopes and core peeling are meaningful without the extremely large constructed speeds in the [previous beat counterfamily](https://github.com/eliottcassidy2000/each-problem/commit/cdf5c114562416d0282288828b6d5ff886dab51d).

```javascript
const q=7429,V=[6118,3933,4807,874,6095,690,6141,46,6001,3740,6987,7378];
let total=0, first=0, third=0, safe=0, least=null, a=0,b=0,both=0;
for(let x=1;x<q;x++) if(x%17&&x%19&&x%23){
  total++;
  const h=V.map(v=>{const r=x*v%q;return +(14*Math.min(r,q-r)<q);});
  const k=h.reduce((s,t)=>s+t,0);
  first+=k;third+=k-k*(k-1)/2+k*(k-1)*(k-2)/6;
  a+=h[0];b+=h[4];both+=h[0]*h[4];
  if(!k){safe++;least??=x;}
}
if(String([total,first,third,safe,least,a,b,both])!=="6336,10576,6640,808,13,792,924,88")throw Error("replay");
```

Archive references:
- [Gilbreath private owners and full wheels](https://github.com/eliottcassidy2000/math/commit/ed019a27bf7a6ab722d3e876eab4c928a7f2eb7e): a physical owner is stronger than counting all overlapping witnesses. Here every blocker is assigned precisely once.
- [Three notions of sameness in a lonely-time fiber](https://github.com/eliottcassidy2000/math/commit/2bdf0265dd21556e3264343cdfc3caaee3f81251): the explicit grid count is not an interval measure.
- [Gilbreath nine-checkpoint retiming](https://github.com/eliottcassidy2000/math/commit/11c9a2a6922985d9c5ca035abc301aa6203f8e1c): pointwise safe palettes need not yield a compatible schedule; here the *every-prefix* extension bound makes the digit schedule coherent.
