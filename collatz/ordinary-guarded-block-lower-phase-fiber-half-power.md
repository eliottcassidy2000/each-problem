# Guarded ten-step blocks: a single escaping phase fiber has >half-power growth
2026-12-29. Strengthens [fixed-depth count](https://github.com/eliottcassidy2000/each-problem/commit/fa2ebdd911c58dbc7ca8a9ec8a315fae616b3270) and [Euler's growing-depth stars-and-bars bound](https://github.com/eliottcassidy2000/each-problem/commit/e142897ce2b5e3d3000b556026a6df3b53252a2c). No escaping seed is asserted to exist.

**Theorem.** For every fixed positive odd 3-unit y and all sufficiently large X/y there is a depth r=O(log X/y) with at least (X/y)^0.66 distinct positive odd-unit ancestors ≤X at exactly r steps. Moreover, if y is any escaping odd seed, its *one same corrected phase* Φ(y) has at least (X/(y+1))^0.51 distinct joining ancestors ≤X for all sufficiently large X/(y+1), each genuinely joining the orbit of y. The second statement counts a fixed phase, not a varying sequence of target phases. Constants independent of y in the first count; the second assumes the exact rotation shadow.

## Uniform finite legal-block compiler
For b steps, let W_b(E;z) be legal inverse exponent words of total exponent ≤E from 3-unit z, with every inverse output a unit. This depends exactly on z mod 3^(b+1) and obeys the recursion in the fixed-depth proof. Set B_b(E)=min over these unit residues W_b(E;z). Sort actual legal b-words by total exponent then lexicographically for each starting state. The j-th word costs at most the least E with B_b(E)≥j. This provides a ranked label bank, independent of state, whose realization is injective and whose exponent cost is uniformly bounded; no physical residue independence is assumed. Concatenate ranked labels at the successive actual states. Distinct label strings of the same length realize distinct legal words and hence distinct ancestors of a fixed target.

Use b=10 and cap E=52. Minimum cumulative counts for E=0,...,24 are zero; for E=25,...,52 respectively:
```
2,8,19,39,73,123,212,346,527,821,1218,1786,2572,3659,
5104,7065,9655,13047,17487,23210,30527,39864,51647,
66451,84941,107961,136318,171257.
```
Write a_E=B_10(E)−B_10(E−1), the number of ranked labels priced by total exponent E. Two finite exact weighted inequalities hold:
```
Σ a_E · 2^(−0.66(E−10log₂3)) > 1
Σ a_E · 2^(−0.51(E−10)) > 1.
```
For verification lower-bound 2^(−0.66) by 632/1000 and 3^0.66 by 206/100, and lower-bound 2^(−0.51) by 702/1000. The corresponding weighted polynomials exceed one by exact rational evaluation.

## Counting lemma
For finite positive label costs c_j, if Σ 2^(−s c_j)>1, there is a unique s_*>s with sum one. Give labels probabilities 2^(−s_*c_j). With μ their positive mean cost, choose n=floor(L/(μ+ε)). By the law of large numbers, a proportion ≥1/2 in this probability distribution has cost in [(μ−ε)n,L] for large L. Each such sequence has weight at most 2^(−s_*(μ−ε)n); thus at least (1/2)2^(s_*(μ−ε)n) sequences. Choose ε small to make the exponent per L strictly greater than s. For all sufficiently large L there are therefore ≥2^(s L) strings of that **same** depth. This is counting independent choices in a designed label tree, not independence of the realized arithmetic exponents.

For the fixed-target claim, the actual reverse height after r=10n steps is at most y·2^Σe/3^r. Take c_j=E_j−10log₂3 and L=log₂(X/y), use the first inequality. For the fixed-phase claim advance the original target to y_r=T^r y. Since T(u)+1≤(3/2)(u+1), y_r≤(3/2)^r(y+1). Any inverse r-word ending at y_r gives ancestor height at most (y+1)2^(Σe−r). Thus take c_j=E_j−10 and L=log₂(X/(y+1)), using the second inequality. The choice of n and r is fixed for each X, so distinct label strings still give distinct seeds, and all join at y_r after r steps. On an escaping orbit Φ(y_r)=Φ(y)+r log₂3, so each of these ancestors has exactly Φ(y). The two different cost laws distinguish a fixed target from a fixed phase as the depth increases.

## Exact replay
```js
const E=52;let prevMod=3,prev=Array.from({length:3},(_,z)=>z%3?new Float64Array(E+1).fill(1):new Float64Array(E+1)),min;
for(let b=1;b<=10;b++){
 let mod=3*prevMod,dp=Array.from({length:mod},()=>new Float64Array(E+1)),pw=[1];
 for(let i=1;i<=E;i++)pw.push(2*pw[i-1]%mod);
 min=new Float64Array(E+1).fill(Infinity);
 for(let z=1;z<mod;z++)if(z%3){
  let arr=dp[z];
  for(let e=1;e<=E;e++){
   let x=((pw[e]*z-1)%mod+mod)%mod;
   if(x%3||!(x/3%3))continue;
   for(let s=e;s<=E;s++){arr[s]+=prev[x/3][s-e];if(!Number.isSafeInteger(arr[s]))throw Error("integer overflow")}
  }
  for(let s=0;s<=E;s++)min[s]=Math.min(min[s],arr[s]);
 }
 prevMod=mod;prev=dp;
}
const a=Array.from(min,(v,i)=>v-(min[i-1]||0));
let P=0n,Q=0n;
for(let i=10;i<=52;i++){P+=BigInt(a[i])*702n**BigInt(i-10)*1000n**BigInt(52-i);Q+=BigInt(a[i])*632n**BigInt(i)*1000n**BigInt(52-i)}
if(!(2n**51n*702n**100n<1000n**100n && P>1000n**42n &&
 2n**66n*632n**100n<1000n**100n && 3n**66n*100n**100n>206n**100n &&
 Q*206n**10n>1000n**52n*100n**10n))throw Error("weighted inequality");
console.log([...min]);
```
All DP counts are safe exact integers, products in the modular arithmetic are also safe. The inequality replay uses BigInt only. The approximate finite-bank roots are .66891 for the fixed target and .51269 for the fixed phase; the claimed exponents .66 and .51 use only the strict rational certificates.

A phase observer alone therefore cannot be seed-injective even at polynomial scale. This does not contradict possible injectivity modulo actual joins (indeed all constructed points join), and it gives no proof of convergence or existence of escaping paths. It also does not give orbit occupancy of a single forward orbit: it counts branching in-trees.
