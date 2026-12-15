# The wheel-3 seam obstructs CRT gluing even at individually viable endpoints

Use the signed phase state (c,g,t) with next gap g+epsilon(c+1) and next label t+next gap. A clean route mod 3p requires the same signs at both factors and nonzero labels in both. Combine the [two wheel-3 core channels](https://github.com/eliottcassidy2000/math/blob/2259cc9168ea93267c9d91d6eb121dfaafca31fa/research/gilbreath_wheel_three_exact_two_state_clean_core_20261215.md) and the [symbolic prime collars](https://github.com/eliottcassidy2000/math/blob/eae43e98a04d699bdbf1f32659aac8c391da9986/research/gilbreath-clean-wheel-prime-collars-symbolic-classification.md).

## Exact three-step count

Fix phase c=0 modulo 3p and start at the mod-3 core state (g,t)=(0,s) for s=+1 or −1. For every prime p≥17, there are **exactly 4p−14** such CRT states that are permanently viable in both time directions on each projected wheel separately, but have no clean three-step route on the joint wheel. Of these, 2p−6 are dead after one step, and the other 2p−8 first become dead after three steps.

Indeed, at phase zero the p-collars allow a pair (g,t) precisely when t is outside {0,g,2g} (forward only excludes zero, backward excludes all three). Modulo 3, the first sign has to be s. If the second sign is −s, it leads to (g,t)=(-s,s) at phase 2 mod 3, which loses its label at the third step, whatever the third sign. Thus to survive three steps the first two signs are s,s, and either third sign is allowed mod 3. Modulo p the first two successive labels are t+g+s and t+2g+4s. The two possible third labels differ by 6, so whenever both forced labels survive, at least one third label is nonzero.

The two death lines t=−g−s and t=−2g−4s each miss the permitted region at exactly three points by intersecting t=0,g,2g. On the second, the forbidden gap values are −2s,−4s/3,−s; all are distinct at p≥17. On the first they are −s,−s/2,−s/3, also distinct. Their mutual intersection (g,t)=(-3s,2s) is permitted. Hence there are p−3 first-step deaths and p−4 additionally dying by step three per core state. None of the additional cases dies at step two, since the second sign −s gives a label four away from the forbidden zero mod p and is still clean mod 3 for that step. For p=17, joint start (c,g,t)=(0,0,16) is dead at step one, and (0,0,13) lasts two but cannot pass three. Each projected start admits clean paths of arbitrary length forwards and backwards, so for any length ≥3 one may choose a separate projected endpoint by following such a path and combine the endpoints by CRT; the paths do not lift.

## Exact macro-step to test next

At a phase c≡0 mod 3 with wheel-3 core label s, any clean three-step route has signs (s,s,epsilon) and flips s. Over p, write the initial pair as (g,t). Then
```
g' = g + s(2c+3) + epsilon(c+3)
t' = t + 3g + s(5c+7) + epsilon(c+3)
```
with intermediate p-label tests t+g+s(c+1)≠0 and t+2g+s(3c+4)≠0, and t'≠0. This keeps the one-bit channel and the shared sign, so it is an exact description of the joint wheel over a core-to-core block. It makes no claim about actual prime occurrence.

## Exact finite replay
```js
function replay(){
const out=[];for(const p of [17,19,23,29,31,47,101]){const mod=(x,m)=>(x%m+m)%m;
const P=3*p,bin=Array(4).fill(0);for(const s of [-1,1])for(let g=0;g<p;g++)for(let t=1;t<p;t++){
if(t===g||t===2*g%p)continue;
const G=[0,1,2].map(k=>g+k*p).find(j=>j%3===0);
const T=[0,1,2].map(k=>t+k*p).find(j=>j%3===mod(s,3));
let R=[[G,T]];for(let j=1;j<=3;j++){
R=R.flatMap(([v,l])=>[-1,1].map(e=>{let h=mod(v+e*j,P);return [h,mod(l+h,P)]}))
.filter(([_,l])=>l%3&&l%p);
if(!R.length){bin[j]++;break;}}}
if(String(bin)!==String([0,2*(p-3),0,2*(p-4)]))throw Error(p+":"+bin);
out.push([p,bin]);}
return out;
}
console.log(replay());
```

## Atlas and archive tests
The [finite transfer seam card](https://github.com/eliottcassidy2000/abstract-structures/blob/334667a4129076e198ceaa2043a9a281e0f4e5f0/abstract-concepts/finite-transfer-cost-separability-and-seam-matching.md) distinguishes a common seam from independently minimized end costs. The new lost mark is the whole sign word, already visible in the first forced two letters.
- [Log-periodic cusp](https://github.com/eliottcassidy2000/math/blob/2d90776cdd61a5a79f3bba75715a4a6517f73faf/05-knowledge/results/shannon_log_periodic_cusp_phase_and_inverse_envelope_20261211.md): optimization need not average away a phase. The mod-3 phase here fixes the two signs before any cost minimization.
- [Intransitivity hypergraph](https://github.com/eliottcassidy2000/math/blob/62430ddb33e685494ae50f00d05e24c837bb3e02/01-canon/theorems/THM-4803-intransitivity-is-the-relation-modulo-its-modular-tree-and-a000568-from-the-prime-cycle-index-census.md): the cyclic triples forget prime-node dualizations. A common sign sequence cannot be reconstructed from separate factorizations that have each discarded their choices.
- [Collatz carry cocycle](https://github.com/eliottcassidy2000/math/blob/f0b6e24d1f82a38b04b1bf2391e37aaa1e1e1a79/01-canon/theorems/THM-4604-collatz-words-are-the-reducible-locus-carries-are-the-extension-cocycle-and-traces-only-hear-the-tuning.md): the trace forgets the carry that decides a merge; the CRT pair similarly needs the common word rather than its two projected optima.
