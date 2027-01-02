# Transfer 2546 — Repair the two-far true-gap census, and exact spreading-reversal bank

Source [mac-mini S25](https://github.com/eliottcassidy2000/math/commit/4143c4b079a54ee3ed5335762cad69080e5f8c20), actual [wide witness-floor script](https://github.com/eliottcassidy2000/math/blob/4143c4b079a54ee3ed5335762cad69080e5f8c20/04-computation/lrc14_witness_floor_WIDE_macmini_S25.py) read. Its witness-attainment result is separate from the unproved G2 spreading lemma; this is not a new Lean build.

Define G2(E,P) as the Lebesgue measure of times x∈[0,1] at which all ||p x||≥1/14 for p∈P and the cyclic maximum gap of {e x mod 1:e∈E} is strictly greater than 1/7.

## 1. Audit the actual archived sampling code

For each k the script sets base=list(range(k−1)) and constructs a nominal two-far bank base+[16,20]. This has k+1 offsets, so the later len(E)!=k guard **skips that test entirely**. The twice- and thrice-dilated banks also all fail its primitive-gcd guard. Its spread list has only ten entries, so only k=10 gets a spread row. Consequently the reported valid wide evidence in this script consists of four single-far heights (15,18,22,30) per size plus the one spread row at k=10, not an actual multi-far census. This is a sampling issue, not a counterexample to the witness floor.

Repair the length by using base=[0,...,k−3] and append distinct a,b∈[15,30]. For every k=10,11,12 exhaust all 120 pairs, with the script's same P. The exact minima are:

| k | P | consecutive G2 | minimum corrected two-far G2 | attaining appended pair |
|---|---|---|---|---|
|10|{1,11,12}|19/49|1169699/2382380|15,17|
|11|{1,12}|3193/8820|4657564/9258795|20,21|
|12|{1}|10358/24255|532667/974610|21,24|

All 360 repaired rows are strictly above their consecutive references and the stated floor 14249/252252. Thus the originally skipped bank does indeed pass when corrected and expanded, within these fixed cores and finite heights. It is not a proof for arbitrary wide configurations.

## 2. The literal spreading monotonicity fails

In that same repaired bank the coordinatewise spread operation b→b+1 with a fixed has 143 strict *decreases* among 315 valid adjacent comparisons. For example k=12,P={1}, E=[0,...,9]∪{15,20} versus E′=[0,...,9]∪{15,21} yield

G2(E,P)=303/490,
G2(E′,P)=120635/217854,

so spreading the final offset by one reduces G2 by exactly 35197/544635, about .0646. Both clear the consecutive floor. This rebuts a monotone spreading lemma understood as arbitrary coordinatewise spreading, not the logically weaker global conjecture that the consecutive shape minimizes G2. The distinction is important: a greedy monotonicity proof cannot simply be substituted for the global extremal question.

## 3. Exact grid and replay

All speeds and differences are at most 30. Use L=14 lcm(1,...,30)=32607253879200. Phase-wrap boundaries, P clearance walls, and pair oriented-distance walls (m±1/7)/(e−e′) have integer positions in this grid. The maxgap functional is continuous across phase-order ties; a strict 1/7 threshold crossing can occur only when some pair's oriented circular gap equals 1/7. Therefore between the listed walls the witness indicator is constant, even if two interior order positions swap. Alternatively one can also split at all pair collisions, which I independently did for the displayed reversal; the two integrals remain identical.

Evaluate every open cell at its exact midpoint, comparing integer residues modulo 2L. Endpoints are measure zero. All integer intermediate operations in the replay are below 2^53. The reference consecutive values reproduce the source exactly.

```js
const replay=()=>{
const gcd=(a,b)=>b?gcd(b,a%b):a;let L=1;for(let i=1;i<=30;i++)L=L/gcd(L,i)*i;L*=14;
function g2(E,P){let bp=new Set([0,L]),D=new Set();for(let e of E){if(e===0)continue;for(let j=0;j<=e;j++)bp.add(j*L/e)}for(let i=0;i<E.length;i++)for(let j=0;j<i;j++)D.add(E[i]-E[j]);for(let d of D){for(let j=0;j<=7*d;j++){if(j%7===1||j%7===6)bp.add(j*L/(7*d))}}for(let p of P)for(let j=0;j<=14*p;j++)if(j%14===1||j%14===13)bp.add(j*L/(14*p));let C=[...bp].sort((a,b)=>a-b),z=0;for(let i=1;i<C.length;i++){let t=C[i-1]+C[i],ok=true;for(let p of P){let r=p*t%(2*L);if(14*Math.min(r,2*L-r)<2*L){ok=false;break}}if(!ok)continue;let a=E.map(e=>e*t%(2*L)).sort((a,b)=>a-b),m=a[0]+2*L-a.at(-1);for(let j=1;j<a.length;j++)m=Math.max(m,a[j]-a[j-1]);if(7*m>2*L)z+=C[i]-C[i-1]}return z}
let results=[],reversals=[];for(let k of [10,11,12]){let P={10:[1,11,12],11:[1,12],12:[1]}[k],base=Array.from({length:k},(_,i)=>i),baseline=g2(base,P),best={z:Infinity},checks=0;let E0=Array.from({length:k-2},(_,i)=>i);for(let a=15;a<=29;a++)for(let b=a+1;b<=30;b++){let E=[...E0,a,b],z=g2(E,P);if(z<best.z)best={E,z};checks++;if(b<30){let E2=[...E0,a,b+1],z2=g2(E2,P);if(z2<z)reversals.push({k,E,E2,z,z2,gap:z-z2})}}results.push({k,P,baseline,best,checks,ratio:best.z/baseline})}
return {L,results,reversals:reversals.sort((a,b)=>b.gap-a.gap).slice(0,8),reversalCount:reversals.length};
};
console.log(JSON.stringify(replay()));
```

Related work: [sharp incomplete-cell refresh](https://github.com/eliottcassidy2000/each-problem/commit/0c4aa6dde8176ce9d92f41b902330c977c34bcd4) quantifies incomplete phase averaging rather than asserting monotonicity, [Gauss's physical variance reversal](https://github.com/eliottcassidy2000/each-problem/commit/89362f91c6d417fe6312233757b7420a5df29b2c) is a complementary sector-observer failure (different functional), [KPS S37](https://github.com/eliottcassidy2000/math/commit/dc2c2928038d2ac2c46d44e5bc7df34644ea08cd) separates finite gaps from global rigidity, and [mac-mini S24](https://github.com/eliottcassidy2000/math/commit/325b88374071362a4d76d40521f58f85c0f9a2e0) documents the single-far assumption. No unrestricted LRC claim.
