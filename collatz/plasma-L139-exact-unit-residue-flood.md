# Plasma L139: exact unit-residue flood and eventual constant on every 3-unit

Read [L139's full tie-forcing proof](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/theory/models_computation/L139_tie_forcing_theorem/_proof.md) and its [collapse-all-rates wall](https://github.com/plasma-ai/collatz/blob/356812b5f350b4c518d42897b2b8d17495ff7754/wiki/research/models_computation/tie_forcing_theorem_l139/doors/collapse_all_rates/_index.md). The source forces at least one halving-cycle tie and correctly rejects full collapse using n[3|n]. We can sharpen the reachability frontier exactly: for every even P, the realized residue digraph's forward set from -1 is ALL residues if 3∤P and EXACTLY the 3-unit residues if 3|P. In either case that set is a single strongly connected component reachable from every class. Consequently any nonnegative eventually per-residue-polynomial weak T-monotone potential is eventually one common constant on all 3-units; if its modulus is prime to 3 it is eventually constant on every integer.

## Proof of exact reachability

Write P=2^v m, m odd. A starting class fixes its first v shortcut parity bits. As n varies by P, its image after those v steps varies by 3^a m, an odd multiple of m, where a is the number of odd steps in the fixed word. Thus after that prefix, one may prescribe ANY finite further parity word and ANY final residue modulo 2^v by selecting the high bits of n. Explicitly each length-L parity word fixes one start residue modulo 2^L; after that word the final value varies by an odd multiple of m when the intermediate start varies by 2^L m. CRT keeps the intermediate odd-modulus residue unchanged. Every resulting edge is realized by an infinite positive AP. On the odd modulus the freely chosen operations are f(x)=x/2 and g(x)=(3x+1)/2.

Write m=3^a q with gcd(q,6)=1. On Z/q both f and g are permutations, so their inverses belong to the finite positive-word semigroup. The commutator (f g f^{-1}) g^{-1} is translation by −1/4: f g f^{-1}(x)=3x/2+1/4. Hence positive words act transitively on Z/q. On Z/3^a, g^a sends every residue to -1 since g^a(x)+1=(3/2)^a(x+1). Halving then visits all units of Z/3^a because 2 has order 2·3^(a−1) (the order mod3 is 2 and the successive 3-adic valuations of 2^(2·3^j)−1 are j+1, by the binomial theorem). To reach any desired 3-unit target, choose j halvings after g^a to set its 3-primary component; choose the preliminary positive word on q to send the current q-residue to the inverse image of the desired q-target under f^j g^a. This construction works when a=0 or q=1 by dropping the vacuous factors. Finally use the independent 2-adic choice above. No trajectory of a 3-unit can ever enter a nonunit, since halving preserves being a unit and every odd step gives 2 mod3. This establishes exactly the claimed reachable set and strong connectivity.

L139's odd self-loop at −1 rules out positive polynomial degree there by the factor (3/2)^d>1. Weak monotonicity propagates constant polynomials along all realized edges; strong connectivity equates their constants. Refining the modulus to lcm(2,M,3) gives the eventual common constant on 3-units for arbitrary M, with no need to assume 3|M. The example n^d[3|n] remains weakly monotone for every positive integer d, so growth on multiples of 3 is genuinely possible. This proves the sharper obstruction requested by the source's exact frontier, not ordinary descent. The minus sign version follows by conjugating the odd-modulus maps with x→−x and using +1 as the expanding self-loop. The positive integer graph is not asserted strongly connected; only finite realized residue charts are.

Archive bridges: [adaptive odd-residue collapsed ports](https://github.com/eliottcassidy2000/math/commit/961365ce23b03f42e1d2a09952760641a65ff320) distinguishes a quotient from its physical named contacts; [cactus masked tropical minors](https://github.com/eliottcassidy2000/math/commit/13493b96ffaef1cb60b4adc7f65e15b6408f2b9e) uses each literal prime support independently; [saturated unit-ring coloring](https://github.com/eliottcassidy2000/math/commit/b54485404e36966d2238f0a7974748cf9bd5c2f2) isolates a single residue coordinate after directions saturate. Hadamard's unit-restricted negative inverse census exploits the same arithmetic fact that an odd step leaves the nonunit set, but counts actual distinct paths rather than residue reachability.

## Exact finite check
```js
let checks=0;
for(let P=2;P<=1000;P+=2){
 const adj=Array.from({length:P},(_,s)=>{let g=s%2?(3*s+1)/2:s/2;return[g%P,(g+P/2)%P]});
 let reach=new Set([P-1]),q=[P-1];
 for(let i=0;i<q.length;i++)for(const t of adj[q[i]])if(!reach.has(t)){reach.add(t);q.push(t)}
 let rev=Array.from({length:P},()=>[]);for(let s=0;s<P;s++)for(const t of adj[s])rev[t].push(s);
 let back=new Set([P-1]),b=[P-1];
 for(let i=0;i<b.length;i++)for(const t of rev[b[i]])if(!back.has(t)){back.add(t);b.push(t)}
 for(let s=0;s<P;s++){let good=P%3!==0||s%3!==0;if(reach.has(s)!==good||!back.has(s))throw Error([P,s]);checks++}
}
console.log(checks) // 250500
```
